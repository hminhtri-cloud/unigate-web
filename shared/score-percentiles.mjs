import {fields} from './domain.mjs';

const round1=v=>Math.round(v*10)/10;

/**
 * Bảng bách phân vị tham khảo từ phổ điểm thi tốt nghiệp THPT quốc gia (Bộ GD&ĐT 2025–2026).
 * Mỗi điểm neo là [điểm thang 30, topPercent (% thí sinh đạt mức điểm này trở lên)].
 */
const THPT_CURVES={
  A00:[[30,0.01],[28.5,0.4],[28.0,1.0],[27.0,2.6],[26.2,5.0],[25.3,7.5],[24.5,10.0],[23.0,16.5],[21.4,25.0],[19.0,45.0],[17.0,65.0],[14.0,88.0],[0,100]],
  A01:[[30,0.01],[28.0,0.5],[27.5,1.0],[26.5,2.5],[25.5,5.0],[24.5,7.8],[23.8,10.0],[22.0,17.0],[20.1,25.0],[17.6,50.0],[15.5,70.0],[13.0,90.0],[0,100]],
  B00:[[30,0.01],[28.2,0.4],[27.5,1.0],[26.4,2.6],[25.2,5.0],[24.3,7.6],[23.5,10.0],[21.8,17.5],[20.1,25.0],[17.8,50.0],[15.8,70.0],[13.0,90.0],[0,100]],
  C00:[[30,0.01],[29.0,0.3],[28.5,1.0],[27.8,2.5],[27.0,5.0],[26.5,7.5],[26.0,10.0],[24.8,17.0],[23.6,25.0],[20.8,50.0],[18.5,72.0],[15.0,92.0],[0,100]],
  D01:[[30,0.01],[28.5,0.4],[28.0,1.0],[27.0,2.5],[26.0,5.0],[25.2,7.5],[24.5,10.0],[22.8,17.0],[21.2,25.0],[18.4,50.0],[16.0,72.0],[13.0,91.0],[0,100]],
  DEFAULT:[[30,0.01],[28.3,0.4],[27.8,1.0],[26.8,2.5],[25.6,5.0],[24.8,7.6],[24.0,10.0],[22.4,17.0],[20.8,25.0],[18.2,50.0],[16.0,72.0],[13.0,91.0],[0,100]],
};

/**
 * Bảng bách phân vị tham khảo Kỳ thi Đánh giá năng lực ĐHQG-HCM (thang 1200).
 */
const DGNL_CURVE=[
  [1200,0.01],[1100,0.1],[1025,1.0],[980,2.5],[940,5.0],[895,10.0],
  [850,16.0],[795,25.0],[730,37.0],[655,50.0],[580,68.0],[480,86.0],[0,100],
];

function interpolateTopPercent(curve,score){
  const val=Number(score);
  if(!Number.isFinite(val))return null;
  if(val>=curve[0][0])return curve[0][1];
  if(val<=curve[curve.length-1][0])return 100;
  for(let i=0;i<curve.length-1;i++){
    const [sHigh,pHigh]=curve[i];
    const [sLow,pLow]=curve[i+1];
    if(val<=sHigh&&val>=sLow){
      const ratio=(sHigh-val)/(sHigh-sLow||1);
      return pHigh+ratio*(pLow-pHigh);
    }
  }
  return 50;
}

function describePosition(topPercent){
  if(topPercent<=1)return {tier:'elite',badge:'Xuất sắc',summary:'Nhóm dẫn đầu cả nước, cạnh tranh mạnh các ngành điểm chuẩn cao nhất.'};
  if(topPercent<=5)return {tier:'elite',badge:'Rất cao',summary:'Lợi thế lớn khi xét tuyển các trường top đầu.'};
  if(topPercent<=15)return {tier:'strong',badge:'Cạnh tranh tốt',summary:'Phù hợp đa số trường công lập trọng điểm và nhóm ngành hot.'};
  if(topPercent<=35)return {tier:'good',badge:'Khá tốt',summary:'Nhiều lựa chọn tốt ở cả trường công lập và tư thục.'};
  if(topPercent<=65)return {tier:'average',badge:'Trung bình khá',summary:'Nên ưu tiên các trường vừa sức và dự phòng thêm phương án an toàn.'};
  return {tier:'developing',badge:'Cần cân nhắc kỹ',summary:'Nên mở rộng lựa chọn trường hoặc kết hợp thêm phương thức học bạ/ĐGNL.'};
}

export function estimateCombinationPercentile(code,score){
  if(!Number.isFinite(Number(score)))return null;
  const curve=THPT_CURVES[code]||THPT_CURVES.DEFAULT;
  const rawTop=interpolateTopPercent(curve,Number(score));
  const topPercent=rawTop<1?round1(Math.max(0.1,rawTop)):round1(Math.min(99.9,rawTop));
  const betterThanPercent=round1(Math.max(0.1,100-topPercent));
  const meta=describePosition(topPercent);
  return {
    code,
    score:Number(score),
    scale:30,
    topPercent,
    betterThanPercent,
    label:`Top ${topPercent.toLocaleString('vi-VN')}% cả nước`,
    ...meta,
  };
}

export function estimateDgnlPercentile(score){
  if(score==null||score===''||!Number.isFinite(Number(score)))return null;
  const rawTop=interpolateTopPercent(DGNL_CURVE,Number(score));
  const topPercent=rawTop<1?round1(Math.max(0.1,rawTop)):round1(Math.min(99.9,rawTop));
  const betterThanPercent=round1(Math.max(0.1,100-topPercent));
  const meta=describePosition(topPercent);
  return {
    code:'ĐGNL',
    score:Number(score),
    scale:1200,
    topPercent,
    betterThanPercent,
    label:`Top ${topPercent.toLocaleString('vi-VN')}% thí sinh ĐGNL`,
    ...meta,
  };
}

/**
 * Phân loại chính sách hỗ trợ học phí của Nhà nước theo quy định mới nhất:
 * - Sư phạm công lập: Miễn học phí + hỗ trợ 3,63 tr/tháng (NĐ 116/2020 & NĐ 60/2025)
 * - Miễn 100% học phí: Khối Công an/An ninh, chuyên ngành Mác–Lênin / Tư tưởng HCM (NĐ 238/2025, Điều 15)
 * - Giảm 70% học phí: Nghệ thuật truyền thống/đặc thù & ngành nặng nhọc, độc hại bậc Cao đẳng (NĐ 238/2025, Điều 16)
 * - STEM: Nhóm ngành Khoa học – Công nghệ – Kỹ thuật – Toán (ưu đãi vay vốn theo QĐ 29/2025/QĐ-TTg)
 */
export const POLICY_TAG_OPTIONS=[
  {id:'stem',label:'Ngành STEM',sub:'Vay ưu đãi QĐ 29/2025'},
  {id:'teacher-free',label:'Sư phạm · Miễn HP + 3,63tr/th',sub:'NĐ 116 & NĐ 60/2025'},
  {id:'exempt-100',label:'Miễn 100% học phí',sub:'NĐ 238/2025 (Đ.15) · Công an, Mác–Lênin'},
  {id:'reduce-70',label:'Giảm 70% học phí',sub:'NĐ 238/2025 (Đ.16) · Nghệ thuật, CĐ kỹ thuật'},
  {id:'separate-aptitude',label:'Xét tuyển riêng & Thi năng khiếu',sub:'Công an, Nghệ thuật, Vẽ, Mầm non, TDTT'},
];

export const POLICY_FILTER_OPTIONS=[
  {id:'all',label:'Tất cả ngành'},
  {id:'stem',label:'Chỉ ngành STEM'},
  {id:'tuition-support',label:'Miễn / Giảm học phí'},
  {id:'stem-or-support',label:'STEM + Miễn/Giảm HP'},
];

export const AREA_FILTER_CHIPS=[
  {id:'hanoi',label:'Hà Nội',provinces:['Hà Nội']},
  {id:'north',label:'Miền Bắc',provinces:['Hà Nội','TP. Hải Phòng','Thái Nguyên','Vĩnh Phúc','Thái Bình','Quảng Ninh','Bắc Ninh','Bắc Giang','Hải Dương','Hưng Yên','Nam Định','Ninh Bình','Phú Thọ','Sơn La','Tuyên Quang']},
  {id:'danang',label:'Đà Nẵng',provinces:['TP. Đà Nẵng']},
  {id:'hue',label:'Huế',provinces:['TP. Huế']},
  {id:'central',label:'Miền Trung – TN',provinces:['TP. Đà Nẵng','TP. Huế','Thanh Hóa','Nghệ An','Hà Tĩnh','Quảng Bình','Quảng Nam','Quảng Ngãi','Bình Định','Phú Yên','Khánh Hòa','Bình Thuận','Kon Tum','Lâm Đồng','Đắk Lắk']},
  {id:'hcm',label:'TP.HCM',provinces:['TP. Hồ Chí Minh']},
  {id:'cantho',label:'Cần Thơ',provinces:['TP. Cần Thơ']},
  {id:'south',label:'Miền Nam',provinces:['TP. Hồ Chí Minh','TP. Cần Thơ','Đồng Nai','Long An','Vĩnh Long','Đồng Tháp','An Giang','Hậu Giang','Kiên Giang','Cà Mau']},
  {id:'dongnai',label:'Đồng Nai',provinces:['Đồng Nai']},
  {id:'vinhlong',label:'Vĩnh Long',provinces:['Vĩnh Long']},
  {id:'dongthap',label:'Đồng Tháp',provinces:['Đồng Tháp']},
  {id:'angiang',label:'An Giang',provinces:['An Giang']},
  {id:'camau',label:'Cà Mau',provinces:['Cà Mau']},
];

export function getTuitionPolicyInfo(major,university=null){
  const name=major?.name||'';
  const code=major?.code||'';
  const isPublic=university?university.institutionType!=='private':true;
  const isStem=Boolean(fields[major?.field]?.stem);

  let tuitionSupport=null;
  if(isPublic&&(/^Sư phạm|^Giáo dục (mầm non|tiểu học|công dân|thể chất|đặc biệt|quốc phòng|chính trị)/i.test(name)||/^71402/.test(code))){
    tuitionSupport={
      id:'teacher-free',
      fullExempt:true,
      shortLabel:'Miễn HP + 3,63tr/th',
      detail:'Hỗ trợ 100% học phí & 3,63 tr/tháng sinh hoạt phí theo đặt hàng (NĐ 116 & NĐ 60/2025)',
    };
  }else if((['ANND','CSND','PPA','PSA','HCA','HVQTCAND','KTHTCAND','HVKTQS','HVQY','HVBP','HVPKKQ','HVHC','HVKHQS','HVCTQS','SQLQ1','SQLQ2','HVHQ','SQTT','SQKQ','SQCT','SQPB','SQCB','SQTTG','SQPH','SQDC','VHNTQD'].includes(major?.universityId)||(major?.universityId==='PCCC'&&!(major?.tuition?.value>0)))||/Mác\s*[-–]\s*Lênin|Tư tưởng Hồ Chí Minh|Xây dựng Đảng|Kinh tế chính trị/i.test(name)){
    tuitionSupport={
      id:'exempt-100',
      fullExempt:true,
      shortLabel:'Miễn 100% HP',
      detail:'Ngành thuộc diện miễn 100% học phí (Công an/Quân đội hoặc Lý luận chính trị Mác–Lênin) theo NĐ 238/2025 (Điều 15)',
    };
  }else if(isPublic&&/^Triết học$|^Chính trị học$/i.test(name)){
    tuitionSupport={
      id:'exempt-100',
      fullExempt:false,
      shortLabel:'Miễn HP (CN Mác–Lênin)',
      searchTerms:'Triết học Mác Lênin Tư tưởng Hồ Chí Minh miễn học phí nghị định 238',
      detail:'Miễn 100% học phí khi theo học chuyên ngành Triết học Mác–Lênin / Tư tưởng Hồ Chí Minh (NĐ 238/2025, Đ.15)',
    };
  }else if(/Múa|Kịch|Sân khấu|Âm nhạc|Thanh nhạc|Cải lương|Nhạc cụ|Tuồng|Chèo/i.test(name)){
    tuitionSupport={
      id:'reduce-70',
      fullExempt:false,
      shortLabel:'Giảm 70% HP',
      detail:'Nghệ thuật truyền thống / đặc thù — giảm 70% học phí theo NĐ 238/2025 (Điều 16)',
    };
  }else if(major?.educationLevel==='college'&&['51','52','54','58','62','64','85'].includes(major?.field)){
    tuitionSupport={
      id:'reduce-70-college',
      fullExempt:false,
      shortLabel:'Giảm 70% HP (CĐ)',
      detail:'Nhóm ngành kỹ thuật/nông-lâm-ngư bậc Cao đẳng thuộc diện xét giảm 70% HP (NĐ 238/2025)',
    };
  }

  return {
    isStem,
    isTuitionSupport:Boolean(tuitionSupport),
    tuitionSupport,
    stemLabel:isStem?'STEM':null,
  };
}

export function matchesPolicyFilter(major,university,policyFilter='all'){
  if(!policyFilter||policyFilter==='all')return true;
  const info=getTuitionPolicyInfo(major,university);
  if(Array.isArray(policyFilter)){
    if(!policyFilter.length)return true;
    return policyFilter.some(tag=>{
      if(tag==='stem')return info.isStem;
      if(tag==='tuition-support')return info.isTuitionSupport;
      if(tag==='teacher-free')return info.tuitionSupport?.id==='teacher-free';
      if(tag==='exempt-100')return info.tuitionSupport?.id==='exempt-100';
      if(tag==='reduce-70')return ['reduce-70','reduce-70-college'].includes(info.tuitionSupport?.id);
      return false;
    });
  }
  if(policyFilter==='stem')return info.isStem;
  if(policyFilter==='tuition-support')return info.isTuitionSupport;
  if(policyFilter==='stem-or-support')return info.isStem||info.isTuitionSupport;
  return true;
}

export function matchesMultiAreas(university,areas=[]){
  if(!Array.isArray(areas)||!areas.length)return true;
  const allowedProvinces=new Set(
    areas.flatMap(id=>AREA_FILTER_CHIPS.find(c=>c.id===id)?.provinces||[]),
  );
  return allowedProvinces.has(university?.province);
}
