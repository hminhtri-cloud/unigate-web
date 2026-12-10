import test from 'node:test';
import assert from 'node:assert/strict';
import {admissionExtrasSchema} from '../server/admission-extras-schema.mjs';
import {admissionExtrasSummary,emptyAdmissionExtras,hasAdmissionExtras} from '../shared/admission-extras.mjs';
import {admissionProfileReady,availableStudentMethods,matchAdmissionProfile,profileCombinations} from '../shared/admission-profile.mjs';
import {admissionCriteriaCheck} from '../shared/admission-criteria.mjs';
import {majors} from '../data/catalog.mjs';

function sampleExtras(){return {
  ...emptyAdmissionExtras(),
  priority:{area:'KV2',group:'unknown',description:'Con thương binh; chờ đối chiếu hồ sơ'},
  school:{name:'THPT Kiểm Thử',province:'TP. Hồ Chí Minh',code:'001',priorityList:'vnu-hcm-149',listName:'',listYear:2026},
  certificates:[{type:'ielts-academic',name:'',score:'7.5',issuedOn:'2025-06-01'}],
  awards:[{level:'national',prize:'first',subject:'Tin học',competition:'Kỳ thi chọn học sinh giỏi quốc gia',year:2025}],
};}
test('extras retain precise certificate, award, family and school-list information without inventing a priority group',()=>{
  assert.equal(hasAdmissionExtras(emptyAdmissionExtras()),false);
  const extras=admissionExtrasSchema.parse(sampleExtras());
  assert.equal(extras.priority.group,'unknown');
  assert.equal(extras.certificates[0].score,'7.5');
  const summary=admissionExtrasSummary(extras).join('; ');
  assert.match(summary,/IELTS Academic 7.5/);
  assert.match(summary,/Giải nhất Tin học · Cấp quốc gia · 2025/);
  assert.match(summary,/149 trường THPT \(tự khai\).*2026/);
  assert.match(summary,/Con thương binh/);
  assert.doesNotMatch(summary,/UT1|UT2/);
});
test('validation distinguishes certificate scales, rejects forged derived points and invalid records',()=>{
  const base=sampleExtras();
  for(const score of ['9.5','7.25','-1','NaN',''])assert.equal(admissionExtrasSchema.safeParse({...base,certificates:[{...base.certificates[0],score}]}).success,false);
  for(const certificate of [
    {...base.certificates[0],issuedOn:'2025-02-29'},
    {...base.certificates[0],type:'toefl-ibt-6',score:'7.5'},
    {...base.certificates[0],type:'toefl-ibt-120',score:'121'},
    {...base.certificates[0],type:'other',name:''},
  ])assert.equal(admissionExtrasSchema.safeParse({...base,certificates:[certificate]}).success,false);
  assert.equal(admissionExtrasSchema.safeParse({...base,priorityPoints:3}).success,false);
  assert.equal(admissionExtrasSchema.safeParse({...base,school:{...base.school,name:''}}).success,false);
  assert.equal(admissionExtrasSchema.safeParse({...base,awards:[{...base.awards[0],level:'made-up'}]}).success,false);
  assert.equal(admissionExtrasSchema.safeParse({...base,certificates:Array(11).fill(base.certificates[0])}).success,false);
  assert.equal(admissionExtrasSchema.safeParse({...base,certificates:[{type:'other',name:'JLPT',score:'N2',issuedOn:''}]}).success,true);
});
test('extras do not add raw marks, manufacture exam methods, match composite admission or declare a 149-school candidate verified',()=>{
  const empty={subjects:{},dgnl:null,admissionProfile:{confirmed:true,examSubjects:[],otherScores:{},extras:sampleExtras()}};
  assert.equal(admissionProfileReady(empty),false);
  assert.deepEqual(availableStudentMethods(empty),[]);
  assert.deepEqual(profileCombinations(empty),[]);
  const raw={subjects:{math:8,literature:8,physics:8,english:8},dgnl:900,admissionProfile:{confirmed:true,examSubjects:['math','literature','physics','english'],otherScores:{}}};
  const extended={...raw,admissionProfile:{...raw.admissionProfile,extras:sampleExtras()}};
  assert.deepEqual(profileCombinations(extended),profileCombinations(raw));
  for(const major of majors)assert.deepEqual(matchAdmissionProfile(major,extended),matchAdmissionProfile(major,raw));
  const uit=majors.find(m=>m.universityId==='UIT'&&m.admissionCriteria);
  const check=admissionCriteriaCheck(uit,extended);
  assert.match(check.notes.join(' '),/IELTS Academic 7.5/);
  assert.match(check.notes.join(' '),/Chưa quy đổi thành điểm cộng/);
  assert.deepEqual(check.needs,admissionCriteriaCheck(uit,raw).needs);
});
