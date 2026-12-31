import {fields} from '../shared/domain.mjs';

export const ctumpAdmissionUrl='https://www.ctump.edu.vn/Default.aspx?tabid=1085';
const checkedAt='2026-12-27';

export const ctumpUniversity={
  id:'CTUMP',
  name:'Trường Đại học Y Dược Cần Thơ',
  code:'YCT',
  province:'TP. Cần Thơ',
  website:'https://www.ctump.edu.vn/',
  description:'Đào tạo bác sĩ, dược sĩ và nhân lực khoa học sức khỏe trọng điểm khu vực Đồng bằng sông Cửu Long.',
  coverage:'Đã nhập 14 ngành đại học chính quy năm 2026 (điểm chuẩn THPT, tổ hợp môn và học phí dự kiến 2026–2027); chưa gồm hệ đặt hàng địa phương hoặc chương trình tiếng Anh riêng.',
  source:{
    url:ctumpAdmissionUrl,
    title:'Trường Đại học Y Dược Cần Thơ — Thông tin tuyển sinh đại học chính quy 2026',
    kind:'official',
    checkedAt,
  },
  system:'Trường tại Cần Thơ',
  institutionType:'public',
  region:'Miền Nam',
};

// code|name|field|cutoff2026|combinations|tuitionVnd|years
const rows=`
7720101|Y khoa|health|25.30|B00|63133000|6
7720501|Răng – Hàm – Mặt|health|25.25|B00|63133000|6
7720201|Dược học|health|23.60|A00,B00,B08,D07|63133000|5
7720115|Y học cổ truyền|health|23.55|B00|64050000|6
7720110|Y học dự phòng|health|20.50|A00,B00,B08,D07|64050000|6
7720301|Điều dưỡng|health|22.55|A00,B00,B08,D07|57137000|4
7720302|Hộ sinh|health|19.60|A00,B00,B08,D07|50141000|4
7720401|Dinh dưỡng|health|20.75|A00,B00,B08,D07|50141000|4
7720601|Kỹ thuật xét nghiệm y học|health|23.15|A00,B00,B08,D07|57137000|4
7720602|Kỹ thuật hình ảnh y học|health|22.45|A00,B00,X06|50141000|4
7720603|Kỹ thuật phục hồi chức năng|health|22.85|A00,B00,B08,D07|50141000|4
7720701|Y tế công cộng|health|21.80|B00,C00,D01|50141000|4
7520212|Kỹ thuật y sinh|engineering|22.20|A00,B00,X06|57137000|4
7310401|Tâm lý học|social|24.45|B00,C00,D01|50141000|4
`;

export const ctumpPrograms=rows.trim().split('\n').map(line=>{
  const [code,name,field,cutoff,combosStr,tuitionVnd,yearsStr]=line.split('|');
  const combos=combosStr.split(',');
  const years=Number(yearsStr);
  return {
    id:`CTUMP-${code}`,
    universityId:'CTUMP',
    name,
    code,
    field,
    holland:fields[field].holland,
    description:fields[field].description,
    careers:fields[field].careers,
    editorial:true,
    program:'Đại học chính quy',
    admissionYear:2026,
    tuition:{
      value:Number(tuitionVnd),
      period:'năm học',
      year:'Khóa tuyển 2026–2027',
      source:ctumpAdmissionUrl,
      note:'Học phí dự kiến theo đề án tuyển sinh chính quy 2026–2027 (trường tự chủ tài chính); thực thu phụ thuộc số tín chỉ đăng ký.',
    },
    combinations:combos,
    cutoff:null,
    admissionScores:[
      {
        method:'thpt',
        value:Number(cutoff),
        scale:30,
        year:2026,
        scoreType:'cutoff',
        round:'Đợt 1',
        combinations:combos,
        combinationScope:'same-cutoff',
        source:ctumpAdmissionUrl,
        checkedAt,
        note:'Điểm chuẩn phương thức xét kết quả thi tốt nghiệp THPT năm 2026 (thang 30, đã gồm ưu tiên khu vực/đối tượng).',
      },
    ],
    duration:{
      programId:`CTUMP-${code}`,
      universityId:'CTUMP',
      years,
      source:ctumpAdmissionUrl,
      checkedAt,
      quote:`Thời gian đào tạo chuẩn hệ đại học chính quy: ${years} năm.`,
    },
    source:ctumpUniversity.source,
    admissionsNote:'Trường xét tuyển theo kết quả thi THPT, V-SAT và tuyển thẳng theo đề án năm 2026; kiểm tra tiêu chí phụ nếu bằng điểm.',
    verified:true,
  };
});
