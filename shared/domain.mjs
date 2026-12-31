import {estimatedAnnualTuition} from './programme-facts.mjs';
import {majorIdentity} from './major-selection.mjs';
import {MOET_FIELDS, LEGACY_FIELD_TO_MOET} from './moet-fields.mjs';
export const groups = {
  R: {
    name: "Thực tế",
    color: "#e4933e",
    description:
      "Bạn hứng thú với việc tạo ra sản phẩm cụ thể, trực tiếp chạm tay vào công cụ, máy móc, kỹ thuật hoặc làm việc trong không gian năng động thay vì ngồi bàn giấy thuần lý thuyết.",
    detail:
      "Bạn thường học nhanh nhất khi được thực hành, thử nghiệm và nhìn thấy kết quả rõ ràng trước mắt. Bạn đề cao sự chân thành, tính thực tế, khả năng xử lý vấn đề gọn gàng và cảm thấy thỏa mãn khi tự tay xây dựng, sửa chữa hoặc vận hành một hệ thống chạy trơn tru.",
    strengths: "Kiên nhẫn, khéo léo, tư duy kỹ thuật trực quan, chịu khó với công việc thực địa và không ngại bắt tay vào làm.",
    environment: "Phòng thí nghiệm, xưởng thực hành, công trường, trung tâm kỹ thuật, không gian ngoài trời hoặc môi trường đề cao sản phẩm thực tế.",
    action:
      "Thử lắp ráp một mô hình, tham gia câu lạc bộ robotics hoặc một dự án thực hành.",
  },
  I: {
    name: "Nghiên cứu",
    color: "#5288dc",
    description:
      "Bạn thích tìm hiểu nguyên nhân gốc rễ, phân tích dữ liệu, đặt câu hỏi \"vì sao\" và khám phá quy luật vận hành đằng sau sự vật thay vì chỉ chấp nhận câu trả lời có sẵn.",
    detail:
      "Bạn có xu hướng tư duy độc lập, tò mò trí tuệ và thích giải những bài toán phức tạp đòi hỏi sự tập trung sâu. Khi đối mặt với vấn đề mới, bạn thường quan sát kỹ, tìm bằng chứng và lập luận logic trước khi đưa ra kết luận.",
    strengths: "Tư duy phản biện, khả năng tự học mạnh, phân tích logic, giải quyết vấn đề phức tạp và làm việc tập trung.",
    environment: "Môi trường học thuật, nghiên cứu phát triển (R&D), công nghệ, khoa học dữ liệu, y sinh hoặc nơi khuyến khích tư duy độc lập.",
    action:
      "Thử một dự án khoa học nhỏ, giải bài toán dữ liệu hoặc học lập trình cơ bản.",
  },
  A: {
    name: "Nghệ thuật",
    color: "#a179d6",
    description:
      "Bạn quan tâm đến việc thể hiện ý tưởng theo cách riêng, nhạy cảm với thẩm mỹ, ngôn từ, hình ảnh, âm thanh và luôn muốn thổi dấu ấn cá nhân vào những gì mình làm.",
    detail:
      "Bạn dễ cảm thấy gò bó trong những khuôn mẫu quá cứng nhắc và thường bật ra nhiều góc nhìn mới mẻ khi được tự do sáng tạo. Bạn có trực giác tốt về cảm xúc, câu chuyện và cách kết nối con người thông qua trải nghiệm giàu cảm hứng.",
    strengths: "Giàu trí tưởng tượng, nhạy bén thẩm mỹ, tư duy linh hoạt, khả năng kể chuyện và tạo ra điểm khác biệt.",
    environment: "Studio thiết kế, truyền thông sáng tạo, kiến trúc, nghệ thuật, nội dung số hoặc môi trường mở, ít rập khuôn.",
    action:
      "Xây dựng một bộ sản phẩm sáng tạo: bài viết, ảnh, thiết kế hoặc video ngắn.",
  },
  S: {
    name: "Xã hội",
    color: "#38aa91",
    description:
      "Bạn thích lắng nghe, đồng hành, chia sẻ kiến thức và tạo ra giá trị tích cực trực tiếp cho con người cũng như cộng đồng xung quanh.",
    detail:
      "Bạn thường nhận ra cảm xúc và nhu cầu của người khác rất tinh tế, dễ tạo sự tin cậy khi trò chuyện và cảm thấy có thêm năng lượng khi giúp ai đó hiểu ra một điều mới hoặc vượt qua khó khăn. Công việc với bạn không chỉ là kết quả trên giấy mà còn là sự kết nối và ý nghĩa nhân văn đằng sau nó.",
    strengths: "Thấu cảm, giao tiếp ấm áp, làm việc nhóm tốt, kiên nhẫn giải thích, biết khích lệ và gắn kết mọi người.",
    environment: "Giáo dục, y tế – chăm sóc sức khỏe, tâm lý, truyền thông cộng đồng, nhân sự hoặc các tổ chức hướng tới con người.",
    action:
      "Tham gia một hoạt động tình nguyện, hướng dẫn học tập hoặc phỏng vấn người trong nghề.",
  },
  E: {
    name: "Quản lý",
    color: "#e87987",
    description:
      "Bạn hứng thú với việc khởi xướng ý tưởng, dẫn dắt tập thể, thuyết phục người khác và nắm bắt cơ hội để biến kế hoạch thành kết quả thực tế.",
    detail:
      "Bạn có nguồn năng lượng chủ động, thích đặt mục tiêu rõ ràng, dám chịu trách nhiệm và không ngại đứng trước đám đông để trình bày quan điểm. Bạn thấy hào hứng trong những môi trường năng động, nơi có sự cạnh tranh lành mạnh và không gian để bứt phá.",
    strengths: "Tự tin, quyết đoán, khả năng thuyết phục, tổ chức nguồn lực và định hướng mục tiêu cho nhóm.",
    environment: "Kinh doanh, quản trị, marketing, khởi nghiệp, tài chính, thương mại hoặc các vai trò điều phối dự án.",
    action:
      "Thử tổ chức một sự kiện nhỏ hoặc lập kế hoạch cho một ý tưởng kinh doanh.",
  },
  C: {
    name: "Nghiệp vụ",
    color: "#65939f",
    description:
      "Bạn thích công việc có cấu trúc rõ ràng, sắp xếp thông tin ngăn nắp, kiểm tra độ chính xác của số liệu và giữ cho mọi quy trình vận hành mạch lạc, đáng tin cậy.",
    detail:
      "Bạn có sự cẩn trọng, kỷ luật và khả năng nhìn ra những chi tiết nhỏ mà người khác dễ bỏ sót. Khi làm việc trong một hệ thống có tiêu chuẩn rõ ràng, bạn phát huy rất tốt tốc độ, tính nhất quán và sự an tâm mà đồng đội luôn tin tưởng.",
    strengths: "Cẩn thận, có tổ chức, tư duy hệ thống, quản lý thời gian tốt và đáng tin cậy với dữ liệu, quy trình.",
    environment: "Tài chính – kế toán, kiểm toán, vận hành, quản trị dữ liệu, logistics, pháp lý hoặc hành chính chuyên nghiệp.",
    action:
      "Thử quản lý ngân sách, xây dựng bảng tính hoặc tổ chức dữ liệu cho một dự án.",
  },
};

const SECONDARY_BLEND={
  R:'kết hợp sự khéo léo, thực tế và tinh thần sẵn sàng xắn tay vào làm ra kết quả cụ thể',
  I:'bổ sung chiều sâu phân tích, thói quen tìm hiểu bản chất và tư duy logic sắc bén',
  A:'thêm nét tinh tế, sáng tạo và cách truyền đạt giàu cảm xúc, không rập khuôn',
  S:'mang lại sự ấm áp, thấu hiểu con người và tinh thần cộng tác hướng tới cộng đồng',
  E:'tạo thêm sự chủ động, khả năng tổ chức, thuyết phục và dẫn dắt công việc tiến lên',
  C:'giúp mọi ý tưởng được triển khai bài bản, chính xác, có kế hoạch và quy trình rõ ràng',
};

export function describeHollandProfile(order){
  const [first,second,third]=order;
  const g1=groups[first],g2=groups[second],g3=groups[third];
  if(!g1||!g2||!g3)return null;
  return {
    headline:g1.description,
    story:g1.detail,
    blend:`Điểm thú vị ở tổ hợp ${first}${second}${third} là bên cạnh trục chính ${g1.name}, bạn còn có nhóm ${g2.name} (${SECONDARY_BLEND[second]}) và nhóm ${g3.name} (${SECONDARY_BLEND[third]}). Nhờ sự giao thoa này, bạn thường tỏa sáng nhất ở những ngành vừa đáp ứng động lực cốt lõi của nhóm ${g1.name}, vừa cho bạn không gian vận dụng tư duy của hai nhóm còn lại.`,
    strengths:g1.strengths,
    environment:g1.environment,
  };
}
// 23 lĩnh vực đào tạo chính thức theo Thông tư 09/2022 & 74/2026/TT-BGDĐT.
// Các khóa cũ (it, engineering, ...) được gắn dạng non-enumerable alias để tương thích ngược
// với các module dữ liệu nội bộ, còn Object.keys(fields) / Object.entries(fields) chỉ trả về đúng 23 mã Bộ GD&ĐT ('14'..'86').
export const fields = { ...MOET_FIELDS };
for (const [legacyKey, moetCode] of Object.entries(LEGACY_FIELD_TO_MOET)) {
  Object.defineProperty(fields, legacyKey, {
    value: fields[moetCode],
    enumerable: false,
    configurable: true,
    writable: false,
  });
}
// Cờ stem: true khớp đúng 8 lĩnh vực STEM theo QĐ 29/2025/QĐ-TTg (42, 44, 46, 48, 51, 52, 54, 58).
export const majorChoiceKey = (major) => {const {field,name}=majorIdentity(major);return `${field}|${name}`;};
export function normalizeSelectedMajorKeys(keys,majors){
  const identities=new Map();
  const byName=new Map();
  for(const major of majors){
    const canon=majorChoiceKey(major);
    identities.set(`${major.field}|${major.name}`,canon);
    identities.set(canon,canon);
    if(!byName.has(major.name))byName.set(major.name,canon);
  }
  const out=[];
  for(const raw of keys){
    if(typeof raw!=='string')continue;
    if(identities.has(raw)){out.push(identities.get(raw));continue;}
    const sep=raw.indexOf('|');
    if(sep>0){
      const prefix=raw.slice(0,sep),name=raw.slice(sep+1);
      const mappedPrefix=LEGACY_FIELD_TO_MOET[prefix];
      if(mappedPrefix&&identities.has(`${mappedPrefix}|${name}`)){
        out.push(identities.get(`${mappedPrefix}|${name}`));
        continue;
      }
      if(mappedPrefix&&byName.has(name)){
        out.push(byName.get(name));
      }
    }
  }
  return [...new Set(out)];
}
// These published HCMUS admission groups explicitly include the named disciplines.
// Show the actual group/advanced program, never fabricate a stand-alone cutoff.
const relatedProgramChoices = {
  'HCMUS-7480101_TT':['48|Khoa học máy tính'],
  'HCMUS-7480201_NN':['48|Khoa học máy tính','48|Công nghệ thông tin','48|Kỹ thuật phần mềm','48|Hệ thống thông tin'],
  'HCMUS-7480201_DKD':['48|Công nghệ thông tin'],
  'HCMUS-7460108_NN':['46|Khoa học dữ liệu','48|Khoa học dữ liệu'],
};
export function matchesSelectedMajor(major, selectedKeys) {
  return selectedKeys.includes(majorChoiceKey(major)) || selectedKeys.includes(`${major.field}|${major.name}`) || relatedProgramChoices[major.id]?.some(key=>selectedKeys.includes(key)) || false;
}
// Editorial, approximate order for discovery only: specialised schools first
// within their discipline. It is not an accredited ranking or admission score.
const schoolOrder = {
  '14': ['HCMUE','HNUE','SGU','CTU','USSH','HUEUNI-UED','UD-UED','AGU','HCMUTE'],
  '21': ['HCMUFA','UAH','HCMCONS','SKDA','HAU','VLU','TDTU','HUTECH'],
  '22': ['USSH','ULIS','USSH-HN','FTU','FTU2','IU','HCMUE','SGU','OU','CTU','AGU'],
  '31': ['USSH','UEH','NEU','USSH-HN','UEL','DAV','HCMUE','SGU','CTU','OU','ULAW','AGU'],
  '32': ['AJC','USSH','UEH','HCMUC','HCMUS','CTU','HUTECH'],
  '34': ['UEH','FTU','NEU','UEL','FTU2','TDTU','HUB','UFM','IU','HCMUT','SGU','OU','CTU','HUIT','TDMU','TVU','TGU','UEF','HSU','VLU','NTTU','LHU','HIU','GDU','BDU','MKU','AGU','HUTECH'],
  '38': ['HLU','ULAW','UEL','UEH','OU','SGU','TDTU','HUB','CTU','TDMU','TGU','TVU','UEF','HSU','VLU','NTTU','HIU','GDU','BDU','AGU','HUTECH'],
  '42': ['HCMUS','HUS','NLU','IU','CTU','HUIT','TDTU','HCMUT','AGU'],
  '44': ['HCMUS','HUS','HCMUT','HCMUNRE','HUMG','CTU','TDTU','IU','AGU'],
  '46': ['HCMUS','HUS','HUST','HCMUT','UIT','IU','NEU','UEH','HCMUE','TDTU','CTU'],
  '48': ['UIT','HUST','HCMUT','UET','HCMUS','PTIT','IU','HCMUTE','TDTU','PTIT-HCM','UEH','UEL','HUIT','SGU','OU','CTU','VGU','TDMU','CTUT','DTHU','TVU','VLU','HSU','NTTU','LHU','VNUF2','HIU','UEF','GDU','BDU','AGU','HUTECH'],
  '51': ['HCMUTE','HUST','HCMUT','IUH','TDTU','IU','UTC2','UTH','HUIT','UIT','CTU','SGU','HUTECH'],
  '52': ['HUST','HCMUT','HCMUTE','DUT','TDTU','IU','HCMUS','IUH','UTC','UTC2','UTH','HUIT','UIT','CTU','SGU','OU','AGU','HUTECH'],
  '54': ['HUST','HCMUT','HUIT','NLU','HCMUTE','CTU','IU','TDTU','HUTECH'],
  '58': ['UAH','HUCE','HAU','HCMUT','HCMUTE','UTC','UTC2','TDTU','CTU','VLU','HUTECH'],
  '62': ['VNUA','NLU','CTU','VNUF','VNUF2','AGU','TVU','DTHU'],
  '64': ['VNUA','NLU','CTU','HUAF','TVU','HUTECH'],
  '72': ['HMU','UMP','HUP','UHS','PNTU','CTUMP','UMP-HUE','IU','CTU','TVU','HIU','NTTU','VLU','LHU','BDU','MKU','HUTECH'],
  '76': ['ULSA','ULSA2','USSH','SGU','OU','CTU','HCMUE'],
  '81': ['UEH','USSH','HCMUC','USH','UPES','SGU','CTU','HUIT','TDTU','HUTECH'],
  '84': ['UTC','UTH','VMU','VAA','UTC2','HCMUT','UEH','FTU','CTU'],
  '85': ['HCMUNRE','HUNRE','HCMUS','NLU','HCMUT','CTU','UAH','AGU'],
  '86': ['T01','T02','ANND','T04','T05','T06','T07','T08','MTA','HVQY','HVKTQS','HVHC','SQLQ1','SQLQ2','HVBP','HVPKKQ','HVHQ'],
};
const generalSchoolOrder=['HCMUT','UIT','HCMUS','UEH','UMP','USSH','IU','UEL','HCMUE','TDTU','ULAW','HCMUTE','HUB','UFM','NLU','OU','SGU','HUIT','UHS','UAH','CTU','VGU','TVU','TDMU','DNU','DTHU','TGU','CTUT','VLUTE','BLU','MTU','UTC2','UTH','VAA','PTIT-HCM','PNTU','HCMUNRE','TLUS','HCMUC','HCMUFA','ULSA2','USH','UPES','VLU','HSU','NTTU','LHU','HIU','UEF','VNUF2','GDU','BDU','MKU','AGU','HUTECH'];
export function schoolDiscoveryPriority(id,field){
  const resolved=LEGACY_FIELD_TO_MOET[field]||field;
  const list=schoolOrder[resolved]||generalSchoolOrder,i=list.indexOf(id),fallback=generalSchoolOrder.indexOf(id);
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
  const rawScores = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  const counts = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  for (const question of questions) {
    const value = answers[question.id];
    if (!Number.isInteger(value) || value < 1 || value > 5)
      throw new Error("Vui lòng trả lời đủ các câu hỏi với mức từ 1 đến 5.");
    rawScores[question.group] += value;
    counts[question.group] += 1;
  }
  // Quy đổi đồng nhất về thang 10–50/nhóm (60 câu = 10 câu/nhóm giữ nguyên; 30 câu Mini-IP = 5 câu/nhóm nhân đúng 2).
  const scores = Object.fromEntries(
    Object.keys(groups).map((key) => [
      key,
      counts[key] > 0 && counts[key] !== 10
        ? Math.round((rawScores[key] / counts[key]) * 10)
        : rawScores[key],
    ]),
  );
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

const RIASEC_KEYS = ["R", "I", "A", "S", "E", "C"];

/**
 * Tính mức độ phù hợp 0–100% theo vector 6 chiều RIASEC (tham chiếu O*NET Occupational Interest Profiles, thang 1–7).
 * Kết hợp cường độ quan tâm có trọng số (55%) và tương quan hình dạng hồ sơ Pearson 6 chiều (45%).
 * Giữ trung tính 0/50/100 khi toàn bộ câu trả lời đồng đều (toàn 10, 30 hoặc 50).
 */
export function fieldInterestFit(scores, fieldIdOrProfile) {
  if (!scores) return null;
  const profile = typeof fieldIdOrProfile === "string"
    ? fields[fieldIdOrProfile]?.riasec
    : fieldIdOrProfile?.riasec || fieldIdOrProfile;
  if (!profile) {
    const fallbackCode = typeof fieldIdOrProfile === "string" ? fields[fieldIdOrProfile]?.holland : null;
    return fallbackCode ? interestFit(scores, fallbackCode) : null;
  }
  const sv = RIASEC_KEYS.map((k) => Math.min(1, Math.max(0, ((scores[k] ?? 30) - 10) / 40)));
  const vv = RIASEC_KEYS.map((k) => Math.min(1, Math.max(0, ((profile[k] ?? 4) - 1) / 6)));
  const wSum = vv.reduce((a, b) => a + b, 0) || 1;
  const wFit = sv.reduce((sum, s, i) => sum + s * vv[i], 0) / wSum;
  const ms = sv.reduce((a, b) => a + b, 0) / 6;
  const mv = vv.reduce((a, b) => a + b, 0) / 6;
  let num = 0, ds = 0, dv = 0;
  for (let i = 0; i < 6; i++) {
    num += (sv[i] - ms) * (vv[i] - mv);
    ds += (sv[i] - ms) ** 2;
    dv += (vv[i] - mv) ** 2;
  }
  if (ds <= 1e-9 || dv <= 1e-9) return Math.round(wFit * 100);
  const r = num / Math.sqrt(ds * dv);
  const corr = (r + 1) / 2;
  return Math.round(Math.min(100, Math.max(0, (0.55 * wFit + 0.45 * corr) * 100)));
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
const NORTH_PROVINCES=['Hà Nội','TP. Hải Phòng','Thái Nguyên','Vĩnh Phúc','Thái Bình','Quảng Ninh','Nam Định','Hải Dương','Bắc Ninh','Bắc Giang','Hưng Yên','Phú Thọ','Ninh Bình','Sơn La','Tuyên Quang'];
const CENTRAL_PROVINCES=['TP. Đà Nẵng','TP. Huế','Thanh Hóa','Nghệ An','Hà Tĩnh','Quảng Bình','Quảng Trị','Quảng Nam','Quảng Ngãi','Bình Định','Phú Yên','Khánh Hòa','Ninh Thuận','Bình Thuận','Kon Tum','Gia Lai','Đắk Lắk','Đắk Nông','Lâm Đồng'];
const SOUTH_PROVINCES=['TP. Hồ Chí Minh','TP. Cần Thơ','An Giang','Đồng Nai','Vĩnh Long','Đồng Tháp','Cà Mau','Tây Ninh','Long An','Hậu Giang','Kiên Giang','Bình Dương','Bà Rịa – Vũng Tàu'];

export function matchesSchoolFilter(school,filter) {
  if(!filter)return true;
  if(typeof filter==='object')return ['area','level','type','system'].every(key=>{
    const values=schoolFilterValues(filter[key]);
    return !values.length||values.some(value=>matchesSchoolFilter(school,`${key}:${value}`));
  });
  if(filter==='area:north')return NORTH_PROVINCES.includes(school.province);
  if(filter==='area:central')return CENTRAL_PROVINCES.includes(school.province);
  if(filter==='area:south')return SOUTH_PROVINCES.includes(school.province);
  if(filter==='area:hanoi')return school.province==='Hà Nội';
  if(filter==='area:haiphong')return school.province==='TP. Hải Phòng';
  if(filter==='area:thainguyen')return school.province==='Thái Nguyên';
  if(filter==='area:danang')return school.province==='TP. Đà Nẵng';
  if(filter==='area:hue')return school.province==='TP. Huế';
  if(filter==='area:nghean')return school.province==='Nghệ An';
  if(filter==='area:cantho')return school.province==='TP. Cần Thơ';
  if(filter.startsWith('area:'))return school.province===(filter.slice(5)==='hcm'?'TP. Hồ Chí Minh':filter.slice(5));
  if(filter.startsWith('level:'))return (school.educationLevel||'university')===filter.slice(6);
  if(filter.startsWith('type:'))return school.institutionType===filter.slice(5);
  if(filter==='system:vnu-hcm')return school.system==='ĐHQG-HCM';
  if(filter==='system:vnu-hn')return school.system==='ĐHQG Hà Nội';
  if(filter==='system:ud')return school.system==='Đại học Đà Nẵng';
  if(filter==='system:hueuni')return school.system==='Đại học Huế';
  if(filter==='system:tnu')return school.system==='Đại học Thái Nguyên';
  if(filter==='system:police-military')return school.system==='Công an & Quân đội'||['ANND','TDNU'].includes(school.id);
  if(filter==='system:ctu')return school.id==='CTU';
  if(filter==='system:other')return !['ĐHQG-HCM','ĐHQG Hà Nội','Đại học Đà Nẵng','Đại học Huế','Đại học Thái Nguyên','Công an & Quân đội'].includes(school.system)&&!['CTU','ANND','TDNU'].includes(school.id);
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
