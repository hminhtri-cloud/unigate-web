import test from 'node:test';
import assert from 'node:assert/strict';
import {majors,universities} from '../data/catalog.mjs';
import {DEFAULT_MILESTONES} from '../shared/dashboard-tracker.mjs';
import {
  ADMISSION_GLOSSARY,
  calculateCompositeEstimates,
  calculateGraduationScore,
  calculatePriorityBonus,
  compareAllMatchedMethods,
  compareMajorWithStudentScores,
  computeCatalogCoverage,
  computeFieldBenchmarks,
  estimateBonusPointsFromExtras,
  estimateCollegeCost,
  upcomingReminderMilestones,
} from '../shared/admission-tools.mjs';
import {describeHollandProfile} from '../shared/domain.mjs';
import {renderMilestoneReminderEmail} from '../server/news-email.mjs';

test('calculates GDPT 2018 graduation score and detects failing subjects',()=>{
  const pass=calculateGraduationScore({examScores:[8,8,8,8],gpa10:8,gpa11:8,gpa12:8,bonus:0,priority:0});
  assert.equal(pass.total,8);
  assert.equal(pass.passed,true);
  assert.equal(pass.hasFailingSubject,false);

  const weighted=calculateGraduationScore({examScores:[7,7,7,7],gpa10:6,gpa11:7,gpa12:9,bonus:1,priority:0.25});
  assert.equal(weighted.weightedGpa,7.83);
  assert.equal(weighted.examAverage,7.25);
  assert.equal(weighted.total,7.79);
  assert.equal(weighted.passed,true);

  const failing=calculateGraduationScore({examScores:[9,9,9,1],gpa10:9,gpa11:9,gpa12:9});
  assert.equal(failing.hasFailingSubject,true);
  assert.equal(failing.passed,false);
});

test('applies MOET linear priority reduction above 22.5 points',()=>{
  const full=calculatePriorityBonus({rawTotal:21,area:'KV1',group:'UT2'});
  assert.equal(full.basePriority,1.75);
  assert.equal(full.actualPriority,1.75);
  assert.equal(full.reduced,false);
  assert.equal(full.finalTotal,22.75);

  const reduced=calculatePriorityBonus({rawTotal:26.25,area:'KV1',group:'UT1'});
  assert.equal(reduced.basePriority,2.75);
  assert.equal(reduced.reduced,true);
  assert.equal(reduced.actualPriority,1.38);
  assert.equal(reduced.finalTotal,27.63);

  const capped=calculatePriorityBonus({rawTotal:30,area:'KV1',group:'UT1'});
  assert.equal(capped.actualPriority,0);
  assert.equal(capped.finalTotal,30);
});

test('estimates total 4-year college cost accurately',()=>{
  const cost=estimateCollegeCost({annualTuitionVnd:30_000_000,years:4,monthlyLivingVnd:4_000_000,monthsPerYear:10,annualIncreasePct:0});
  assert.equal(cost.totalTuition,120_000_000);
  assert.equal(cost.totalLiving,160_000_000);
  assert.equal(cost.grandTotal,280_000_000);
});

test('compares major cutoffs with student THPT and DGNL scores without conflating methods',()=>{
  const thptMajor={
    combinations:['A00','A01'],
    admissionScores:[{method:'thpt',year:2026,scale:30,value:25.5,combinations:['A00','A01']}],
  };
  const gap=compareMajorWithStudentScores(thptMajor,{combinations:[{code:'A00',total:26.75}],dgnl:null});
  assert.equal(gap.status,'compared');
  assert.equal(gap.diff,1.25);

  const dgnlMajor={
    combinations:[],
    admissionScores:[{method:'dgnl',year:2026,scale:1200,value:900}],
  };
  const dgnlGap=compareMajorWithStudentScores(dgnlMajor,{combinations:[],dgnl:935});
  assert.equal(dgnlGap.status,'compared');
  assert.equal(dgnlGap.method,'dgnl');
  assert.equal(dgnlGap.diff,35);

  const noData=compareMajorWithStudentScores({combinations:[],admissionScores:[]},{combinations:[{code:'A00',total:25}]});
  assert.equal(noData.status,'no-cutoff');
});

test('computes real catalog field benchmarks, coverage metrics, and glossary entries',()=>{
  const benchmarks=computeFieldBenchmarks(majors);
  assert.equal(benchmarks.length,23);
  assert.ok(benchmarks.some(b=>b.fieldId==='48'&&b.thptCount>0));

  const coverage=computeCatalogCoverage(universities,majors);
  assert.equal(coverage.totalUniversities,universities.length);
  assert.equal(coverage.totalMajors,majors.length);
  assert.equal(coverage.metrics.length,6);
  assert.ok(ADMISSION_GLOSSARY.length>=8);
});

test('matches 7-day and 1-day reminder milestones and renders reminder email',()=>{
  const sevenDaysBefore=upcomingReminderMilestones(DEFAULT_MILESTONES,new Date(2027,5,4));
  assert.equal(sevenDaysBefore.length,1);
  assert.equal(sevenDaysBefore[0].id,'thpt-exam');
  assert.equal(sevenDaysBefore[0].daysUntil,7);

  const email=renderMilestoneReminderEmail({
    name:'Minh Trí',
    milestones:sevenDaysBefore,
    unsubscribeUrl:'https://unigate-web.vercel.app/api/news/unsubscribe?token=abc',
  });
  assert.match(email.subject,/Còn 7 ngày/);
  assert.match(email.html,/Kỳ thi Tốt nghiệp THPT 2027/);
  assert.match(email.text,/Minh Trí/);
});

test('estimates bonus points from extras and calculates composite scores for HCMUT, UIT, HCMUS',()=>{
  const bonus=estimateBonusPointsFromExtras({
    certificates:[{type:'ielts-academic',score:'7.0'}],
    awards:[{level:'province',prize:'first',subject:'Tin học'}],
  });
  assert.equal(bonus.certBonus,1.0);
  assert.equal(bonus.awardBonus,1.0);
  assert.equal(bonus.total,2.0);

  const withBonus=calculatePriorityBonus({rawTotal:25.5,area:'KV2',group:'none',bonusPoints:1.0});
  assert.equal(withBonus.bonusPoints,1.0);
  assert.equal(withBonus.actualPriority,0.15);
  assert.equal(withBonus.finalTotal,26.65);

  const estimates=calculateCompositeEstimates({
    scores:{
      subjects:{math:8.8,literature:7.5,physics:8.5,english:8.2},
      dgnl:940,
      combinations:[{code:'A00',subjects:['math','physics','chemistry'],total:25.5},{code:'A01',subjects:['math','physics','english'],total:25.5}],
    },
    gpa30:26.4,
    dgnlMath:240,
    bonus30:1.0,
    area:'KV2',
    group:'none',
  });
  assert.equal(estimates.length,11);
  for(const school of ['HCMUT','UIT','HCMUS','AGU','UEL','USSH','IU','UHS','UEH','IUH','TDTU']){
    const item=estimates.find(x=>x.schoolId===school);
    assert.ok(item?.ready,`expected ${school} composite score to be ready`);
    assert.ok(item.total>0&&item.total<=item.scale);
  }

  const withoutHb=calculateCompositeEstimates({
    scores:{subjects:{math:8.8,literature:7.5,physics:8.5,english:8.2},dgnl:940,combinations:[{code:'A01',subjects:['math','physics','english'],total:25.5}]},
    gpa30:null,
  });
  assert.ok(withoutHb.every(item=>!item.ready),'composite schools should require real Học bạ instead of faking HB=THPT');

  const dualMajor={
    combinations:['A00','B00'],
    admissionScores:[
      {method:'thpt',year:2026,scale:30,value:20,combinations:['A00']},
      {method:'dgnl',year:2026,scale:1200,value:820},
    ],
  };
  const dualMatches=compareAllMatchedMethods(dualMajor,{combinations:[{code:'A00',total:25.7}],dgnl:935});
  assert.equal(dualMatches.length,2);
  assert.deepEqual(dualMatches.map(m=>m.method),['thpt','dgnl']);

  const dgnlOnlyMajor={
    combinations:['B00'],
    admissionScores:[
      {method:'thpt',year:2026,scale:30,value:24,combinations:['B00']},
      {method:'dgnl',year:2026,scale:1200,value:800},
    ],
  };
  const dgnlOnlyMatches=compareAllMatchedMethods(dgnlOnlyMajor,{combinations:[{code:'A00',total:25.7}],dgnl:935});
  assert.equal(dgnlOnlyMatches.length,1);
  assert.equal(dgnlOnlyMatches[0].method,'dgnl');

  const hollandCopy=describeHollandProfile(['S','R','I']);
  assert.match(hollandCopy.blend,/SRI/);
  assert.ok(hollandCopy.story.length>80);
});
