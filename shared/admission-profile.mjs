import {combinationScores,combinations,admissionMethodLabel} from './domain.mjs';

export const otherExams={
  vsat:{label:'V-SAT (tổng 3 môn)',method:'vsat',scale:450},
  hsca:{label:'H-SCA (ĐGNL ĐH Sư phạm TP.HCM)',method:'dgnl-special-hcmue',scale:30},
  hsa:{label:'ĐGNL ĐHQG Hà Nội (HSA)',method:'dgnl-hn',scale:150},
  tsa:{label:'Đánh giá tư duy Bách khoa Hà Nội (TSA)',method:'tsa',scale:100},
  sat:{label:'SAT',method:'sat',scale:1600},
};
export const exclusiveSubjectGroups=[['english','russian','french','chinese','german','japanese','korean'],['technology','agriculture']];
export function conflictsWithExamSubjects(key,selected) {
  return !selected.includes(key)&&exclusiveSubjectGroups.some(group=>group.includes(key)&&group.some(subject=>selected.includes(subject)));
}

export function profileCombinations(scores) {
  const selected=scores.admissionProfile?.examSubjects||[];
  const values=Object.fromEntries(selected.filter(key=>Object.hasOwn(scores.subjects||{},key)).map(key=>[key,scores.subjects[key]]));
  return combinationScores(values);
}
export function availableStudentMethods(scores) {
  const methods=[];
  if(scores.admissionProfile?.examSubjects?.length===4&&profileCombinations(scores).length)methods.push('thpt');
  if(Number.isFinite(scores.dgnl))methods.push('dgnl');
  for(const [key,exam] of Object.entries(otherExams))if(Number.isFinite(scores.admissionProfile?.otherScores?.[key]))methods.push(exam.method);
  return methods;
}
export function admissionProfileReady(scores) {
  return !!scores.admissionProfile?.confirmed&&availableStudentMethods(scores).length>0;
}

// Only explicit, current programme/method evidence can establish a match.
// A converted /30 or a composite cutoff does not identify its underlying routes.
// Missing evidence is kept distinct from a confirmed incompatible route.
export function matchAdmissionProfile(major,scores) {
  const methods=availableStudentMethods(scores),studentCombos=profileCombinations(scores);
  const routes=[];
  for(const route of major.admissionMethods||[]){
    if((route.year??major.admissionYear)!==2026||!route.source)continue;
    routes.push({...route,origin:'method'});
  }
  for(const score of major.admissionScores||[]){
    if(score.year!==2026||!score.source||score.scoreType==='floor')continue;
    // Do not use generic programme-level combinations to attribute them to a
    // particular score method, and never reinterpret equivalent/composite scores.
    routes.push({...score,origin:'score'});
  }
  const matches=[],unknown=[],pending=[];
  let incompatible=false;
  for(const route of routes){
    if(!['thpt','thpt-weighted','dgnl','dgnl-hn','tsa','sat','vsat','dgnl-special-hcmue'].includes(route.method)){
      unknown.push(route.method);continue;
    }
    const studentMethod=route.method==='thpt-weighted'?'thpt':route.method;
    if(!methods.includes(studentMethod)){incompatible=true;continue;}
    if(studentMethod==='thpt'){
      const codes=route.combinations||[];
      if(!codes.length){
        unknown.push(route.method);
        pending.push({method:route.method,label:admissionMethodLabel[route.method],source:route.source,reason:'missing-combinations'});
        continue;
      }
      const shared=studentCombos.filter(combo=>codes.includes(combo.code));
      if(!shared.length){
        // Codes not in our dictionary (e.g. aptitude) cannot be declared a
        // definitive mismatch just from four academic-subject marks.
        if(codes.some(code=>!combinations[code]))unknown.push(route.method);
        else incompatible=true;
        continue;
      }
      matches.push({method:route.method,label:admissionMethodLabel[route.method],combinations:shared,source:route.combinationSource||route.source});
    }else{
      // A raw DGNL/HSA/TSA/SAT score is specific to its exam; never interconvert.
      matches.push({method:route.method,label:admissionMethodLabel[route.method],combinations:[],source:route.source});
    }
  }
  const unique=[...new Map(matches.map(m=>[`${m.method}|${m.combinations.map(c=>c.code).sort().join(',')}`,m])).values()];
  // An unannotated cutoff must not override an explicit combination list for
  // the same method, including a list that establishes an incompatibility.
  const pendingCombinations=[...new Map(pending.filter(route=>!routes.some(other=>other.method===route.method&&other.combinations?.length)).map(route=>[route.method,route])).values()];
  return {status:unique.length?'matched':unknown.length||!routes.length?'unknown':incompatible?'not-matched':'unknown',matches:unique,pendingCombinations};
}

export function studentProfileSummary(scores) {
  const combos=profileCombinations(scores).map(c=>c.code).join(', ');
  return availableStudentMethods(scores).map(method=>method==='thpt'?`THPT: ${combos}`:admissionMethodLabel[method]).join(' · ');
}

// Discovery must distinguish missing evidence from a confirmed incompatibility.
// Explicit method/combination filters narrow confirmed matches; unresolved
// programmes remain a separate review list, never an inferred THPT/DGNL match.
export function admissionProgramGroups(programs,{method='',combinations:codes=[]}={}){
  const matched=programs.filter(m=>m.admissionMatch.status==='matched'
    &&(!method||m.admissionMatch.matches.some(r=>r.method===method))
    &&(!codes.length||m.admissionMatch.matches.some(r=>(!method||r.method===method)&&r.combinations.some(c=>codes.includes(c.code)))));
  const pendingCombinations=programs.filter(m=>!matched.includes(m)&&m.admissionMatch.pendingCombinations.some(r=>!method||r.method===method));
  const pendingConditions=programs.filter(m=>m.admissionMatch.status==='unknown'&&!matched.includes(m)&&!pendingCombinations.includes(m)
    // A THPT route with missing combinations has its own review group. Do not
    // relabel it as an unknown method when a different exam filter excludes it.
    &&!m.admissionMatch.pendingCombinations.length);
  return {matched,pendingCombinations,pendingConditions};
}

export function admissionReviewInfo(major){
  const routes=[...(major.admissionMethods||[]),...(major.admissionScores||[])].filter(r=>(r.year??major.admissionYear)===2026&&r.source&&r.scoreType!=='floor');
  const combined=routes.some(r=>['composite','combined','combined-vact','thpt-equivalent'].includes(r.method));
  return {
    note:combined?'Trường công bố phương thức tổng hợp/kết hợp hoặc điểm quy đổi. UniGate chưa đối chiếu đủ công thức, thành phần điểm và điều kiện để kết luận khớp hồ sơ của bạn.':'UniGate chưa có đủ dữ liệu phương thức, tổ hợp hoặc điều kiện của chương trình để xác nhận khớp hồ sơ của bạn.',
    sources:[...new Set(routes.map(r=>r.source).concat(routes.length?[]:major.source?.url?[major.source.url]:[]))],
  };
}
