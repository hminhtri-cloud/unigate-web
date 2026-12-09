import {estimatedAnnualTuition} from './programme-facts.mjs';
import {majorIdentity} from './major-selection.mjs';
export const groups = {
  R: {
    name: "Thực tế",
    color: "#e4933e",
    description:
      "Bạn hứng thú với việc tạo ra sản phẩm cụ thể, sử dụng công cụ, máy móc hoặc làm việc ngoài trời.",
    action:
      "Thử lắp ráp một mô hình, tham gia câu lạc bộ robotics hoặc một dự án thực hành.",
  },
  I: {
    name: "Nghiên cứu",
    color: "#5288dc",
    description:
      "Bạn thích tìm hiểu nguyên nhân, phân tích thông tin, đặt câu hỏi và khám phá cách mọi thứ vận hành.",
    action:
      "Thử một dự án khoa học nhỏ, giải bài toán dữ liệu hoặc học lập trình cơ bản.",
  },
  A: {
    name: "Nghệ thuật",
    color: "#a179d6",
    description:
      "Bạn quan tâm đến việc thể hiện ý tưởng, sáng tạo nội dung và tìm những cách diễn đạt riêng.",
    action:
      "Xây dựng một bộ sản phẩm sáng tạo: bài viết, ảnh, thiết kế hoặc video ngắn.",
  },
  S: {
    name: "Xã hội",
    color: "#38aa91",
    description:
      "Bạn thích lắng nghe, hỗ trợ, chia sẻ kiến thức và làm việc có ý nghĩa với cộng đồng.",
    action:
      "Tham gia một hoạt động tình nguyện, hướng dẫn học tập hoặc phỏng vấn người trong nghề.",
  },
  E: {
    name: "Quản lý",
    color: "#e87987",
    description:
      "Bạn hứng thú với việc khởi xướng ý tưởng, thuyết phục, tổ chức nhóm và tạo cơ hội kinh doanh.",
    action:
      "Thử tổ chức một sự kiện nhỏ hoặc lập kế hoạch cho một ý tưởng kinh doanh.",
  },
  C: {
    name: "Nghiệp vụ",
    color: "#65939f",
    description:
      "Bạn thích công việc có cấu trúc rõ ràng, sắp xếp thông tin, kiểm tra số liệu và quản lý quy trình.",
    action:
      "Thử quản lý ngân sách, xây dựng bảng tính hoặc tổ chức dữ liệu cho một dự án.",
  },
};
export const fields = {
  it: {
    name: "Máy tính & Công nghệ thông tin",
    stem: true,
    holland: "IRC",
    description: "Khám phá phần mềm, thuật toán, dữ liệu và hệ thống máy tính.",
    careers:
      "Phát triển phần mềm, phân tích dữ liệu, an toàn thông tin, nghiên cứu AI",
  },
  engineering: {
    name: "Kỹ thuật & Công nghệ",
    stem: true,
    holland: "RIC",
    description:
      "Ứng dụng khoa học để thiết kế, chế tạo và vận hành các hệ thống kỹ thuật.",
    careers:
      "Kỹ sư thiết kế, tự động hóa, điện tử, vận hành và nghiên cứu phát triển",
  },
  science: {
    name: "Khoa học tự nhiên",
    stem: true,
    holland: "IRC",
    description:
      "Tìm hiểu quy luật tự nhiên qua toán học, mô hình hóa và thực nghiệm.",
    careers: "Nghiên cứu, phân tích, phòng thí nghiệm, khoa học dữ liệu",
  },
  bio: {
    name: "Sinh học & Nông nghiệp",
    stem: true,
    holland: "IRS",
    description:
      "Nghiên cứu sự sống, công nghệ sinh học, thực phẩm và sản xuất nông nghiệp.",
    careers:
      "Nghiên cứu sinh học, kiểm nghiệm, công nghệ thực phẩm, nông nghiệp",
  },
  environment: {
    name: "Môi trường & Tài nguyên",
    stem: true,
    holland: "RIS",
    description:
      "Tìm hiểu tài nguyên, hệ sinh thái và giải pháp phát triển bền vững.",
    careers: "Quan trắc, tư vấn môi trường, quản lý tài nguyên",
  },
  business: {
    name: "Kinh tế & Quản lý",
    holland: "ECI",
    description:
      "Tìm hiểu thị trường, tài chính, tổ chức và quyết định kinh doanh.",
    careers:
      "Kinh doanh, marketing, tài chính, kế toán, logistics, phân tích kinh tế",
  },
  law: {
    name: "Luật",
    holland: "EIS",
    description:
      "Nghiên cứu pháp luật, lập luận và giải quyết các vấn đề pháp lý.",
    careers:
      "Pháp chế, tư vấn pháp luật, nghiên cứu chính sách (tùy điều kiện hành nghề)",
  },
  social: {
    name: "Xã hội & Nhân văn",
    holland: "SIA",
    description: "Khám phá con người, văn hóa, xã hội và quan hệ cộng đồng.",
    careers: "Nghiên cứu xã hội, công tác cộng đồng, văn hóa, tư vấn",
  },
  language: {
    name: "Ngôn ngữ & Quốc tế học",
    holland: "ASI",
    description:
      "Tìm hiểu ngôn ngữ, văn hóa và giao tiếp trong bối cảnh quốc tế.",
    careers: "Biên phiên dịch, đối ngoại, truyền thông quốc tế",
  },
  media: {
    name: "Truyền thông & Sáng tạo",
    holland: "AES",
    description:
      "Kết hợp kể chuyện, thiết kế và truyền thông để kết nối với công chúng.",
    careers:
      "Báo chí, sáng tạo nội dung, truyền thông, sản xuất đa phương tiện",
  },
  education: {
    name: "Giáo dục",
    holland: "SIA",
    description: "Nghiên cứu cách học, giảng dạy và phát triển con người.",
    careers:
      "Giáo dục, phát triển học liệu, công nghệ giáo dục, quản lý đào tạo",
  },
  health: {
    name: "Sức khỏe",
    holland: "SIR",
    description:
      "Học về chăm sóc sức khỏe, y học và các kỹ năng chuyên môn liên quan.",
    careers:
      "Chăm sóc sức khỏe, nghiên cứu y sinh, dược (theo điều kiện cấp phép)",
  },
  tourism: {
    name: "Du lịch & Dịch vụ",
    holland: "ESA",
    description:
      "Tổ chức trải nghiệm du lịch, dịch vụ và giao tiếp đa văn hóa.",
    careers: "Lữ hành, điều hành dịch vụ, hướng dẫn, quản trị du lịch",
  },
  sports: {
    name: "Thể dục & Thể thao",
    holland: "RSE",
    description: "Tìm hiểu vận động, huấn luyện, giáo dục thể chất và quản lý hoạt động thể thao.",
    careers: "Giáo dục thể chất, huấn luyện, quản lý thể thao (theo điều kiện hành nghề)",
  },
};
// The field-level STEM flag is an editorial discovery aid, not a determination
// of eligibility for any government scholarship or loan programme.
export const majorChoiceKey = (major) => {const {field,name}=majorIdentity(major);return `${field}|${name}`;};
export function normalizeSelectedMajorKeys(keys,majors){
  const identities=new Map(majors.flatMap(major=>[[`${major.field}|${major.name}`,majorChoiceKey(major)],[majorChoiceKey(major),majorChoiceKey(major)]]));
  return [...new Set(keys.filter(key=>typeof key==='string'&&identities.has(key)).map(key=>identities.get(key)))];
}
// These published HCMUS admission groups explicitly include the named disciplines.
// Show the actual group/advanced program, never fabricate a stand-alone cutoff.
const relatedProgramChoices = {
  'HCMUS-7480101_TT':['it|Khoa học máy tính'],
  'HCMUS-7480201_NN':['it|Khoa học máy tính','it|Công nghệ thông tin','it|Kỹ thuật phần mềm','it|Hệ thống thông tin'],
  'HCMUS-7480201_DKD':['it|Công nghệ thông tin'],
  'HCMUS-7460108_NN':['it|Khoa học dữ liệu'],
};
export function matchesSelectedMajor(major, selectedKeys) {
  return selectedKeys.includes(majorChoiceKey(major)) || selectedKeys.includes(`${major.field}|${major.name}`) || relatedProgramChoices[major.id]?.some(key=>selectedKeys.includes(key)) || false;
}
// Editorial, approximate order for discovery only: specialised schools first
// within their discipline. It is not an accredited ranking or admission score.
const schoolOrder = {
  it: ['UIT','HCMUT','HCMUS','IU','HCMUTE','TDTU','PTIT-HCM','UEH','UEL','HUIT','SGU','OU','CTU','VGU','TDMU','CTUT','DTHU','TVU','VLU','HSU','NTTU','LHU','VNUF2','HIU','UEF','GDU','BDU','AGU','HUTECH'],
  engineering: ['HCMUT','HCMUTE','TDTU','IU','HCMUS','IUH','UTC2','UTH','HUIT','UIT','CTU','SGU','OU','AGU','HUTECH'],
  science: ['HCMUS','HCMUT','UIT','IU','HCMUE','TDTU','CTU','SGU','OU'],
  business: ['UEH','UEL','TDTU','HUB','UFM','IU','HCMUT','SGU','OU','CTU','HUIT','TDMU','TVU','TGU','UEF','HSU','VLU','NTTU','LHU','HIU','GDU','BDU','MKU','AGU','HUTECH'],
  law: ['ULAW','UEL','UEH','OU','SGU','TDTU','HUB','CTU','TDMU','TGU','TVU','UEF','HSU','VLU','NTTU','HIU','GDU','BDU','AGU','HUTECH'],
  health: ['UMP','UHS','PNTU','IU','CTU','TVU','HIU','NTTU','VLU','LHU','BDU','MKU','HUTECH'],
  education: ['HCMUE','SGU','CTU','USSH','AGU','HCMUTE'],
  bio: ['HCMUS','NLU','IU','CTU','HUIT','TDTU','HCMUT','AGU'],
  environment: ['HCMUS','NLU','HCMUT','HCMUNRE','CTU','UAH','AGU'],
  social: ['USSH','HCMUE','SGU','CTU','OU','ULAW','AGU'],
  language: ['USSH','FTU2','IU','HCMUE','SGU','OU','CTU','AGU'],
  media: ['USSH','UEH','HCMUFA','HCMUC','HCMUS','UAH','CTU','HUTECH'],
  tourism: ['UEH','USSH','HCMUC','SGU','CTU','HUIT','HUTECH'],
  sports: ['USH','UPES','TDTU','CTU'],
};
const generalSchoolOrder=['HCMUT','UIT','HCMUS','UEH','UMP','USSH','IU','UEL','HCMUE','TDTU','ULAW','HCMUTE','HUB','UFM','NLU','OU','SGU','HUIT','UHS','UAH','CTU','VGU','TVU','TDMU','DNU','DTHU','TGU','CTUT','VLUTE','BLU','MTU','UTC2','UTH','VAA','PTIT-HCM','PNTU','HCMUNRE','TLUS','HCMUC','HCMUFA','ULSA2','USH','UPES','VLU','HSU','NTTU','LHU','HIU','UEF','VNUF2','GDU','BDU','MKU','AGU','HUTECH'];
export function schoolDiscoveryPriority(id,field){
  const list=schoolOrder[field]||generalSchoolOrder,i=list.indexOf(id),fallback=generalSchoolOrder.indexOf(id);
  return i>=0?i:fallback>=0?list.length+fallback:999;
}
export function schoolProgramGroups(programs,selectedKeys){
  const fieldKeys=new Map();
  for(const key of selectedKeys){const field=key.split('|')[0];if(!fieldKeys.has(field))fieldKeys.set(field,[]);fieldKeys.get(field).push(key);}
  const grouped=new Map([...fieldKeys.keys()].map(field=>[field,[]]));
  for(const program of programs){
    // Use the same selection matching as discovery, including reviewed admission
    // groups and canonical identities whose field differs from the raw catalogue.
    const field=[...fieldKeys].find(([,keys])=>matchesSelectedMajor(program,keys))?.[0]||majorIdentity(program).field;
    if(!grouped.has(field))grouped.set(field,[]);
    grouped.get(field).push(program);
  }
  return [...grouped].filter(([,items])=>items.length).map(([field,items])=>({field,programs:items}));
}
export function sortMatchingSchools(schools, selectedKeys) {
  const fieldsInOrder=[...new Set(selectedKeys.map(key=>key.split('|')[0]))];
  const compare=field=>(a,b)=>schoolDiscoveryPriority(a.id,field)-schoolDiscoveryPriority(b.id,field)||a.name.localeCompare(b.name,'vi')||a.id.localeCompare(b.id);
  const schoolFields=new Map(schools.map(u=>[u.id,new Set(schoolProgramGroups(u.programs,selectedKeys).map(g=>g.field))]));
  const queues=fieldsInOrder.map(field=>schools.filter(u=>schoolFields.get(u.id).has(field)).sort(compare(field)));
  const positions=queues.map(()=>0),seen=new Set(),ordered=[];
  // Each field gets one unseen school per round; shared schools occur only once.
  let added=true;
  while(added){
    added=false;
    queues.forEach((queue,index)=>{
      while(positions[index]<queue.length&&seen.has(queue[positions[index]].id))positions[index]++;
      const school=queue[positions[index]++];
      if(school){seen.add(school.id);ordered.push(school);added=true;}
    });
  }
  return [...ordered,...schools.filter(u=>!seen.has(u.id)).sort(compare())];
}
export function majorChoices(majors) {
  const choices = new Map();
  for (const major of majors) {
    const key = majorChoiceKey(major);
    if (!choices.has(key)) choices.set(key,{key,...majorIdentity(major),holland:major.holland,universities:new Set(),names:new Set(),programCount:0});
    const choice=choices.get(key);
    choice.universities.add(major.universityId);
    choice.names.add(major.name);
    choice.programCount++;
  }
  return [...choices.values()].map(choice=>({...choice,universities:[...choice.universities],names:[...choice.names]}));
}

// Include explicit joint admission groups when they name this discipline, but
// keep the displayed school list honest about group-only admission evidence.
export function majorChoiceDiscovery(majors,universities){
  const choices=majorChoices(majors),schools=new Map(universities.map(u=>[u.id,u]));
  const details=new Map(choices.map(c=>[c.key,{...c,schoolMap:new Map(),highestThpt:null}]));
  for(const major of majors){
    const ownKey=majorChoiceKey(major);
    for(const key of new Set([ownKey,...(relatedProgramChoices[major.id]||[])])){
      const choice=details.get(key),university=schools.get(major.universityId);
      if(!choice||!university)continue;
      const existing=choice.schoolMap.get(university.id);
      choice.schoolMap.set(university.id,{id:university.id,name:university.name,groupOnly:(existing?.groupOnly??true)&&key!==ownKey});
      for(const score of major.admissionScores||[]){
        // Direct, unweighted THPT /30 cutoffs only. Never compare composite,
        // converted, floor, other-exam or historical scores to these values.
        if(score.method!=='thpt'||score.scale!==30||score.year!==2026||!score.source||score.scoreType==='floor'||!Number.isFinite(score.value)||score.value<0||score.value>30)continue;
        const best=choice.highestThpt;
        if(!best||score.value>best.value||(score.value===best.value&&schoolDiscoveryPriority(university.id,choice.field)<schoolDiscoveryPriority(best.universityId,choice.field)))choice.highestThpt={...score,universityId:university.id,programId:major.id,programName:major.name};
      }
    }
  }
  return [...details.values()].map(({schoolMap,...choice})=>({...choice,schools:[...schoolMap.values()].sort((a,b)=>schoolDiscoveryPriority(a.id,choice.field)-schoolDiscoveryPriority(b.id,choice.field)||a.name.localeCompare(b.name,'vi'))}));
}

export function sortMajorChoices(choices,mode='schools'){
  const byName=(a,b)=>a.name.localeCompare(b.name,'vi')||a.field.localeCompare(b.field);
  const bySchool=(a,b)=>schoolDiscoveryPriority(a.schools[0]?.id,a.field)-schoolDiscoveryPriority(b.schools[0]?.id,b.field)||byName(a,b);
  return [...choices].sort((a,b)=>{
    if(mode==='name')return byName(a,b);
    if(mode==='fit')return (b.fit??-1)-(a.fit??-1)||bySchool(a,b);
    if(mode==='thpt')return (b.highestThpt?.value??-1)-(a.highestThpt?.value??-1)||bySchool(a,b);
    return bySchool(a,b);
  });
}
export const subjects = {
  math: "Toán",
  literature: "Ngữ văn",
  physics: "Vật lý",
  chemistry: "Hóa học",
  biology: "Sinh học",
  english: "Tiếng Anh",
  history: "Lịch sử",
  geography: "Địa lý",
  informatics: "Tin học",
  technology: "Công nghệ công nghiệp",
  agriculture: "Công nghệ nông nghiệp",
  economicsLaw: "Giáo dục kinh tế và pháp luật",
  russian: "Tiếng Nga",
  french: "Tiếng Pháp",
  chinese: "Tiếng Trung Quốc",
  german: "Tiếng Đức",
  japanese: "Tiếng Nhật",
  korean: "Tiếng Hàn Quốc",
};
export const combinations = {
  A00: ["math", "physics", "chemistry"],
  A01: ["math", "physics", "english"],
  A02: ["math", "physics", "biology"],
  A03: ["math", "physics", "history"],
  A04: ["math", "physics", "geography"],
  A07: ["math", "history", "geography"],
  B00: ["math", "chemistry", "biology"],
  B03: ["math", "literature", "biology"],
  B08: ["math", "biology", "english"],
  C00: ["literature", "history", "geography"],
  C01: ["math", "literature", "physics"],
  C02: ["math", "literature", "chemistry"],
  C03: ["math", "literature", "history"],
  C04: ["math", "literature", "geography"],
  C05: ["literature", "physics", "chemistry"],
  C06: ["literature", "physics", "biology"],
  C08: ["literature", "chemistry", "biology"],
  D01: ["math", "literature", "english"],
  D02: ["math", "literature", "russian"],
  D03: ["math", "literature", "french"],
  D04: ["math", "literature", "chinese"],
  D05: ["math", "literature", "german"],
  D06: ["math", "literature", "japanese"],
  DD2: ["math", "literature", "korean"],
  D07: ["math", "chemistry", "english"],
  D08: ["math", "biology", "english"],
  D10: ["math", "geography", "english"],
  D09: ["math", "history", "english"],
  D11: ["literature", "physics", "english"],
  D14: ["literature", "history", "english"],
  D15: ["literature", "geography", "english"],
  X06: ["math", "physics", "informatics"],
  X01: ["math", "literature", "economicsLaw"],
  X02: ["math", "literature", "informatics"],
  X03: ["math", "literature", "technology"],
  X04: ["math", "literature", "agriculture"],
  X70: ["literature", "history", "economicsLaw"],
  X74: ["literature", "geography", "economicsLaw"],
  X10: ["math", "chemistry", "informatics"],
  X11: ["math", "chemistry", "technology"],
  X12: ["math", "chemistry", "agriculture"],
  X14: ["math", "biology", "informatics"],
  X15: ["math", "biology", "technology"],
  X16: ["math", "biology", "agriculture"],
  X26: ["math", "informatics", "english"],
  // Exact subject triples in TVU's 2026 notice 1076/TB-ĐHTV, Appendix I.
  // Legacy GDCD codes in the same table are not relabelled as GDKTPL.
  X05: ["math", "physics", "economicsLaw"],
  X07: ["math", "physics", "technology"],
  X25: ["math", "economicsLaw", "english"],
  X27: ["math", "technology", "english"],
  X28: ["math", "agriculture", "english"],
  X53: ["math", "economicsLaw", "informatics"],
  X55: ["math", "economicsLaw", "agriculture"],
  X78: ["literature", "economicsLaw", "english"],
  X23: ["math", "geography", "technology"],
  X56: ["math", "informatics", "technology"],
};
export function combinationScores(values) {
  return Object.entries(combinations)
    .flatMap(([code, keys]) =>
      keys.every(
        (key) =>
          typeof values[key] === "number" && Number.isFinite(values[key]),
      )
        ? [
            {
              code,
              subjects: keys,
              total:
                Math.round(
                  keys.reduce((sum, key) => sum + values[key], 0) * 100,
                ) / 100,
            },
          ]
        : [],
    )
    .sort((a, b) => b.total - a.total || a.code.localeCompare(b.code));
}
export function calculateResult(questions, answers) {
  const scores = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  for (const question of questions) {
    const value = answers[question.id];
    if (!Number.isInteger(value) || value < 1 || value > 5)
      throw new Error("Vui lòng trả lời đủ các câu hỏi với mức từ 1 đến 5.");
    scores[question.group] += value;
  }
  const order = Object.keys(groups).sort((a, b) => scores[b] - scores[a]);
  const tie = order.some(
    (key, index) => index > 0 && scores[key] === scores[order[index - 1]],
  );
  return {
    scores,
    code: order.slice(0, 3).join(""),
    tie,
    uniform: new Set(Object.values(scores)).size === 1,
  };
}
export function interestFit(scores, code) {
  if (!scores) return null;
  // Editorial mapping, NOT a probability of success/admission. Neutral answers => 50.
  const weights = [3, 2, 1];
  return Math.round(
    ([...code].reduce(
      (sum, key, index) => sum + ((scores[key] - 10) / 40) * weights[index],
      0,
    ) /
      6) *
      100,
  );
}
// Only a school's explicitly published 2026 /30 THPT cutoff (or official THPT-equivalent)
// participates in sorting. Never scale /100 or /1200 scores to /30 ourselves.
export function thptSortingScore(major) {
  return (
    major.admissionScores?.find(
      (score) =>
        score.year === 2026 &&
        score.scale === 30 &&
        ["thpt", "thpt-equivalent"].includes(score.method) &&
        (!score.scoreType || score.scoreType === 'cutoff') &&
        Number.isFinite(score.value),
    ) ?? null
  );
}
export function compositeSortingScore(major) {
  const scores = major.admissionScores?.filter(
      (score) =>
        score.year === 2026 &&
        score.scale === 100 &&
        score.method === "composite" &&
        (!score.scoreType || score.scoreType === 'cutoff') &&
        Number.isFinite(score.value),
    ) || [];
  // Do not silently pick DT01 when a school publishes different applicant groups.
  // The lookup filter can narrow the rows to the requested group before sorting.
  if(scores.some(score=>score.applicantGroup)&&new Set(scores.map(score=>score.value)).size>1)return null;
  return scores[0] ?? null;
}
export function admissionGroup(major) {
  // A /30 equivalence published for the SAME composite method (HCMUS) is not a separate THPT route.
  if (
    major.admissionScores?.some(
      (score) => score.method === "composite" && score.year === 2026,
    )
  )
    return "composite";
  if (thptSortingScore(major)) return "thpt";
  return "unverified";
}
export function comparableAnnualTuition(major) {
  const tuition = major.tuition;
  const estimate=estimatedAnnualTuition(major);
  if(estimate)return estimate.max;
  return tuition &&
    ["năm", "năm học"].includes(tuition.period) &&
    !tuition.approximate &&
    tuition.year !== "2025–2026" &&
    Number.isFinite(tuition.value)
    ? tuition.value
    : null;
}
export function partitionByAnnualTuition(majors,budget) {
  if(budget==null||budget==='')return {matching:majors,unknown:[],overBudget:[]};
  const result={matching:[],unknown:[],overBudget:[]},limit=Number(budget)*1_000_000;
  for(const major of majors){
    const annual=comparableAnnualTuition(major);
    if(annual===null)result.unknown.push(major);
    else if(annual<=limit)result.matching.push(major);
    else result.overBudget.push(major);
  }
  return result;
}
export function matchesSchoolFilter(school,filter) {
  if(!filter)return true;
  if(typeof filter==='object')return ['area','level','type','system'].every(key=>{
    const values=schoolFilterValues(filter[key]);
    return !values.length||values.some(value=>matchesSchoolFilter(school,`${key}:${value}`));
  });
  if(filter==='area:cantho')return school.province==='TP. Cần Thơ';
  if(filter==='area:south')return ['TP. Hồ Chí Minh','TP. Cần Thơ','An Giang','Đồng Nai','Vĩnh Long','Đồng Tháp','Cà Mau','Tây Ninh'].includes(school.province);
  if(filter.startsWith('area:'))return school.province===(filter.slice(5)==='hcm'?'TP. Hồ Chí Minh':filter.slice(5));
  if(filter.startsWith('level:'))return (school.educationLevel||'university')===filter.slice(6);
  if(filter.startsWith('type:'))return school.institutionType===filter.slice(5);
  if(filter==='system:vnu-hcm')return school.system==='ĐHQG-HCM';
  if(filter==='system:ctu')return school.id==='CTU';
  if(filter==='system:other')return school.system!=='ĐHQG-HCM'&&school.id!=='CTU';
  if(filter.startsWith('system:'))return school.system===filter.slice(7);
  return school.system===filter;
}
export const schoolFilterValues=value=>Array.isArray(value)?value:value?[value]:[];
export const emptySchoolFilters={area:'',level:'',type:'',system:''};
export function schoolFiltersFromParams(params) {
  const result={...emptySchoolFilters,area:params.get('area')||'',level:params.get('level')||'',type:params.get('type')||''};
  const legacy=params.get('system')||'';
  const key=['area','level','type'].find(key=>legacy.startsWith(`${key}:`));
  if(key){if(!result[key])result[key]=legacy.slice(key.length+1);}else result.system=legacy;
  return result;
}
export const admissionMethodLabel = {
  thpt: "THPT",
  "thpt-equivalent": "Quy đổi theo THPT",
  dgnl: "ĐGNL ĐHQG-HCM",
  composite: "Xét tuyển tổng hợp",
  transcript: "Học bạ THPT",
  'transcript-average': "Học bạ · trung bình năm học",
  combined: "Xét tuyển kết hợp",
  'dgnl-hn': "ĐGNL ĐHQG Hà Nội (HSA)",
  'dgnl-special-hcmue': "ĐGNL chuyên biệt ĐHSP TP.HCM + học bạ",
  tsa: "Đánh giá tư duy Bách khoa Hà Nội",
  vsat: "V-SAT",
  sat: "SAT",
  ib: "IB",
  gpa10: "GPA hệ 10",
  gpa4: "GPA hệ 4",
  interview: "Phỏng vấn",
  talent: "Xét tuyển thẳng theo diện của trường",
  'thpt-weighted': "THPT có trọng số",
  'aptitude-thpt': "THPT kết hợp thi năng khiếu",
  'aptitude-transcript': "Học bạ kết hợp thi năng khiếu",
  'combined-vact': "Kết hợp học bạ + V-ACT",
  'combined-hsa': "Kết hợp học bạ + HSA",
  'combined-tsa': "Kết hợp học bạ + TSA",
  'combined-vsat': "Kết hợp học bạ + V-SAT",
  'combined-sat': "Kết hợp học bạ + SAT",
  'dgnl-equivalent': "ĐGNL · điểm quy đổi do trường công bố",
  'prior-qualification': "Trình độ tương đương · TC01",
};
export function matchesHolland(major, code) {
  // Editorial mapping: prioritize the strongest group and one more from the top three.
  // No field is C-led in this curated catalog, so allow C anywhere to avoid an empty result.
  return Boolean(
    code &&
    (major.holland[0] === code[0] ||
      (code[0] === "C" && major.holland.includes("C"))) &&
    [...code].filter((group) => major.holland.includes(group)).length >= 2,
  );
}
export function sortCatalogMajors(majors, sort, mode = "thpt") {
  const byName = (a, b) =>
    a.name.localeCompare(b.name, "vi") || a.id.localeCompare(b.id);
  const byCutoff = (a, b, direction) => {
    const x =
      (mode === "composite" ? compositeSortingScore(a) : thptSortingScore(a))
        ?.value ?? null;
    const y =
      (mode === "composite" ? compositeSortingScore(b) : thptSortingScore(b))
        ?.value ?? null;
    if (x === null || y === null)
      return x === null && y === null ? byName(a, b) : x === null ? 1 : -1;
    return direction * (x - y) || byName(a, b);
  };
  return [...majors].sort((a, b) => {
    if (mode === "composite") {
      const school = a.universityId.localeCompare(b.universityId);
      if (school) return school; // Never compare composite cutoff values between schools.
    }
    if (sort === "cutoff-desc") return byCutoff(a, b, -1);
    if (sort === "cutoff-asc") return byCutoff(a, b, 1);
    if (sort === "holland-cutoff-desc")
      return (b.fit ?? -1) - (a.fit ?? -1) || byCutoff(a, b, -1);
    if (sort === "holland-cutoff-asc")
      return (b.fit ?? -1) - (a.fit ?? -1) || byCutoff(a, b, 1);
    if (sort === "fit")
      return (b.fit ?? -1) - (a.fit ?? -1) || byCutoff(a, b, -1);
    if (sort === "tuition")
      return (
        (comparableAnnualTuition(a) ?? Infinity) -
          (comparableAnnualTuition(b) ?? Infinity) || byName(a, b)
      );
    return byName(a, b);
  });
}
