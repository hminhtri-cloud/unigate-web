import {test} from 'node:test';
import assert from 'node:assert/strict';
import {majors,universities} from '../data/catalog.mjs';
import {combinationScores,fieldInterestFit} from '../shared/domain.mjs';
import {
  buildCompositeMapForSuggestions,
  buildEffectiveScores,
  getRecommendedHollandFields,
  getSmartSuggestions,
} from '../shared/smart-suggestions.mjs';

test('getRecommendedHollandFields uses 6D O*NET vectors, >=75% threshold, >=75-choice floor and 150-choice soft cap',()=>{
  const hollandScores={R:39,I:44,A:36,S:30,E:28,C:31};
  const {rankedFields,defaultFieldIds,totalChoices}=getRecommendedHollandFields(hollandScores,{majors});
  assert.equal(rankedFields.length,23);
  assert.ok(defaultFieldIds.includes('42')||defaultFieldIds.includes('44'));
  assert.ok(defaultFieldIds.includes('52')||defaultFieldIds.includes('51')||defaultFieldIds.includes('85'));
  assert.ok(totalChoices>=75,`expected >=75 choices for query pool, got ${totalChoices}`);
  // Distinct 6D scores instead of identical 3-letter ties across MOET fields
  const top5Fits=rankedFields.slice(0,5).map(f=>f.fit);
  assert.ok(new Set(top5Fits).size>=4,`expected differentiated top-5 fits, got ${top5Fits}`);
  // Small-field IRS profile (72=23, 64=1, 42=9, 85=12) auto-expands to n+1 until >=75 choices
  const irs=getRecommendedHollandFields({R:36,I:46,A:20,S:42,E:22,C:28},{majors});
  assert.ok(irs.totalChoices>=75,`IRS small-field profile should expand to >=75 choices, got ${irs.totalChoices}`);
  assert.ok(irs.pickedFields.every(f=>f.fit>=60));
  // High-scoring RIC profile stops once soft cap (150 choices) is reached instead of pulling half the catalog
  const ric=getRecommendedHollandFields({R:48,I:46,A:40,S:38,E:38,C:44},{majors});
  assert.ok(ric.defaultFieldIds.length<=7);
  assert.ok(ric.totalChoices>=75&&ric.totalChoices<=215);
  // Neutral/min/max bounds preserved
  assert.equal(fieldInterestFit({R:30,I:30,A:30,S:30,E:30,C:30},'48'),50);
  assert.equal(fieldInterestFit({R:10,I:10,A:10,S:10,E:10,C:10},'48'),0);
  assert.equal(fieldInterestFit({R:50,I:50,A:50,S:50,E:50,C:50},'48'),100);
});

test('getSmartSuggestions ranks from Reach (-x) -> Match (~0) -> Safe (+y) and respects x/y bounds',()=>{
  const syntheticUnis=[
    {id:'BK',name:'ĐH Bách Khoa',province:'TP. Hồ Chí Minh',institutionType:'public',system:'ĐHQG-HCM'},
    {id:'KHTN',name:'ĐH KHTN',province:'TP. Hồ Chí Minh',institutionType:'public',system:'ĐHQG-HCM'},
    {id:'UITX',name:'ĐH CNTT',province:'TP. Hồ Chí Minh',institutionType:'public',system:'ĐHQG-HCM'},
    {id:'TOO_HIGH',name:'ĐH Quá Cao',province:'TP. Hồ Chí Minh',institutionType:'public',system:'ĐHQG-HCM'},
    {id:'TOO_LOW',name:'ĐH Quá Thấp',province:'TP. Hồ Chí Minh',institutionType:'public',system:'ĐHQG-HCM'},
  ];
  const makeMajor=(id,uni,cutoff)=>({
    id,universityId:uni,name:`CNTT ${uni}`,field:'it',holland:'IRC',
    combinations:['A00'],
    admissionScores:[{method:'thpt',value:cutoff,scale:30,year:2026,combinations:['A00']}],
  });
  const syntheticMajors=[
    makeMajor('m-uit','UITX',25.0),      // student 26.0 -> diff +1.0 (safe)
    makeMajor('m-bk','BK',27.0),         // student 26.0 -> diff -1.0 (reach)
    makeMajor('m-khtn','KHTN',26.0),     // student 26.0 -> diff 0.0 (match)
    makeMajor('m-high','TOO_HIGH',28.5), // diff -2.5 -> outside x=1.5
    makeMajor('m-low','TOO_LOW',22.0),   // diff +4.0 -> outside y=2.5
  ];

  const scores={
    subjects:{math:9,literature:7,physics:8.5,chemistry:8.5}, // A00 = 26.0
    dgnl:null,
    combinations:combinationScores({math:9,literature:7,physics:8.5,chemistry:8.5}),
  };
  const hollandScores={R:40,I:46,A:20,S:20,E:25,C:35};

  const res=getSmartSuggestions({
    majors:syntheticMajors,
    universities:syntheticUnis,
    hollandScores,
    scores,
    method:'all',
    aboveTolerance:1.5,
    belowTolerance:2.5,
    selectedFields:['it'],
  });

  assert.deepEqual(res.items.map(i=>i.university.id),['BK','KHTN','UITX']);
  assert.deepEqual(res.items.map(i=>i.tier),['reach','match','safe']);
  assert.equal(res.counts.outOfRange,2);
});

test('unified mode combines composite (/100) and THPT (/30) scales proportionally and sorts cleanly',()=>{
  const scores={
    subjects:{math:8.8,literature:7.5,physics:8.6,english:8.6}, // A01 = 26.0
    dgnl:960,
    admissionProfile:{
      confirmed:true,
      examSubjects:['math','literature','physics','english'],
      otherScores:{},
      extras:{priority:{area:'KV2',group:'none'},awards:[],certificates:[{type:'ielts-academic',score:'6.5'}]},
    },
  };
  const {map:compMap}=buildCompositeMapForSuggestions(scores,{includePriority:true,gpa30:27.0,dgnlMath:245});
  const hollandScores={R:40,I:45,A:25,S:22,E:26,C:34};

  const unified=getSmartSuggestions({
    majors,
    universities,
    hollandScores,
    scores,
    compositeMap:compMap,
    method:'all',
    aboveTolerance:1.5,
    belowTolerance:2.5,
    includePriority:true,
    selectedFields:['it'],
  });

  assert.ok(unified.items.length>0);
  // Strictly sorted ascending by diff30
  for(let i=1;i<unified.items.length;i++){
    assert.ok(unified.items[i-1].diff30<=unified.items[i].diff30);
  }
  // Every item stays within [-1.5, +2.5] on normalized /30 scale
  for(const item of unified.items){
    assert.ok(item.diff30>=-1.5-1e-9&&item.diff30<=2.5+1e-9);
  }

  // Method filter isolates composite-only programs using native /100 tolerance
  const compOnly=getSmartSuggestions({
    majors,
    universities,
    hollandScores,
    scores,
    compositeMap:compMap,
    method:'composite',
    aboveTolerance:5,
    belowTolerance:8,
    includePriority:true,
    selectedFields:['it'],
  });
  assert.ok(compOnly.items.length>0);
  assert.ok(compOnly.items.every(i=>i.primaryMatch.method==='composite'));
  assert.ok(compOnly.items.every(i=>i.primaryMatch.diff>=-5-1e-9&&i.primaryMatch.diff<=8+1e-9));
});

test('priority toggle switches between raw THPT score and priority-adjusted score',()=>{
  const scores={
    subjects:{math:8.0,literature:7.0,physics:8.0,chemistry:8.0}, // A00 = 24.0
    dgnl:null,
    admissionProfile:{
      confirmed:true,
      examSubjects:['math','literature','physics','chemistry'],
      otherScores:{},
      extras:{priority:{area:'KV1',group:'none'},awards:[],certificates:[{type:'ielts-academic',score:'6.5'}]},
    },
  };
  const withPrio=buildEffectiveScores(scores,{includePriority:true});
  const withoutPrio=buildEffectiveScores(scores,{includePriority:false});
  assert.equal(withPrio.hasPriorityOrBonus,true);
  const a00With=withPrio.effectiveScores.combinations.find(c=>c.code==='A00');
  const a00Raw=withoutPrio.effectiveScores.combinations.find(c=>c.code==='A00');
  assert.equal(a00Raw.total,24.0);
  assert.ok(a00With.total>24.0);
});

test('mode=majors suggests and ranks universities for student-chosen majors without requiring Holland',()=>{
  const scores={
    subjects:{math:8.5,literature:7.0,chemistry:8.2,biology:8.3}, // B00 = 25.0
    dgnl:null,
    combinations:combinationScores({math:8.5,literature:7.0,chemistry:8.2,biology:8.3}),
  };
  const res=getSmartSuggestions({
    majors,
    universities,
    hollandScores:null,
    scores,
    mode:'majors',
    selectedMajors:['72|Y khoa'],
    method:'all',
    aboveTolerance:1.5,
    belowTolerance:3.0,
    includePriority:false,
  });
  assert.ok(res.items.length>0);
  assert.ok(res.items.some(i=>i.university.id==='CTUMP'));
  for(let i=1;i<res.items.length;i++){
    assert.ok(res.items[i-1].diff30<=res.items[i].diff30);
  }
});
