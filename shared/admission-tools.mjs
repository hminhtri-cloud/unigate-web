import {comparableAnnualTuition,fields} from './domain.mjs';
import {estimatedAnnualTuition} from './programme-facts.mjs';
import {reviewedAdmissionCriteria} from './admission-criteria.mjs';
import {criteriaSources} from '../data/admission-criteria-2026.mjs';

export const PRIORITY_AREA_POINTS={
  KV1:{label:'Khu vực 1 (KV1)',points:0.75},
  'KV2-NT':{label:'Khu vực 2 nông thôn (KV2-NT)',points:0.5},
  KV2:{label:'Khu vực 2 (KV2)',points:0.25},
  KV3:{label:'Khu vực 3 (KV3)',points:0},
};

export const PRIORITY_GROUP_POINTS={
  none:{label:'Không thuộc diện đối tượng ưu tiên',points:0},
  UT2:{label:'Nhóm ưu tiên 2 (Đối tượng 05–07)',points:1.0},
  UT1:{label:'Nhóm ưu tiên 1 (Đối tượng 01–04)',points:2.0},
};

const clamp=(value,min,max)=>Math.min(max,Math.max(min,Number.isFinite(Number(value))?Number(value):min));
const round2=value=>Math.round(value*100)/100;

/**
 * Tính điểm xét tốt nghiệp THPT theo Chương trình GDPT 2018 (Thông tư 24/2024/TT-BGDĐT).
 */
export function calculateGraduationScore({examScores=[],gpa10=0,gpa11=0,gpa12=0,bonus=0,priority=0}){
  const cleanExams=examScores.slice(0,4).map(v=>clamp(v,0,10));
  const examSum=cleanExams.reduce((acc,v)=>acc+v,0);
  const g10=clamp(gpa10,0,10),g11=clamp(gpa11,0,10),g12=clamp(gpa12,0,10);
  const weightedGpa=(g10*1+g11*2+g12*3)/6;
  const safeBonus=clamp(bonus,0,4);
  const safePriority=clamp(priority,0,1);
  const examPart=(examSum+safeBonus)/4;
  const total=round2((examPart+weightedGpa)/2+safePriority);
  const hasFailingSubject=cleanExams.length===4&&cleanExams.some(score=>score<=1.0);
  const passed=cleanExams.length===4&&!hasFailingSubject&&total>=5.0;
  return {
    examSum:round2(examSum),
    examAverage:round2(examPart),
    weightedGpa:round2(weightedGpa),
    bonus:round2(safeBonus),
    priority:round2(safePriority),
    total,
    hasFailingSubject,
    passed,
  };
}

/**
 * Ước tính điểm cộng tham khảo từ chứng chỉ ngoại ngữ và giải thưởng đã khai trong hồ sơ.
 * Mức quy đổi mang tính tham khảo chung (tối đa 3,0/30 theo quy chế); từng trường có bảng quy đổi riêng.
 */
export function estimateBonusPointsFromExtras(extras){
  const items=[];
  let certMax=0;
  for(const c of extras?.certificates||[]){
    const val=Number(c.score);
    let pts=0;
    if((c.type==='ielts-academic'||c.type==='ielts-general')&&Number.isFinite(val)){
      if(val>=7.5)pts=1.5;
      else if(val>=6.5)pts=1.0;
      else if(val>=5.5)pts=0.5;
    }else if(c.type==='toefl-ibt-120'&&Number.isFinite(val)){
      if(val>=95)pts=1.5;
      else if(val>=79)pts=1.0;
      else if(val>=60)pts=0.5;
    }else if(c.type==='toeic-lr'&&Number.isFinite(val)){
      if(val>=850)pts=1.0;
      else if(val>=700)pts=0.5;
    }
    if(pts>0){
      items.push({kind:'certificate',label:`${c.type==='other'?c.name:c.type.toUpperCase()} ${c.score}`,points:pts});
      if(pts>certMax)certMax=pts;
    }
  }
  let awardMax=0;
  for(const a of extras?.awards||[]){
    let pts=0;
    if(a.level==='international'||a.level==='national'){
      pts=a.prize==='encouragement'?1.5:2.0;
    }else if(a.level==='province'){
      pts=['first','second'].includes(a.prize)?1.0:0.5;
    }
    if(pts>0){
      items.push({kind:'award',label:`Giải HSG ${a.subject||''}`.trim(),points:pts});
      if(pts>awardMax)awardMax=pts;
    }
  }
  const total=round2(Math.min(3.0,certMax+awardMax));
  return {certBonus:round2(certMax),awardBonus:round2(awardMax),total,items};
}

/**
 * Công thức giảm dần điểm ưu tiên từ 22,5 điểm trở lên (thang 30) theo Quy chế tuyển sinh của Bộ GD&ĐT.
 * Hỗ trợ cộng thêm điểm thưởng chứng chỉ/giải thưởng (tham khảo, tối đa 3,0/30).
 */
export function calculatePriorityBonus({rawTotal=0,area='KV3',group='none',bonusPoints=0}){
  const total=clamp(rawTotal,0,30);
  const areaPoints=PRIORITY_AREA_POINTS[area]?.points??0;
  const groupPoints=PRIORITY_GROUP_POINTS[group]?.points??0;
  const basePriority=round2(areaPoints+groupPoints);
  const reduced=total>=22.5&&basePriority>0;
  const actualPriority=reduced
    ?round2(Math.max(0,((30-total)/7.5)*basePriority))
    :basePriority;
  const cappedBonus=round2(clamp(bonusPoints,0,3.0));
  const finalTotal=round2(Math.min(30,total+cappedBonus+actualPriority));
  return {
    rawTotal:round2(total),
    areaPoints,
    groupPoints,
    basePriority,
    actualPriority,
    bonusPoints:cappedBonus,
    reduced,
    finalTotal,
  };
}

export const UNPUBLISHED_COMPOSITE_SCHOOLS=[
  {schoolId:'HCMUTE',schoolName:'ĐH Công nghệ Kỹ thuật TP.HCM',note:'Có xét kết hợp (hệ số môn chính riêng từng ngành) · Chưa tính chung'},
  {schoolId:'UTC2',schoolName:'Phân hiệu ĐH GTVT tại TP.HCM',note:'Có xét kết hợp có điều kiện riêng · Chưa đối chiếu đủ công thức'},
  {schoolId:'HIU',schoolName:'ĐH Quốc tế Hồng Bàng',note:'Có xét kết hợp theo đề án trường · Chưa đối chiếu đủ công thức'},
  {schoolId:'STU',schoolName:'ĐH Công nghệ Sài Gòn',note:'Có xét kết hợp theo đề án trường · Chưa đối chiếu đủ công thức'},
  {schoolId:'VNUF2',schoolName:'Phân hiệu ĐH Lâm nghiệp tại Đồng Nai',note:'Có xét kết hợp theo đề án trường · Chưa đối chiếu đủ công thức'},
];

/**
 * Ước tính điểm xét tuyển tổng hợp cho các trường đã công bố công thức xét tuyển tổng hợp / kết hợp
 * (khối ĐHQG-HCM: HCMUT, UIT, HCMUS, AGU, UEL, USSH, IU, UHS và UEH, IUH, TDTU).
 */
export function calculateCompositeEstimates({scores,gpa30=null,dgnlMath=null,bonus30=0,area='KV3',group='none'}){
  const combos=scores?.combinations||[];
  const topCombo=combos.length?combos.reduce((best,c)=>c.total>best.total?c:best):null;
  const mathScore=scores?.subjects?.math!=null?Number(scores.subjects.math):null;
  const dgnl=scores?.dgnl!=null&&scores.dgnl!==''?Number(scores.dgnl):null;
  const hb30=gpa30!=null&&gpa30!==''&&Number.isFinite(Number(gpa30))?clamp(gpa30,0,30):null;
  const dgnlMathVal=dgnlMath!=null&&dgnlMath!==''&&Number.isFinite(Number(dgnlMath))?clamp(dgnlMath,0,300):null;
  const prioBase=round2((PRIORITY_AREA_POINTS[area]?.points??0)+(PRIORITY_GROUP_POINTS[group]?.points??0));
  const safeBonus30=clamp(bonus30,0,3.0);
  const bonus100=round2(Math.min(10,(safeBonus30/30)*100));
  const prioRaw100=(prioBase/30)*100;
  const calcPrio100=hocLuc=>hocLuc>=75?round2(Math.max(0,((100-hocLuc)/25)*prioRaw100)):round2(prioRaw100);

  const thpt100=topCombo?round2((topCombo.total/30)*100):null;
  const dgnl100=dgnl!=null?round2((dgnl/1200)*100):null;
  const hb100=hb30!=null?round2((hb30/30)*100):null;

  const results=[];

  // 1. HCMUT (Bách khoa ĐHQG-HCM, /100)
  const mathCombos=combos.filter(c=>(c.subjects||[]).includes('math'));
  const bestMathCombo=mathCombos.length?mathCombos.reduce((a,b)=>b.total>a.total?b:a):topCombo;
  if(bestMathCombo&&mathScore!=null&&hb100!=null){
    const tnthpt100=round2(((bestMathCombo.total+mathScore)/4)*10);
    const hasDt21=dgnl!=null&&dgnlMathVal!=null;
    const nangLuc=hasDt21
      ?round2(Math.min(100,(dgnl+dgnlMathVal)/15))
      :round2(tnthpt100*0.75);
    const hocLuc=round2(0.7*nangLuc+0.2*tnthpt100+0.1*hb100);
    const prio100=calcPrio100(hocLuc);
    const total=round2(Math.min(100,hocLuc+bonus100+prio100));
    results.push({
      schoolId:'HCMUT',
      schoolName:'ĐH Bách khoa – ĐHQG-HCM',
      scale:100,
      ready:true,
      branch:hasDt21?'ĐT2.1 (có ĐGNL + điểm Toán ĐGNL)':'ĐT2.2 (dùng TNTHPT quy đổi ×0,75)',
      total,
      breakdown:`Học lực ${hocLuc}/100 (70% NL ${nangLuc} + 20% THPT ${tnthpt100} + 10% HB ${hb100}) + cộng ${bonus100} + UT ${prio100}`,
      note:hasDt21?'Tính theo công thức ĐT2.1 năm 2026 (Toán ×2).':'Nhập thêm điểm thành phần Toán ĐGNL (/300) để tính nhánh ĐT2.1.',
      source:criteriaSources.HCMUT,
    });
  }else{
    results.push({
      schoolId:'HCMUT',
      schoolName:'ĐH Bách khoa – ĐHQG-HCM',
      scale:100,
      ready:false,
      missing:hb100==null?'Nhập điểm học bạ THPT ở trên để tính công thức tổng hợp HCMUT.':'Cần điểm thi THPT có môn Toán (đủ tổ hợp 3 môn) để tính công thức tổng hợp 2026.',
      source:criteriaSources.HCMUT,
    });
  }

  // Helper cho các trường ĐHQG-HCM dùng công thức trọng số THPT + ĐGNL + Học bạ (/100)
  function addVnuWeighted({schoolId,schoolName,wThpt,wDgnl,wHb,branch,note,source}){
    if(thpt100!=null&&dgnl100!=null&&hb100!=null){
      const hocLuc=round2(wThpt*thpt100+wDgnl*dgnl100+wHb*hb100);
      const prio100=calcPrio100(hocLuc);
      const total=round2(Math.min(100,hocLuc+bonus100+prio100));
      results.push({
        schoolId,schoolName,scale:100,ready:true,branch,total,
        breakdown:`Học lực ${hocLuc}/100 (${Math.round(wThpt*100)}% THPT ${thpt100} + ${Math.round(wDgnl*100)}% ĐGNL ${dgnl100} + ${Math.round(wHb*100)}% HB ${hb100}) + cộng ${bonus100} + UT ${prio100}`,
        note,source,
      });
    }else{
      const missingParts=[thpt100==null&&'điểm THPT',dgnl100==null&&'điểm ĐGNL ĐHQG-HCM',hb100==null&&'điểm học bạ THPT'].filter(Boolean).join(', ');
      results.push({
        schoolId,schoolName,scale:100,ready:false,
        missing:`Cần nhập thêm ${missingParts} để tính theo công thức tổng hợp.`,
        source,
      });
    }
  }

  // 2. UIT (CNTT – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'UIT',
    schoolName:'ĐH Công nghệ Thông tin – ĐHQG-HCM',
    wThpt:0.475,wDgnl:0.475,wHb:0.05,
    branch:`PT2 Tổng hợp · 47,5% THPT (${topCombo?.code||''}) + 47,5% ĐGNL + 5% HB`,
    note:'Ước tính chuẩn hóa tuyến tính; kết quả chính thức của UIT có thể quy đổi thêm theo bảng bách phân vị.',
    source:criteriaSources.UIT,
  });

  // 3. HCMUS (Khoa học Tự nhiên – ĐHQG-HCM, /30 và /100)
  if(topCombo&&hb30!=null){
    const hocLuc30=round2(0.8*topCombo.total+0.2*hb30);
    const prio=calculatePriorityBonus({rawTotal:hocLuc30,area,group,bonusPoints:safeBonus30});
    const total100=round2((prio.finalTotal/30)*100);
    results.push({
      schoolId:'HCMUS',
      schoolName:'ĐH Khoa học Tự nhiên – ĐHQG-HCM',
      scale:100,
      ready:true,
      branch:`PT2 Kết hợp 80% THPT (${topCombo.code}) + 20% Học bạ`,
      total:total100,
      total30:prio.finalTotal,
      breakdown:`Thang 30: ${prio.finalTotal}/30 (Học lực ${hocLuc30} = 80% THPT + 20% HB + cộng ${prio.bonusPoints} + UT ${prio.actualPriority}) → ${total100}/100`,
      note:'Nhánh dùng ĐGNL ĐHQG-HCM quy đổi theo bảng bách phân vị riêng 2026 của HCMUS.',
      source:criteriaSources.HCMUS,
    });
  }else{
    results.push({
      schoolId:'HCMUS',
      schoolName:'ĐH Khoa học Tự nhiên – ĐHQG-HCM',
      scale:100,
      ready:false,
      missing:hb30==null?'Nhập điểm học bạ THPT ở trên để tính nhánh 80% THPT + 20% Học bạ.':'Cần tổ hợp điểm thi THPT để tính nhánh 80% THPT + 20% Học bạ.',
      source:criteriaSources.HCMUS,
    });
  }

  // 4. AGU (ĐH An Giang – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'AGU',
    schoolName:'ĐH An Giang – ĐHQG-HCM',
    wThpt:0.40,wDgnl:0.40,wHb:0.20,
    branch:'Tổng hợp khung chuẩn · 40% THPT + 40% ĐGNL + 20% Học bạ',
    note:'Hệ số β₁/β₂/β₃ áp dụng phổ biến 40–40–20; một số ngành đặc thù (Sư phạm, Luật) có trọng số riêng trên cổng AGU.',
    source:'https://tuyensinh.agu.edu.vn/tuyen-sinh',
  });

  // 5. UEL (ĐH Kinh tế – Luật – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'UEL',
    schoolName:'ĐH Kinh tế – Luật – ĐHQG-HCM',
    wThpt:0.35,wDgnl:0.55,wHb:0.10,
    branch:'Tổng hợp ĐT1 · 55% ĐGNL + 35% THPT + 10% Học bạ',
    note:'Áp dụng cho thí sinh có đủ cả 3 thành phần (ĐT1); các đối tượng thiếu ĐGNL/THPT có tỷ trọng riêng theo đề án UEL.',
    source:'https://tuyensinh.uel.edu.vn/',
  });

  // 6. USSH (ĐH KHXH & Nhân văn – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'USSH',
    schoolName:'ĐH KHXH & Nhân văn – ĐHQG-HCM',
    wThpt:0.45,wDgnl:0.45,wHb:0.10,
    branch:'Tổng hợp chuẩn · 45% THPT + 45% ĐGNL + 10% Học bạ',
    note:'Tổ hợp THPT và học bạ có thể chọn độc lập tổ hợp cao nhất của ngành đăng ký.',
    source:'https://hcmussh.edu.vn/tuyensinh',
  });

  // 7. IU (ĐH Quốc tế – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'IU',
    schoolName:'ĐH Quốc tế – ĐHQG-HCM',
    wThpt:0.35,wDgnl:0.45,wHb:0.20,
    branch:'Tổng hợp khung tiêu biểu · 35% THPT + 45% ĐGNL + 20% HB',
    note:'Khung IU: THPT 30–40%, ĐGNL 40–50%, Học bạ 10–20% tùy ngành; xem trọng số đúng mã ngành trên cổng IU.',
    source:'https://tuyensinh.hcmiu.edu.vn/',
  });

  // 8. UHS (ĐH Khoa học Sức khỏe – ĐHQG-HCM, /100)
  addVnuWeighted({
    schoolId:'UHS',
    schoolName:'ĐH Khoa học Sức khỏe – ĐHQG-HCM',
    wThpt:0.35,wDgnl:0.45,wHb:0.20,
    branch:'Tổng hợp khối Sức khỏe · 45% ĐGNL + 35% THPT + 20% HB',
    note:'Áp dụng cho nhóm tổ hợp khối Sức khỏe (B00, A02, A00); kiểm tra ngưỡng đầu vào theo quy định của Bộ & UHS.',
    source:'https://uhsvnu.edu.vn/',
  });

  // 9. UEH (ĐH Kinh tế TP.HCM, /100)
  if((thpt100!=null||dgnl100!=null)&&hb100!=null){
    const bestExam100=Math.max(thpt100??0,dgnl100??0);
    const examLabel=dgnl100!=null&&(thpt100==null||dgnl100>thpt100)?'ĐGNL quy đổi':'THPT quy đổi';
    const hocLuc=round2(0.60*bestExam100+0.40*hb100);
    const prio100=calcPrio100(hocLuc);
    const total=round2(Math.min(100,hocLuc+bonus100+prio100));
    results.push({
      schoolId:'UEH',
      schoolName:'ĐH Kinh tế TP.HCM',
      scale:100,
      ready:true,
      branch:`Xét kết hợp · 60% ${examLabel} + 40% Học bạ`,
      total,
      breakdown:`Học lực ${hocLuc}/100 (60% Điểm thi ${bestExam100} + 40% HB ${hb100}) + cộng ${bonus100} + UT ${prio100}`,
      note:'Hệ thống UEH tự chọn nguồn điểm thi có lợi nhất (THPT/ĐGNL/V-SAT) kết hợp GPA THPT.',
      source:'https://tuyensinh.ueh.edu.vn/',
    });
  }else{
    results.push({
      schoolId:'UEH',schoolName:'ĐH Kinh tế TP.HCM',scale:100,ready:false,
      missing:hb100==null?'Nhập điểm học bạ THPT ở trên để tính công thức kết hợp 60–40 của UEH.':'Cần điểm thi THPT hoặc ĐGNL ĐHQG-HCM để ước tính phương thức kết hợp 60–40.',
      source:'https://tuyensinh.ueh.edu.vn/',
    });
  }

  // 10. IUH (ĐH Công nghiệp TP.HCM — PT500 kết hợp thang 30)
  if((topCombo||dgnl!=null)&&hb30!=null){
    const dgnl30=dgnl!=null?round2((dgnl/1200)*30):null;
    const thpt30=topCombo?topCombo.total:null;
    const bestExam30=Math.max(thpt30??0,dgnl30??0);
    const xt1=round2(0.7*bestExam30+0.3*hb30);
    const bestRaw30=Math.max(xt1,thpt30??0,dgnl30??0);
    const prio=calculatePriorityBonus({rawTotal:bestRaw30,area,group,bonusPoints:safeBonus30});
    results.push({
      schoolId:'IUH',
      schoolName:'ĐH Công nghiệp TP.HCM',
      scale:30,
      ready:true,
      branch:'PT500 Kết hợp · max(70% Thi + 30% HB; THPT; ĐGNL)',
      total:prio.finalTotal,
      breakdown:`Điểm gốc tối ưu ${bestRaw30}/30 (Kết hợp 70–30: ${xt1} với HB ${hb30}) + cộng ${prio.bonusPoints} + UT ${prio.actualPriority}`,
      note:'Tính trên thang 30 theo nguyên tắc chọn kịch bản có lợi nhất (XT1/XT2/XT3) của IUH.',
      source:'https://tuyensinh.iuh.edu.vn/',
    });
  }else{
    results.push({
      schoolId:'IUH',schoolName:'ĐH Công nghiệp TP.HCM',scale:30,ready:false,
      missing:hb30==null?'Nhập điểm học bạ THPT ở trên để tính phương thức kết hợp PT500.':'Cần điểm thi THPT hoặc ĐGNL để tính phương thức kết hợp PT500.',
      source:'https://tuyensinh.iuh.edu.vn/',
    });
  }

  // 11. TDTU (ĐH Tôn Đức Thắng — PT1 tổng hợp thang 100)
  if(thpt100!=null&&hb100!=null){
    const hocLuc=round2(0.75*thpt100+0.25*hb100);
    const prio100=calcPrio100(hocLuc);
    const total=round2(Math.min(100,hocLuc+bonus100+prio100));
    results.push({
      schoolId:'TDTU',
      schoolName:'ĐH Tôn Đức Thắng',
      scale:100,
      ready:true,
      branch:'PT1 Tổng hợp tham khảo · 75% THPT + 25% Học bạ',
      total,
      breakdown:`Học lực ${hocLuc}/100 (75% THPT ${thpt100} + 25% HB ${hb100}) + cộng ${bonus100} + UT ${prio100}`,
      note:'Mức tham khảo theo tỷ trọng 75–25; môn chủ lực nhân hệ số 2 tùy ngành cụ thể theo đề án TDTU.',
      source:'https://admission.tdtu.edu.vn/',
    });
  }else{
    results.push({
      schoolId:'TDTU',schoolName:'ĐH Tôn Đức Thắng',scale:100,ready:false,
      missing:hb100==null?'Nhập điểm học bạ THPT ở trên để tính phương thức tổng hợp PT1.':'Cần điểm thi THPT để ước tính phương thức tổng hợp PT1.',
      source:'https://admission.tdtu.edu.vn/',
    });
  }

  return results;
}

/**
 * Ước tính tổng chi phí học đại học/cao đẳng (học phí + sinh hoạt phí).
 */
export function estimateCollegeCost({annualTuitionVnd=0,years=4,monthlyLivingVnd=4500000,monthsPerYear=10,annualIncreasePct=0}){
  const safeYears=clamp(years,1,7);
  const baseTuition=Math.max(0,Number(annualTuitionVnd)||0);
  const livingMonthly=Math.max(0,Number(monthlyLivingVnd)||0);
  const months=clamp(monthsPerYear,1,12);
  const increase=clamp(annualIncreasePct,0,20)/100;

  let totalTuition=0;
  const wholeYears=Math.floor(safeYears);
  const partialYear=safeYears-wholeYears;
  for(let i=0;i<wholeYears;i++)totalTuition+=baseTuition*Math.pow(1+increase,i);
  if(partialYear>0)totalTuition+=baseTuition*Math.pow(1+increase,wholeYears)*partialYear;

  const totalLiving=livingMonthly*months*safeYears;
  const grandTotal=Math.round(totalTuition+totalLiving);
  const monthlyAverage=Math.round(grandTotal/(safeYears*12));
  return {
    years:safeYears,
    totalTuition:Math.round(totalTuition),
    totalLiving:Math.round(totalLiving),
    grandTotal,
    monthlyAverage,
  };
}

/**
 * So sánh tất cả các phương thức thực sự khớp giữa hồ sơ học sinh và điểm chuẩn đã đối chiếu của chương trình
 * (THPT trực tiếp, THPT quy đổi, ĐGNL ĐHQG-HCM, hoặc điểm tổng hợp ước tính).
 */
export function compareAllMatchedMethods(major,scores,compositeMap=null){
  if(!major||!scores)return [];
  const records=major.admissionScores||[];
  if(!records.length)return [];
  const matches=[];
  const combos=scores.combinations||[];

  // 1. THPT trực tiếp (/30) — chỉ so khi tổ hợp thực sự khớp danh sách tổ hợp của bản ghi/chương trình
  const thptRecords=records.filter(r=>r.method==='thpt'&&r.scale===30);
  if(combos.length&&thptRecords.length){
    const latestYear=Math.max(...thptRecords.map(r=>r.year||0));
    const latest=thptRecords.filter(r=>(r.year||0)===latestYear);
    let best=null;
    for(const rec of latest){
      const allowed=rec.combinations?.length?rec.combinations:(major.combinations||[]);
      if(!allowed.length)continue;
      const matchingCombos=combos.filter(c=>allowed.includes(c.code));
      if(!matchingCombos.length)continue;
      const topCombo=matchingCombos.reduce((a,b)=>b.total>a.total?b:a);
      const diff=round2(topCombo.total-rec.value);
      if(!best||diff>best.diff){
        best={
          method:'thpt',
          methodName:'THPT',
          year:rec.year,
          comboCode:topCombo.code,
          studentScore:round2(topCombo.total),
          cutoff:rec.value,
          scale:30,
          diff,
        };
      }
    }
    if(best)matches.push(best);
  }

  // 2. THPT quy đổi (/30) — gắn nhãn rõ "THPT quy đổi" (ví dụ CTU/HUB)
  if(!matches.some(m=>m.method==='thpt')){
    const eqRecords=records.filter(r=>r.method==='thpt-equivalent'&&r.scale===30);
    if(combos.length&&eqRecords.length){
      const latestYear=Math.max(...eqRecords.map(r=>r.year||0));
      const latest=eqRecords.filter(r=>(r.year||0)===latestYear);
      let best=null;
      for(const rec of latest){
        const allowed=rec.combinations?.length?rec.combinations:(major.combinations||[]);
        if(!allowed.length)continue;
        const matchingCombos=combos.filter(c=>allowed.includes(c.code));
        if(!matchingCombos.length)continue;
        const topCombo=matchingCombos.reduce((a,b)=>b.total>a.total?b:a);
        const diff=round2(topCombo.total-rec.value);
        if(!best||diff>best.diff){
          best={
            method:'thpt-equivalent',
            methodName:'THPT quy đổi',
            year:rec.year,
            comboCode:topCombo.code,
            studentScore:round2(topCombo.total),
            cutoff:rec.value,
            scale:30,
            diff,
          };
        }
      }
      if(best)matches.push(best);
    }
  }

  // 3. ĐGNL ĐHQG-HCM (/1200) — luôn hiển thị song song nếu ngành có chuẩn ĐGNL và học sinh có điểm ĐGNL
  const dgnlRecords=records.filter(r=>r.method==='dgnl'&&r.scale===1200);
  if(scores.dgnl!=null&&scores.dgnl!==''&&Number.isFinite(Number(scores.dgnl))&&dgnlRecords.length){
    const latestYear=Math.max(...dgnlRecords.map(r=>r.year||0));
    const rec=dgnlRecords.find(r=>(r.year||0)===latestYear)||dgnlRecords[0];
    const studentVal=Number(scores.dgnl);
    matches.push({
      method:'dgnl',
      methodName:'ĐGNL ĐHQG-HCM',
      year:rec.year,
      comboCode:'ĐGNL',
      studentScore:round2(studentVal),
      cutoff:rec.value,
      scale:1200,
      diff:round2(studentVal-rec.value),
    });
  }

  // 4. Xét tuyển tổng hợp (/100) — nếu trường đã có ước tính tổng hợp
  const compEst=compositeMap?.[major.universityId];
  const compRec=records.find(r=>r.method==='composite'&&r.scale===100);
  if(compEst?.ready&&compEst.scale===100&&compRec){
    matches.push({
      method:'composite',
      methodName:'Tổng hợp ước tính',
      year:compRec.year,
      comboCode:'Tổng hợp',
      studentScore:compEst.total,
      cutoff:compRec.value,
      scale:100,
      diff:round2(compEst.total-compRec.value),
    });
  }

  return matches;
}

/**
 * So sánh tham khảo điểm của học sinh với điểm chuẩn cùng phương thức của chương trình.
 * Không tự quy đổi giữa các phương thức và không kết luận đậu/rớt.
 */
export function compareMajorWithStudentScores(major,scores,compositeMap=null){
  if(!major||!scores)return null;
  const records=major.admissionScores||[];
  if(!records.length)return {status:'no-cutoff',label:'Chưa có điểm chuẩn đối chiếu'};
  const all=compareAllMatchedMethods(major,scores,compositeMap);
  if(all.length){
    return {status:'compared',...all[0],allMatches:all};
  }
  return {status:'different-method',label:'Khác phương thức hoặc tổ hợp · cần đối chiếu thêm'};
}

function median(sorted){
  if(!sorted.length)return null;
  const mid=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[mid]:round2((sorted[mid-1]+sorted[mid])/2);
}

/**
 * Thống kê mặt bằng điểm chuẩn THPT /30 và học phí/năm theo 23 lĩnh vực đào tạo Bộ GD&ĐT.
 */
export function computeFieldBenchmarks(majors){
  return Object.entries(fields).map(([fieldId,meta])=>{
    const items=majors.filter(m=>m.field===fieldId);
    const thptValues=[];
    const tuitionValues=[];
    for(const m of items){
      const thptScores=(m.admissionScores||[]).filter(s=>s.method==='thpt'&&s.scale===30);
      if(thptScores.length){
        const latestYear=Math.max(...thptScores.map(s=>s.year||0));
        const latestVals=thptScores.filter(s=>(s.year||0)===latestYear).map(s=>s.value);
        if(latestVals.length)thptValues.push(Math.max(...latestVals));
      }
      const annual=comparableAnnualTuition(m);
      if(annual!=null&&annual>0){
        tuitionValues.push(round2(annual/1_000_000));
      }else{
        const est=estimatedAnnualTuition(m);
        if(est?.max>0)tuitionValues.push(round2(est.max/1_000_000));
      }
    }
    thptValues.sort((a,b)=>a-b);
    tuitionValues.sort((a,b)=>a-b);
    return {
      fieldId,
      name:meta.name,
      totalPrograms:items.length,
      thptCount:thptValues.length,
      thptMin:thptValues.length?thptValues[0]:null,
      thptMedian:median(thptValues),
      thptMax:thptValues.length?thptValues[thptValues.length-1]:null,
      tuitionCount:tuitionValues.length,
      tuitionMin:tuitionValues.length?tuitionValues[0]:null,
      tuitionMedian:median(tuitionValues),
      tuitionMax:tuitionValues.length?tuitionValues[tuitionValues.length-1]:null,
    };
  }).filter(row=>row.totalPrograms>0);
}

/**
 * Tính độ phủ dữ liệu tổng thể cho trang Nguồn dữ liệu (#/sources).
 */
export function computeCatalogCoverage(universities,majors){
  const totalMajors=majors.length;
  const pct=count=>totalMajors?Math.round((count/totalMajors)*100):0;
  const withScores=majors.filter(m=>(m.admissionScores||[]).length>0).length;
  const withTuition=majors.filter(m=>Boolean(m.tuition)).length;
  const withCombinations=majors.filter(m=>(m.combinations||[]).length>0).length;
  const withDuration=majors.filter(m=>Boolean(m.duration)).length;
  const withCriteria=majors.filter(m=>Boolean(reviewedAdmissionCriteria(m))).length;
  const verifiedSources=majors.filter(m=>Boolean(m.verified)).length;
  const publicCount=universities.filter(u=>u.institutionType==='public').length;
  const privateCount=universities.filter(u=>u.institutionType==='private').length;
  const collegeCount=universities.filter(u=>u.educationLevel==='college').length;
  const universityCount=universities.length-collegeCount;
  return {
    totalUniversities:universities.length,
    universityCount,
    collegeCount,
    publicCount,
    privateCount,
    totalMajors,
    metrics:[
      {id:'verified',label:'Nguồn chính thức đối chiếu',count:verifiedSources,total:totalMajors,percent:pct(verifiedSources)},
      {id:'scores',label:'Có điểm chuẩn đối chiếu',count:withScores,total:totalMajors,percent:pct(withScores)},
      {id:'tuition',label:'Có thông tin học phí',count:withTuition,total:totalMajors,percent:pct(withTuition)},
      {id:'combinations',label:'Có tổ hợp môn xét tuyển',count:withCombinations,total:totalMajors,percent:pct(withCombinations)},
      {id:'duration',label:'Có thời lượng đào tạo',count:withDuration,total:totalMajors,percent:pct(withDuration)},
      {id:'criteria',label:'Có hồ sơ quy định 2026 chi tiết',count:withCriteria,total:totalMajors,percent:pct(withCriteria)},
    ],
  };
}

/**
 * Tìm các mốc tuyển sinh cần gửi email nhắc trước (7 ngày hoặc 1 ngày).
 */
export function upcomingReminderMilestones(milestones,now=new Date(),leadDays=[7,1]){
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const targets=new Set(leadDays);
  return milestones.flatMap(item=>{
    if(!item?.date||!/^\d{4}-\d{2}-\d{2}$/.test(item.date))return [];
    const [y,m,d]=item.date.split('-').map(Number);
    const target=new Date(y,m-1,d);
    const diffDays=Math.round((target.getTime()-today.getTime())/86400000);
    return targets.has(diffDays)?[{...item,daysUntil:diffDays}]:[];
  });
}

export const ADMISSION_GLOSSARY=[
  {
    term:'Điểm sàn (ngưỡng đầu vào) vs Điểm chuẩn (điểm trúng tuyển)',
    category:'Điểm số',
    answer:'Điểm sàn là mức tối thiểu để trường nhận hồ sơ đăng ký xét tuyển. Điểm chuẩn là mức điểm cuối cùng để trúng tuyển sau khi lọc ảo. Đạt điểm sàn chỉ đủ điều kiện nộp nguyện vọng, không đồng nghĩa trúng tuyển.',
  },
  {
    term:'Lọc ảo toàn quốc là gì?',
    category:'Quy trình',
    answer:'Là quy trình Bộ GD&ĐT chạy trên toàn hệ thống để mỗi thí sinh chỉ trúng tuyển tối đa 1 nguyện vọng cao nhất đủ điều kiện (xét từ NV1 trở xuống), giúp tránh tình trạng một thí sinh chiếm nhiều suất cùng lúc.',
  },
  {
    term:'Thứ tự nguyện vọng có ảnh hưởng xác suất đậu không?',
    category:'Nguyện vọng',
    answer:'Các trường xét thí sinh công bằng theo điểm xét tuyển, không phân biệt bạn đặt ngành đó ở NV1 hay NV5. Tuy nhiên hệ thống dừng lại ở nguyện vọng đầu tiên bạn trúng tuyển, nên luôn đặt ngành thích nhất ở trên cùng.',
  },
  {
    term:'Phương thức xét tuyển tổng hợp (thang 100)',
    category:'Phương thức',
    answer:'Là phương thức kết hợp nhiều thành phần (ví dụ điểm ĐGNL, điểm thi THPT, học bạ, thành tích/chứng chỉ) theo trọng số riêng của từng trường như HCMUT, UIT, HCMUS. Không so trực tiếp điểm thang 100 giữa hai trường khác nhau.',
  },
  {
    term:'Khu vực ưu tiên (KV1, KV2-NT, KV2, KV3)',
    category:'Ưu tiên',
    answer:'Xác định theo trường THPT nơi bạn học lâu nhất (không tự lấy theo hộ khẩu hiện tại). Từ 22,5 điểm trở lên (thang 30), điểm ưu tiên được tính giảm dần tuyến tính về 0 tại mốc 30 điểm.',
  },
  {
    term:'Kỳ thi ĐGNL ĐHQG-HCM (V-ACT)',
    category:'Kỳ thi',
    answer:'Bài thi trắc nghiệm thang 1.200 điểm do ĐHQG-HCM tổ chức (thường 2 đợt/năm), được nhiều trường phía Nam dùng để xét tuyển độc lập hoặc kết hợp. Khác với HSA (ĐHQG Hà Nội, thang 150) và TSA (ĐH Bách khoa Hà Nội, thang 100).',
  },
  {
    term:'Xác nhận nhập học trực tuyến',
    category:'Quy trình',
    answer:'Sau khi có kết quả trúng tuyển đợt 1, thí sinh bắt buộc phải xác nhận nhập học trực tuyến trên Hệ thống của Bộ GD&ĐT đúng thời hạn; nếu quá hạn xem như từ chối nhập học.',
  },
  {
    term:'Chương trình chuẩn vs Chất lượng cao / Tiếng Anh / Tiên tiến',
    category:'Chương trình',
    answer:'Cùng một tên ngành nhưng các chương trình có thể khác mã xét tuyển, điểm chuẩn, ngôn ngữ giảng dạy và học phí chênh lệch đáng kể. Luôn đối chiếu đúng mã ngành trên đề án tuyển sinh của trường.',
  },
  {
    term:'Miễn học phí & hỗ trợ 3,63 tr/tháng ngành Sư phạm (NĐ 116/2020 & NĐ 60/2025)',
    category:'Chính sách',
    answer:'Theo NĐ 116/2020/NĐ-CP và NĐ 60/2025/NĐ-CP (hiệu lực từ 20/04/2025), sinh viên sư phạm được hỗ trợ 100% học phí theo mức thu của trường và sinh hoạt phí 3,63 triệu đồng/tháng (tối đa 10 tháng/năm học). Sau tốt nghiệp phải công tác trong ngành giáo dục theo thời gian quy định, nếu không phải bồi hoàn kinh phí; NĐ 60/2025 bỏ cơ chế đấu thầu và tháo gỡ vướng mắc đặt hàng, chi trả.',
  },
  {
    term:'Miễn 100% & Giảm 70% học phí (NĐ 238/2025/NĐ-CP Điều 15–16)',
    category:'Chính sách',
    answer:'NĐ 238/2025/NĐ-CP (hiệu lực 03/09/2025): Điều 15 miễn 100% học phí cho SV chuyên ngành Mác–Lênin và Tư tưởng Hồ Chí Minh, SV dân tộc thiểu số hộ nghèo/cận nghèo, người khuyết tật, người học nghề chuyên môn đặc thù quốc phòng–an ninh/khó tuyển bậc trung cấp–cao đẳng (riêng học viên trường Công an, Quân đội hưởng lương/sinh hoạt phí theo chế độ lực lượng vũ trang). Điều 16 giảm 70% học phí cho ngành nghệ thuật truyền thống/đặc thù và nghề nặng nhọc, độc hại, nguy hiểm bậc giáo dục nghề nghiệp (Cao đẳng, Trung cấp).',
  },
  {
    term:'Vay vốn ưu đãi ngành STEM (QĐ 29/2025/QĐ-TTg)',
    category:'Chính sách',
    answer:'Theo QĐ 29/2025/QĐ-TTg (28/08/2025), HSSV, học viên thạc sĩ, nghiên cứu sinh các ngành Khoa học, Công nghệ, Kỹ thuật, Toán (STEM) được vay tại Ngân hàng Chính sách xã hội với lãi suất 4,8%/năm; hạn mức gồm toàn bộ học phí thực tế (sau trừ học bổng/hỗ trợ) và tối đa 5 triệu đồng/tháng sinh hoạt phí. SV năm nhất cần cả 3 năm THPT đạt khá trở lên hoặc điểm TB lớp 12 Toán, Lý, Hóa, Sinh từ 8,0; từ năm 2 cần học lực năm trước đạt giỏi trở lên.',
  },
  {
    term:'Kỳ thi V-SAT (thang 450 — 3 môn × 150)',
    category:'Kỳ thi',
    answer:'V-SAT là kỳ thi đánh giá đầu vào đại học trên máy tính do mạng lưới các trường ĐH (ĐH Cần Thơ, ĐH Ngân hàng TP.HCM, ĐH Sài Gòn, ĐH Thái Nguyên…) phối hợp chuyên môn cùng Trung tâm Khảo thí Quốc gia (Bộ GD&ĐT) tổ chức. Gồm 8 môn độc lập (Toán, Văn, Anh, Lý, Hóa, Sinh, Sử, Địa), mỗi môn thang 150 điểm (tổ hợp 3 môn thang 450), được thi nhiều đợt lấy điểm cao nhất và có quy đổi tương đương theo hướng dẫn Bộ GD&ĐT.',
  },
  {
    term:'Kỳ thi ĐGNL chuyên biệt H-SCA (ĐH Sư phạm TP.HCM)',
    category:'Kỳ thi',
    answer:'H-SCA là kỳ thi Đánh giá năng lực chuyên biệt trên máy tính do Trường ĐH Sư phạm TP.HCM (HCMUE) tổ chức độc lập với 6 bài thi riêng theo môn: Toán, Lý, Hóa, Sinh (90 phút, 40 câu gồm trắc nghiệm đơn, nhiều lựa chọn, khai thác dữ liệu và điền đáp số), Ngữ văn (90 phút) và Tiếng Anh (180 phút, 4 kỹ năng B1–C1). Thí sinh chọn thi từng môn phù hợp tổ hợp xét tuyển của trường.',
  },
  {
    term:'Bài thi Đánh giá của Bộ Công an (CA1–CA4)',
    category:'Kỳ thi',
    answer:'Bài thi tuyển sinh đại học chính quy các trường Công an nhân dân gồm 180 phút thi viết, thang 100 điểm (70% lớp 12, 30% lớp 10–11): Phần tự luận Ngữ văn nghị luận xã hội (25 điểm), Phần trắc nghiệm bắt buộc (60 điểm: Toán 35 câu, Lịch sử 10 câu, Tiếng Anh 20 câu) và Phần trắc nghiệm tự chọn 15 câu (15 điểm) phân 4 mã: CA1 (Vật lí), CA2 (Hóa học), CA3 (Sinh học), CA4 (Địa lí).',
  },
  {
    term:'Xét tuyển Cao đẳng theo Luật Giáo dục nghề nghiệp',
    category:'Phương thức',
    answer:'Các ngành Cao đẳng nghề thuộc Luật Giáo dục nghề nghiệp xét tuyển linh hoạt theo học bạ hoặc điểm thi tốt nghiệp THPT, không bị ràng buộc mức sàn chung ≥ 15,0/30 điểm thi tốt nghiệp như khối Đại học và Cao đẳng Sư phạm Mầm non. Tuy nhiên thí sinh vẫn phải tốt nghiệp THPT (không có môn thi tốt nghiệp bị điểm liệt ≤ 1,0); nếu chưa đỗ tốt nghiệp có thể chọn học Trung cấp theo phân luồng GDNN.',
  },
  {
    term:'Vì sao điểm Học bạ không xếp chung với THPT khi xếp hạng nguyện vọng?',
    category:'Nguyện vọng',
    answer:'Điểm học bạ do từng trường THPT chấm nên thường lệch cao và không chuẩn hóa đồng nhất giữa các trường, vùng miền như đề thi THPT quốc gia. Vì vậy theo quy định Bộ GD&ĐT, điểm học bạ không ghép chung trực tiếp bằng một bảng bách phân vị duy nhất với điểm thi THPT mà được các trường tách xem riêng hoặc quy đổi, đặt ngưỡng dựa trên thống kê tương quan riêng của từng phương thức.',
  },
];
