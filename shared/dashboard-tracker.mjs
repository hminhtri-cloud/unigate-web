export const ADMISSION_SEASON_YEAR=2027;

export const MILESTONE_CATEGORIES={
  exam:'Kỳ thi',
  registration:'Đăng ký',
  result:'Kết quả',
  personal:'Mốc riêng',
};

export const DEFAULT_MILESTONES=[
  {
    id:'vact-1',
    title:'Thi ĐGNL ĐHQG-HCM · Đợt 1',
    shortLabel:'ĐGNL Đợt 1',
    date:'2027-03-28',
    time:'07:30',
    category:'exam',
    tentative:true,
    note:'Dự kiến cuối tháng 3; thường mở đăng ký vào đầu năm. Theo dõi cổng thinangluc.vnuhcm.edu.vn.',
  },
  {
    id:'thpt-register',
    title:'Đăng ký dự thi Tốt nghiệp THPT',
    shortLabel:'ĐK dự thi THPT',
    date:'2027-04-21',
    time:'08:00',
    category:'registration',
    tentative:true,
    note:'Kiểm tra kỹ 2 môn tự chọn, khu vực ưu tiên, đối tượng ưu tiên và thông tin cá nhân.',
  },
  {
    id:'vact-2',
    title:'Thi ĐGNL ĐHQG-HCM · Đợt 2',
    shortLabel:'ĐGNL Đợt 2',
    date:'2027-05-30',
    time:'07:30',
    category:'exam',
    tentative:true,
    note:'Cơ hội cải thiện điểm ĐGNL trước khi mở cổng đăng ký nguyện vọng chung.',
  },
  {
    id:'thpt-exam',
    title:'Kỳ thi Tốt nghiệp THPT 2027',
    shortLabel:'Thi THPT 2027',
    date:'2027-06-11',
    time:'07:30',
    category:'exam',
    tentative:true,
    featured:true,
    note:'Kỳ thi quan trọng nhất năm học. Giữ nhịp ôn ổn định và ngủ đủ giấc tuần cuối.',
  },
  {
    id:'wish-register',
    title:'Đăng ký & điều chỉnh nguyện vọng',
    shortLabel:'Đăng ký NV',
    date:'2027-07-16',
    time:'08:00',
    category:'registration',
    tentative:true,
    note:'Mở cổng Hệ thống tuyển sinh Bộ GD&ĐT; sắp xếp nguyện vọng yêu thích nhất lên trên cùng.',
  },
  {
    id:'admission-result',
    title:'Công bố điểm chuẩn & Xác nhận nhập học',
    shortLabel:'Điểm chuẩn',
    date:'2027-08-22',
    time:'17:00',
    category:'result',
    tentative:true,
    note:'Tra cứu kết quả trúng tuyển đợt 1 và xác nhận nhập học trực tuyến đúng hạn.',
  },
];

export const STUDY_TIPS=[
  'Xếp nguyện vọng bạn thích nhất ở số 1: hệ thống xét từ trên xuống và dừng lại ở nguyện vọng trúng tuyển đầu tiên.',
  'Đừng chỉ giữ 1 nhóm nguyện vọng — hãy có ít nhất 2 lựa chọn an toàn thấp hơn mức điểm dự kiến 1–2 điểm.',
  'Mỗi ngày ôn chắc 1 chuyên đề nhỏ vẫn hiệu quả hơn thức trắng đêm trước kỳ thi.',
  'Nếu dự thi ĐGNL ĐHQG-HCM, luyện đọc hiểu và tư duy định lượng sớm sẽ giúp tăng tốc rõ rệt khi vào phòng thi.',
  'Kiểm tra kỹ mã ngành và tổ hợp của từng trường: cùng tên ngành nhưng chương trình chuẩn và tiếng Anh có thể khác mã xét tuyển.',
  'Lưu lại chứng chỉ ngoại ngữ và giải học sinh giỏi trong mục Điểm & phương thức để tiện đối chiếu khi lọc trường.',
  'Chia nhỏ mục tiêu theo tuần giúp não bớt ngợp và dễ giữ phong độ đều suốt mùa ôn thi.',
  'So sánh tối đa 3 ngành tương đồng về học phí, thời lượng đào tạo và tổ hợp trước khi chốt thứ tự nguyện vọng.',
  'Ngủ đủ 7–8 tiếng giúp não củng cố trí nhớ dài hạn tốt hơn nhiều so với cố học thêm 2 tiếng lúc quá mệt.',
  'Đặt lịch nhắc trước hạn đăng ký nguyện vọng 3 ngày để tránh nghẽn mạng vào giờ chót.',
];

const ISO_DATE_RE=/^\d{4}-\d{2}-\d{2}$/;
const TIME_RE=/^\d{2}:\d{2}$/;

export function isValidIsoDate(value){
  if(typeof value!=='string'||!ISO_DATE_RE.test(value))return false;
  const [y,m,d]=value.split('-').map(Number);
  const dt=new Date(y,m-1,d);
  return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d;
}

export function formatDateVi(isoDate){
  if(!isValidIsoDate(isoDate))return isoDate||'';
  const [y,m,d]=isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export function toLocalIsoDate(date=new Date()){
  const y=date.getFullYear();
  const m=String(date.getMonth()+1).padStart(2,'0');
  const d=String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDateTime(isoDate,time='07:30'){
  if(!isValidIsoDate(isoDate))return null;
  const [y,m,d]=isoDate.split('-').map(Number);
  const safeTime=typeof time==='string'&&TIME_RE.test(time)?time:'07:30';
  const [hh,mm]=safeTime.split(':').map(Number);
  return new Date(y,m-1,d,hh,mm,0,0);
}

export function getCountdownParts(isoDate,time='07:30',now=new Date()){
  const target=parseLocalDateTime(isoDate,time);
  if(!target)return {status:'invalid',totalMs:0,days:0,hours:0,minutes:0,seconds:0,daysCalendar:0};
  const todayIso=toLocalIsoDate(now);
  const todayStart=parseLocalDateTime(todayIso,'00:00');
  const targetDayStart=parseLocalDateTime(isoDate,'00:00');
  const daysCalendar=Math.round((targetDayStart.getTime()-todayStart.getTime())/86400000);
  const diffMs=target.getTime()-now.getTime();

  if(daysCalendar===0){
    const safeDiff=Math.max(0,diffMs);
    return {
      status:'today',
      totalMs:safeDiff,
      days:0,
      hours:Math.floor(safeDiff/3600000),
      minutes:Math.floor((safeDiff%3600000)/60000),
      seconds:Math.floor((safeDiff%60000)/1000),
      daysCalendar:0,
    };
  }
  if(daysCalendar<0){
    return {
      status:'passed',
      totalMs:diffMs,
      days:Math.abs(daysCalendar),
      hours:0,
      minutes:0,
      seconds:0,
      daysCalendar,
    };
  }
  const safeDiff=Math.max(0,diffMs);
  const days=Math.floor(safeDiff/86400000);
  const hours=Math.floor((safeDiff%86400000)/3600000);
  const minutes=Math.floor((safeDiff%3600000)/60000);
  const seconds=Math.floor((safeDiff%60000)/1000);
  return {status:'upcoming',totalMs:safeDiff,days,hours,minutes,seconds,daysCalendar};
}

export function normalizeMilestones(saved){
  const byId=new Map(Array.isArray(saved)?saved.filter(item=>item&&typeof item.id==='string').map(item=>[item.id,item]):[]);
  const defaults=DEFAULT_MILESTONES.map(base=>{
    const override=byId.get(base.id);
    const date=override&&isValidIsoDate(override.date)?override.date:base.date;
    const edited=date!==base.date;
    return {...base,date,edited,custom:false};
  });
  const defaultIds=new Set(DEFAULT_MILESTONES.map(item=>item.id));
  const custom=(Array.isArray(saved)?saved:[])
    .filter(item=>item&&item.custom&&typeof item.id==='string'&&!defaultIds.has(item.id)&&typeof item.title==='string'&&item.title.trim()&&isValidIsoDate(item.date))
    .slice(0,12)
    .map(item=>({
      id:item.id,
      title:item.title.trim().slice(0,80),
      shortLabel:(item.shortLabel||item.title).trim().slice(0,26),
      date:item.date,
      time:typeof item.time==='string'&&TIME_RE.test(item.time)?item.time:'07:30',
      category:MILESTONE_CATEGORIES[item.category]?item.category:'personal',
      tentative:false,
      edited:false,
      custom:true,
      note:typeof item.note==='string'?item.note.trim().slice(0,180):'',
    }));
  return [...defaults,...custom].sort((a,b)=>a.date.localeCompare(b.date)||a.title.localeCompare(b.title,'vi'));
}

export function pickActiveMilestoneId(milestones,preferredId,now=new Date()){
  if(!milestones.length)return '';
  if(preferredId&&milestones.some(item=>item.id===preferredId))return preferredId;
  const upcoming=milestones.filter(item=>getCountdownParts(item.date,item.time,now).status!=='passed');
  const featured=upcoming.find(item=>item.featured);
  if(featured)return featured.id;
  if(upcoming.length)return upcoming[0].id;
  return milestones[milestones.length-1].id;
}

export function getDailyTipIndex(now=new Date()){
  const startOfYear=new Date(now.getFullYear(),0,0);
  const dayOfYear=Math.floor((now.getTime()-startOfYear.getTime())/86400000);
  return Math.abs(dayOfYear)%STUDY_TIPS.length;
}
