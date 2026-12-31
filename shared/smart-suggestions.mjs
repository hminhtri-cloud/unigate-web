import {
  combinations as comboDictionary,
  combinationScores,
  comparableAnnualTuition,
  fieldInterestFit,
  fields,
  majorChoiceKey,
  matchesSchoolFilter,
  matchesSelectedMajor,
} from './domain.mjs';
import {LEGACY_FIELD_TO_MOET} from './moet-fields.mjs';
import {estimatedAnnualTuition} from './programme-facts.mjs';
import {SCHOOL_TUITION_RANGES} from './school-tuition-ranges.mjs';
import {profileCombinations} from './admission-profile.mjs';
import {normalizeAdmissionExtras} from './admission-extras.mjs';
import {
  PRIORITY_AREA_POINTS,
  PRIORITY_GROUP_POINTS,
  calculateCompositeEstimates,
  calculatePriorityBonus,
  compareAllMatchedMethods,
  estimateBonusPointsFromExtras,
} from './admission-tools.mjs';
import {
  getTuitionPolicyInfo,
  matchesMultiAreas,
  matchesPolicyFilter,
} from './score-percentiles.mjs';
import {
  buildExtendedCombinations,
  classifySeparateAdmissionRoute,
  computeWeightedExpressionScore,
  evaluateCollegeGraduationEligibility,
  normalizeAptitudeScores,
} from './aptitude-exams.mjs';

const round2=value=>Math.round(value*100)/100;

export const SUGGESTION_METHOD_DEFAULTS={
  all:{
    id:'all',
    scale:30,
    above:1.5,
    below:2.5,
    step:0.25,
    max:10,
    unit:'điểm (quy đổi /30)',
    shortUnit:'đ',
    label:'Gộp tất cả phương thức',
  },
  thpt:{
    id:'thpt',
    scale:30,
    above:1.5,
    below:2.5,
    step:0.25,
    max:10,
    unit:'điểm (/30)',
    shortUnit:'đ',
    label:'Thi THPT (/30)',
  },
  dgnl:{
    id:'dgnl',
    scale:1200,
    above:60,
    below:100,
    step:10,
    max:400,
    unit:'điểm (/1200)',
    shortUnit:'đ',
    label:'ĐGNL ĐHQG-HCM (/1200)',
  },
  composite:{
    id:'composite',
    scale:100,
    above:5,
    below:8,
    step:0.5,
    max:30,
    unit:'điểm (/100)',
    shortUnit:'đ',
    label:'Xét tuyển tổng hợp (/100)',
  },
  transcript:{
    id:'transcript',
    scale:30,
    above:1.5,
    below:2.5,
    step:0.25,
    max:10,
    unit:'điểm (/30)',
    shortUnit:'đ',
    label:'Học bạ THPT (/30)',
  },
  aptitude:{
    id:'aptitude',
    scale:30,
    above:2.0,
    below:3.5,
    step:0.25,
    max:10,
    unit:'điểm (/30)',
    shortUnit:'đ',
    label:'Thi năng khiếu (/30)',
  },
  vsat:{
    id:'vsat',
    scale:450,
    above:25,
    below:45,
    step:5,
    max:150,
    unit:'điểm (/450)',
    shortUnit:'đ',
    label:'V-SAT (/450)',
  },
  hsca:{
    id:'hsca',
    scale:30,
    above:1.5,
    below:2.5,
    step:0.25,
    max:10,
    unit:'điểm (/30)',
    shortUnit:'đ',
    label:'H-SCA · ĐGNL Sư phạm (/30)',
  },
};

export const TOLERANCE_PRESETS={
  all:[
    {id:'tight',label:'Sát điểm (+1 / -1,5)',above:1.0,below:1.5},
    {id:'balanced',label:'Cân bằng (+1,5 / -2,5)',above:1.5,below:2.5},
    {id:'wide',label:'Mở rộng (+2,5 / -4)',above:2.5,below:4.0},
  ],
  thpt:[
    {id:'tight',label:'Sát điểm (+1 / -1,5)',above:1.0,below:1.5},
    {id:'balanced',label:'Cân bằng (+1,5 / -2,5)',above:1.5,below:2.5},
    {id:'wide',label:'Mở rộng (+2,5 / -4)',above:2.5,below:4.0},
  ],
  dgnl:[
    {id:'tight',label:'Sát điểm (+40 / -60)',above:40,below:60},
    {id:'balanced',label:'Cân bằng (+60 / -100)',above:60,below:100},
    {id:'wide',label:'Mở rộng (+100 / -160)',above:100,below:160},
  ],
  composite:[
    {id:'tight',label:'Sát điểm (+3 / -5)',above:3,below:5},
    {id:'balanced',label:'Cân bằng (+5 / -8)',above:5,below:8},
    {id:'wide',label:'Mở rộng (+8 / -13)',above:8,below:13},
  ],
};

export const TIER_META={
  reach:{
    id:'reach',
    label:'Vươn tới',
    shortLabel:'Mơ ước / Vươn tới',
    description:'Điểm chuẩn cao hơn điểm của bạn (trong ngưỡng +x)',
  },
  match:{
    id:'match',
    label:'Vừa sức',
    shortLabel:'Cân bằng / Vừa sức',
    description:'Điểm chuẩn tương đương điểm của bạn (±0,5đ quy đổi)',
  },
  safe:{
    id:'safe',
    label:'An toàn',
    shortLabel:'An toàn / Dự phòng',
    description:'Điểm của bạn cao hơn điểm chuẩn (trong ngưỡng -y)',
  },
};

// Tham số chọn nhanh lĩnh vực theo Holland O*NET 30.0:
// - minFit = 75%: khớp ngưỡng tương quan mạnh Best Fit (r >= 0.729, p < 0.05) trên 6 chiều RIASEC.
// - minChoices = 75 & maxChoicesSoftCap = 150: tham số phễu lọc thực nghiệm của UniGate
//   giúp lĩnh vực nhỏ (VD: 64 Thú y 1 ngành) tự bù thêm lĩnh vực n+1 để đủ dữ liệu query ở Bước 4,
//   đồng thời không chọn loãng quá ~24% danh mục.
export const HOLLAND_SELECTION_POLICY={
  minFit:75,
  minChoices:75,
  maxChoicesSoftCap:150,
  minFields:2,
  maxFields:7,
  floorFit:60,
};

const DEFAULT_FIELD_CHOICE_COUNTS={
  '14':43,'21':43,'22':43,'31':46,'32':25,'34':60,'38':13,
  '42':9,'44':17,'46':12,'48':47,'51':54,'52':62,'54':13,'58':24,
  '62':23,'64':1,'72':23,'76':4,'81':17,'84':6,'85':12,'86':28,
};

export function countChoicesByField(majors=[]){
  const seenByField=new Map();
  for(const m of majors){
    const key=majorChoiceKey(m);
    const f=key.split('|')[0];
    if(!seenByField.has(f))seenByField.set(f,new Set());
    seenByField.get(f).add(key);
  }
  const counts={};
  for(const [f,set] of seenByField.entries())counts[f]=set.size;
  return counts;
}

export function getRecommendedHollandFields(
  hollandScores,
  {
    majors=null,
    choicesByField=null,
    minFit=HOLLAND_SELECTION_POLICY.minFit,
    minChoices=HOLLAND_SELECTION_POLICY.minChoices,
    maxChoicesSoftCap=HOLLAND_SELECTION_POLICY.maxChoicesSoftCap,
    minFields=HOLLAND_SELECTION_POLICY.minFields,
    maxFields=HOLLAND_SELECTION_POLICY.maxFields,
    floorFit=HOLLAND_SELECTION_POLICY.floorFit,
  }={},
){
  const resolvedCounts=choicesByField||(Array.isArray(majors)&&majors.length?countChoicesByField(majors):DEFAULT_FIELD_CHOICE_COUNTS);
  const getCount=id=>{
    if(resolvedCounts instanceof Map)return resolvedCounts.get(id)||0;
    return Number(resolvedCounts?.[id])||0;
  };

  const rankedFields=Object.entries(fields)
    .map(([id,meta])=>({
      id,
      ...meta,
      choiceCount:getCount(id),
      fit:hollandScores?fieldInterestFit(hollandScores,id):null,
    }))
    .sort((a,b)=>(b.fit??-1)-(a.fit??-1)||a.name.localeCompare(b.name,'vi'));

  if(!hollandScores){
    const fallback=[];
    let total=0;
    for(const f of rankedFields){
      if(fallback.length>=maxFields)break;
      if(fallback.length<minFields||total<minChoices){
        fallback.push(f);
        total+=f.choiceCount;
      }else break;
    }
    return {
      rankedFields,
      pickedFields:fallback,
      defaultFieldIds:fallback.map(f=>f.id),
      totalChoices:total,
      supplemented:false,
    };
  }

  const picked=[];
  let totalChoices=0;
  for(const f of rankedFields){
    if(picked.length>=maxFields)break;
    const meetsFit=f.fit!=null&&f.fit>=minFit&&totalChoices<maxChoicesSoftCap;
    const needsMore=picked.length<minFields||(totalChoices<minChoices&&f.fit!=null&&f.fit>=floorFit);
    if(meetsFit||needsMore){
      picked.push(f);
      totalChoices+=f.choiceCount;
    }else{
      break;
    }
  }

  const supplemented=picked.some(f=>f.fit!=null&&f.fit<minFit);
  return {
    rankedFields,
    pickedFields:picked,
    defaultFieldIds:picked.map(f=>f.id),
    totalChoices,
    supplemented,
  };
}

export function buildEffectiveScores(scores,{includePriority=true}={}){
  const baseScores=scores||{subjects:{},dgnl:null};
  const extras=normalizeAdmissionExtras(baseScores.admissionProfile?.extras);
  const area=PRIORITY_AREA_POINTS[extras.priority.area]?extras.priority.area:'KV3';
  const group=PRIORITY_GROUP_POINTS[extras.priority.group]?extras.priority.group:'none';
  const bonusEstimate=estimateBonusPointsFromExtras(extras);
  const bonusPoints=bonusEstimate.total;
  const areaPoints=PRIORITY_AREA_POINTS[area]?.points||0;
  const groupPoints=PRIORITY_GROUP_POINTS[group]?.points||0;
  const hasPriorityOrBonus=areaPoints>0||groupPoints>0||bonusPoints>0;

  const baseCombos=baseScores.admissionProfile
    ?profileCombinations(baseScores)
    :(baseScores.combinations?.length?baseScores.combinations:combinationScores(baseScores.subjects||{}));

  const combinations=baseCombos.map(combo=>{
    if(!includePriority||!hasPriorityOrBonus){
      return {...combo,rawTotal:combo.total,priorityDelta:0};
    }
    const prio=calculatePriorityBonus({
      rawTotal:combo.total,
      area,
      group,
      bonusPoints,
    });
    return {
      ...combo,
      rawTotal:combo.total,
      total:prio.finalTotal,
      priorityDelta:round2(prio.finalTotal-combo.total),
    };
  });

  return {
    effectiveScores:{...baseScores,combinations},
    area,
    group,
    bonusPoints,
    hasPriorityOrBonus,
  };
}

export function buildCompositeMapForSuggestions(scores,{includePriority=true,gpa30=null,dgnlMath=null}={}){
  const baseScores=scores||{subjects:{},dgnl:null};
  const extras=normalizeAdmissionExtras(baseScores.admissionProfile?.extras);
  const area=includePriority&&PRIORITY_AREA_POINTS[extras.priority.area]?extras.priority.area:'KV3';
  const group=includePriority&&PRIORITY_GROUP_POINTS[extras.priority.group]?extras.priority.group:'none';
  const bonus30=includePriority?estimateBonusPointsFromExtras(extras).total:0;
  const rawCombos=baseScores.admissionProfile
    ?profileCombinations(baseScores)
    :(baseScores.combinations?.length?baseScores.combinations:combinationScores(baseScores.subjects||{}));

  const list=calculateCompositeEstimates({
    scores:{...baseScores,combinations:rawCombos},
    gpa30,
    dgnlMath,
    bonus30,
    area,
    group,
  });
  const map=Object.fromEntries(list.map(item=>[item.schoolId,item]));
  return {
    map,
    list,
    readyCount:list.filter(item=>item.ready).length,
  };
}

function matchesSelectedMethod(match,method){
  if(method==='all'){
    // Bỏ phương thức Học bạ (transcript) khỏi bảng xếp hạng tổng hợp vì thang điểm học bạ không cân bằng với điểm thi THPT / ĐGNL / Tổng hợp.
    // Học sinh vẫn có thể chọn riêng phương thức "Học bạ (/30)" ở bộ lọc để xem đối chiếu độc lập.
    return match.method!=='transcript';
  }
  if(method==='thpt')return match.method==='thpt'||match.method==='thpt-equivalent'||match.method==='thpt-weighted';
  if(method==='aptitude')return match.method==='aptitude'||match.method==='aptitude-thpt';
  if(method==='hsca')return match.method==='dgnl-special-hcmue';
  return match.method===method;
}

function collectFlexibleMatches({major,effectiveScores,extraAcademic,aptitudeCombos,gpa30,priorityFn}){
  const records=major.admissionScores||[];
  if(!records.length)return [];
  const subs=effectiveScores?.subjects||{};
  const baseCombos=effectiveScores?.combinations||[];
  const extraMatches=[];

  // A. Extended academic combinations (C14, C19, C20, A09, D16-D21, D66, X79...)
  const allAcademic=[...baseCombos,...extraAcademic.map(c=>priorityFn(c))];
  const thptLike=records.filter(r=>(r.method==='thpt'||r.method==='thpt-equivalent')&&r.scale===30&&r.scoreType!=='floor');
  if(thptLike.length&&allAcademic.length){
    const latestYear=Math.max(...thptLike.map(r=>r.year||0));
    const latest=thptLike.filter(r=>(r.year||0)===latestYear);
    let bestExt=null;
    let bestUnlisted=null;
    let bestWeighted=null;

    for(const rec of latest){
      const allowed=rec.combinations?.length?rec.combinations:(major.combinations||[]);
      if(allowed.length){
        const extHit=extraAcademic.map(c=>priorityFn(c)).filter(c=>allowed.includes(c.code));
        if(extHit.length){
          const top=extHit.reduce((a,b)=>b.total>a.total?b:a);
          const diff=round2(top.total-rec.value);
          if(!bestExt||diff>bestExt.diff){
            bestExt={
              method:rec.method,
              methodName:rec.method==='thpt-equivalent'?'THPT quy đổi':'THPT',
              year:rec.year,
              comboCode:top.code,
              studentScore:round2(top.total),
              cutoff:rec.value,
              scale:30,
              diff,
            };
          }
        }
      }else if(rec.combinationExpression){
        const calc=computeWeightedExpressionScore(rec,subs);
        if(calc){
          const withPrio=priorityFn({code:calc.comboCode,total:calc.score});
          const diff=round2(withPrio.total-rec.value);
          if(!bestWeighted||diff>bestWeighted.diff){
            bestWeighted={
              method:rec.method,
              methodName:calc.methodName,
              year:rec.year,
              comboCode:calc.comboCode,
              studentScore:round2(withPrio.total),
              cutoff:rec.value,
              scale:30,
              diff,
              nonStandard:true,
            };
          }
        }
      }else if(baseCombos.length){
        // Trường công bố điểm chuẩn THPT/quy đổi chung nhưng không liệt kê từng mã tổ hợp (SGU, NLU, OU, ULAW, PTIT-HCM...)
        const top=baseCombos.reduce((a,b)=>b.total>a.total?b:a);
        const diff=round2(top.total-rec.value);
        if(!bestUnlisted||diff>bestUnlisted.diff){
          bestUnlisted={
            method:rec.method,
            methodName:rec.method==='thpt-equivalent'?'THPT quy đổi (chung)':'THPT (đối chiếu tổ hợp)',
            year:rec.year,
            comboCode:`${top.code}*`,
            studentScore:round2(top.total),
            cutoff:rec.value,
            scale:30,
            diff,
            nonStandard:true,
          };
        }
      }
    }
    if(bestExt)extraMatches.push(bestExt);
    if(bestWeighted)extraMatches.push(bestWeighted);
    if(bestUnlisted)extraMatches.push(bestUnlisted);
  }

  // B. Weighted /40 records without /30 equivalent
  if(!extraMatches.some(m=>m.nonStandard)){
    const weighted40=records.filter(r=>r.method==='thpt-weighted'&&r.scale===40&&r.combinationExpression);
    if(weighted40.length){
      const rec=weighted40[0];
      const calc=computeWeightedExpressionScore(rec,subs);
      if(calc){
        extraMatches.push({
          method:'thpt-weighted',
          methodName:calc.methodName,
          year:rec.year,
          comboCode:calc.comboCode,
          studentScore:calc.score,
          cutoff:rec.value,
          scale:40,
          diff:round2(calc.score-rec.value),
          nonStandard:true,
        });
      }
    }
  }

  // C. Aptitude combinations (V00-V10, H00-H06, M00-M11, T00-T10, N00, S00) + aptitude-thpt (NCEHCM)
  if(aptitudeCombos.length){
    const aptEligible=records.filter(r=>['thpt','thpt-equivalent','aptitude-thpt'].includes(r.method)&&r.scale===30&&r.scoreType!=='floor');
    let bestApt=null;
    for(const rec of aptEligible){
      const allowed=rec.combinations?.length?rec.combinations:(major.combinations||[]);
      const hit=allowed.length
        ?aptitudeCombos.filter(c=>allowed.includes(c.code))
        :(rec.method==='aptitude-thpt'?aptitudeCombos.filter(c=>c.aptitudeExamId==='preschool'):[]);
      if(!hit.length)continue;
      const top=hit.map(c=>priorityFn(c)).reduce((a,b)=>b.total>a.total?b:a);
      const diff=round2(top.total-rec.value);
      if(!bestApt||diff>bestApt.diff){
        bestApt={
          method:'aptitude',
          methodName:'Thi năng khiếu',
          year:rec.year,
          comboCode:top.code,
          studentScore:round2(top.total),
          cutoff:rec.value,
          scale:30,
          diff,
        };
      }
    }
    if(bestApt)extraMatches.push(bestApt);
  }

  // D. Học bạ THPT (/30)
  if(gpa30!=null&&Number.isFinite(Number(gpa30))){
    const hbRecs=records.filter(r=>r.method==='transcript'&&r.scale===30&&r.scoreType!=='floor');
    if(hbRecs.length){
      const latestYear=Math.max(...hbRecs.map(r=>r.year||0));
      const rec=hbRecs.find(r=>(r.year||0)===latestYear)||hbRecs[0];
      const hbVal=round2(Number(gpa30));
      extraMatches.push({
        method:'transcript',
        methodName:'Học bạ THPT',
        year:rec.year,
        comboCode:'Học bạ',
        studentScore:hbVal,
        cutoff:rec.value,
        scale:30,
        diff:round2(hbVal-rec.value),
      });
    }
  }

  // E. Kỳ thi riêng khác (V-SAT /450, H-SCA /30, HSA /150, TSA /100, SAT /1600)
  const otherScores=effectiveScores?.admissionProfile?.otherScores||{};
  const separateExamSpecs=[
    {key:'vsat',method:'vsat',defaultScale:450,label:'V-SAT',code:'V-SAT'},
    {key:'hsca',method:'dgnl-special-hcmue',defaultScale:30,label:'H-SCA (ĐGNL Sư phạm)',code:'H-SCA'},
    {key:'hsa',method:'dgnl-hn',defaultScale:150,label:'HSA (ĐGNL ĐHQG-HN)',code:'HSA'},
    {key:'tsa',method:'tsa',defaultScale:100,label:'TSA (ĐGTD BKHN)',code:'TSA'},
    {key:'sat',method:'sat',defaultScale:1600,label:'SAT',code:'SAT'},
  ];
  for(const spec of separateExamSpecs){
    const rawVal=otherScores[spec.key];
    if(rawVal==null||rawVal===''||!Number.isFinite(Number(rawVal)))continue;
    const examRecs=records.filter(r=>r.method===spec.method&&r.scoreType!=='floor'&&Number.isFinite(r.value));
    if(!examRecs.length)continue;
    const latestYear=Math.max(...examRecs.map(r=>r.year||0));
    const rec=examRecs.find(r=>(r.year||0)===latestYear)||examRecs[0];
    const scale=Number.isFinite(rec.scale)&&rec.scale>0?rec.scale:spec.defaultScale;
    const studentVal=round2(Number(rawVal));
    extraMatches.push({
      method:spec.method,
      methodName:spec.label,
      year:rec.year,
      comboCode:spec.code,
      studentScore:studentVal,
      cutoff:rec.value,
      scale,
      diff:round2(studentVal-rec.value),
    });
  }

  return extraMatches;
}

function isCompositeComboCompatible(major,scores){
  const knownCodes=major.combinations||[];
  if(!knownCodes.length)return true;
  if(scores?.dgnl!=null&&scores.dgnl!=='')return true;
  const studentCodes=(scores?.combinations||[]).map(c=>c.code);
  if(!studentCodes.length)return true;
  const allStandard=knownCodes.every(code=>Boolean(comboDictionary[code]));
  if(!allStandard)return true;
  return knownCodes.some(code=>studentCodes.includes(code));
}

function defaultNormalize(text=''){
  return String(text).toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
}

function classifyTier(diff30){
  if(diff30<-0.5)return 'reach';
  if(diff30<=0.5)return 'match';
  return 'safe';
}

/**
 * Ước tính học phí thực đóng/năm (VNĐ) để lọc ngân sách chính xác (không để lọt mức ≈42tr/năm hay học phí/kỳ vượt trần).
 */
export function effectiveAnnualTuitionVnd(major,university=null){
  const policy=getTuitionPolicyInfo(major,university);
  if(policy.tuitionSupport?.fullExempt){
    return 0;
  }

  let annual=comparableAnnualTuition(major);
  if(annual==null){
    const est=estimatedAnnualTuition(major);
    if(est?.max>0)annual=est.max;
  }
  if(annual==null&&major?.tuition&&Number.isFinite(major.tuition.value)){
    const period=(major.tuition.period||'').toLowerCase();
    if(period.includes('năm'))annual=major.tuition.value;
    else if(period.includes('học kỳ')||period.includes('kỳ'))annual=major.tuition.value*2;
  }
  if(annual==null){
    const ref=SCHOOL_TUITION_RANGES[major?.universityId];
    if(ref?.min>0)annual=ref.min*1_000_000;
  }

  if(annual!=null&&policy.tuitionSupport&&['reduce-70','reduce-70-college'].includes(policy.tuitionSupport.id)){
    return Math.round(annual*0.3);
  }
  return annual;
}

export function getSmartSuggestions({
  majors=[],
  universities=[],
  hollandScores=null,
  scores=null,
  compositeMap=null,
  gpa30=null,
  aptitudeScores=null,
  mode='holland',
  selectedMajors=[],
  method='all',
  aboveTolerance,
  belowTolerance,
  includePriority=true,
  selectedFields=null,
  schoolFilters=null,
  areas=[],
  policyFilter='all',
  budget='',
  search='',
  normalizeText=defaultNormalize,
}){
  const methodMeta=SUGGESTION_METHOD_DEFAULTS[method]||SUGGESTION_METHOD_DEFAULTS.all;
  const x=Number.isFinite(Number(aboveTolerance))?Math.max(0,Number(aboveTolerance)):methodMeta.above;
  const y=Number.isFinite(Number(belowTolerance))?Math.max(0,Number(belowTolerance)):methodMeta.below;

  const {rankedFields,defaultFieldIds}=getRecommendedHollandFields(hollandScores,{majors});
  const useSelectedMajors=mode==='majors'&&Array.isArray(selectedMajors)&&selectedMajors.length>0;
  const activeFieldIds=Array.isArray(selectedFields)&&selectedFields.length
    ?[...new Set(selectedFields.map(id=>LEGACY_FIELD_TO_MOET[id]||id).filter(id=>Boolean(fields[id])))]
    :defaultFieldIds;

  const {effectiveScores,area,group,bonusPoints,hasPriorityOrBonus}=buildEffectiveScores(scores,{includePriority});
  const normAptitude=normalizeAptitudeScores(aptitudeScores||{});
  const {extraAcademic,aptitudeCombos}=buildExtendedCombinations(effectiveScores?.subjects||{},normAptitude);
  const applyPrio=combo=>{
    if(!includePriority||!hasPriorityOrBonus)return combo;
    const p=calculatePriorityBonus({rawTotal:combo.total,area,group,bonusPoints});
    return {...combo,rawTotal:combo.total,total:p.finalTotal};
  };

  const uniMap=new Map(universities.map(u=>[u.id,u]));
  const query=normalizeText(search.trim());

  let candidates=majors.filter(m=>{
    if(useSelectedMajors){
      if(!matchesSelectedMajor(m,selectedMajors))return false;
    }else if(!activeFieldIds.includes(LEGACY_FIELD_TO_MOET[m.field]||m.field)){
      return false;
    }
    const uni=uniMap.get(m.universityId);
    if(!uni)return false;
    if(schoolFilters&&!matchesSchoolFilter(uni,schoolFilters))return false;
    if(areas?.length&&!matchesMultiAreas(uni,areas))return false;
    if(policyFilter&&policyFilter!=='all'&&!(Array.isArray(policyFilter)&&!policyFilter.length)&&!matchesPolicyFilter(m,uni,policyFilter))return false;
    if(budget!==''&&budget!=null){
      const limit=Number(budget)*1_000_000;
      const annual=effectiveAnnualTuitionVnd(m,uni);
      if(annual==null||annual>limit)return false;
    }
    if(query){
      const pInfo=getTuitionPolicyInfo(m,uni);
      const hay=normalizeText(`${m.name} ${m.code||''} ${uni.name} ${uni.id} ${fields[m.field]?.name||''} ${pInfo.tuitionSupport?.searchTerms||''} ${pInfo.tuitionSupport?.shortLabel||''}`);
      if(!hay.includes(query))return false;
    }
    return true;
  });

  const items=[];
  const separateItems=[];
  let outOfRange=0;
  let noCutoff=0;

  for(const major of candidates){
    const university=uniMap.get(major.universityId);
    const policy=getTuitionPolicyInfo(major,university);
    const fit=hollandScores?fieldInterestFit(hollandScores,major.field):null;

    const baseMatches=compareAllMatchedMethods(major,effectiveScores,compositeMap);
    const flexMatches=collectFlexibleMatches({
      major,
      effectiveScores,
      extraAcademic,
      aptitudeCombos,
      gpa30,
      priorityFn:applyPrio,
    });
    // Avoid duplicating THPT if exact THPT already matched
    const hasExactThpt=baseMatches.some(m=>m.method==='thpt'||m.method==='thpt-equivalent');
    const mergedMatches=[
      ...baseMatches,
      ...flexMatches.filter(m=>!(hasExactThpt&&(m.method==='thpt'||m.method==='thpt-equivalent'||m.method==='thpt-weighted'))),
    ];

    const rawMatches=mergedMatches
      .filter(m=>matchesSelectedMethod(m,methodMeta.id))
      .filter(m=>m.method!=='composite'||isCompositeComboCompatible(major,effectiveScores));

    // Tự tính điều kiện xét tuyển Cao đẳng (Tốt nghiệp THPT / Học bạ ≥ 15,0/30)
    const wantsCollegeFloor=
      schoolFilters?.level==='college'||
      (Array.isArray(policyFilter)&&policyFilter.includes('reduce-70'))||
      policyFilter==='tuition-support'||
      methodMeta.id==='transcript';

    if(!rawMatches.length){
      const collegeEval=(methodMeta.id==='all'||methodMeta.id==='transcript'||methodMeta.id==='thpt')
        ?evaluateCollegeGraduationEligibility(major,university,effectiveScores,gpa30,{allowTranscript:methodMeta.id==='transcript'})
        :null;

      if(collegeEval){
        const diff30=collegeEval.diff;
        const inRange=(diff30>=-x-1e-9&&diff30<=y+1e-9)||(wantsCollegeFloor&&collegeEval.eligible);
        if(inRange){
          const tier=collegeEval.eligible?'safe':'reach';
          items.push({
            major,
            university,
            fit,
            tier,
            policy,
            primaryMatch:{
              method:'college-graduation',
              methodName:collegeEval.methodName,
              year:2026,
              comboCode:collegeEval.comboCode,
              studentScore:collegeEval.studentScore,
              cutoff:collegeEval.threshold,
              scale:30,
              diff:diff30,
              diff30,
              cutoff30:collegeEval.threshold,
              inRange:true,
              isCollegeFloor:true,
              eligible:collegeEval.eligible,
              hasFailingSubject:collegeEval.hasFailingSubject,
            },
            otherMatches:[],
            diff30,
            cutoff30:collegeEval.threshold,
          });
          continue;
        }
      }

      noCutoff++;
      const route=classifySeparateAdmissionRoute(major,university,normAptitude);
      const matchesMethodTab=methodMeta.id==='all'||(methodMeta.id==='aptitude'&&Boolean(route.examId))||(methodMeta.id==='transcript'&&route.routeLabel.includes('học bạ'));
      if(matchesMethodTab){
        separateItems.push({
          major,
          university,
          fit,
          policy,
          routeLabel:route.routeLabel,
          examId:route.examId,
          examMeta:route.examMeta,
          studentAptitudeScore:route.studentAptitudeScore,
          collegeEligibility:collegeEval,
        });
      }
      continue;
    }

    const enrichedMatches=rawMatches.map(m=>{
      const diff30=round2(m.diff*(30/m.scale));
      const cutoff30=round2(m.cutoff*(30/m.scale));
      const inRange=methodMeta.id==='all'
        ?(diff30>=-x-1e-9&&diff30<=y+1e-9)
        :(m.diff>=-x-1e-9&&m.diff<=y+1e-9);
      return {...m,diff30,cutoff30,inRange};
    });

    const inRangeMatches=enrichedMatches.filter(m=>m.inRange);
    if(!inRangeMatches.length){
      outOfRange++;
      continue;
    }

    // Prefer exact THPT / aptitude / THPT-equivalent if available in-range; otherwise pick highest diff30
    const primaryMatch=[...inRangeMatches].sort((a,b)=>{
      const rank=m=>m.method==='thpt'&&!m.nonStandard?4:m.method==='aptitude'?4:m.method==='thpt-equivalent'&&!m.nonStandard?3:m.nonStandard?2:1;
      if(rank(a)!==rank(b))return rank(b)-rank(a);
      return b.diff30-a.diff30;
    })[0];

    const tier=classifyTier(primaryMatch.diff30);

    items.push({
      major,
      university,
      fit,
      tier,
      policy,
      primaryMatch,
      otherMatches:enrichedMatches.filter(m=>m!==primaryMatch),
      diff30:primaryMatch.diff30,
      cutoff30:primaryMatch.cutoff30,
    });
  }

  // Sort strictly from top to bottom:
  // 1. Most negative diff30 first (highest cutoff relative to student: Reach -> Match -> Safe)
  // 2. Higher Holland fit breaks ties
  // 3. Higher normalized cutoff
  // 4. Alphabetical Vietnamese name
  items.sort((a,b)=>{
    if(Math.abs(a.diff30-b.diff30)>1e-9)return a.diff30-b.diff30;
    if((b.fit??-1)!==(a.fit??-1))return (b.fit??-1)-(a.fit??-1);
    if(Math.abs(b.cutoff30-a.cutoff30)>1e-9)return b.cutoff30-a.cutoff30;
    return a.major.name.localeCompare(b.major.name,'vi');
  });

  // Sort separate-exam items: Công an / Quân đội first -> matching entered aptitude exam -> state tuition support -> university level -> Holland fit -> name
  separateItems.sort((a,b)=>{
    const aPolice=a.examId==='police'||a.university?.id==='ANND'?1:0;
    const bPolice=b.examId==='police'||b.university?.id==='ANND'?1:0;
    if(aPolice!==bPolice)return bPolice-aPolice;
    const aHasApt=a.studentAptitudeScore!=null?1:0;
    const bHasApt=b.studentAptitudeScore!=null?1:0;
    if(aHasApt!==bHasApt)return bHasApt-aHasApt;
    const aSup=a.policy?.isTuitionSupport?1:0;
    const bSup=b.policy?.isTuitionSupport?1:0;
    if(aSup!==bSup)return bSup-aSup;
    const aUni=a.university?.educationLevel==='college'?0:1;
    const bUni=b.university?.educationLevel==='college'?0:1;
    if(aUni!==bUni)return bUni-aUni;
    if((b.fit??-1)!==(a.fit??-1))return (b.fit??-1)-(a.fit??-1);
    return a.major.name.localeCompare(b.major.name,'vi');
  });

  const reach=items.filter(i=>i.tier==='reach').length;
  const match=items.filter(i=>i.tier==='match').length;
  const safe=items.filter(i=>i.tier==='safe').length;

  return {
    items,
    separateItems,
    counts:{total:items.length,reach,match,safe,outOfRange,noCutoff,separate:separateItems.length},
    activeFieldIds,
    rankedFields,
    defaultFieldIds,
    method:methodMeta.id,
    methodMeta,
    aboveTolerance:x,
    belowTolerance:y,
    hasPriorityOrBonus,
    area,
    group,
    bonusPoints,
    effectiveScores,
  };
}
