// Read 2026-11-26: exact programme tables and current-year rules, not inferred
// from a composite cutoff. Keep personal missing inputs separate from coverage.
export const criteriaCheckedAt='2026-11-26';
export const criteriaSources={
  UIT:'https://tuyensinh.uit.edu.vn/sites/default/files/uploads/files/202607/dean_moi.pdf',
  UITfloor:'https://tuyensinh.uit.edu.vn/2026-thong-bao-nguong-dam-bao-chat-luong-dau-vao-theo-phuong-thuc-xet-tuyen-tong-hop-nam-2026',
  HCMUS:'https://tuyensinh.hcmus.edu.vn/2026-thong-bao-ve-phuong-thuc-xet-tuyen-2/',
  HCMUStable:'https://tuyensinh.hcmus.edu.vn/wp-content/uploads/2026/06/2026_phuluc21.pdf',
  HCMUT:'https://hcmut.edu.vn/tuyen-sinh/dai-hoc-chinh-quy/phuong-thuc-tuyen-sinh/xet-tuyen-tong-hop-2026',
  HCMUTtable:'https://hcmut.edu.vn/tuyen-sinh/dai-hoc-chinh-quy/nganh-va-chi-tieu',
  TVU:'https://tuyensinh.tvu.edu.vn/thong-bao-tuyen-sinh-dai-hoc-he-chinh-quy-dot-1-nam-2026-nguoi-co-bang-tot-nghiep-trung-hoc-pho-thong/',
  TVUdocument:'https://drive.google.com/file/d/1YNY0CoNEg6BTkvhQuUI-A0eYvX0DDzFp/view',
};
const codes=text=>text.split(',');
const uit={
  '7480201':'A00,A01,D01,D07,X06,X26','7480101':'A00,A01,D01,D07,X06,X26',
  '7480104':'A00,A01,D01,D07,D08,X06,X26','7480103':'A00,A01,D01,D07,X06,X26',
  '7480106':'A00,A01,X06,X26','7480102':'A00,A01,D01,D07,X06,X14,X26',
  '7480202':'A00,A01,D01,D07,X06,X26','7340122':'A00,A01,D01,D07,X06,X26',
  '7460108':'A00,A01,D01,X26,X06,D07,A02','7480107':'A00,A01,D01,D07,X06,X26',
  '75202A1':'A00,A01,X06,X26','7320104':'A01,D01,X26,D09,D10,X02',
};
const us={};
function group(target,programCodes,combinations){for(const code of programCodes.split(','))target[code]=combinations;}
group(us,'7420101,7420101_DKD,7420201,7420201_DKD','B08,B00,X15,X16,B03,A02');
group(us,'7440102_DKD,7440102_NN,7440107_DKD,74401a1,7520402,7520403,7520403_DKD','A00,A01,C01,A03,X06,A02');
group(us,'7440112,7440112_DKD,7510401_DKD','A00,B00,C02,D07,X11,X12');
group(us,'7440122,7440122_DKD,7510402,7510402_DKD','A00,C02,C01,A01,D07,B00');
group(us,'7440201_NN,7520501','A00,A07,C01,C04,D01,D10');
group(us,'7440228,7440228_DKD','A00,C01,A01,A02,A04,X06');
group(us,'7440301,7440301_DKD,7510406,7850101','A00,B00,D07,B08,X10,X14');
group(us,'7460101_NN,7460112_DKD,7460117_DKD,7460108_NN,7460108_DKD','A00,A01,B00,D01,X06,B08');
group(us,'7480101_TT,7480107,7480201_DKD,7480201_NN','A00,A01,D07,X26,X06,B08');
group(us,'7520207,7520207_DKD,75202a1','A00,A01,X26,X06,A02,B08');
group(us,'7140103','A00,A01,D01,C01,D07,B00');

// HCMUT publishes subject expressions rather than combination codes. These
// exact sets retain that expression and map only identical dictionary triples.
const bk={};
const common=[['math','physics',['chemistry','english','informatics','technology']]];
for(const code of '106,107,108,109,110,112,115,128,138,140,141,142,145,146,147,151,152,156'.split(','))bk[code]=common;
bk['114']=[['math','chemistry',['biology','physics','english','informatics','technology']],['math','biology',['english']]];
bk['117']=[['math','physics',['literature','english','informatics','chemistry','technology']]];
for(const code of ['123','153'])bk[code]=[...common,['math','english',['literature','chemistry','informatics','technology']]];
for(const code of ['125','155'])bk[code]=[['math','physics',['chemistry','english','technology']],['math','chemistry',['biology','english','technology']]];
bk['129']=[...common,['math','chemistry',['biology','english','informatics','technology']]];
bk['137']=[['math','physics',['biology','chemistry','english','informatics','technology']]];
bk['148']=[...common,['math','literature',['physics','english','informatics','technology']]];
bk['150']=[...common,['math','chemistry',['physics','english','informatics','technology']]];
bk['159']=[...common,['math','chemistry',['english','informatics','technology']]];

const tvu={
  '7480201':'A00,A01,D01,D07,X06,X26,X27','7510301':'A00,A01,A03,C01,X05,X06,X07',
  '7520320':'A01,A02,B00,B08,X06,X10,X14','7420201':'A02,B00,B08,X12,X14,X16,X28',
  '7540101':'A02,B00,B08,X12,X14,X16,X28','7620301':'A02,B00,B08,X12,X14,X16,X28',
  '7640101':'A02,B00,B08,X12,X14,X16,X28','7720101':'B08,B00','7720201':'A00,B00',
  '7720301':'B08,B00','7340101':'A00,A01,A08,D01,X02,X25,X27','7340301':'A00,A01,C01,D01,X25,X26,X53',
  '7380101':'A00,A01,C00,D01,X70,X78,X25','7310101':'A00,A01,C01,D01,X25,X26,X53',
  '7340201':'A00,A01,C01,D01,X25,X53,X55','7510605':'A00,C14,D01,D84,X03,X23,X26',
  '7340122':'A00,A01,C14,X06,X07,X26,X56','7810103':'C00,C04,D01,D15,D14,X70,X74',
  '7220201':'D01,D09,D10,D14,D15,X26,X78',
};

export function addVerifiedAdmissionCriteria(majors,universities,combinations,subjects){
  for(const major of majors){
    const school=major.universityId,code=major.code;
    let list,source,combinationSource,summary,formula,requirements,needs;
    if(school==='UIT'&&uit[code]){
      list=codes(uit[code]);source=criteriaSources.UIT;combinationSource=source;
      summary='PT2 xét tuyển tổng hợp: sử dụng thành phần THPT, ĐGNL ĐHQG-HCM và học bạ; tổ hợp đã xác minh theo đúng mã ngành.';
      formula='Điểm xét tuyển /100 = 47,5% × THPT + 47,5% × ĐGNL + 5% × HB + điểm cộng + điểm ưu tiên (các thành phần chuẩn hóa theo trường).';
      requirements=[code==='75202A1'?'Ngưỡng đầu vào cập nhật 08/7/2026: THPT ≥23/30 và Toán ≥7,5; hoặc ĐGNL ≥761/1200 và thành phần Toán ≥195.':'Ngưỡng đầu vào cập nhật 08/7/2026: THPT ≥22/30 theo tổ hợp; hoặc ĐGNL ĐHQG-HCM ≥717/1200. Đây là điểm nhận hồ sơ, không phải điểm chuẩn.',
        'Tổ hợp có tiếng Anh phải có điểm thi tốt nghiệp THPT môn tiếng Anh; không thay bằng chứng chỉ được miễn thi.',
        'THPT = max(điểm thi, điểm quy đổi từ ĐGNL, văn bằng quốc tế); ĐGNL = max(điểm thi, điểm quy đổi từ THPT, chứng chỉ quốc tế). Quy đổi theo bảng/bách phân vị trường công bố.',
        'HB là điểm trung bình 3 năm của các môn theo tổ hợp cao nhất. Các diện chứng chỉ, giải thưởng và ưu tiên đối chiếu riêng theo đề án.'];
      needs=['Điểm học bạ các môn trong tổ hợp của lớp 10, 11, 12','Dữ liệu quy đổi/bách phân vị giữa các thành phần và thông tin ưu tiên, điểm cộng'];
    }else if(school==='HCMUS'&&us[code]){
      list=codes(us[code]);source=criteriaSources.HCMUS;combinationSource=criteriaSources.HCMUStable;
      summary='PT2 kết hợp điểm THPT hoặc ĐGNL ĐHQG-HCM với học bạ 3 năm; trọng số cập nhật 10/7/2026 là 80%–20%.';
      formula='Học lực /30 = max(0,8 × THPT + 0,2 × HB; 0,8 × ĐGNL quy đổi /30 + 0,2 × HB). Điểm xét tuyển = học lực + điểm cộng + ưu tiên; điểm công bố /100 = 100 × điểm xét tuyển /30.';
      requirements=['THPT và học bạ có thể chọn hai tổ hợp hợp lệ khác nhau, mỗi phần lấy tổ hợp có tổng cao nhất; HB là tổng trung bình 3 năm của 3 môn.',
        'Thí sinh tốt nghiệp/thi THPT 2026 phải có tổ hợp hoặc Toán + Văn + một môn khác đạt ít nhất 15/30 điểm gốc, đồng thời đạt ngưỡng nhận hồ sơ của trường.',
        'ĐGNL quy đổi theo bảng bách phân vị 2026 của trường, không chia tuyến tính 1200 sang 30.',
        'Học bạ phải đủ 3 năm; việc thay thế môn thiếu lớp 10 và điểm cộng/ưu tiên có quy tắc riêng trong thông báo.'];
      if(['74401a1','75202a1'].includes(code))requirements.push('Bán dẫn/vi mạch: có thêm ngưỡng nhóm 20% điểm Toán cao nhất và nhóm 25% điểm tổ hợp cao nhất; nhánh ĐGNL có điều kiện học bạ Toán và điểm quy đổi tương ứng.');
      if(code==='7520402')requirements.push('Kỹ thuật hạt nhân: nhánh THPT cần Toán và Vật lý ≥7,5; nhánh ĐGNL/học bạ có lựa chọn thay thế theo thông báo.');
      needs=['Điểm học bạ 3 năm của các môn trong tổ hợp','Thông tin ưu tiên, điểm cộng; bảng quy đổi bách phân vị nếu dùng ĐGNL'];
    }else if(school==='HCMUT'&&bk[code]){
      const sets=bk[code].flatMap(([a,b,rest])=>rest.map(c=>[a,b,c].sort().join('|')));
      list=Object.entries(combinations).filter(([,triple])=>sets.includes([...triple].sort().join('|'))).map(([key])=>key);
      source=criteriaSources.HCMUT;combinationSource=criteriaSources.HCMUTtable;
      summary='Xét tuyển tổng hợp, chương trình Tiêu chuẩn: có nhánh 2.1 có ĐGNL và nhánh 2.2 không có ĐGNL. Toán được nhân hệ số 2 trong các thành phần quy định.';
      formula='Học lực /100 = 70% × điểm năng lực + 20% × điểm TNTHPT quy đổi + 10% × điểm học THPT quy đổi. Điểm xét tuyển = học lực + điểm cộng + ưu tiên.';
      requirements=['ĐT2.1: điểm năng lực = (tổng ĐGNL có Toán ×2) /15; cần điểm thành phần Toán của bài ĐGNL, không chỉ tổng /1200.',
        'ĐT2.2 không có ĐGNL: điểm năng lực = điểm TNTHPT quy đổi ×0,75.',
        'TNTHPT quy đổi = (tổng 3 môn trong tổ hợp, Toán ×2) /4 ×10; học THPT quy đổi dùng trung bình lớp 10–12, Toán ×2.',
        'Ngưỡng tổng điểm xét tuyển ≥50/100; điểm cộng tối đa 10/100, ưu tiên giảm theo công thức riêng. Ngưỡng không phải điểm chuẩn ngành.',
        'Kết quả ĐGNL và TNTHPT phải của năm 2026. Bản ghi này áp dụng chương trình Tiêu chuẩn, không thay cho TNE/chuyển tiếp quốc tế.'];
      needs=['Điểm học bạ các môn tổ hợp trong lớp 10, 11, 12','Thành phần Toán ĐGNL nếu dùng ĐT2.1; thông tin ưu tiên, thành tích'];
    }else if(school==='TVU'&&tvu[code]){
      list=codes(tvu[code]);source=criteriaSources.TVU;combinationSource=criteriaSources.TVUdocument;
      summary='PT100 sử dụng điểm thi THPT 2026 theo đúng tổ hợp của ngành; các PT200 (học bạ), 416 và 417 (V-SAT) có điều kiện riêng.';
      formula='Điểm xét tuyển PT100 = tổng 3 môn cao nhất trong tổ hợp ngành + điểm ưu tiên theo quy định.';
      requirements=['Theo Thông báo 1076/TB-ĐHTV ngày 29/5/2026, Phụ lục I; thí sinh phải tốt nghiệp và đạt ngưỡng đầu vào của ngành.',
        'Nguồn xét tuyển đối với người thi tốt nghiệp từ 2026: tổ hợp hoặc Toán + Văn + một môn thi khác đạt ≥15/30 điểm gốc; có ngoại lệ miễn thi/đặc cách.',
        'PT416/417 chỉ dùng 3 môn V-SAT trong cùng một đợt thi năm tuyển sinh; không coi là ĐGNL ĐHQG-HCM.'];
      if(['7720101','7720201'].includes(code))requirements.push('Y khoa và Dược học không áp dụng phương thức học bạ PT200; điều kiện ngành sức khỏe thực hiện theo thông báo/ngưỡng công bố.');
      if(code==='7380101')requirements.push('Luật có thêm điều kiện Toán hoặc Ngữ văn theo tổ hợp ≥6,0 và tổng 3 môn ≥18 theo ghi chú trong phụ lục; xem đầy đủ chuẩn chương trình pháp luật.');
      needs=['Đối chiếu ngưỡng đầu vào và hồ sơ tốt nghiệp/ưu tiên theo đúng ngành'];
    }else continue;
    const expression=school==='HCMUT'?bk[code].map(([a,b,rest])=>`${subjects[a]}, ${subjects[b]}, {${rest.map(s=>subjects[s]).join(', ')}}`).join('; '):null;
    major.admissionCriteria={year:2026,programId:major.id,programCode:code,source,combinationSource,checkedAt:criteriaCheckedAt,summary,formula,requirements,needs,combinations:list,...(expression?{combinationExpression:expression}:{}),...(school==='UIT'?{additionalSources:[criteriaSources.UITfloor]}:{})};
    major.combinations=[...list];major.combinationsSource=combinationSource;
    const method=school==='TVU'?'thpt':'composite';
    major.admissionMethods=[...(major.admissionMethods||[]).filter(r=>!(r.method===method&&r.year===2026)),{method,year:2026,source,combinations:[...list],combinationSource,conditionNote:summary}];
    if(school==='TVU')major.admissionYear=2026;
  }
  for(const id of ['UIT','HCMUS','HCMUT','TVU']){
    const u=universities.find(u=>u.id===id);
    if(u)u.coverage+=` Đối chiếu quy định tuyển sinh, tổ hợp và điều kiện năm 2026 cho ${majors.filter(m=>m.universityId===id&&m.admissionCriteria).length} chương trình ngày ${criteriaCheckedAt}; giữ riêng điểm chuẩn, ngưỡng đầu vào và dữ liệu hồ sơ cá nhân còn cần bổ sung.`;
  }
}
