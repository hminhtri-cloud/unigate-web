// Discovery identities only: never rewrite programme names, codes or evidence.
// Merge named delivery/campus variants only when their programme code confirms
// the same underlying discipline. Specialisations and joint admission groups stay separate.
const deliveryCodes=new Map([
  ['Bảo vệ thực vật','7620112'],['Công nghệ sinh học','7420201'],['Công nghệ thực phẩm','7540101'],
  ['Nuôi trồng thủy sản','7620301'],['Thú y','7640101'],['Kế toán','7340301'],
  ['Kinh doanh nông nghiệp','7620114'],['Kinh doanh quốc tế','7340120'],['Kinh tế nông nghiệp','7620115'],
  ['Logistics và Quản lý chuỗi cung ứng','7510605'],['Quản trị dịch vụ du lịch và lữ hành','7810103'],
  ['Quản trị kinh doanh','7340101'],['Tài chính – Ngân hàng','7340201'],
  ['Công nghệ kỹ thuật hóa học','7510401'],['Công nghệ vật liệu','7510402'],
  ['Kỹ thuật cơ khí','7520103'],['Kỹ thuật điện','7520201'],['Kỹ thuật điện tử – viễn thông','7520207'],
  ['Kỹ thuật điều khiển và tự động hóa','7520216'],['Kỹ thuật xây dựng','7580201'],
  ['Khoa học môi trường','7440301'],['Công nghệ thông tin','7480201'],['Hệ thống thông tin','7480104'],
  ['Khoa học dữ liệu','7460108'],['Khoa học máy tính','7480101'],['Kỹ thuật phần mềm','7480103'],
  ['Mạng máy tính và truyền thông dữ liệu','7480102'],['Ngôn ngữ Anh','7220201'],['Luật','7380101'],
  ['Hải dương học','7440228'],['Hóa học','7440112'],['Khoa học vật liệu','7440122'],
  ['Toán tin','7460117'],['Toán ứng dụng','7460112'],['Vật lý học','7440102'],
  ['Vật lý y khoa','7520403'],['Du lịch','7810101'],
]);
const fold=name=>name.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('vi');
const displayNames=new Map([...deliveryCodes.keys(),
  'Đảm bảo chất lượng và an toàn thực phẩm','Giáo dục mầm non','Giáo dục tiểu học','Giáo dục thể chất',
].map(name=>[fold(name),name]));
const fieldsByName={
  'Công nghệ sinh học':'bio','Công nghệ tài chính':'business','Hóa dược':'health',
  'Khoa học môi trường':'environment','Kỹ thuật môi trường':'environment',
  'Kinh tế tài nguyên thiên nhiên':'environment','Kỹ thuật xây dựng công trình thủy':'engineering',
  'Quản lý công nghiệp':'business','Quản trị dịch vụ du lịch và lữ hành':'tourism',
  'Quan hệ quốc tế':'social','Giáo dục thể chất':'sports','Vật lý kỹ thuật':'engineering',
};
const deliverySuffix=/\s*\((?:chất lượng cao|tăng cường tiếng Anh|chương trình tiên tiến|cơ sở Hậu Giang|khu Sóc Trăng)\)$/i;
export function majorIdentity(major){
  let name=major.name.normalize('NFC').trim().replace(/\s+/g,' ');
  const base=name.replace(deliverySuffix,'');
  const canonicalBase=displayNames.get(fold(base))||base;
  const code=String(major.code||'').match(/^(\d{7})(?:C|T|H|S|_DKD|_TT)$/i)?.[1];
  if(base!==name&&code&&deliveryCodes.get(canonicalBase)===code)name=canonicalBase;
  name=displayNames.get(fold(name))||name;
  if(fold(name)==='ngôn ngữ hàn'&&major.code==='7220210')name='Ngôn ngữ Hàn Quốc';
  return {name,field:fieldsByName[name]||major.field};
}

export function toggleMajorGroup(selectedKeys,choices){
  const keys=new Set(choices.map(choice=>choice.key));
  if(!keys.size)return selectedKeys;
  return [...keys].every(key=>selectedKeys.includes(key))
    ?selectedKeys.filter(key=>!keys.has(key))
    :[...new Set([...selectedKeys,...keys])];
}
