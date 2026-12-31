import {test} from 'node:test';
import assert from 'node:assert/strict';
import {majors} from '../data/catalog.mjs';
import {reviewedAdmissionCriteria,admissionCriteriaCheck} from '../shared/admission-criteria.mjs';
import {matchAdmissionProfile} from '../shared/admission-profile.mjs';
const get=id=>majors.find(m=>m.id===id);
const profile={subjects:{math:8,literature:7,physics:8,english:8},dgnl:null,admissionProfile:{confirmed:true,examSubjects:['math','literature','physics','english'],otherScores:{}}};

test('99 programme-specific 2026 rule records retain source, exact code and combination provenance',()=>{
  const reviewed=majors.filter(m=>reviewedAdmissionCriteria(m));
  assert.equal(reviewed.length,3267);
  assert.deepEqual(Object.fromEntries(['UIT','HCMUS','HCMUT','TVU'].map(id=>[id,reviewed.filter(m=>m.universityId===id).length])),{UIT:12,HCMUS:39,HCMUT:29,TVU:19});
  for(const m of reviewed){
    assert.equal(m.admissionCriteria.programCode,m.code);
    assert.ok(m.admissionCriteria.requirements.length>=3);
    assert.ok(m.admissionCriteria.needs.length);
    assert.ok(new URL(m.admissionCriteria.source).protocol==='https:');
  }
  const uit=get('UIT-001');
  assert.equal(reviewedAdmissionCriteria({...uit,id:'UIT-OTHER'}),null);
  assert.equal(reviewedAdmissionCriteria({...uit,code:'7480201TA'}),null);
  assert.equal(reviewedAdmissionCriteria({...uit,admissionCriteria:{...uit.admissionCriteria,year:2025}}),null);
});

test('published composite formulae and current thresholds are informative without manufacturing a raw THPT match',()=>{
  const uit=get('UIT-001');
  assert.match(uit.admissionCriteria.formula,/47,5%/);
  assert.match(uit.admissionCriteria.requirements.join(' '),/22\/30/);
  assert.match(get('UIT-011').admissionCriteria.requirements.join(' '),/761\/1200/);
  assert.match(get('HCMUS-7480201_NN').admissionCriteria.formula,/0,8/);
  assert.match(get('HCMUT-106').admissionCriteria.formula,/70%/);
  assert.ok(get('HCMUT-106').combinations.includes('X07'));
  assert.ok(!get('HCMUT-106').combinations.includes('B00'));
  for(const id of ['UIT-001','HCMUS-7480201_NN','HCMUT-106']){
    assert.equal(matchAdmissionProfile(get(id),profile).status,'unknown');
    assert.ok(!get(id).admissionMethods.some(r=>r.method==='thpt'));
    assert.ok(admissionCriteriaCheck(get(id),profile).notes.some(note=>note.includes('A01')));
  }
  assert.ok(admissionCriteriaCheck(get('HCMUT-106'),profile).notes.some(note=>note.includes('2.2')));
  assert.ok(admissionCriteriaCheck(get('HCMUT-106'),{...profile,dgnl:900}).notes.some(note=>note.includes('2.1')));
});

test('TVU exact 2026 THPT routes match combinations while V-SAT is not relabelled DGNL',()=>{
  const it=get('TVU-7480201');
  assert.equal(matchAdmissionProfile(it,profile).status,'matched');
  assert.deepEqual(it.combinations,['A00','A01','D01','D07','X06','X26','X27']);
  assert.ok(!it.admissionMethods.some(r=>r.method==='dgnl'));
  assert.match(get('TVU-7720101').admissionCriteria.requirements.join(' '),/không áp dụng phương thức học bạ/);
  assert.match(get('TVU-7380101').admissionCriteria.requirements.join(' '),/≥6,0/);
  const biology={...profile,subjects:{math:8,literature:7,chemistry:8,biology:8},admissionProfile:{...profile.admissionProfile,examSubjects:['math','literature','chemistry','biology']}};
  assert.equal(matchAdmissionProfile(get('TVU-7720101'),biology).status,'matched');
  assert.equal(matchAdmissionProfile(get('TVU-7720101'),profile).status,'not-matched');
});
