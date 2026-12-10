export const priorityAreas={unknown:'Chưa xác định',KV3:'KV3',KV2:'KV2','KV2-NT':'KV2-NT',KV1:'KV1'};
export const priorityGroups={unknown:'Chưa xác định',none:'Không thuộc diện ưu tiên',UT1:'Nhóm ưu tiên 1 (UT1)',UT2:'Nhóm ưu tiên 2 (UT2)'};
export const schoolPriorityLists={unknown:'Chưa xác định',none:'Không thuộc danh sách','vnu-hcm-149':'Danh sách 149 trường THPT của ĐHQG-HCM (tự khai)',other:'Danh sách khác'};
export const awardLevels={school:'Cấp trường',province:'Cấp tỉnh / thành phố',national:'Cấp quốc gia',international:'Quốc tế',other:'Khác'};
export const awardPrizes={first:'Giải nhất',second:'Giải nhì',third:'Giải ba',encouragement:'Khuyến khích',other:'Giải khác'};
export const certificateTypes={
  'ielts-academic':{label:'IELTS Academic',min:0,max:9,step:0.5},
  'ielts-general':{label:'IELTS General Training',min:0,max:9,step:0.5},
  'toefl-ibt-120':{label:'TOEFL iBT (thang 120)',min:0,max:120,step:1},
  'toefl-ibt-6':{label:'TOEFL iBT (thang 6)',min:1,max:6,step:0.5},
  'toeic-lr':{label:'TOEIC Listening & Reading',min:10,max:990,step:5},
  other:{label:'Chứng chỉ khác'},
};
export function emptyAdmissionExtras(){return {
  priority:{area:'unknown',group:'unknown',description:''},
  school:{name:'',province:'',code:'',priorityList:'unknown',listName:'',listYear:2026},
  certificates:[],awards:[],notes:'',
};}
export function normalizeAdmissionExtras(extras){
  const empty=emptyAdmissionExtras();
  return {...empty,...extras,priority:{...empty.priority,...extras?.priority},school:{...empty.school,...extras?.school},certificates:extras?.certificates||[],awards:extras?.awards||[]};
}
export function hasAdmissionExtras(extras){
  if(!extras)return false;
  const e=normalizeAdmissionExtras(extras);
  return e.priority.area!=='unknown'||e.priority.group!=='unknown'||Boolean(e.priority.description.trim()||e.school.name.trim()||e.school.province.trim()||e.school.code.trim()||e.school.listName.trim()||e.notes.trim())||e.school.priorityList!=='unknown'||e.certificates.length>0||e.awards.length>0;
}
export function admissionExtrasSummary(extras){
  if(!hasAdmissionExtras(extras))return [];
  const e=normalizeAdmissionExtras(extras),items=[];
  if(e.priority.area!=='unknown')items.push(`Khu vực ${e.priority.area}`);
  if(!['unknown','none'].includes(e.priority.group))items.push(e.priority.group);
  if(e.priority.description)items.push(e.priority.description);
  if(e.school.name)items.push(e.school.name);
  if(!['unknown','none'].includes(e.school.priorityList))items.push(`${e.school.priorityList==='vnu-hcm-149'?'Diện 149 trường THPT (tự khai)':e.school.listName||'Danh sách trường khác'} · ${e.school.listYear}`);
  for(const c of e.certificates)items.push(`${c.type==='other'?c.name:certificateTypes[c.type]?.label||c.type} ${c.score}`);
  for(const a of e.awards)items.push(`${awardPrizes[a.prize]||a.prize} ${a.subject} · ${awardLevels[a.level]||a.level} · ${a.year}`);
  if(e.notes)items.push('Có ghi chú xét tuyển');
  if(!items.length)items.push('Đã khai thông tin ưu tiên');
  return items;
}
