import {test} from 'node:test';
import assert from 'node:assert/strict';
import {admissionProfileReady,admissionProgramGroups,admissionReviewInfo,availableStudentMethods,matchAdmissionProfile,profileCombinations} from '../shared/admission-profile.mjs';
import {majorChoices,matchesSelectedMajor,sortMatchingSchools} from '../shared/domain.mjs';
import {majors} from '../data/catalog.mjs';

const profile={subjects:{math:8.5,literature:7.5,physics:8,english:8},dgnl:900,admissionProfile:{confirmed:true,examSubjects:['math','literature','physics','english'],otherScores:{}}};
const route=(method,combinations=[],more={})=>({method,combinations,year:2026,source:'https://example.edu.vn/admissions',...more});

test('four exam subjects generate only their own combinations; unrelated stored marks cannot leak in',()=>{
  assert.deepEqual(profileCombinations({...profile,subjects:{...profile.subjects,chemistry:10}}).map(c=>c.code).sort(),['A01','C01','D01','D11']);
  assert.equal(profileCombinations(profile).find(c=>c.code==='A01').total,24.5);
  assert.deepEqual(availableStudentMethods(profile),['thpt','dgnl']);
  assert.equal(admissionProfileReady(profile),true);
  assert.equal(admissionProfileReady({...profile,admissionProfile:null}),false);
  assert.equal(admissionProfileReady({...profile,subjects:{},dgnl:null,admissionProfile:{confirmed:true,examSubjects:[],otherScores:{}}}),false);
  const chinese={...profile,subjects:{math:8,literature:7,history:6,chinese:9},admissionProfile:{...profile.admissionProfile,examSubjects:['math','literature','history','chinese']}};
  assert.ok(profileCombinations(chinese).some(c=>c.code==='D04'));
  assert.ok(!profileCombinations(chinese).some(c=>c.code==='D01'));
});

test('method and combination must match the same route, never a different method or another exam',()=>{
  const major={admissionScores:[route('thpt',['B00']),route('transcript',['A01'])]};
  assert.notEqual(matchAdmissionProfile(major,profile).status,'matched');
  const hsaOnly={subjects:{},dgnl:null,admissionProfile:{confirmed:true,examSubjects:[],otherScores:{hsa:100}}};
  assert.equal(matchAdmissionProfile({admissionScores:[route('dgnl')]},hsaOnly).status,'not-matched');
  assert.equal(matchAdmissionProfile({admissionScores:[route('dgnl-hn')]},hsaOnly).status,'matched');
  assert.equal(matchAdmissionProfile({admissionScores:[route('dgnl-hn')]},profile).status,'not-matched');
  const satOnly={...hsaOnly,admissionProfile:{...hsaOnly.admissionProfile,otherScores:{sat:1400}}};
  assert.equal(matchAdmissionProfile({admissionScores:[route('sat')]},satOnly).status,'matched');
  assert.equal(matchAdmissionProfile({admissionScores:[route('tsa')]},satOnly).status,'not-matched');
});

test('missing, converted, combined, stale and aptitude evidence cannot create false positive matches',()=>{
  for(const major of [
    {},{combinations:['A01']},
    {combinations:['A01'],admissionScores:[route('thpt')]},
    {admissionScores:[route('composite',['A01'])]},
    {admissionScores:[route('combined-vact',['A01'])]},
    {admissionScores:[route('thpt-equivalent',['A01'])]},
    {admissionScores:[route('aptitude-thpt',['A01'])]},
    {admissionScores:[route('thpt',['A01'],{year:2025})]},
    {admissionScores:[route('thpt',['A01'],{scoreType:'floor'})]},
    {admissionMethods:[{method:'thpt',combinations:['A01'],year:2026}]},
  ])assert.notEqual(matchAdmissionProfile(major,profile).status,'matched',JSON.stringify(major));
  assert.equal(matchAdmissionProfile({admissionScores:[route('thpt',['A00'])]},profile).status,'not-matched');
  assert.equal(matchAdmissionProfile({admissionScores:[route('thpt',['M01'])]},profile).status,'unknown');
});

test('real programme matches preserve method provenance and do not act as a cutoff threshold',()=>{
  const ctu=majors.find(m=>m.id==='CTU-7480201');
  const result=matchAdmissionProfile(ctu,profile);
  assert.equal(result.status,'matched');
  assert.ok(result.matches.some(m=>m.method==='thpt'&&m.combinations.some(c=>c.code==='A01')));
  assert.ok(result.matches.every(m=>m.source.startsWith('https://tuyensinh.ctu.edu.vn/')));
  const ump=majors.find(m=>m.id==='UMP-001');
  assert.equal(matchAdmissionProfile(ump,profile).status,'not-matched');
  const lowScore={subjects:{math:0,literature:1,chemistry:1,biology:1},dgnl:null,admissionProfile:{confirmed:true,examSubjects:['math','literature','chemistry','biology'],otherScores:{}}};
  assert.equal(matchAdmissionProfile(ump,lowScore).status,'matched');
  assert.equal(matchAdmissionProfile(majors.find(m=>m.id==='UIT-001'),profile).status,'unknown');
  const unres=majors.find(m=>m.id==='HCMUNRE-7480201');
  assert.ok(matchAdmissionProfile(unres,profile).matches.some(m=>m.method==='dgnl'));
});

test('THPT without combinations is reviewable with provenance, never a confirmed match',()=>{
  const thptOnly={...profile,dgnl:null};
  const missing={admissionScores:[route('thpt')]};
  const result=matchAdmissionProfile(missing,thptOnly);
  assert.equal(result.status,'unknown');
  assert.deepEqual(result.matches,[]);
  assert.deepEqual(result.pendingCombinations,[{method:'thpt',label:'THPT',source:'https://example.edu.vn/admissions',reason:'missing-combinations'}]);
  const dgnlOnly={subjects:{},dgnl:900,admissionProfile:{confirmed:true,examSubjects:[],otherScores:{}}};
  assert.deepEqual(matchAdmissionProfile(missing,dgnlOnly).pendingCombinations,[]);
  for(const excluded of [
    {},{admissionScores:[route('thpt-equivalent')]},{admissionScores:[route('composite')]},
    {admissionScores:[route('thpt',[],{year:2025})]},
    {admissionScores:[route('thpt',[],{scoreType:'floor'})]},
    {admissionMethods:[{method:'thpt',year:2026}]},
    {admissionScores:[route('thpt',['A00'])]},
  ])assert.deepEqual(matchAdmissionProfile(excluded,thptOnly).pendingCombinations,[],JSON.stringify(excluded));
  // A generic record cannot bypass an explicit, incompatible same-method list.
  assert.deepEqual(matchAdmissionProfile({admissionScores:[route('thpt'),route('thpt',['A00'])]},thptOnly).pendingCombinations,[]);
  // A different verified exam can still establish a match; keep THPT provenance
  // so a THPT-only filter can offer a separate, unconfirmed review card.
  const both=matchAdmissionProfile({admissionScores:[route('thpt'),route('dgnl')]},profile);
  assert.equal(both.status,'matched');
  assert.equal(both.pendingCombinations.length,1);
  assert.ok(both.matches.every(r=>r.method==='dgnl'));
  assert.ok(matchAdmissionProfile(majors.find(m=>m.id==='OU-010'),thptOnly).pendingCombinations.length);
});

test('IT discovery keeps UIT, HCMUT and HCMUS visible for review without reinterpreting composite cutoffs',()=>{
  const keys=majorChoices(majors).filter(c=>c.field==='it').map(c=>c.key);
  const thptOnly={...profile,dgnl:null};
  const assessed=majors.filter(m=>matchesSelectedMajor(m,keys)).map(m=>({...m,admissionMatch:matchAdmissionProfile(m,thptOnly)}));
  for(const filters of [{},{method:'thpt',combinations:['A01']},{method:'dgnl'}]){
    const groups=admissionProgramGroups(assessed,filters);
    for(const id of ['UIT','HCMUT','HCMUS']){
      assert.ok(groups.pendingConditions.some(m=>m.universityId===id),`${id} visible for review`);
      assert.ok(!groups.matched.some(m=>m.universityId===id),`${id} not asserted to match`);
    }
    const all=Object.values(groups).flat();
    assert.equal(new Set(all.map(m=>m.id)).size,all.length,'no duplicate programmes across review groups');
  }
  const schools=['HCMUS','OU','UIT','HCMUT'].map(id=>({id,name:id,programs:assessed.filter(m=>m.universityId===id)}));
  assert.deepEqual(sortMatchingSchools(schools,keys).map(u=>u.id),['UIT','HCMUT','HCMUS','OU']);
  const uit=assessed.find(m=>m.id==='UIT-001');
  const review=admissionReviewInfo(uit);
  assert.match(review.note,/tổng hợp/);
  assert.deepEqual(new Set(review.sources),new Set([...(uit.admissionMethods||[]),...uit.admissionScores].map(r=>r.source)));
  assert.equal(uit.admissionScores[0].value,84.2);
  assert.equal(uit.admissionScores[0].scale,100);
});

test('review lists do not resurrect confirmed incompatible programmes or mix missing combinations into other exam filters',()=>{
  const make=(id,routes)=>({id,admissionScores:routes,admissionMatch:matchAdmissionProfile({admissionScores:routes},profile)});
  const wrong=make('wrong',[route('thpt',['A00'])]);
  const missing=make('missing',[route('thpt')]);
  const combined=make('combined',[route('composite')]);
  const explicit=make('explicit',[route('thpt',['A01'])]);
  const normal=admissionProgramGroups([wrong,missing,combined,explicit]);
  assert.deepEqual(normal.matched.map(m=>m.id),['explicit']);
  assert.deepEqual(normal.pendingCombinations.map(m=>m.id),['missing']);
  assert.deepEqual(normal.pendingConditions.map(m=>m.id),['combined']);
  const filtered=admissionProgramGroups([wrong,missing,combined,explicit],{method:'dgnl',combinations:['A01']});
  assert.deepEqual(filtered.matched,[]);
  assert.deepEqual(filtered.pendingCombinations,[]);
  assert.deepEqual(filtered.pendingConditions.map(m=>m.id),['combined']);
});
