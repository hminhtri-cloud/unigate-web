import {test} from 'node:test';
import assert from 'node:assert/strict';
import {majors,universities} from '../data/catalog.mjs';
import {combinationScores} from '../shared/domain.mjs';
import {
  estimateCombinationPercentile,
  estimateDgnlPercentile,
  getTuitionPolicyInfo,
  matchesMultiAreas,
  matchesPolicyFilter,
} from '../shared/score-percentiles.mjs';
import {effectiveAnnualTuitionVnd,getSmartSuggestions} from '../shared/smart-suggestions.mjs';

test('estimates national THPT combination percentiles accurately',()=>{
  const topA00=estimateCombinationPercentile('A00',28.0);
  assert.equal(topA00.topPercent,1);
  assert.equal(topA00.tier,'elite');

  const top5A01=estimateCombinationPercentile('A01',25.5);
  assert.equal(top5A01.topPercent,5);
  assert.equal(top5A01.betterThanPercent,95);

  const midD01=estimateCombinationPercentile('D01',18.4);
  assert.equal(midD01.topPercent,50);
});

test('estimates VNU-HCM DGNL percentiles accurately',()=>{
  const top1=estimateDgnlPercentile(1025);
  assert.equal(top1.topPercent,1);
  const top5=estimateDgnlPercentile(940);
  assert.equal(top5.topPercent,5);
});

test('classifies state tuition-support policies and STEM correctly',()=>{
  const uniMap=new Map(universities.map(u=>[u.id,u]));
  const ctuMathEdu=majors.find(m=>m.id==='CTU-7140209');
  const eduInfo=getTuitionPolicyInfo(ctuMathEdu,uniMap.get(ctuMathEdu.universityId));
  assert.equal(eduInfo.isTuitionSupport,true);
  assert.equal(eduInfo.tuitionSupport.id,'teacher-free');

  const uitIt=majors.find(m=>m.id==='UIT-001');
  const itInfo=getTuitionPolicyInfo(uitIt,uniMap.get(uitIt.universityId));
  assert.equal(itInfo.isStem,true);
  assert.equal(itInfo.isTuitionSupport,false);

  assert.equal(matchesPolicyFilter(ctuMathEdu,uniMap.get(ctuMathEdu.universityId),'tuition-support'),true);
  assert.equal(matchesPolicyFilter(ctuMathEdu,uniMap.get(ctuMathEdu.universityId),'stem-or-support'),true);
  assert.equal(matchesPolicyFilter(uitIt,uniMap.get(uitIt.universityId),'stem'),true);
  assert.equal(matchesPolicyFilter(uitIt,uniMap.get(uitIt.universityId),'tuition-support'),false);
});

test('multi-area and policy filters work together in getSmartSuggestions',()=>{
  const scores={
    subjects:{math:9.0,literature:8.0,physics:8.8,chemistry:8.7}, // A00 = 26.5
    dgnl:null,
    combinations:combinationScores({math:9.0,literature:8.0,physics:8.8,chemistry:8.7}),
  };
  const res=getSmartSuggestions({
    majors,
    universities,
    scores,
    hollandScores:{R:40,I:45,A:20,S:40,E:20,C:30},
    mode:'holland',
    selectedFields:['education','it'],
    areas:['hcm','cantho'],
    policyFilter:'stem-or-support',
    aboveTolerance:2.0,
    belowTolerance:4.0,
    includePriority:false,
  });
  assert.ok(res.items.length>0);
  assert.ok(res.items.every(i=>matchesMultiAreas(i.university,['hcm','cantho'])));
  assert.ok(res.items.every(i=>i.policy.isStem||i.policy.isTuitionSupport));
});

test('budget filter strictly excludes approximate/semester/range tuitions over cap while keeping tuition-free majors',()=>{
  const uniMap=new Map(universities.map(u=>[u.id,u]));
  const uitIt=majors.find(m=>m.id==='UIT-001'); // ≈ 42M/yr
  const ctuMathEdu=majors.find(m=>m.id==='CTU-7140209'); // Sư phạm -> 0đ
  assert.equal(effectiveAnnualTuitionVnd(uitIt,uniMap.get('UIT')),42_000_000);
  assert.equal(effectiveAnnualTuitionVnd(ctuMathEdu,uniMap.get('CTU')),0);

  const scores={
    subjects:{math:8.6,literature:7.5,physics:8.2,english:8.5},
    dgnl:935,
    combinations:combinationScores({math:8.6,literature:7.5,physics:8.2,english:8.5}),
  };
  const under30=getSmartSuggestions({
    majors,
    universities,
    scores,
    hollandScores:{R:39,I:44,A:36,S:30,E:28,C:31},
    mode:'holland',
    selectedFields:['it','education'],
    budget:'30',
    policyFilter:['stem','teacher-free'],
    aboveTolerance:2.0,
    belowTolerance:4.0,
  });
  assert.ok(under30.items.every(i=>i.university.id!=='UIT'));
  assert.ok(under30.items.every(i=>effectiveAnnualTuitionVnd(i.major,i.university)<=30_000_000));
});

test('computes non-standard CTTC weighted scores, C00 Triet hoc, aptitude combos, and surfaces separate-exam NĐ 238 programs',()=>{
  // 1. CTTC Toán×2 + 2 môn (NĐ 238 Đ.16 Giảm 70% HP bậc Cao đẳng)
  const techScores={
    subjects:{math:8.0,literature:7.5,physics:8.0,english:7.5},
    dgnl:null,
    combinations:combinationScores({math:8.0,literature:7.5,physics:8.0,english:7.5}),
  };
  const red70=getSmartSuggestions({
    majors,
    universities,
    scores:techScores,
    mode:'holland',
    selectedFields:['51','52','54','58','21','42','62','85'],
    policyFilter:['reduce-70'],
    aboveTolerance:3,
    belowTolerance:5,
  });
  assert.ok(red70.items.some(i=>i.university.id==='CTTC'&&i.primaryMatch.comboCode.includes('Toán×2')),'CTTC weighted programs should be scored and ranked');
  assert.ok(red70.separateItems.some(i=>i.university.id==='SKDA'||i.university.id==='HCMCONS'||i.university.id==='CVN'),'Separate-exam arts programs should appear in separateItems');

  // 2. C00 -> CTU Triết học & Chính trị học + ANND in separateItems
  const c00Scores={
    subjects:{math:7.5,literature:8.5,history:8.0,geography:8.0},
    dgnl:null,
    combinations:combinationScores({math:7.5,literature:8.5,history:8.0,geography:8.0}),
  };
  const ex100=getSmartSuggestions({
    majors,
    universities,
    scores:c00Scores,
    mode:'holland',
    selectedFields:['22','31','38','86'],
    policyFilter:['exempt-100'],
    aboveTolerance:2,
    belowTolerance:4,
  });
  assert.ok(ex100.items.some(i=>i.major.id==='CTU-7229001'),'CTU Triết học should match C00');
  assert.ok(ex100.items.some(i=>i.major.id==='CTU-7310201'),'CTU Chính trị học should match C00');
  assert.ok(ex100.separateItems.some(i=>i.university.id==='ANND'),'ANND should surface in separateItems for exempt-100');

  // 3. Aptitude exam score (Vẽ Mỹ thuật / NK Mầm non) unlocks V00/M01 cutoffs
  const aptRes=getSmartSuggestions({
    majors,
    universities,
    scores:c00Scores,
    aptitudeScores:{preschool:8.5,drawing:8.0},
    mode:'holland',
    selectedFields:['education','engineering'],
    method:'aptitude',
    aboveTolerance:4,
    belowTolerance:6,
  });
  assert.ok(aptRes.items.some(i=>i.primaryMatch.comboCode.startsWith('M')||i.primaryMatch.comboCode.startsWith('V')),'Aptitude score should match M/V cutoffs');
});

test('ranks V-SAT (/450) and H-SCA (/30) cutoffs in getSmartSuggestions',()=>{
  const examScores={
    subjects:{},
    dgnl:null,
    combinations:[],
    admissionProfile:{confirmed:true,examSubjects:[],otherScores:{vsat:240,hsca:26.5}},
  };
  const vsatRes=getSmartSuggestions({
    majors,
    universities,
    scores:examScores,
    mode:'holland',
    selectedFields:['it','business','health'],
    method:'vsat',
    aboveTolerance:30,
    belowTolerance:40,
  });
  assert.ok(vsatRes.items.length>0,'V-SAT cutoffs should be matched and ranked');
  assert.ok(vsatRes.items.every(i=>i.primaryMatch.comboCode==='V-SAT'));

  const hscaRes=getSmartSuggestions({
    majors,
    universities,
    scores:examScores,
    mode:'holland',
    selectedFields:['education','it','business'],
    method:'hsca',
    aboveTolerance:3,
    belowTolerance:4,
  });
  assert.ok(hscaRes.items.length>0,'H-SCA cutoffs (HCMUE/HUIT) should be matched and ranked');
  assert.ok(hscaRes.items.every(i=>i.primaryMatch.comboCode==='H-SCA'));
});

test('auto-evaluates college THPT graduation / transcript eligibility (≥15/30, no failing subject)',()=>{
  const c00Pass={
    subjects:{math:8,literature:8.5,history:8,geography:8},
    dgnl:null,
    combinations:combinationScores({math:8,literature:8.5,history:8,geography:8}),
  };
  const res=getSmartSuggestions({
    majors,
    universities,
    scores:c00Pass,
    mode:'holland',
    selectedFields:['51','52','54','58','21','42','62','85'],
    policyFilter:['reduce-70'],
    aboveTolerance:1.5,
    belowTolerance:2.5,
  });
  assert.ok(res.items.some(i=>i.primaryMatch.isCollegeFloor&&i.primaryMatch.eligible),'Eligible college programs should auto-evaluate into ranked list for reduce-70');
  assert.ok(res.separateItems.filter(i=>i.university.id!=='CTTC').every(i=>Boolean(i.examId)),'Only true aptitude-exam arts programs (and CTTC non-matching subjects) should remain in separateItems');

  const failing={
    subjects:{math:1.0,literature:6.0,history:5.0,geography:5.0},
    dgnl:null,
    combinations:combinationScores({math:1.0,literature:6.0,history:5.0,geography:5.0}),
  };
  const failRes=getSmartSuggestions({
    majors,
    universities,
    scores:failing,
    mode:'holland',
    selectedFields:['51','52','58'],
    schoolFilters:{area:'',system:'',type:'',level:'college'},
    aboveTolerance:2,
    belowTolerance:5,
  });
  const flagged=failRes.items.find(i=>i.primaryMatch.isCollegeFloor);
  assert.ok(flagged&&!flagged.primaryMatch.eligible&&flagged.primaryMatch.hasFailingSubject,'Failing subject ≤ 1.0 must mark college graduation ineligible');
});

test('excludes transcript (Học bạ) from unified all-method ranking while keeping method=transcript selectable',()=>{
  const scoresWithHighHb={
    subjects:{math:8.0,literature:7.5,physics:8.0,english:7.5},
    dgnl:null,
    combinations:combinationScores({math:8.0,literature:7.5,physics:8.0,english:7.5}),
  };
  const unified=getSmartSuggestions({
    majors,
    universities,
    scores:scoresWithHighHb,
    gpa30:29.5,
    mode:'holland',
    selectedFields:['it','business'],
    method:'all',
    aboveTolerance:2,
    belowTolerance:6,
  });
  assert.ok(unified.items.every(i=>i.primaryMatch.method!=='transcript'),'method=all must never rank wishes using Học bạ (transcript)');

  const transcriptOnly=getSmartSuggestions({
    majors,
    universities,
    scores:scoresWithHighHb,
    gpa30:24.0,
    mode:'holland',
    selectedFields:['it','business'],
    method:'transcript',
    aboveTolerance:2,
    belowTolerance:6,
  });
  assert.ok(transcriptOnly.items.some(i=>i.primaryMatch.method==='transcript'),'method=transcript must remain selectable and return Học bạ matches');
});
