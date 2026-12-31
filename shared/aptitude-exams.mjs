const round2=v=>Math.round(v*100)/100;

/**
 * Toàn bộ 6 nhóm kỳ thi năng khiếu & đánh giá riêng trong tuyển sinh ĐH/CĐ Việt Nam.
 */
export const APTITUDE_EXAMS=[
  {
    id:'drawing',
    label:'Vẽ Mỹ thuật / Hình họa',
    shortLabel:'Vẽ Mỹ thuật',
    scale:10,
    placeholder:'0–10',
    comboPrefixes:['V','H'],
    schools:['UAH','HCMUFA','HAU','MTCN','VNUFA','HUA','NUAE','HUCE','DUT','DAU','HUSC','CTU','BDU','VLU','HSU','MTU'],
    policyNote:'Khối V, H · Kiến trúc, Mỹ thuật, Thiết kế',
  },
  {
    id:'preschool',
    label:'Năng khiếu Mầm non',
    shortLabel:'NK Mầm non',
    scale:10,
    placeholder:'0–10',
    comboPrefixes:['M'],
    schools:['CTU','HCMUE','HNUE','HPU2','UED-DN','HUED','TNUE','QNU','TTN','SGU','NCEHCM','DTHU','AGU'],
    policyNote:'Khối M · Miễn HP + 3,63tr/th (NĐ 116)',
  },
  {
    id:'sports',
    label:'Năng khiếu Thể dục Thể thao',
    shortLabel:'NK TDTT',
    scale:10,
    placeholder:'0–10',
    comboPrefixes:['T'],
    schools:['UPES','USH','UPES1','HUPES','UPES-DN','HPU2','CTU','HCMUE','DTHU'],
    policyNote:'Khối T · GD Thể chất: Miễn HP + 3,63tr/th',
  },
  {
    id:'music',
    label:'Năng khiếu Âm nhạc / Thanh nhạc',
    shortLabel:'NK Âm nhạc',
    scale:10,
    placeholder:'0–10',
    comboPrefixes:['N'],
    schools:['HCMCONS','VNAM','HAM','VHNTQD','NUAE','CVN','SAIGONACT','VHU','BKC'],
    policyNote:'Khối N · Giảm 70% HP nghệ thuật truyền thống',
  },
  {
    id:'theatre',
    label:'Năng khiếu Sân khấu – Điện ảnh',
    shortLabel:'NK Sân khấu',
    scale:10,
    placeholder:'0–10',
    comboPrefixes:['S','R'],
    schools:['SKDA','SKDA-HN','CVN','SAIGONACT'],
    policyNote:'Khối S, R · Giảm 70% HP kịch hát / sân khấu',
  },
  {
    id:'police',
    label:'Bài thi Đánh giá Bộ Công an',
    shortLabel:'Thi Bộ Công an',
    scale:100,
    placeholder:'0–100',
    comboPrefixes:['CA'],
    schools:['ANND','CSND','PPA','PSA','PCCC','HCA','HVQTCAND','KTHTCAND'],
    policyNote:'CA1–CA4 · Miễn 100% HP (NĐ 238 Đ.15)',
  },
];

/**
 * Các tổ hợp môn mở rộng xuất hiện trong đề án tuyển sinh 2026 (bổ sung cho từ điển cơ bản).
 */
export const EXTENDED_ACADEMIC_COMBINATIONS={
  A09:['math','geography','economicsLaw'],
  A11:['math','chemistry','economicsLaw'],
  C14:['math','literature','economicsLaw'],
  C19:['literature','history','economicsLaw'],
  C20:['literature','geography','economicsLaw'],
  D16:['geography','chemistry','english'],
  D17:['geography','physics','english'],
  D18:['geography','biology','english'],
  D19:['math','geography','english'],
  D20:['math','geography','chinese'],
  D21:['math','geography','german'],
  D64:['literature','history','economicsLaw'],
  D66:['literature','economicsLaw','english'],
  X79:['literature','informatics','english'],
  X80:['literature','technology','english'],
};

/**
 * Tổ hợp có môn năng khiếu (thang 30).
 * Mỗi phần tử có thể là tên môn THPT hoặc 'apt:<examId>' (có thể nhân hệ số 2 bằng cách lặp 2 lần).
 */
export const APTITUDE_COMBINATIONS={
  // Khối V & H (Vẽ Mỹ thuật)
  V00:['math','physics','apt:drawing'],
  V01:['math','literature','apt:drawing'],
  V02:['math','english','apt:drawing'],
  V03:['math','chemistry','apt:drawing'],
  V04:['literature','physics','apt:drawing'],
  V05:['literature','physics','apt:drawing'],
  V06:['math','geography','apt:drawing'],
  V07:['math','german','apt:drawing'],
  V08:['math','russian','apt:drawing'],
  V10:['math','french','apt:drawing'],
  H00:['literature','apt:drawing','apt:drawing'],
  H01:['math','literature','apt:drawing'],
  H02:['math','english','apt:drawing'],
  H06:['literature','english','apt:drawing'],
  // Khối M (Năng khiếu Sư phạm Mầm non)
  M00:['literature','math','apt:preschool'],
  M01:['literature','history','apt:preschool'],
  M05:['literature','history','apt:preschool'],
  M06:['literature','geography','apt:preschool'],
  M11:['literature','economicsLaw','apt:preschool'],
  // Khối T (Năng khiếu Thể dục Thể thao)
  T00:['math','biology','apt:sports'],
  T01:['math','literature','apt:sports'],
  T06:['math','geography','apt:sports'],
  T10:['math','english','apt:sports'],
  // Khối N & S (Âm nhạc & Sân khấu)
  N00:['literature','apt:music','apt:music'],
  S00:['literature','apt:theatre','apt:theatre'],
};

export function normalizeAptitudeScores(raw={}){
  const out={};
  for(const exam of APTITUDE_EXAMS){
    const val=raw?.[exam.id];
    if(val!==''&&val!=null&&Number.isFinite(Number(val))){
      const n=Number(val);
      if(n>=0&&n<=exam.scale)out[exam.id]=round2(n);
    }
  }
  return out;
}

export function buildExtendedCombinations(subjectsMap={},aptitudeScores={}){
  const subs=subjectsMap||{};
  const apt=normalizeAptitudeScores(aptitudeScores);
  const extraAcademic=[];
  const aptitudeCombos=[];

  for(const [code,keys] of Object.entries(EXTENDED_ACADEMIC_COMBINATIONS)){
    if(keys.every(k=>typeof subs[k]==='number'&&Number.isFinite(subs[k]))){
      extraAcademic.push({
        code,
        subjects:keys,
        total:round2(keys.reduce((s,k)=>s+subs[k],0)),
        isExtended:true,
      });
    }
  }

  for(const [code,keys] of Object.entries(APTITUDE_COMBINATIONS)){
    let ok=true;
    let total=0;
    let examId=null;
    for(const k of keys){
      if(k.startsWith('apt:')){
        examId=k.slice(4);
        if(!Number.isFinite(apt[examId])){ok=false;break;}
        total+=apt[examId];
      }else{
        if(typeof subs[k]!=='number'||!Number.isFinite(subs[k])){ok=false;break;}
        total+=subs[k];
      }
    }
    if(ok){
      aptitudeCombos.push({
        code,
        subjects:keys,
        total:round2(total),
        isAptitude:true,
        aptitudeExamId:examId,
      });
    }
  }

  return {
    extraAcademic:extraAcademic.sort((a,b)=>b.total-a.total||a.code.localeCompare(b.code)),
    aptitudeCombos:aptitudeCombos.sort((a,b)=>b.total-a.total||a.code.localeCompare(b.code)),
  };
}

/**
 * Tính điểm cho các ngành có công thức THPT riêng không dùng mã tổ hợp chuẩn
 * (ví dụ Cao đẳng Kỹ thuật Cao Thắng: Toán × 2 + 2 môn trong Lý/Hóa/Văn/Anh/Tin/Công nghệ).
 */
export function computeWeightedExpressionScore(record,subjectsMap={}){
  const expr=record?.combinationExpression||'';
  if(!expr)return null;
  if(/Toán\s*\(hệ số 2\)/i.test(expr)){
    const math=subjectsMap.math;
    if(typeof math!=='number'||!Number.isFinite(math))return null;
    const pool=['physics','chemistry','literature','english','informatics','technology']
      .map(k=>subjectsMap[k])
      .filter(v=>typeof v==='number'&&Number.isFinite(v))
      .sort((a,b)=>b-a);
    if(pool.length<2)return null;
    const raw40=round2(math*2+pool[0]+pool[1]);
    if(record.scale===40){
      return {score:raw40,scale:40,comboCode:'Toán×2 (/40)',methodName:'THPT hệ số 2'};
    }
    if(record.scale===30){
      return {score:round2((raw40/40)*30),scale:30,comboCode:'Toán×2 (/30)',methodName:'THPT quy đổi (Toán×2)'};
    }
  }
  return null;
}

/**
 * Xác định hình thức xét tuyển riêng / năng khiếu cho ngành chưa có điểm chuẩn THPT khớp trực tiếp.
 */
export function classifySeparateAdmissionRoute(major,university=null,aptitudeScores={}){
  const apt=normalizeAptitudeScores(aptitudeScores);
  const name=major?.name||'';
  const uid=major?.universityId||university?.id||'';
  const allCombos=[
    ...(major?.combinations||[]),
    ...(major?.admissionScores||[]).flatMap(s=>s.combinations||[]),
  ];

  let examId=null;
  let routeLabel='Xét tuyển theo đề án trường';

  if(['ANND','CSND','PPA','PSA','HCA','HVQTCAND','KTHTCAND'].includes(uid)||(uid==='PCCC'&&!(major?.tuition?.value>0))||/Nghiệp vụ an ninh|Nghiệp vụ cảnh sát|Điều tra hình sự|Kỹ thuật.*Hậu cần.*Công an|Công an/i.test(name)){
    examId='police';
    routeLabel='Thi đánh giá Bộ Công an (CA1–CA4)';
  }else if(['HCMCONS','VNAM','HAM'].includes(uid)||/Thanh nhạc|Âm nhạc|Nhạc cụ/i.test(name)||allCombos.some(c=>/^N/i.test(c))){
    examId='music';
    routeLabel='Thi năng khiếu Âm nhạc (Khối N)';
  }else if(['SKDA','SKDA-HN'].includes(uid)||/Sân khấu|Điện ảnh|Diễn viên|Đạo diễn|Kịch|Múa|Cải lương/i.test(name)||allCombos.some(c=>/^[SR]/i.test(c))){
    examId='theatre';
    routeLabel='Thi năng khiếu Sân khấu – Điện ảnh (Khối S)';
  }else if(['HCMUFA','MTCN','VNUFA','HUA'].includes(uid)||/Mỹ thuật|Hội họa|Điêu khắc|Kiến trúc/i.test(name)||allCombos.some(c=>/^[VH]/i.test(c))){
    examId='drawing';
    routeLabel='Thi năng khiếu Vẽ Mỹ thuật (Khối V/H)';
  }else if(['UPES','USH','UPES1','HUPES','UPES-DN'].includes(uid)||/Thể dục|Thể thao|Huấn luyện/i.test(name)||allCombos.some(c=>/^T/i.test(c))){
    examId='sports';
    routeLabel='Thi năng khiếu TDTT (Khối T)';
  }else if(uid==='NCEHCM'||/Mầm non/i.test(name)||allCombos.some(c=>/^M/i.test(c))){
    examId='preschool';
    routeLabel='Thi năng khiếu Mầm non (Khối M)';
  }else if((major?.admissionScores||[]).some(s=>s.combinationExpression)){
    routeLabel='Xét THPT công thức riêng (Toán×2 + 2 môn)';
  }else if(major?.educationLevel==='college'||university?.educationLevel==='college'){
    routeLabel='Xét học bạ / Tốt nghiệp THPT (Cao đẳng)';
  }else if((major?.admissionScores||[]).some(s=>s.method==='composite'||s.method==='combined')){
    routeLabel='Xét tuyển tổng hợp / kết hợp (cần Học bạ + ĐGNL)';
  }else if((major?.admissionScores||[]).some(s=>s.method==='transcript')){
    routeLabel='Xét học bạ THPT';
  }

  return {
    examId,
    routeLabel,
    studentAptitudeScore:examId&&Number.isFinite(apt[examId])?apt[examId]:null,
    examMeta:examId?APTITUDE_EXAMS.find(e=>e.id===examId)||null:null,
  };
}

/**
 * Xác định ngành thực sự xét tuyển riêng / thi năng khiếu (không phải ngành THPT thông thường bị trượt tổ hợp).
 */
export function isSeparateOrAptitudeProgram(major,university=null){
  if(!major)return false;
  const route=classifySeparateAdmissionRoute(major,university);
  if(!route.examId)return false;
  const scores=major.admissionScores||[];
  const allCombos=[...(major.combinations||[]),...scores.flatMap(s=>s.combinations||[])];
  const hasAcademicRoute=scores.some(s=>['thpt','thpt-equivalent','dgnl','composite'].includes(s.method))
    &&(!allCombos.length||allCombos.some(c=>/^[ABCDX]/i.test(c)));
  return !hasAcademicRoute;
}

/**
 * Kiểm tra xem 1 ngành (major) có yêu cầu hoặc có tổ hợp thi năng khiếu (V/H/M/T/N/S/R) hay không.
 * Dùng để gắn nhãn nhỏ "Thi NK" ở Bước 2 (Chọn ngành) mà không tách thành nhóm ngành riêng.
 */
export function majorHasAptitudeExam(major){
  if(!major)return false;
  const uid=major.universityId||'';
  if(['HCMCONS','VNAM','HAM','SKDA','SKDA-HN','HCMUFA','MTCN','VNUFA','HUA','UPES','USH','UPES1','HUPES','UPES-DN','NCEHCM'].includes(uid))return true;
  const name=major.name||'';
  if(/Thanh nhạc|Âm nhạc|Nhạc cụ|Piano|Sân khấu|Điện ảnh|Diễn viên|Đạo diễn|Kịch|Múa|Cải lương|Hội họa|Điêu khắc|Mỹ thuật|Giáo dục mầm non|Giáo dục thể chất|Huấn luyện thể thao|Kiến trúc|Quy hoạch vùng|Thiết kế (đồ họa|thời trang|nội thất|mỹ thuật)/i.test(name)){
    return true;
  }
  if((major.admissionScores||[]).some(s=>s.method==='aptitude-thpt'||s.method==='aptitude-transcript')){
    return true;
  }
  const combos=[
    ...(major.combinations||[]),
    ...(major.admissionScores||[]).flatMap(s=>s.combinations||[]),
  ];
  return combos.length>0&&combos.every(c=>/^[VHMTNSR]/i.test(c));
}

/**
 * Tự tính điều kiện xét tuyển Cao đẳng (theo Quy chế GDNN: tốt nghiệp THPT / học bạ ≥ 15,0/30, không môn liệt ≤ 1,0)
 * cho các ngành Cao đẳng không thi năng khiếu và không có điểm chuẩn cạnh tranh riêng.
 */
export function evaluateCollegeGraduationEligibility(major,university,effectiveScores,gpa30=null,{allowTranscript=false}={}){
  const isCollege=major?.educationLevel==='college'||university?.educationLevel==='college';
  if(!isCollege)return null;
  if((major?.admissionScores||[]).length>0)return null;
  const route=classifySeparateAdmissionRoute(major,university);
  if(route.examId)return null; // Ngành Cao đẳng có thi năng khiếu (NCEHCM, CVN/SAIGONACT/BKC nghệ thuật)

  const subs=effectiveScores?.subjects||{};
  const subVals=Object.values(subs).filter(v=>typeof v==='number'&&Number.isFinite(v));
  const hasFailingSubject=subVals.some(v=>v<=1.0);
  const bestCombo=(effectiveScores?.combinations||[]).reduce((a,b)=>!a||b.total>a.total?b:a,null);
  const avg4x3=subVals.length?round2((subVals.reduce((s,v)=>s+v,0)/subVals.length)*3):null;
  const thpt30=bestCombo?.total??avg4x3;
  const hb30=allowTranscript&&gpa30!=null&&Number.isFinite(Number(gpa30))?round2(Number(gpa30)):null;

  if(thpt30==null&&hb30==null)return null;

  const useHb=hb30!=null&&(thpt30==null||allowTranscript);
  const studentScore=round2(useHb?hb30:thpt30);
  const threshold=15.0;
  const eligible=!hasFailingSubject&&studentScore>=threshold;

  return {
    eligible,
    hasFailingSubject,
    studentScore,
    threshold,
    diff:round2(studentScore-threshold),
    comboCode:useHb?'Học bạ CĐ':'TN THPT · CĐ',
    methodName:useHb?'Xét học bạ Cao đẳng':'Xét tốt nghiệp THPT (Cao đẳng)',
  };
}


