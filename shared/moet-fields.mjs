// 23 Lĩnh vực đào tạo chính thức của giáo dục đại học Việt Nam
// theo Thông tư 09/2022/TT-BGDĐT (cập nhật Thông tư 74/2026/TT-BGDĐT & QĐ 01/2017/QĐ-TTg).
//
// Vector 6 chiều RIASEC (thang 1,00–7,00) được tính trực tiếp bằng trung bình cộng
// từ cơ sở dữ liệu mở O*NET 30.0 Occupational Interest Profiles (Bộ Lao động Hoa Kỳ —
// onetcenter.org/dl_files/database/db_30_0_text/Interests.txt) theo cụm mã nghề SOC đại diện.
// Lưu ý: Lĩnh vực 86 (An ninh, quốc phòng) tham chiếu cụm O*NET 33-xxxx (Protective Service)
// do O*NET không công bố khảo sát RIASEC riêng cho nhóm sĩ quan quân đội (55-xxxx).
//
// Cờ stem: true khớp đúng 8 lĩnh vực STEM theo Quyết định 29/2025/QĐ-TTg:
// 42, 44, 46, 48, 51, 52, 54, 58.

export const ONET_SOURCE_VERSION = 'O*NET 30.0 Occupational Interest Profiles (U.S. Department of Labor)';

export const MOET_FIELDS = {
  '14': {
    code: '14',
    name: 'Khoa học giáo dục & đào tạo giáo viên',
    shortHint: 'Sư phạm, Giáo dục tiểu học/mầm non, Quản lý giáo dục',
    holland: 'SCA',
    riasec: { R: 2.23, I: 3.39, A: 3.67, S: 6.67, E: 3.18, C: 3.76 },
    onetSocs: ['25-2011.00', '25-2021.00', '25-2031.00', '25-2051.00', '25-9031.00', '11-9032.00'],
    description: 'Nghiên cứu khoa học giáo dục, phương pháp giảng dạy và đào tạo giáo viên các cấp.',
    careers: 'Giáo viên các bậc học, phát triển học liệu, công nghệ giáo dục, quản lý giáo dục',
  },
  '21': {
    code: '21',
    name: 'Nghệ thuật',
    shortHint: 'Thiết kế đồ họa/nội thất/thời trang, Mỹ thuật, Âm nhạc, Sân khấu',
    holland: 'AER',
    riasec: { R: 3.33, I: 2.56, A: 6.56, S: 2.8, E: 3.88, C: 2.91 },
    onetSocs: ['27-1013.00', '27-1021.00', '27-1022.00', '27-1024.00', '27-1025.00', '27-2011.00', '27-2012.00', '27-2041.00', '27-2042.00'],
    description: 'Sáng tác, thiết kế mỹ thuật ứng dụng, biểu diễn âm nhạc, sân khấu và điện ảnh.',
    careers: 'Thiết kế đồ họa/thời trang/nội thất, nghệ sĩ biểu diễn, đạo diễn, sản xuất sáng tạo',
  },
  '22': {
    code: '22',
    name: 'Nhân văn',
    shortHint: 'Ngôn ngữ Anh/Trung/Nhật/Hàn, Văn học, Lịch sử, Triết học',
    holland: 'SAI',
    riasec: { R: 2.04, I: 4.32, A: 4.48, S: 5.09, E: 2.81, C: 3.89 },
    onetSocs: ['27-3091.00', '25-1123.00', '25-1124.00', '19-3093.00', '25-1126.00', '27-3043.00'],
    description: 'Nghiên cứu ngôn ngữ, văn hóa, lịch sử, văn học và tư tưởng nhân loại.',
    careers: 'Biên phiên dịch, đối ngoại, nghiên cứu văn hóa – lịch sử, biên tập xuất bản',
  },
  '31': {
    code: '31',
    name: 'Khoa học xã hội & hành vi',
    shortHint: 'Kinh tế học, Tâm lý học, Quan hệ quốc tế, Xã hội học, Khu vực học',
    holland: 'ISC',
    riasec: { R: 2.49, I: 6.5, A: 3.47, S: 3.78, E: 2.83, C: 3.72 },
    onetSocs: ['19-3011.00', '19-3033.00', '19-3041.00', '19-3094.00', '19-3091.00', '19-3092.00'],
    description: 'Phân tích kinh tế vĩ mô, tâm lý, xã hội, chính trị và quan hệ quốc tế.',
    careers: 'Phân tích kinh tế – chính sách, tham vấn tâm lý, nghiên cứu xã hội, đối ngoại',
  },
  '32': {
    code: '32',
    name: 'Báo chí & thông tin',
    shortHint: 'Báo chí, Truyền thông đa phương tiện, Quan hệ công chúng, Lưu trữ',
    holland: 'CAE',
    riasec: { R: 2.23, I: 3.37, A: 4.3, S: 3.04, E: 3.47, C: 4.55 },
    onetSocs: ['27-3023.00', '27-3031.00', '27-3041.00', '25-4022.00', '25-4011.00', '27-4031.00'],
    description: 'Sản xuất nội dung báo chí, truyền thông đa phương tiện, PR và quản trị thông tin.',
    careers: 'Phóng viên, biên tập viên, chuyên viên truyền thông – PR, quản trị thư viện số',
  },
  '34': {
    code: '34',
    name: 'Kinh doanh & quản lý',
    shortHint: 'QTKD, Marketing, Tài chính – Ngân hàng, Kế toán, Kiểm toán, TMĐT',
    holland: 'CEI',
    riasec: { R: 1.43, I: 3.79, A: 1.66, S: 2.74, E: 5.5, C: 5.55 },
    onetSocs: ['11-1021.00', '11-2021.00', '13-1111.00', '13-1161.00', '13-2011.00', '13-2051.00', '13-1081.00', '13-1071.00'],
    description: 'Quản trị doanh nghiệp, tài chính, ngân hàng, kế toán, marketing và thương mại.',
    careers: 'Quản trị kinh doanh, marketing, phân tích tài chính, kế toán – kiểm toán, nhân sự',
  },
  '38': {
    code: '38',
    name: 'Pháp luật',
    shortHint: 'Luật, Luật kinh tế, Luật thương mại quốc tế',
    holland: 'CEI',
    riasec: { R: 1.96, I: 3.97, A: 1.89, S: 3.42, E: 4.76, C: 5.12 },
    onetSocs: ['23-1011.00', '23-1023.00', '23-2011.00', '13-1041.00'],
    description: 'Nghiên cứu hệ thống pháp luật, lập luận pháp lý và giải quyết tranh chấp.',
    careers: 'Pháp chế doanh nghiệp, tư vấn pháp luật, kiểm sát – tòa án (theo điều kiện hành nghề)',
  },
  '42': {
    code: '42',
    name: 'Khoa học sự sống',
    shortHint: 'Sinh học, Công nghệ sinh học, Sinh học ứng dụng',
    stem: true,
    holland: 'IRC',
    riasec: { R: 4.79, I: 7.0, A: 2.31, S: 2.34, E: 1.8, C: 4.04 },
    onetSocs: ['19-1021.00', '19-1022.00', '19-1023.00', '19-1029.01', '19-1042.00'],
    description: 'Nghiên cứu sinh vật, di truyền học, vi sinh và ứng dụng công nghệ sinh học.',
    careers: 'Nghiên cứu sinh học, kiểm nghiệm sinh phẩm, công nghệ sinh học y – nông nghiệp',
  },
  '44': {
    code: '44',
    name: 'Khoa học tự nhiên',
    shortHint: 'Vật lý, Hóa học, Khoa học vật liệu, Địa chất, Hải dương, Khí tượng',
    stem: true,
    holland: 'IRC',
    riasec: { R: 5.37, I: 6.72, A: 2.37, S: 1.86, E: 1.94, C: 4.52 },
    onetSocs: ['19-2012.00', '19-2031.00', '19-2032.00', '19-2042.00', '19-2021.00'],
    description: 'Khám phá quy luật tự nhiên qua vật lý, hóa học, khoa học vật liệu và trái đất.',
    careers: 'Nghiên cứu khoa học, phân tích hóa lý – vật liệu, quan trắc khí tượng – địa chất',
  },
  '46': {
    code: '46',
    name: 'Toán & thống kê',
    shortHint: 'Toán học, Toán ứng dụng, Toán tin, Thống kê, Khoa học dữ liệu',
    stem: true,
    holland: 'ICE',
    riasec: { R: 2.19, I: 6.26, A: 2.18, S: 1.97, E: 2.24, C: 5.72 },
    onetSocs: ['15-2021.00', '15-2041.00', '15-2051.00', '15-2011.00', '15-2031.00'],
    description: 'Mô hình hóa toán học, xác suất thống kê, tối ưu hóa và khoa học dữ liệu.',
    careers: 'Khoa học dữ liệu, phân tích định lượng, định phí bảo hiểm, nghiên cứu toán ứng dụng',
  },
  '48': {
    code: '48',
    name: 'Máy tính & công nghệ thông tin',
    shortHint: 'CNTT, Khoa học máy tính, KTPM, Trí tuệ nhân tạo, ATTT, HTTT',
    stem: true,
    holland: 'CIR',
    riasec: { R: 3.62, I: 5.58, A: 1.79, S: 2.06, E: 2.62, C: 5.84 },
    onetSocs: ['15-1252.00', '15-1221.00', '15-1211.00', '15-1212.00', '15-1244.00', '15-1242.00'],
    description: 'Phát triển phần mềm, trí tuệ nhân tạo, an toàn thông tin, mạng và hệ thống máy tính.',
    careers: 'Kỹ sư phần mềm, kỹ sư AI/dữ liệu, chuyên gia an toàn thông tin, quản trị hệ thống',
  },
  '51': {
    code: '51',
    name: 'Công nghệ kỹ thuật',
    shortHint: 'CNKT Ô tô, Cơ điện tử, Điện – Điện tử, Tự động hóa, Logistics',
    stem: true,
    holland: 'RIC',
    riasec: { R: 6.3, I: 4.89, A: 1.65, S: 1.4, E: 1.54, C: 4.88 },
    onetSocs: ['17-3022.00', '17-3023.00', '17-3024.00', '17-3026.00', '17-3027.00', '49-3023.00'],
    description: 'Triển khai, vận hành, bảo trì và ứng dụng thực tiễn công nghệ kỹ thuật và chuỗi cung ứng.',
    careers: 'Kỹ sư ứng dụng ô tô/điện/cơ điện tử, vận hành dây chuyền, điều phối logistics',
  },
  '52': {
    code: '52',
    name: 'Kỹ thuật',
    shortHint: 'Kỹ thuật Cơ khí, Điện, ĐTVT, Vi mạch bán dẫn, Hóa học, Y sinh, Hàng không',
    stem: true,
    holland: 'RIC',
    riasec: { R: 5.86, I: 5.72, A: 2.03, S: 1.59, E: 2.14, C: 4.76 },
    onetSocs: ['17-2071.00', '17-2072.00', '17-2141.00', '17-2041.00', '17-2011.00', '17-2031.00', '17-2061.00', '17-2112.00'],
    description: 'Nghiên cứu, thiết kế và phát triển hệ thống kỹ thuật chuyên sâu từ vi mạch đến cơ khí, hóa học.',
    careers: 'Kỹ sư thiết kế R&D, thiết kế vi mạch bán dẫn, tự động hóa, kỹ thuật y sinh/hàng không',
  },
  '54': {
    code: '54',
    name: 'Sản xuất & chế biến',
    shortHint: 'Công nghệ thực phẩm, Dệt may, Chế biến thủy sản & lâm sản',
    stem: true,
    holland: 'RCI',
    riasec: { R: 5.62, I: 3.89, A: 2.77, S: 1.6, E: 2.13, C: 4.38 },
    onetSocs: ['19-1012.00', '19-4013.00', '51-3092.00', '51-6092.00', '17-2131.00'],
    description: 'Công nghệ chế biến, bảo quản thực phẩm, dệt may, da giày và kiểm soát chất lượng sản xuất.',
    careers: 'Kỹ sư công nghệ thực phẩm, QA/QC chất lượng, kỹ thuật sản xuất dệt may – chế biến',
  },
  '58': {
    code: '58',
    name: 'Kiến trúc & xây dựng',
    shortHint: 'Kiến trúc, Quy hoạch đô thị, Kỹ thuật xây dựng, Kinh tế xây dựng',
    stem: true,
    holland: 'RCI',
    riasec: { R: 4.66, I: 4.28, A: 2.84, S: 2.32, E: 4.17, C: 4.61 },
    onetSocs: ['17-1011.00', '17-1012.00', '17-2051.00', '19-3051.00', '11-9021.00', '13-1051.00'],
    description: 'Thiết kế kiến trúc, quy hoạch đô thị, thi công kết cấu và quản lý dự án xây dựng.',
    careers: 'Kiến trúc sư, kỹ sư kết cấu – cầu đường, quy hoạch đô thị, quản lý dự án & dự toán',
  },
  '62': {
    code: '62',
    name: 'Nông, lâm nghiệp & thủy sản',
    shortHint: 'Nông học, Chăn nuôi, Bảo vệ thực vật, Lâm học, Nuôi trồng thủy sản',
    holland: 'RIC',
    riasec: { R: 5.46, I: 5.31, A: 1.68, S: 2.33, E: 3.29, C: 3.91 },
    onetSocs: ['19-1013.00', '19-1011.00', '19-1031.00', '19-1032.00', '11-9013.00'],
    description: 'Khoa học cây trồng, chăn nuôi, lâm nghiệp, thủy sản và kinh doanh nông nghiệp bền vững.',
    careers: 'Kỹ sư nông nghiệp công nghệ cao, nuôi trồng thủy sản, quản lý lâm nghiệp, kinh doanh nông sản',
  },
  '64': {
    code: '64',
    name: 'Thú y',
    shortHint: 'Thú y, Chẩn đoán & chăm sóc sức khỏe động vật',
    holland: 'RIC',
    riasec: { R: 6.34, I: 5.6, A: 1.0, S: 3.23, E: 1.35, C: 4.04 },
    onetSocs: ['29-1131.00', '29-2056.00'],
    description: 'Giải phẫu, chẩn đoán, phòng trị bệnh động vật và kiểm dịch an toàn thực phẩm.',
    careers: 'Bác sĩ thú y phòng khám/trang trại, kiểm dịch động vật, nghiên cứu dược thú y',
  },
  '72': {
    code: '72',
    name: 'Sức khỏe',
    shortHint: 'Y khoa, Răng – Hàm – Mặt, Dược học, Điều dưỡng, Xét nghiệm, Dinh dưỡng',
    holland: 'ISR',
    riasec: { R: 4.45, I: 5.4, A: 1.5, S: 4.83, E: 2.17, C: 4.13 },
    onetSocs: ['29-1216.00', '29-1021.00', '29-1051.00', '29-1141.00', '29-2011.00', '29-2034.00', '29-1123.00', '29-1031.00'],
    description: 'Đào tạo bác sĩ, dược sĩ, điều dưỡng và kỹ thuật viên chăm sóc sức khỏe con người.',
    careers: 'Bác sĩ, dược sĩ, điều dưỡng, kỹ thuật xét nghiệm/hình ảnh y học (theo chứng chỉ hành nghề)',
  },
  '76': {
    code: '76',
    name: 'Dịch vụ xã hội',
    shortHint: 'Công tác xã hội, Công tác thanh thiếu niên, Chăm sóc trẻ em',
    holland: 'SCE',
    riasec: { R: 1.53, I: 3.32, A: 2.46, S: 6.44, E: 3.69, C: 3.76 },
    onetSocs: ['21-1021.00', '21-1022.00', '21-1023.00', '21-1093.00', '11-9151.00'],
    description: 'Hỗ trợ an sinh, tham vấn cộng đồng, bảo vệ trẻ em và các nhóm yếu thế.',
    careers: 'Nhân viên công tác xã hội bệnh viện/trường học, điều phối dự án cộng đồng & tổ chức phi chính phủ',
  },
  '81': {
    code: '81',
    name: 'Du lịch, khách sạn, thể thao & dịch vụ',
    shortHint: 'Du lịch, Khách sạn – Nhà hàng, Chế biến món ăn, Huấn luyện & Quản lý TDTT',
    holland: 'ESC',
    riasec: { R: 3.98, I: 2.0, A: 2.35, S: 4.46, E: 4.93, C: 4.04 },
    onetSocs: ['11-9081.00', '11-9051.00', '39-7011.00', '35-1011.00', '27-2022.00', '39-9031.00'],
    description: 'Điều hành lữ hành, quản trị khách sạn – nhà hàng, ẩm thực và khoa học thể dục thể thao.',
    careers: 'Quản trị khách sạn – resort, điều hành tour, bếp chuyên nghiệp, huấn luyện & sự kiện thể thao',
  },
  '84': {
    code: '84',
    name: 'Dịch vụ vận tải',
    shortHint: 'Khai thác vận tải, Khoa học hàng hải, Quản lý hoạt động bay',
    holland: 'CRE',
    riasec: { R: 4.67, I: 2.75, A: 1.11, S: 2.35, E: 4.56, C: 4.96 },
    onetSocs: ['53-5021.00', '53-2021.00', '53-2011.00', '11-3071.00'],
    description: 'Tổ chức khai thác vận tải đường bộ, hàng hải, đường sắt và điều hành hoạt động bay.',
    careers: 'Điều phối vận tải – cảng biển, sĩ quan hàng hải, điều hành khai thác bay',
  },
  '85': {
    code: '85',
    name: 'Môi trường & bảo vệ môi trường',
    shortHint: 'Quản lý tài nguyên & môi trường, Quản lý đất đai, Bảo hộ lao động',
    holland: 'IRC',
    riasec: { R: 5.13, I: 6.1, A: 1.73, S: 2.44, E: 2.58, C: 4.41 },
    onetSocs: ['19-2041.00', '17-2081.00', '19-4042.00', '19-1031.00'],
    description: 'Quản lý tài nguyên thiên nhiên, đất đai, an toàn lao động và phát triển bền vững.',
    careers: 'Chuyên viên quản lý môi trường – ESG, quản lý đất đai, kỹ sư an toàn HSE',
  },
  '86': {
    code: '86',
    name: 'An ninh & quốc phòng',
    shortHint: 'Nghiệp vụ Công an, PCCC, Biên phòng, Chỉ huy các binh chủng Quân đội',
    holland: 'ERC',
    riasec: { R: 4.6, I: 3.48, A: 1.29, S: 3.49, E: 4.63, C: 4.49 },
    onetSocs: ['33-3051.00', '33-3021.00', '33-1012.00', '33-2011.00', '11-9161.00'],
    onetNote: 'Tham chiếu cụm O*NET 33-xxxx (Protective Service & Emergency Management) do O*NET không công bố khảo sát RIASEC riêng cho nhóm sĩ quan quân đội (55-xxxx).',
    description: 'Đào tạo sĩ quan Công an nhân dân, Quân đội nhân dân, PCCC và bảo vệ an ninh quốc gia.',
    careers: 'Sĩ quan an ninh/cảnh sát, điều tra hình sự, PCCC & CNCH, sĩ quan chỉ huy các quân binh chủng',
  },
};

export const MOET_FIELD_CODES = Object.keys(MOET_FIELDS);

export const LEGACY_FIELD_TO_MOET = {
  education: '14',
  media: '32',
  language: '22',
  social: '31',
  business: '34',
  law: '38',
  bio: '42',
  science: '44',
  it: '48',
  engineering: '52',
  health: '72',
  tourism: '81',
  sports: '81',
  environment: '85',
};

const VALID_MOET = new Set(MOET_FIELD_CODES);
const fold = (s) => String(s || '').normalize('NFC').trim().toLowerCase();

export function extractMoetFieldFromCode(code) {
  const m = String(code || '').trim().match(/^[6789](\d{2})[0-9A-Za-z]{4}/);
  return m && VALID_MOET.has(m[1]) ? m[1] : null;
}

export function classifyMoetFieldByName(name, legacyField = null) {
  const n = String(name || '');
  if (/sư phạm|giáo dục (mầm non|tiểu học|công dân|thể chất|đặc biệt|chính trị|quốc phòng|học)|quản lý giáo dục|công nghệ giáo dục|quản trị trường học|tham vấn học đường|quản trị chất lượng giáo dục/i.test(n)) return '14';
  if (/nghiệp vụ (an ninh|cảnh sát)|điều tra hình sự|phòng cháy|biên phòng|chỉ huy (tham mưu|kỹ thuật)|hậu cần quân sự|trinh sát|phi công quân sự|quân sự|công an/i.test(n)) return '86';
  if (/luật/i.test(n)) return '38';
  if (/thú y/i.test(n)) return '64';
  if (/kỹ thuật tài nguyên nước|kiến trúc|quy hoạch|xây dựng|cầu đường|quản lý đô thị|hạ tầng đô thị|địa kỹ thuật|đường sắt/i.test(n)) return '58';
  if (/thiết kế (đồ họa|thời trang|nội thất|công nghiệp|mỹ thuật|ứng dụng|sáng tạo|trang sức|game)|hội họa|điêu khắc|mỹ thuật|thanh nhạc|piano|âm nhạc|nhạc cụ|nhạc jazz|đạo diễn|diễn viên|quay phim|nhiếp ảnh|sân khấu|điện ảnh|kịch|múa|^gốm$|nghệ thuật|biên kịch|lập trình game/i.test(n)) return '21';
  if (/ngôn ngữ|song ngữ|tiếng (anh|trung|nhật|hàn|pháp|đức|nga)|văn học|lịch sử|triết học|hán nôm|văn hóa học|quản lý văn hóa|tôn giáo/i.test(n)) return '22';
  if (/báo chí|truyền thông|quan hệ công chúng|quảng cáo|xuất bản|thư viện|lưu trữ|quản lý thông tin/i.test(n)) return '32';
  if (/công tác xã hội|thanh thiếu niên|chăm sóc.*trẻ/i.test(n)) return '76';
  if (/du lịch|khách sạn|nhà hàng|lữ hành|món ăn|thể dục|thể thao|huấn luyện|giải trí và sự kiện/i.test(n)) return '81';
  if (/vận tải|hàng hải|hoạt động bay/i.test(n)) return '84';
  if (/y khoa|răng.*hàm|y học|dược(?! phẩm)|điều dưỡng|hộ sinh|xét nghiệm|hình ảnh y học|phục hồi chức năng|dinh dưỡng|y tế công cộng|khúc xạ|phục hình răng|gây mê/i.test(n)) return '72';
  if (/công nghệ thông tin|khoa học máy tính|kỹ thuật phần mềm|hệ thống thông tin|mạng máy tính|an toàn thông tin|an ninh mạng|trí tuệ nhân tạo|kỹ thuật dữ liệu|tin học|lập trình|trang web|nhúng và iot|internet vạn vật|kỹ thuật máy tính|đổi mới sáng tạo/i.test(n)) return '48';
  if (/toán|thống kê|khoa học dữ liệu/i.test(n)) return '46';
  if (/công nghệ sinh học|sinh học|kỹ thuật sinh học/i.test(n)) return '42';
  if (/vật lý(?! y khoa)|hóa học|hóa dược|khoa học vật liệu|địa chất|hải dương|khí tượng|khí hậu|thủy văn|vũ trụ/i.test(n)) return '44';
  if (/công nghệ kỹ thuật|logistics|quản lý công nghiệp|bảo dưỡng công nghiệp|bảo trì thiết bị|ô tô|cơ điện tử|điện công nghiệp|tự động hóa công nghiệp|máy lạnh/i.test(n)) return '51';
  if (/thực phẩm|sau thu hoạch|dệt|may|da giày|chế biến (thủy sản|lâm sản)|nhóm ngành hóa.*thực phẩm/i.test(n)) return '54';
  if (/kỹ thuật (cơ khí|điện|điện tử|điều khiển|hóa học|vật liệu|nhiệt|hạt nhân|y sinh|hàng không|tàu thủy|không gian|dầu khí|mỏ|địa chất|trắc địa|môi trường|cấp thoát nước|công trình thủy|robot|bán dẫn|năng lượng)|vi mạch|cơ kỹ thuật|vật lý y khoa|công nghệ chế tạo máy|công nghệ bán dẫn|công nghệ vật liệu|công nghệ nano/i.test(n)) return '52';
  if (/nông học|nông nghiệp|cây trồng|rau hoa quả|bảo vệ thực vật|chăn nuôi|nuôi trồng thủy sản|quản lý thủy sản|bệnh học thủy sản|lâm học|lâm sinh|lâm nghiệp|tài nguyên rừng|phát triển nông thôn|khuyến nông|khoa học đất/i.test(n)) return '62';
  if (/môi trường|quản lý đất đai|kinh tế tuần hoàn|tài nguyên|quản lý biển|bảo hộ lao động|cảnh quan|hoa viên/i.test(n)) return '85';
  if (/kinh tế(?! xây dựng| nông nghiệp| vận tải| công nghiệp)|tâm lý|xã hội học|nhân học|chính trị học|xây dựng đảng|quan hệ quốc tế|quốc tế học|đông phương|đông nam á|nhật bản học|hàn quốc học|việt nam học|địa lý học|gia đình học|giới và phát triển|đô thị học|bảo tàng học|phát triển toàn cầu/i.test(n)) return '31';
  if (/quản trị|kinh doanh|marketing|thương mại|tài chính|ngân hàng|kế toán|kiểm toán|bảo hiểm|bất động sản|quản lý công(?! nghiệp)|quản lý nhà nước|hành chính|văn phòng|nhân lực|quan hệ lao động|thanh tra|quản lý kinh tế|quản lý siêu thị|quản lý bệnh viện|quản lý năng lượng|khoa học quản lý|^quản lý/i.test(n)) return '34';
  if (VALID_MOET.has(legacyField)) return legacyField;
  return LEGACY_FIELD_TO_MOET[legacyField] || '34';
}

/**
 * Chuẩn hóa toàn bộ danh mục ngành về đúng 23 lĩnh vực đào tạo chính thức của Bộ GD&ĐT (TT 09/2022 & TT 74/2026).
 * Ưu tiên: (1) Mã 7 chữ số Bộ GD&ĐT của chính chương trình → (2) Đa số mã Bộ của các chương trình cùng tên → (3) Luật tên ngành chuẩn TT 09/2022.
 */
export function applyMoetFields(majors) {
  const votesByName = new Map();
  for (const m of majors) {
    const mc = extractMoetFieldFromCode(m.code);
    if (!mc) continue;
    const key = fold(m.name);
    if (!votesByName.has(key)) votesByName.set(key, new Map());
    const counts = votesByName.get(key);
    counts.set(mc, (counts.get(mc) || 0) + 1);
  }
  const consensusByName = new Map();
  for (const [key, counts] of votesByName.entries()) {
    consensusByName.set(key, [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0]);
  }

  for (const m of majors) {
    const moetCode =
      extractMoetFieldFromCode(m.code) ||
      consensusByName.get(fold(m.name)) ||
      classifyMoetFieldByName(m.name, m.field);
    const meta = MOET_FIELDS[moetCode];
    m.legacyField = m.field;
    m.field = moetCode;
    m.moetField = moetCode;
    m.holland = meta.holland;
    m.description = meta.description;
    m.careers = meta.careers;
  }
  return majors;
}
