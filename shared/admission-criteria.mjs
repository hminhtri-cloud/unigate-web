import {availableStudentMethods,profileCombinations} from './admission-profile.mjs';
import {admissionExtrasSummary} from './admission-extras.mjs';

export function reviewedAdmissionCriteria(major){
  const c=major.admissionCriteria;
  return c?.year===2026&&c.programId===major.id&&c.programCode===major.code&&c.source&&c.combinationSource&&c.combinations?.length&&c.formula?c:null;
}

export function admissionCriteriaCheck(major,scores){
  const criteria=reviewedAdmissionCriteria(major);
  if(!criteria)return null;
  const methods=availableStudentMethods(scores),shared=profileCombinations(scores).filter(c=>criteria.combinations.includes(c.code));
  const notes=[];
  if(methods.includes('thpt'))notes.push(shared.length?`Môn thi của bạn tạo được thành phần THPT theo tổ hợp: ${shared.map(c=>c.code).join(', ')}.`:'Chưa có tổ hợp THPT trong hồ sơ trùng danh sách của chương trình; cần kiểm tra nhánh khác nếu có.');
  if(major.universityId==='HCMUT')notes.push(methods.includes('dgnl')?'Có tổng điểm ĐGNL ĐHQG-HCM: tham khảo nhánh 2.1, còn cần điểm Toán ĐGNL và học bạ.':'Chưa có ĐGNL ĐHQG-HCM: nhánh 2.2 cho phép dùng điểm THPT để xác định thành phần năng lực theo hệ số 0,75.');
  else if(['UIT','HCMUS'].includes(major.universityId)&&methods.includes('dgnl'))notes.push('Có tổng điểm ĐGNL ĐHQG-HCM; thành phần quy đổi cần theo bảng của chính trường.');
  const extras=admissionExtrasSummary(scores.admissionProfile?.extras);
  if(extras.length)notes.push(`Hồ sơ bổ sung tự khai: ${extras.join('; ')}. Chưa quy đổi thành điểm cộng/ưu tiên; cần đối chiếu đúng phương thức, năm tuyển sinh, hiệu lực chứng chỉ và minh chứng của trường.`);
  return {criteria,notes,needs:criteria.needs};
}
