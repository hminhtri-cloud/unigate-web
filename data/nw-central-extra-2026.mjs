// Dữ liệu mở rộng 2026 cho 18 trường đại học tại Miền Trung & Tây Nguyên:
// - TP. Đà Nẵng (4): YDD (7), UPES-DN (4), UDA (17), VNUK (7)
// - TP. Huế (3): HUA (6), HAM (5), PXU (8)
// - Bắc Trung Bộ (4): VUTED (12), NAU (10), VUC (12), QBU (10)
// - Nam Trung Bộ & Tây Nguyên (7): QNAM (10), MICE (9), BAV-PY (4), QTU (8), FPT-QN (8), PTHU (10), UD-CK (9)
// Tổng cộng: 156 ngành/chương trình đào tạo chính quy.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';
import {
  APTITUDE_COMBINATIONS,
  EXTENDED_ACADEMIC_COMBINATIONS,
} from '../shared/aptitude-exams.mjs';

export const NW_CENTRAL_EXTRA_CHECKED_AT = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'danang',
  'hue',
  'nghean',
  'thanhhoa',
  'quangbinh',
  'quangnam',
  'phuyen',
  'binhdinh',
  'binhthuan',
  'kontum',
]);

const ALL_KNOWN_COMBINATIONS = new Set([
  ...Object.keys(knownCombinations),
  ...Object.keys(EXTENDED_ACADEMIC_COMBINATIONS),
  ...Object.keys(APTITUDE_COMBINATIONS),
]);

const APTITUDE_PREFIXES = new Set(['V', 'H', 'M', 'T', 'N', 'S']);

const makeSource = (url, title, kind = 'official') => ({
  url,
  title,
  kind,
  checkedAt: NW_CENTRAL_EXTRA_CHECKED_AT,
});

const makeTuition = (
  value,
  source,
  note,
  { maxValue = null, period = 'năm học', year = '2025–2026', approximate = true } = {},
) => ({
  value,
  ...(maxValue !== null ? { maxValue } : {}),
  period,
  year,
  approximate,
  source,
  note,
});

export const nwCentralExtraUniversities = [
  {
    id: 'YDD',
    name: 'Trường Đại học Kỹ thuật Y – Dược Đà Nẵng',
    code: 'YDD',
    province: 'TP. Đà Nẵng',
    website: 'https://dhktyduocdn.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Y tế tại TP. Đà Nẵng, đào tạo bác sĩ y khoa, dược sĩ và nhân lực kỹ thuật y học, điều dưỡng phục vụ khu vực miền Trung – Tây Nguyên.',
    coverage:
      '7/7 ngành đại học chính quy năm 2026 (Y khoa, Dược học, Điều dưỡng, Kỹ thuật xét nghiệm y học, Kỹ thuật hình ảnh y học, Kỹ thuật phục hồi chức năng, Y tế công cộng).',
    source: makeSource(
      'https://dhktyduocdn.edu.vn/',
      'Trường Đại học Kỹ thuật Y – Dược Đà Nẵng — Cổng thông tin tuyển sinh chính quy 2026 (YDD/YDN)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'UPES-DN',
    name: 'Trường Đại học Thể dục Thể thao Đà Nẵng',
    code: 'TTD',
    province: 'TP. Đà Nẵng',
    website: 'https://dsu.edu.vn/',
    description:
      'Trường đại học công lập chuyên ngành thể dục thể thao trực thuộc Bộ Văn hóa, Thể thao và Du lịch tại TP. Đà Nẵng, đào tạo giáo viên giáo dục thể chất, huấn luyện và quản lý thể thao.',
    coverage:
      '4 ngành đào tạo đặc thù khối Thể dục thể thao năm 2026 (mã TTD), xét tuyển kết hợp thi năng khiếu TDTT khối T; ngành Giáo dục thể chất miễn 100% học phí theo NĐ 116.',
    source: makeSource(
      'https://dsu.edu.vn/',
      'Trường Đại học Thể dục Thể thao Đà Nẵng — Cổng thông tin tuyển sinh chính quy 2026 (TTD)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'UDA',
    name: 'Trường Đại học Đông Á',
    code: 'DAD',
    province: 'TP. Đà Nẵng',
    website: 'https://donga.edu.vn/',
    description:
      'Trường đại học tư thục định hướng thực hành – gắn kết doanh nghiệp Nhật Bản, Hàn Quốc và Đức tại TP. Đà Nẵng, đào tạo đa ngành từ CNTT, kỹ thuật, sức khỏe đến kinh tế, du lịch và ngôn ngữ.',
    coverage:
      '17 ngành chủ lực hệ đại học chính quy năm 2026 tại cơ sở chính TP. Đà Nẵng (mã DAD).',
    source: makeSource(
      'https://donga.edu.vn/',
      'Trường Đại học Đông Á — Cổng thông tin tuyển sinh chính quy 2026 (DAD)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'VNUK',
    name: 'Viện Nghiên cứu và Đào tạo Việt – Anh – Đại học Đà Nẵng',
    code: 'DDV',
    province: 'TP. Đà Nẵng',
    website: 'https://vnuk.udn.vn/',
    description:
      'Đơn vị đào tạo công lập định hướng quốc tế trực thuộc Đại học Đà Nẵng được thành lập theo thỏa thuận Chính phủ Việt Nam – Vương quốc Anh, giảng dạy bằng tiếng Anh các ngành công nghệ, y sinh và kinh doanh.',
    coverage:
      '7 ngành/chuyên ngành đại học chính quy chuẩn quốc tế năm 2026 tại TP. Đà Nẵng (mã DDV).',
    source: makeSource(
      'https://tuyensinh.vnuk.udn.vn/',
      'Viện Nghiên cứu và Đào tạo Việt – Anh – ĐH Đà Nẵng — Cổng tuyển sinh 2026 (DDV)',
    ),
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUA',
    name: 'Trường Đại học Nghệ thuật – Đại học Huế',
    code: 'DHN',
    province: 'TP. Huế',
    website: 'https://nghethuathue.edu.vn/',
    description:
      'Trường đại học công lập thành viên Đại học Huế chuyên đào tạo mỹ thuật, hội họa, điêu khắc, thiết kế đồ họa – thời trang – nội thất và sư phạm mỹ thuật tại cố đô Huế.',
    coverage:
      '6/6 ngành đại học chính quy năm 2026 (mã DHN), thi năng khiếu vẽ khối H00; ngành Sư phạm Mỹ thuật miễn 100% học phí theo NĐ 116.',
    source: makeSource(
      'https://nghethuathue.edu.vn/',
      'Trường Đại học Nghệ thuật – Đại học Huế — Thông tin tuyển sinh chính quy 2026 (DHN)',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HAM',
    name: 'Học viện Âm nhạc Huế',
    code: 'HVA',
    province: 'TP. Huế',
    website: 'https://hocvienamnhachue.edu.vn/',
    description:
      'Cơ sở đào tạo âm nhạc chuyên nghiệp cấp quốc gia trực thuộc Bộ Văn hóa, Thể thao và Du lịch tại TP. Huế, đào tạo thanh nhạc, piano, nhạc cụ phương Tây, nhạc cụ truyền thống và sáng tác âm nhạc.',
    coverage:
      '5 ngành biểu diễn và sáng tác âm nhạc chính quy năm 2026 (mã HVA), thi năng khiếu âm nhạc khối N00; nghệ thuật truyền thống được giảm 70% học phí theo NĐ 238/2025/NĐ-CP Điều 16.',
    source: makeSource(
      'https://hocvienamnhachue.edu.vn/',
      'Học viện Âm nhạc Huế — Thông tin tuyển sinh đại học chính quy 2026 (HVA)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'PXU',
    name: 'Trường Đại học Phú Xuân',
    code: 'DPX',
    province: 'TP. Huế',
    website: 'https://pxu.edu.vn/',
    description:
      'Trường đại học tư thục tại TP. Huế áp dụng mô hình đào tạo gắn với thực tiễn doanh nghiệp (Project-based Learning), chú trọng CNTT, ô tô, quản trị kinh doanh, marketing, du lịch và ngoại ngữ.',
    coverage:
      '8 ngành đại học chính quy năm 2026 tại TP. Huế (mã DPX).',
    source: makeSource(
      'https://pxu.edu.vn/',
      'Trường Đại học Phú Xuân — Cổng thông tin tuyển sinh chính quy 2026 (DPX)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'VUTED',
    name: 'Trường Đại học Sư phạm Kỹ thuật Vinh',
    code: 'SKV',
    province: 'Nghệ An',
    website: 'https://vutech.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Giáo dục và Đào tạo tại TP. Vinh (nay mang tên Trường Đại học Công nghệ Kỹ thuật Vinh), trọng điểm đào tạo kỹ sư công nghệ, cơ khí, ô tô, điện – tự động hóa, CNTT và giáo viên kỹ thuật.',
    coverage:
      '12 ngành kỹ thuật, CNTT, kinh tế và sư phạm kỹ thuật chính quy năm 2026 tại Nghệ An (mã SKV).',
    source: makeSource(
      'https://vutech.edu.vn/',
      'Trường Đại học Sư phạm Kỹ thuật Vinh — Thông tin tuyển sinh chính quy 2026 (SKV)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'NAU',
    name: 'Trường Đại học Nghệ An',
    code: 'DNA',
    province: 'Nghệ An',
    website: 'https://nau.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc UBND tỉnh Nghệ An (hợp nhất Trường ĐH Kinh tế Nghệ An và CĐSP Nghệ An), đào tạo kinh tế, quản trị, kế toán, nông – lâm – thú y, đất đai và công nghệ thông tin.',
    coverage:
      '10 ngành đại học chính quy tiêu biểu năm 2026 tại Nghệ An (mã DNA).',
    source: makeSource(
      'https://nau.edu.vn/',
      'Trường Đại học Nghệ An — Cổng thông tin tuyển sinh chính quy 2026 (DNA)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'VUC',
    name: 'Trường Đại học Văn hóa, Thể thao và Du lịch Thanh Hóa',
    code: 'DVD',
    province: 'Thanh Hóa',
    website: 'https://tucst.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc UBND tỉnh Thanh Hóa, đào tạo đa ngành từ sư phạm (mầm non, tiểu học, âm nhạc, mỹ thuật), văn hóa, nghệ thuật, du lịch đến công tác xã hội, luật và ngôn ngữ.',
    coverage:
      '12 ngành đại học chính quy chủ lực năm 2026 tại Thanh Hóa (mã DVD); các ngành Sư phạm miễn 100% học phí theo NĐ 116.',
    source: makeSource(
      'https://tucst.edu.vn/',
      'Trường ĐH Văn hóa, Thể thao và Du lịch Thanh Hóa — Thông tin tuyển sinh 2026 (DVD)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'QBU',
    name: 'Trường Đại học Quảng Bình',
    code: 'DQB',
    province: 'Quảng Bình',
    website: 'https://qbu.edu.vn/',
    description:
      'Trường đại học công lập đa ngành trực thuộc UBND tỉnh Quảng Bình tại TP. Đồng Hới, trọng tâm đào tạo sư phạm (miễn học phí NĐ 116), CNTT, kinh tế, du lịch và nông nghiệp.',
    coverage:
      '10 ngành đại học chính quy chủ lực năm 2026 tại Quảng Bình (mã DQB).',
    source: makeSource(
      'https://qbu.edu.vn/',
      'Trường Đại học Quảng Bình — Cổng thông tin tuyển sinh chính quy 2026 (DQB)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'QNAM',
    name: 'Trường Đại học Quảng Nam',
    code: 'DQU',
    province: 'Quảng Nam',
    website: 'https://qnamuni.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc UBND tỉnh Quảng Nam tại TP. Tam Kỳ, nổi bật về đào tạo giáo viên các bậc học (miễn học phí NĐ 116), CNTT, Việt Nam học, du lịch, quản trị và bảo vệ thực vật.',
    coverage:
      '10 ngành đại học chính quy chủ lực năm 2026 tại Quảng Nam (mã DQU).',
    source: makeSource(
      'https://qnamuni.edu.vn/',
      'Trường Đại học Quảng Nam — Thông tin tuyển sinh đại học chính quy 2026 (DQU)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'MICE',
    name: 'Trường Đại học Xây dựng Miền Trung',
    code: 'XDT',
    province: 'Phú Yên',
    website: 'https://muce.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Xây dựng tại TP. Tuy Hòa (Phú Yên), chuyên sâu về kiến trúc, kỹ thuật xây dựng, giao thông, cấp thoát nước, kinh tế xây dựng, ô tô và CNTT.',
    coverage:
      '9 ngành chủ lực đại học chính quy năm 2026 tại Phú Yên (mã XDT).',
    source: makeSource(
      'https://tuyensinh.muce.edu.vn/',
      'Trường Đại học Xây dựng Miền Trung — Cổng thông tin tuyển sinh 2026 (XDT)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'BAV-PY',
    name: 'Học viện Ngân hàng – Phân viện Phú Yên',
    code: 'NHP',
    province: 'Phú Yên',
    website: 'https://hvnh.edu.vn/',
    description:
      'Phân viện công lập của Học viện Ngân hàng (Ngân hàng Nhà nước Việt Nam) tại TP. Tuy Hòa, đào tạo cử nhân tài chính – ngân hàng, kế toán, quản trị kinh doanh và luật kinh tế cho vùng Nam Trung Bộ – Tây Nguyên.',
    coverage:
      '4 ngành đào tạo đại học chính quy năm 2026 tại Phân viện Phú Yên (mã NHP).',
    source: makeSource(
      'https://hvnh.edu.vn/',
      'Học viện Ngân hàng – Phân viện Phú Yên — Thông tin tuyển sinh 2026 (NHP)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'QTU',
    name: 'Trường Đại học Quang Trung',
    code: 'DQT',
    province: 'Bình Định',
    website: 'https://qtu.edu.vn/',
    description:
      'Trường đại học tư thục tại TP. Quy Nhơn (Bình Định) với học phí phù hợp khu vực Nam Trung Bộ, đào tạo CNTT, xây dựng, công nghệ sinh học, kinh tế, du lịch và điều dưỡng.',
    coverage:
      '8 ngành đại học chính quy tiêu biểu năm 2026 tại Bình Định (mã DQT).',
    source: makeSource(
      'https://qtu.edu.vn/',
      'Trường Đại học Quang Trung — Cổng thông tin tuyển sinh chính quy 2026 (DQT)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'FPT-QN',
    name: 'Trường Đại học FPT – Phân hiệu Quy Nhơn',
    code: 'FPT-QN',
    province: 'Bình Định',
    website: 'https://daihoc.fpt.edu.vn/',
    description:
      'Phân hiệu AI Campus của Trường Đại học FPT tại Khu đô thị mới An Phú Thịnh (TP. Quy Nhơn), đào tạo chuyên sâu về trí tuệ nhân tạo, kỹ thuật phần mềm, an toàn thông tin, thiết kế số, kinh doanh quốc tế và truyền thông.',
    coverage:
      '8 chuyên ngành trọng điểm tại Phân hiệu Quy Nhơn năm 2026 (mã đăng ký chung FPT), áp dụng chính sách học phí ưu đãi khu vực miền Trung.',
    source: makeSource(
      'https://daihoc.fpt.edu.vn/',
      'Trường Đại học FPT – Phân hiệu Quy Nhơn — Thông tin tuyển sinh 2026',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'PTHU',
    name: 'Trường Đại học Phan Thiết',
    code: 'DPT',
    province: 'Bình Thuận',
    website: 'https://upt.edu.vn/',
    description:
      'Trường đại học tư thục tại TP. Phan Thiết (Bình Thuận) với chính sách cam kết giữ ổn định học phí toàn khóa, đào tạo du lịch – khách sạn, kinh tế, luật, CNTT, ngôn ngữ Anh và xét nghiệm y học.',
    coverage:
      '10 ngành đại học chính quy chủ lực năm 2026 tại Bình Thuận (mã DPT).',
    source: makeSource(
      'https://ts.upt.edu.vn/',
      'Trường Đại học Phan Thiết — Cổng thông tin tuyển sinh chính quy 2026 (DPT)',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'UD-CK',
    name: 'Phân hiệu Đại học Đà Nẵng tại Kon Tum',
    code: 'DDP',
    province: 'Kon Tum',
    website: 'https://kontum.udn.vn/',
    description:
      'Phân hiệu công lập trực thuộc Đại học Đà Nẵng tại TP. Kon Tum phục vụ đào tạo nhân lực vùng Bắc Tây Nguyên, gồm giáo dục tiểu học (miễn học phí NĐ 116), kinh tế, luật, CNTT, du lịch và nông nghiệp công nghệ cao.',
    coverage:
      '9 ngành đại học chính quy năm 2026 tại Kon Tum (mã DDP).',
    source: makeSource(
      'https://kontum.udn.vn/',
      'Phân hiệu Đại học Đà Nẵng tại Kon Tum — Thông tin tuyển sinh chính quy 2026 (DDP)',
    ),
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Tây Nguyên',
  },
];

export const nwCentralExtraTuitionRanges = {
  YDD: {
    min: 30,
    max: 50,
    label: '30 – 40 triệu/năm (Điều dưỡng/Kỹ thuật y học/YTCC) · 40 – 50 triệu/năm (Y khoa/Dược)',
    source: 'https://dhktyduocdn.edu.vn/',
  },
  'UPES-DN': {
    min: 0,
    max: 21,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Giáo dục thể chất NĐ 116) · ~14 – 21 triệu/năm (ngoài SP)',
    source: 'https://dsu.edu.vn/',
  },
  UDA: {
    min: 22,
    max: 40,
    label: '22 – 30 triệu/năm (CNTT/Kinh tế/Kỹ thuật/Du lịch/Ngôn ngữ) · 34 – 40 triệu/năm (Dược/Điều dưỡng)',
    source: 'https://donga.edu.vn/',
  },
  VNUK: {
    min: 34,
    max: 46,
    label: '34 – 35 triệu/năm (Khoa học/Công nghệ/Y sinh) · 45 – 46 triệu/năm (Kinh doanh/Du lịch quốc tế)',
    source: 'https://tuyensinh.vnuk.udn.vn/',
  },
  HUA: {
    min: 0,
    max: 22,
    label: 'Miễn 100% HP (SP Mỹ thuật NĐ 116) · 16 – 22 triệu/năm (Hội họa/Điêu khắc/Thiết kế)',
    source: 'https://nghethuathue.edu.vn/',
  },
  HAM: {
    min: 4.5,
    max: 16,
    label: 'Giảm 70% HP còn ~4,5 – 4,8 tr/năm (Nhạc cụ truyền thống NĐ 238 Đ.16) · 15 – 16 tr/năm (các ngành khác)',
    source: 'https://hocvienamnhachue.edu.vn/',
  },
  PXU: {
    min: 20.7,
    max: 27,
    label: '690 – 900 nghìn/tín chỉ (~20,7 – 27 triệu/năm, chương trình 3 năm rút gọn)',
    source: 'https://pxu.edu.vn/',
  },
  VUTED: {
    min: 0,
    max: 17.5,
    label: 'Miễn 100% HP (Sư phạm kỹ thuật NĐ 116) · 14,5 – 17,5 triệu/năm (Kỹ thuật/CNTT/Kinh tế)',
    source: 'https://vutech.edu.vn/',
  },
  NAU: {
    min: 9.4,
    max: 12,
    label: '~295.000 đồng/tín chỉ (~9,4 – 12 triệu/năm, 4,7 triệu/học kỳ)',
    source: 'https://nau.edu.vn/',
  },
  VUC: {
    min: 0,
    max: 11.8,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 11,33 – 11,80 triệu/năm (ngoài Sư phạm)',
    source: 'https://tucst.edu.vn/',
  },
  QBU: {
    min: 0,
    max: 15.5,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 10,6 – 15,5 triệu/năm (418k – 486k đ/TC)',
    source: 'https://qbu.edu.vn/',
  },
  QNAM: {
    min: 0,
    max: 20.9,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 15,9 – 20,9 triệu/năm (ngoài Sư phạm)',
    source: 'https://qnamuni.edu.vn/',
  },
  MICE: {
    min: 15.9,
    max: 18.5,
    label: '15,9 triệu/năm (Kinh tế – Kế toán) · 18,5 triệu/năm (Kiến trúc/Xây dựng/CNTT/Ô tô)',
    source: 'https://tuyensinh.muce.edu.vn/',
  },
  'BAV-PY': {
    min: 26.5,
    max: 28,
    label: '740 – 830 nghìn/tín chỉ (~26,5 – 28 triệu/năm tại Phân viện Phú Yên)',
    source: 'https://hvnh.edu.vn/',
  },
  QTU: {
    min: 15.6,
    max: 17,
    label: '7,8 triệu/học kỳ (~15,6 tr/năm Kinh tế/CNTT/XD) · 8,5 triệu/học kỳ (~17 tr/năm Điều dưỡng/Du lịch)',
    source: 'https://qtu.edu.vn/',
  },
  'FPT-QN': {
    min: 33.18,
    max: 47.4,
    label: 'Ưu đãi miền Trung: 11,06 tr/kỳ KV1 (~33,2 tr/năm) · 15,80 tr/kỳ KV khác (~47,4 tr/năm, 3 kỳ/năm)',
    source: 'https://daihoc.fpt.edu.vn/',
  },
  PTHU: {
    min: 20,
    max: 26.8,
    label: '20 – 26,8 triệu/năm học (cam kết giữ ổn định mức học phí suốt toàn khóa)',
    source: 'https://ts.upt.edu.vn/',
  },
  'UD-CK': {
    min: 0,
    max: 18.5,
    label: 'Miễn 100% HP (GD Tiểu học NĐ 116) · 16,3 – 18,5 triệu/năm (510k – 577k đ/TC ngoài SP)',
    source: 'https://kontum.udn.vn/',
  },
};

export const nwCentralExtraLocations = {
  YDD: {
    lat: 16.0706,
    lng: 108.2188,
    area: '99 Hùng Vương, Hải Châu 1, Hải Châu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  'UPES-DN': {
    lat: 16.0695,
    lng: 108.1795,
    area: '44 Dũng Sĩ Thanh Khê, Thanh Khê Tây, Thanh Khê, TP. Đà Nẵng',
    cluster: 'danang',
  },
  UDA: {
    lat: 16.0319,
    lng: 108.2208,
    area: '33 Xô Viết Nghệ Tĩnh, Hòa Cường Nam, Hải Châu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  VNUK: {
    lat: 16.0681,
    lng: 108.2196,
    area: '158A Lê Lợi, Hải Châu 1, Hải Châu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  HUA: {
    lat: 16.4734,
    lng: 107.5818,
    area: '10 Tô Ngọc Vân, Đông Ba, TP. Huế',
    cluster: 'hue',
  },
  HAM: {
    lat: 16.4628,
    lng: 107.5844,
    area: '01 Lê Lợi, Vĩnh Ninh, TP. Huế',
    cluster: 'hue',
  },
  PXU: {
    lat: 16.4651,
    lng: 107.5955,
    area: '28 Nguyễn Tri Phương, Phú Nhuận (Thuận Hóa), TP. Huế',
    cluster: 'hue',
  },
  VUTED: {
    lat: 18.6708,
    lng: 105.7024,
    area: '117 Nguyễn Viết Xuân, Hưng Dũng, TP. Vinh, Nghệ An',
    cluster: 'nghean',
  },
  NAU: {
    lat: 18.6889,
    lng: 105.6896,
    area: '51 Lý Tự Trọng, Hà Huy Tập, TP. Vinh, Nghệ An',
    cluster: 'nghean',
  },
  VUC: {
    lat: 19.7764,
    lng: 105.7839,
    area: '561 Quang Trung, Đông Vệ, TP. Thanh Hóa, Thanh Hóa',
    cluster: 'thanhhoa',
  },
  QBU: {
    lat: 17.4842,
    lng: 106.5974,
    area: '312 Lý Thường Kiệt, Bắc Lý, TP. Đồng Hới, Quảng Bình',
    cluster: 'quangbinh',
  },
  QNAM: {
    lat: 15.5689,
    lng: 108.4776,
    area: '102 Hùng Vương, An Mỹ, TP. Tam Kỳ, Quảng Nam',
    cluster: 'quangnam',
  },
  MICE: {
    lat: 13.0897,
    lng: 109.3137,
    area: '24 Nguyễn Du, Phường 7, TP. Tuy Hòa, Phú Yên',
    cluster: 'phuyen',
  },
  'BAV-PY': {
    lat: 13.0958,
    lng: 109.3156,
    area: '441 Nguyễn Huệ, Phường 7, TP. Tuy Hòa, Phú Yên',
    cluster: 'phuyen',
  },
  QTU: {
    lat: 13.7813,
    lng: 109.1886,
    area: '327 Đào Tấn, Nhơn Phú, TP. Quy Nhơn, Bình Định',
    cluster: 'binhdinh',
  },
  'FPT-QN': {
    lat: 13.7966,
    lng: 109.2361,
    area: 'Khu đô thị mới An Phú Thịnh, Nhơn Bình, TP. Quy Nhơn, Bình Định',
    cluster: 'binhdinh',
  },
  PTHU: {
    lat: 10.9412,
    lng: 108.1654,
    area: '225 Nguyễn Thông, Phú Hài, TP. Phan Thiết, Bình Thuận',
    cluster: 'binhthuan',
  },
  'UD-CK': {
    lat: 14.3547,
    lng: 107.9978,
    area: '704 Phan Đình Phùng, Quang Trung, TP. Kon Tum, Kon Tum',
    cluster: 'kontum',
  },
};

const PEDAGOGY_FREE_NOTE =
  'Miễn 100% học phí và hưởng trợ cấp sinh hoạt phí 3,63 triệu đồng/tháng theo Nghị định 116/2020/NĐ-CP.';

const uniMap = Object.fromEntries(nwCentralExtraUniversities.map((u) => [u.id, u]));

const SCHOOL_CONFIG = {
  YDD: {
    program: 'Chương trình đại học chính quy khối Sức khỏe tại TP. Đà Nẵng (YDD)',
    scoreSource: 'https://dhktyduocdn.edu.vn/',
    combinationSource: 'https://dhktyduocdn.edu.vn/',
    tuition: makeTuition(
      35_000_000,
      'https://dhktyduocdn.edu.vn/',
      'Học phí các ngành Điều dưỡng, Kỹ thuật xét nghiệm/hình ảnh/phục hồi chức năng và Y tế công cộng khoảng 30 – 40 triệu/năm.',
      { maxValue: 40_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://dhktyduocdn.edu.vn/',
      note: 'Y khoa đào tạo 6 năm; Dược học 5 năm; các ngành Điều dưỡng, Kỹ thuật y học và Y tế công cộng đào tạo 4 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT (với một số ngành kỹ thuật/điều dưỡng), ĐGNL ĐHQG và xét tuyển thẳng theo đề án ĐH Kỹ thuật Y – Dược Đà Nẵng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên khu vực, đối tượng.',
      requirements: [
        'Bắt buộc đạt ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe do Bộ GD&ĐT công bố hằng năm.',
        'Thực hành lâm sàng trực tiếp tại Bệnh viện Đại học Kỹ thuật Y – Dược Đà Nẵng và các bệnh viện tuyến đầu miền Trung.',
        'Thí sinh nộp hồ sơ cần kiểm tra kỹ mã trường (YDD/YDN) và ngưỡng học lực lớp 12 khi xét học bạ.',
      ],
      needs: ['Điểm thi THPT 2026 tổ hợp B00/B08/A00/D07 và đạt ngưỡng sàn khối Sức khỏe'],
    },
  },
  'UPES-DN': {
    program: 'Chương trình đại học chính quy khối Thể dục Thể thao tại TP. Đà Nẵng (TTD)',
    scoreSource: 'https://dsu.edu.vn/',
    combinationSource: 'https://dsu.edu.vn/',
    tuition: makeTuition(
      14_000_000,
      'https://dsu.edu.vn/',
      'Học phí tính theo tín chỉ (~400.000 – 630.000 đồng/tín chỉ, khoảng 14 – 21 triệu/năm); ngành Giáo dục thể chất miễn 100% HP theo NĐ 116.',
      { maxValue: 21_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://dsu.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Thể dục Thể thao Đà Nẵng.',
    },
    criteria: {
      summary:
        'Xét tuyển kết hợp kết quả học tập/thi tốt nghiệp THPT với kết quả thi môn Năng khiếu Thể dục Thể thao khối T do trường tổ chức.',
      formula: 'ĐXT /30 = Điểm môn văn hóa THPT/học bạ + Điểm thi Năng khiếu TDTT (hệ số theo đề án) + Điểm ưu tiên.',
      requirements: [
        'Thí sinh bắt buộc dự thi bài kiểm tra Năng khiếu TDTT (thể hình, chạy cự ly, bật xa tại chỗ) theo lịch của trường.',
        'Đáp ứng tiêu chuẩn chiều cao, thể lực và sức khỏe đặc thù khối Thể dục Thể thao.',
        'Ngành Giáo dục thể chất áp dụng ngưỡng sàn khối đào tạo giáo viên và chế độ miễn học phí theo Nghị định 116.',
      ],
      needs: ['Điểm thi THPT/học bạ và phiếu điểm thi Năng khiếu TDTT khối T'],
    },
  },
  UDA: {
    program: 'Chương trình đại học chính quy tại TP. Đà Nẵng (DAD)',
    scoreSource: 'https://donga.edu.vn/',
    combinationSource: 'https://donga.edu.vn/',
    tuition: makeTuition(
      22_000_000,
      'https://donga.edu.vn/',
      'Học phí thu theo tín chỉ: khối CNTT, Kỹ thuật, Kinh tế, Du lịch và Ngôn ngữ khoảng 22 – 30 triệu/năm (11 – 15 triệu/học kỳ).',
      { maxValue: 30_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://donga.edu.vn/',
      note: 'Chương trình cử nhân/kỹ sư chuẩn 4 năm (riêng Dược học 5 năm, Y khoa 6 năm) tại Trường Đại học Đông Á.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT lớp 12/3 năm, xét điểm ĐGNL ĐHQG TP.HCM và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Định hướng thực hành với mạng lưới thực tập và việc làm tại doanh nghiệp Nhật Bản, Hàn Quốc, Đức và trong nước.',
        'Khối ngành Sức khỏe (Dược học, Điều dưỡng) áp dụng ngưỡng đảm bảo chất lượng đầu vào riêng của Bộ GD&ĐT.',
        'Đơn giá tín chỉ công bố ổn định đầu khóa; từ năm 3 có thể điều chỉnh theo lộ trình tối đa 10%/năm theo quy định.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / điểm ĐGNL ĐHQG TP.HCM'],
    },
  },
  VNUK: {
    program: 'Chương trình đào tạo quốc tế giảng dạy bằng tiếng Anh tại TP. Đà Nẵng (DDV)',
    scoreSource: 'https://tuyensinh.vnuk.udn.vn/',
    combinationSource: 'https://tuyensinh.vnuk.udn.vn/',
    tuition: makeTuition(
      34_000_000,
      'https://tuyensinh.vnuk.udn.vn/',
      'Học phí công lập chương trình chuẩn quốc tế: khối Khoa học – Công nghệ ~34 – 35 triệu/năm; khối Kinh doanh – Du lịch ~45 – 46 triệu/năm.',
      { maxValue: 46_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://tuyensinh.vnuk.udn.vn/',
      note: 'Chương trình cử nhân/kỹ sư chuẩn quốc tế 4 năm tại Viện Nghiên cứu và Đào tạo Việt – Anh (VNUK – ĐH Đà Nẵng).',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG Hà Nội/TP.HCM và xét tuyển riêng theo hồ sơ năng lực tiếng Anh.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Chương trình giảng dạy chủ yếu bằng tiếng Anh; sinh viên chưa đạt chuẩn tiếng Anh đầu vào được học tăng cường tiếng Anh học thuật.',
        'Bằng tốt nghiệp đại học chính quy do Đại học Đà Nẵng cấp theo chuẩn kiểm định quốc tế.',
        'Thí sinh có chứng chỉ IELTS quốc tế được cộng điểm ưu tiên hoặc xét tuyển thẳng theo đề án tuyển sinh riêng của Viện.',
      ],
      needs: ['Điểm thi THPT/học bạ/ĐGNL và chứng chỉ tiếng Anh (nếu có để xét kết hợp)'],
    },
  },
  HUA: {
    program: 'Chương trình đào tạo Mỹ thuật chính quy tại TP. Huế (DHN)',
    scoreSource: 'https://nghethuathue.edu.vn/',
    combinationSource: 'https://nghethuathue.edu.vn/',
    tuition: makeTuition(
      16_000_000,
      'https://nghethuathue.edu.vn/',
      'Học phí khối Mỹ thuật – Thiết kế ~518.000 – 633.000 đ/TC (16 – 22 triệu/năm); riêng Sư phạm Mỹ thuật miễn 100% HP theo NĐ 116.',
      { maxValue: 22_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://nghethuathue.edu.vn/',
      note: 'Chương trình cử nhân Mỹ thuật/Thiết kế 4–5 năm (Hội họa/Điêu khắc/Thiết kế nội thất có lộ trình 4,5–5 năm tùy khóa) tại ĐH Nghệ thuật Huế.',
    },
    criteria: {
      summary:
        'Xét kết hợp điểm môn Ngữ văn (thi THPT hoặc học bạ) với 2 môn Năng khiếu Vẽ Mỹ thuật (Hình họa và Trang trí/Bố cục màu) theo tổ hợp H00.',
      formula: 'ĐXT /30 = Điểm Ngữ văn + Điểm Hình họa + Điểm Trang trí/Bố cục màu + Điểm ưu tiên.',
      requirements: [
        'Thí sinh bắt buộc dự thi 2 môn Năng khiếu Mỹ thuật (Hình họa và Bố cục màu/Trang trí) do Đại học Huế tổ chức.',
        'Điểm các môn năng khiếu phải đạt ngưỡng tối thiểu theo quy định trong đề án tuyển sinh năm 2026.',
        'Ngành Sư phạm Mỹ thuật áp dụng ngưỡng sàn khối Sư phạm của Bộ GD&ĐT và chế độ miễn học phí theo NĐ 116.',
      ],
      needs: ['Điểm môn Ngữ văn (THPT hoặc học bạ) và kết quả thi 2 môn Năng khiếu Vẽ khối H00'],
    },
  },
  HAM: {
    program: 'Chương trình đào tạo Âm nhạc chuyên nghiệp tại TP. Huế (HVA)',
    scoreSource: 'https://hocvienamnhachue.edu.vn/',
    combinationSource: 'https://hocvienamnhachue.edu.vn/',
    tuition: makeTuition(
      15_000_000,
      'https://hocvienamnhachue.edu.vn/',
      'Học phí công lập đặc thù khối nghệ thuật ~15 – 16 triệu/năm; riêng Biểu diễn nhạc cụ truyền thống được giảm 70% học phí theo NĐ 238/2025/NĐ-CP Điều 16.',
      { maxValue: 16_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://hocvienamnhachue.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm (một số chuyên ngành biểu diễn đòi hỏi nền tảng trung cấp âm nhạc tương đương) tại Học viện Âm nhạc Huế.',
    },
    criteria: {
      summary:
        'Xét tuyển kết hợp môn Ngữ văn (THPT hoặc học bạ) và thi tuyển chuyên môn Âm nhạc (Kiến thức âm nhạc tổng hợp – Xướng âm và Chuyên ngành biểu diễn/sáng tác) theo khối N00.',
      formula: 'ĐXT /30 = Điểm Ngữ văn + Điểm Kiến thức âm nhạc + Điểm Chuyên ngành (hoặc quy đổi N00) + Điểm ưu tiên.',
      requirements: [
        'Thí sinh bắt buộc dự thi trực tiếp các môn Năng khiếu Âm nhạc chuyên ngành tại Học viện Âm nhạc Huế.',
        'Yêu cầu đạt điểm liệt tối thiểu ở từng phần thi chuyên môn và xướng âm theo quy chế tuyển sinh năng khiếu.',
        'Ngành Biểu diễn nhạc cụ truyền thống (Di sản Nhã nhạc, Ca Huế, nhạc cụ dân tộc) được hưởng chính sách giảm 70% học phí theo Nghị định 238/2025/NĐ-CP Điều 16.',
      ],
      needs: ['Điểm Ngữ văn (THPT hoặc học bạ) và hồ sơ dự thi Năng khiếu Âm nhạc khối N00'],
    },
  },
  PXU: {
    program: 'Chương trình đại học chính quy 3 năm tại TP. Huế (DPX)',
    scoreSource: 'https://pxu.edu.vn/',
    combinationSource: 'https://pxu.edu.vn/',
    tuition: makeTuition(
      20_700_000,
      'https://pxu.edu.vn/',
      'Học phí thu theo tín chỉ từ 690.000 – 900.000 đ/TC (ước tính 20,7 – 27 triệu/năm cho khung ~125 tín chỉ/3 năm).',
      { maxValue: 27_000_000 },
    ),
    duration: {
      years: 3,
      source: 'https://pxu.edu.vn/',
      note: 'Mô hình đào tạo 3 năm (9 học kỳ, ~125 tín chỉ) gắn kết thực tập doanh nghiệp tại Trường Đại học Phú Xuân.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT, ĐGNL ĐHQG Hà Nội/TP.HCM và xét kết hợp chứng chỉ ngoại ngữ.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Thời gian đào tạo rút gọn 3 năm (3 học kỳ/năm) kết hợp học kỳ thực tập tại doanh nghiệp đối tác.',
        'Thí sinh xét học bạ cần đạt từ 18,0 điểm trở lên theo tổ hợp 3 môn hoặc trung bình lớp 12.',
        'Có nhiều suất học bổng đầu vào từ 20% đến 100% học phí năm nhất cho thí sinh khu vực miền Trung.',
      ],
      needs: ['Điểm thi THPT 2026 (từ 15,0 điểm) hoặc học bạ THPT (từ 18,0 điểm)'],
    },
  },
  VUTED: {
    program: 'Chương trình đại học chính quy tại Nghệ An (SKV)',
    scoreSource: 'https://vutech.edu.vn/',
    combinationSource: 'https://vutech.edu.vn/',
    tuition: makeTuition(
      14_500_000,
      'https://vutech.edu.vn/',
      'Học phí công lập theo quy định của Chính phủ khoảng 14,5 – 17,5 triệu/năm; ngành Sư phạm công nghệ miễn 100% HP theo NĐ 116.',
      { maxValue: 17_500_000 },
    ),
    duration: {
      years: 4,
      source: 'https://vutech.edu.vn/',
      note: 'Chương trình cử nhân/kỹ sư ứng dụng 4 năm (Kỹ sư chuyên sâu 4,5 năm) tại Trường Đại học Sư phạm Kỹ thuật Vinh.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL/ĐGTD của các đại học trọng điểm và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Thế mạnh đào tạo thực hành kỹ thuật công nghiệp, ô tô, tự động hóa, cơ điện tử và điện tử tại Bắc Trung Bộ.',
        'Ngành Sư phạm công nghệ (Sư phạm Kỹ thuật công nghiệp) áp dụng ngưỡng đầu vào khối Sư phạm của Bộ GD&ĐT.',
        'Cấp học bổng miễn 100% học phí học kỳ đầu cho thí sinh đạt điểm thi cao hoặc giải học sinh giỏi cấp tỉnh trở lên.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp A00/A01/C01/D01'],
    },
  },
  NAU: {
    program: 'Chương trình đại học chính quy tại Nghệ An (DNA)',
    scoreSource: 'https://nau.edu.vn/',
    combinationSource: 'https://nau.edu.vn/',
    tuition: makeTuition(
      9_400_000,
      'https://nau.edu.vn/',
      'Học phí công lập vùng Bắc Trung Bộ khoảng 295.000 đồng/tín chỉ (~4,7 triệu/học kỳ, 9,4 – 12 triệu/năm).',
      { maxValue: 12_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://nau.edu.vn/',
      note: 'Chương trình cử nhân/kỹ sư 4 năm (riêng ngành Thú y đào tạo 5 năm) tại Trường Đại học Nghệ An.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, điểm ĐGNL/ĐGTD và xét tuyển thẳng theo đề án Trường Đại học Nghệ An.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Mức học phí công lập tự chủ một phần thuộc nhóm thấp và dễ tiếp cận nhất khu vực Bắc Trung Bộ.',
        'Ngành Thú y đào tạo chuẩn 5 năm gắn với thực hành phòng thí nghiệm và trang trại chăn nuôi công nghệ cao.',
        'Có học bổng miễn giảm 50% – 100% học phí năm thứ nhất cho tân sinh viên có điểm xét tuyển đầu vào cao.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp xét tuyển'],
    },
  },
  VUC: {
    program: 'Chương trình đại học chính quy tại Thanh Hóa (DVD)',
    scoreSource: 'https://tucst.edu.vn/',
    combinationSource: 'https://tucst.edu.vn/',
    tuition: makeTuition(
      11_325_600,
      'https://tucst.edu.vn/',
      'Học phí công lập ngoài Sư phạm khoảng 11,33 – 11,80 triệu/năm; các ngành Sư phạm miễn 100% HP theo NĐ 116.',
      { maxValue: 11_800_000 },
    ),
    duration: {
      years: 4,
      source: 'https://tucst.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm tại Trường ĐH Văn hóa, Thể thao và Du lịch Thanh Hóa.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL/ĐGTD và xét kết hợp thi năng khiếu (đối với khối ngành Sư phạm Mầm non, Âm nhạc, Mỹ thuật, Thanh nhạc, Thiết kế đồ họa).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc môn văn hóa + điểm năng khiếu) + Điểm ưu tiên.',
      requirements: [
        'Các ngành Sư phạm áp dụng ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT và được miễn 100% học phí theo NĐ 116.',
        'Ngành năng khiếu (M00, N00, H00) yêu cầu thí sinh đăng ký dự thi môn năng khiếu theo lịch riêng của trường.',
        'Ngành Luật áp dụng ngưỡng chất lượng đầu vào khối Pháp luật theo quy chuẩn mới của Bộ GD&ĐT.',
      ],
      needs: ['Điểm thi THPT/học bạ và điểm thi năng khiếu (nếu đăng ký các ngành tổ hợp M/N/H)'],
    },
  },
  QBU: {
    program: 'Chương trình đại học chính quy tại Quảng Bình (DQB)',
    scoreSource: 'https://qbu.edu.vn/',
    combinationSource: 'https://qbu.edu.vn/',
    tuition: makeTuition(
      10_600_000,
      'https://qbu.edu.vn/',
      'Học phí công lập ngoài Sư phạm: 418.000 – 486.000 đ/TC (~10,6 – 15,5 triệu/năm); các ngành Sư phạm miễn 100% HP theo NĐ 116.',
      { maxValue: 15_500_000 },
    ),
    duration: {
      years: 4,
      source: 'https://qbu.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm tại Trường Đại học Quảng Bình.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT, xét tuyển thẳng và xét kết hợp thi năng khiếu (đối với Giáo dục Mầm non).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Nhóm ngành Sư phạm có điểm chuẩn dẫn đầu toàn trường (19,20 – 24,15 điểm) và được miễn 100% học phí theo NĐ 116.',
        'Ngành Giáo dục Mầm non yêu cầu dự thi môn Năng khiếu Mầm non (tổ hợp M00, M01, M05).',
        'Các ngành ngoài sư phạm (CNTT, Kinh tế, Du lịch, Nông học) duy trì ngưỡng đầu vào ổn định từ 15,0 điểm.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT; bổ sung điểm thi năng khiếu nếu chọn Giáo dục Mầm non'],
    },
  },
  QNAM: {
    program: 'Chương trình đại học chính quy tại Quảng Nam (DQU)',
    scoreSource: 'https://qnamuni.edu.vn/',
    combinationSource: 'https://qnamuni.edu.vn/',
    tuition: makeTuition(
      15_900_000,
      'https://qnamuni.edu.vn/',
      'Học phí ngoài Sư phạm khoảng 15,9 – 20,9 triệu/năm tùy khối ngành; các ngành Sư phạm miễn 100% HP theo NĐ 116.',
      { maxValue: 20_900_000 },
    ),
    duration: {
      years: 4,
      source: 'https://qnamuni.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm tại Trường Đại học Quảng Nam.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và thi năng khiếu Mầm non (ngành Giáo dục Mầm non).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Nhóm ngành Sư phạm (Tiểu học, Toán, Văn, Tiếng Anh) có điểm chuẩn THPT rất cạnh tranh (~24,8 – 25,7 điểm) và miễn HP NĐ 116.',
        'Ngành Giáo dục Mầm non bắt buộc thi môn Năng khiếu Mầm non (đọc diễn cảm, hát) theo tổ hợp khối M.',
        'Các ngành ngoài sư phạm (CNTT, Quản trị kinh doanh, Du lịch, Bảo vệ thực vật) nhận hồ sơ từ mức sàn 15,0 điểm.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT; thêm điểm năng khiếu Mầm non nếu xét khối M'],
    },
  },
  MICE: {
    program: 'Chương trình đại học chính quy tại Phú Yên (XDT)',
    scoreSource: 'https://tuyensinh.muce.edu.vn/',
    combinationSource: 'https://tuyensinh.muce.edu.vn/',
    tuition: makeTuition(
      15_900_000,
      'https://tuyensinh.muce.edu.vn/',
      'Học phí công lập trực thuộc Bộ Xây dựng: khối Kinh tế ~15,9 triệu/năm; khối Kỹ thuật – Kiến trúc – CNTT ~18,5 triệu/năm.',
      { maxValue: 18_500_000 },
    ),
    duration: {
      years: 4.5,
      source: 'https://tuyensinh.muce.edu.vn/',
      note: 'Chương trình Kỹ sư đào tạo 4,5 năm; Kiến trúc đào tạo 5 năm; Cử nhân Kinh tế/Kế toán/CNTT đào tạo 4 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT, điểm ĐGNL ĐHQG TP.HCM và xét tuyển thẳng theo đề án ĐH Xây dựng Miền Trung.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT năm 2025–2026 ổn định ở mức 15,00 điểm trên tất cả các ngành đào tạo.',
        'Ngành Kiến trúc (7580101) yêu cầu môn Năng khiếu Vẽ mỹ thuật (tổ hợp V00, V01, V02).',
        'Trường có trụ sở chính tại TP. Tuy Hòa (Phú Yên) và phân hiệu tại TP. Đà Nẵng hỗ trợ học tập và thực tập.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / ĐGNL ĐHQG TP.HCM; thi Vẽ mỹ thuật nếu chọn Kiến trúc'],
    },
  },
  'BAV-PY': {
    program: 'Chương trình đại học chính quy tại Phân viện Phú Yên (NHP)',
    scoreSource: 'https://hvnh.edu.vn/',
    combinationSource: 'https://hvnh.edu.vn/',
    tuition: makeTuition(
      26_500_000,
      'https://hvnh.edu.vn/',
      'Học phí công lập chương trình chuẩn tại Phân viện Phú Yên khoảng 740.000 – 830.000 đ/TC (~26,5 – 28 triệu/năm).',
      { maxValue: 28_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://hvnh.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm do Học viện Ngân hàng cấp bằng.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT kết hợp chứng chỉ quốc tế, xét điểm ĐGNL và xét tuyển thẳng theo quy chế Học viện Ngân hàng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển (A00, A01, D01, D07) + Điểm ưu tiên.',
      requirements: [
        'Sinh viên theo học tại Phân viện Phú Yên (NHP) nhận bằng cử nhân chính quy thống nhất của Học viện Ngân hàng.',
        'Mức điểm chuẩn THPT tại Phân viện Phú Yên thân thiện hơn trụ sở chính Hà Nội (15,00 – 15,50 điểm với khối Kinh tế).',
        'Tất cả 4 ngành đều xét chung 4 tổ hợp chuẩn Toán – Lý/Hóa/Văn – Anh (A00, A01, D01, D07).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp A00/A01/D01/D07'],
    },
  },
  QTU: {
    program: 'Chương trình đại học chính quy tại Bình Định (DQT)',
    scoreSource: 'https://qtu.edu.vn/',
    combinationSource: 'https://qtu.edu.vn/',
    tuition: makeTuition(
      15_600_000,
      'https://qtu.edu.vn/',
      'Học phí tư thục dễ tiếp cận: ~7,8 triệu/học kỳ (~15,6 tr/năm Kinh tế/CNTT/XD/Sinh học) và ~8,5 triệu/học kỳ (~17 tr/năm Điều dưỡng/Du lịch).',
      { maxValue: 17_000_000 },
    ),
    duration: {
      years: 4,
      source: 'https://qtu.edu.vn/',
      note: 'Chương trình cử nhân/kỹ sư 4 năm (Kỹ thuật xây dựng 4,5 năm) tại Trường Đại học Quang Trung.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT (từ 18,0), phương thức kết hợp (từ 16,0) và điểm ĐGNL ĐHQG TP.HCM (từ 450).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Năm 2026 công bố điểm chuẩn đợt 1 THPT 15,00 điểm (khối Kinh tế/CNTT/Kỹ thuật/Du lịch) và 18,00 điểm (Điều dưỡng).',
        'Ngành Điều dưỡng yêu cầu đạt ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe theo quy định Bộ GD&ĐT.',
        'Trường triển khai nhiều gói học bổng đầu vào 50% – 100% học phí năm đầu cho tân sinh viên khu vực Nam Trung Bộ.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / ĐGNL ĐHQG TP.HCM'],
    },
  },
  'FPT-QN': {
    program: 'Chương trình đào tạo chính quy tại Phân hiệu Quy Nhơn (FPT-QN)',
    scoreSource: 'https://daihoc.fpt.edu.vn/',
    combinationSource: 'https://daihoc.fpt.edu.vn/',
    tuition: makeTuition(
      33_180_000,
      'https://daihoc.fpt.edu.vn/',
      'Ưu đãi học phí khu vực miền Trung tại Phân hiệu Quy Nhơn: 11,06 tr/kỳ KV1 (~33,18 tr/năm) và 15,80 tr/kỳ khu vực khác (~47,40 tr/năm, 3 kỳ/năm).',
      { maxValue: 47_400_000 },
    ),
    duration: {
      years: 4,
      source: 'https://daihoc.fpt.edu.vn/',
      note: 'Chương trình 9 học kỳ chuyên ngành (3 học kỳ/năm, kèm học kỳ thực tập doanh nghiệp OJT và tiếng Anh dự bị nếu cần).',
    },
    criteria: {
      summary:
        'Xét tuyển theo ngưỡng điểm thi THPT (18,00 điểm năm 2026), xếp hạng học bạ THPT SchoolRank Top 50 và xét tuyển thẳng theo quy chế ĐH FPT.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp quy định (Toán/Ngữ văn + 2 môn) + Điểm ưu tiên.',
      requirements: [
        'Trên cổng Bộ GD&ĐT thí sinh đăng ký mã trường chung FPT, chọn địa điểm học tại Phân hiệu Quy Nhơn (AI Campus).',
        'Áp dụng chính sách ưu đãi học phí và học bổng Nguồn nhân lực miền Trung riêng cho sinh viên học tại Quy Nhơn.',
        'Sinh viên chưa đạt chuẩn tương đương IELTS 6.0 sẽ học thêm giai đoạn tiếng Anh chuẩn bị trước khi vào chuyên ngành.',
      ],
      needs: ['Điểm thi THPT 2026 (từ 18,0 điểm) hoặc chứng nhận xếp hạng học bạ SchoolRank'],
    },
  },
  PTHU: {
    program: 'Chương trình đại học chính quy tại Bình Thuận (DPT)',
    scoreSource: 'https://ts.upt.edu.vn/',
    combinationSource: 'https://ts.upt.edu.vn/',
    tuition: makeTuition(
      20_000_000,
      'https://ts.upt.edu.vn/',
      'Học phí trung bình 20 – 26,8 triệu/năm học; trường cam kết không tăng học phí suốt toàn khóa học.',
      { maxValue: 26_800_000 },
    ),
    duration: {
      years: 4,
      source: 'https://ts.upt.edu.vn/',
      note: 'Chương trình đào tạo cử nhân chính quy 4 năm tại Trường Đại học Phan Thiết.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT và điểm ĐGNL ĐHQG TP.HCM (600 – 725 điểm tùy ngành).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Cam kết giữ nguyên đơn giá học phí trong suốt 4 năm đào tạo đối với sinh viên nhập học chính thức.',
        'Ngành Kỹ thuật xét nghiệm y học (18,00 điểm) áp dụng ngưỡng đảm bảo chất lượng đầu vào khối Sức khỏe Bộ GD&ĐT.',
        'Thế mạnh thực hành nghề nghiệp gắn với hệ sinh thái du lịch – nghỉ dưỡng Mũi Né – Phan Thiết và vùng Đông Nam Bộ.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / điểm ĐGNL ĐHQG TP.HCM'],
    },
  },
  'UD-CK': {
    program: 'Chương trình đại học chính quy tại Kon Tum (DDP)',
    scoreSource: 'https://kontum.udn.vn/',
    combinationSource: 'https://kontum.udn.vn/',
    tuition: makeTuition(
      16_300_000,
      'https://kontum.udn.vn/',
      'Học phí công lập vùng Tây Nguyên: 510k – 577k đ/TC (~16,3 – 18,5 triệu/năm); riêng Giáo dục Tiểu học miễn 100% HP theo NĐ 116.',
      { maxValue: 18_500_000 },
    ),
    duration: {
      years: 4,
      source: 'https://kontum.udn.vn/',
      note: 'Chương trình cử nhân/kỹ sư 4 năm do Đại học Đà Nẵng cấp bằng tại Phân hiệu Kon Tum.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển thẳng theo đề án Đại học Đà Nẵng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên (bao gồm ưu tiên KV1/KV2 Tây Nguyên).',
      requirements: [
        'Bằng tốt nghiệp đại học chính quy do Đại học Đà Nẵng cấp với mức học phí ưu đãi cho khu vực Tây Nguyên.',
        'Ngành Giáo dục Tiểu học có điểm chuẩn THPT 2026 đạt 24,44 điểm và được miễn 100% học phí theo NĐ 116.',
        'Thí sinh thường trú khu vực Tây Nguyên được hưởng cộng điểm ưu tiên khu vực theo quy chế tuyển sinh hiện hành.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / điểm ĐGNL ĐHQG TP.HCM'],
    },
  },
};

function buildMajor(spec) {
  const {
    id,
    universityId,
    code,
    name,
    field,
    combinations,
    scores,
    program,
    tuitionOverride,
    durationYears,
    durationNote,
    extraNote,
  } = spec;

  const cfg = SCHOOL_CONFIG[universityId];
  const fieldData = fields[field];
  if (!cfg || !fieldData) {
    throw new Error(`Invalid universityId (${universityId}) or field (${field}) for ${id}`);
  }
  if (!/^\d{7}$/.test(code)) {
    throw new Error(`Invalid 7-digit MOET code "${code}" for ${id}`);
  }
  for (const combo of combinations) {
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo) || !ALL_KNOWN_COMBINATIONS.has(combo)) {
      throw new Error(`Invalid or unknown combination "${combo}" for ${id}`);
    }
  }

  const years = durationYears ?? cfg.duration.years;
  const label = `${years.toLocaleString('vi-VN')} năm`;

  const requirements = [...cfg.criteria.requirements];
  if (field === 'law') {
    requirements.push(
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn và điểm môn Toán/Ngữ văn đạt từ 6,0/10 trở lên.',
    );
  }
  if (extraNote) {
    requirements.push(extraNote);
  }

  const admissionScores = scores.map((s) => ({
    year: s.year ?? 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: NW_CENTRAL_EXTRA_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale ?? 30,
    source: cfg.scoreSource,
    combinations: s.combinations ?? [...combinations],
    ...(s.methodLabel ? { methodLabel: s.methodLabel } : {}),
    note: s.note,
  }));

  return {
    id,
    universityId,
    name,
    code,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: program || cfg.program,
    admissionYear: 2026,
    tuition: tuitionOverride ? { ...tuitionOverride } : { ...cfg.tuition },
    combinations: [...combinations],
    combinationsSource: cfg.combinationSource,
    cutoff: null,
    source: { ...uniMap[universityId].source },
    verified: true,
    admissionScores,
    duration: {
      years,
      programId: id,
      universityId,
      source: cfg.duration.source,
      checkedAt: NW_CENTRAL_EXTRA_CHECKED_AT,
      label,
      note: durationNote || cfg.duration.note,
      quote: `Thời gian đào tạo chuẩn: ${label}.`,
      educationLevel: 'university',
      code,
    },
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId,
      programCode: code,
      source: cfg.scoreSource,
      combinationSource: cfg.combinationSource,
      checkedAt: NW_CENTRAL_EXTRA_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

function buildRows(universityId, rows) {
  return rows.map((row, index) => {
    const [
      code,
      name,
      field,
      combinations,
      cutoff,
      {
        year = 2026,
        method = 'thpt',
        durationYears,
        durationNote,
        tuitionOverride,
        extraNote,
        scoreNote,
        scores: customScores,
      } = {},
    ] = row;

    const id = `${universityId}-2026-${String(index + 1).padStart(3, '0')}`;
    const scores = customScores ?? [
      {
        year,
        method,
        value: cutoff,
        scale: 30,
        note:
          scoreNote ||
          `Điểm chuẩn trúng tuyển ${method === 'aptitude-thpt' ? 'kết hợp năng khiếu' : 'THPT'} năm ${year} tại ${uniMap[universityId].name} (${uniMap[universityId].code}): ${cutoff.toFixed(2)}.`,
      },
    ];

    return buildMajor({
      id,
      universityId,
      code,
      name,
      field,
      combinations,
      scores,
      durationYears,
      durationNote,
      tuitionOverride,
      extraNote,
    });
  });
}

// ---------------------------------------------------------------------------
// 1. YDD — Trường Đại học Kỹ thuật Y – Dược Đà Nẵng (7 ngành)
// ---------------------------------------------------------------------------
const YDD_URL = 'https://dhktyduocdn.edu.vn/';
const YDD_COMBO = ['B00', 'B08', 'A00', 'D07'];
const YDD_TUITION_MED = makeTuition(
  40_000_000,
  YDD_URL,
  'Học phí nhóm ngành Y khoa và Dược học tại ĐH Kỹ thuật Y – Dược Đà Nẵng khoảng 40 – 50 triệu/năm.',
  { maxValue: 50_000_000 },
);
const yddMajors = buildRows('YDD', [
  ['7720101', 'Y khoa', 'health', YDD_COMBO, 24.54, { durationYears: 6, tuitionOverride: YDD_TUITION_MED, extraNote: 'Điểm chuẩn THPT 2026 đạt 24,54 điểm (2025: 22,85); đào tạo bác sĩ đa khoa 6 năm.' }],
  ['7720201', 'Dược học', 'health', ['A00', 'B00', 'B08', 'D07'], 21.50, { durationYears: 5, tuitionOverride: YDD_TUITION_MED, extraNote: 'Điểm chuẩn THPT 2026 đạt 21,50 điểm; chương trình đào tạo Dược sĩ đại học 5 năm.' }],
  ['7720301', 'Điều dưỡng', 'health', YDD_COMBO, 21.26, { extraNote: 'Gồm các định hướng Điều dưỡng đa khoa, Điều dưỡng nha khoa và Điều dưỡng gây mê hồi sức; điểm chuẩn THPT 2026: 21,26.' }],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', YDD_COMBO, 21.58, { extraNote: 'Điểm chuẩn THPT 2026 đạt 21,58 điểm; thực hành xét nghiệm tại bệnh viện trực thuộc.' }],
  ['7720602', 'Kỹ thuật hình ảnh y học', 'health', YDD_COMBO, 21.40, { extraNote: 'Điểm chuẩn THPT 2026 đạt 21,40 điểm; đào tạo kỹ thuật X-quang, CT, MRI và siêu âm y khoa.' }],
  ['7720603', 'Kỹ thuật phục hồi chức năng', 'health', YDD_COMBO, 22.60, { extraNote: 'Điểm chuẩn THPT 2026 đạt 22,60 điểm (nhóm cao thứ hai toàn trường sau Y khoa).' }],
  ['7720701', 'Y tế công cộng', 'health', YDD_COMBO, 19.50, { extraNote: 'Điểm chuẩn THPT 2026 đạt 19,50 điểm; đào tạo cử nhân quản lý dịch tễ và sức khỏe cộng đồng.' }],
]);

// ---------------------------------------------------------------------------
// 2. UPES-DN — Trường Đại học Thể dục Thể thao Đà Nẵng (4 ngành)
// ---------------------------------------------------------------------------
const UPES_URL = 'https://dsu.edu.vn/';
const UPES_COMBO = ['T00', 'T01', 'T06', 'T10'];
const UPES_FREE = makeTuition(0, UPES_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const upesDnMajors = buildRows('UPES-DN', [
  ['7140206', 'Giáo dục thể chất', 'sports', UPES_COMBO, 26.73, { method: 'aptitude-thpt', tuitionOverride: UPES_FREE, extraNote: `Thi Năng khiếu TDTT khối T (2026: 26,73; 2025: 27,63); ${PEDAGOGY_FREE_NOTE}` }],
  ['7810302', 'Huấn luyện thể thao', 'sports', UPES_COMBO, 19.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu TDTT khối T (điểm chuẩn 2026: 19,00; 2025: 23,93).' }],
  ['7810301', 'Quản lý thể dục thể thao', 'sports', UPES_COMBO, 18.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu TDTT khối T (điểm chuẩn 2026: 18,00; 2025: 21,50).' }],
  ['7729001', 'Y sinh học thể dục thể thao', 'sports', UPES_COMBO, 18.00, { method: 'aptitude-thpt', extraNote: 'Chuyên ngành/định hướng thuộc Khoa Y sinh học TDTT, xét tuyển kết hợp Năng khiếu TDTT khối T.' }],
]);

// ---------------------------------------------------------------------------
// 3. UDA — Trường Đại học Đông Á (17 ngành)
// ---------------------------------------------------------------------------
const UDA_URL = 'https://donga.edu.vn/';
const UDA_TECH = ['A00', 'A01', 'C01', 'D01'];
const UDA_BIZ = ['A00', 'A01', 'C00', 'D01'];
const UDA_LANG = ['D01', 'D14', 'D15', 'A01'];
const UDA_HEALTH = ['A00', 'B00', 'D07', 'D08'];
const UDA_TUITION_HEALTH = makeTuition(
  34_000_000,
  UDA_URL,
  'Học phí khối Dược học và Điều dưỡng tại ĐH Đông Á khoảng 34 – 40 triệu/năm (17 – 20 triệu/học kỳ).',
  { maxValue: 40_000_000 },
);
const udaMajors = buildRows('UDA', [
  ['7480201', 'Công nghệ thông tin', 'it', UDA_TECH, 15.00],
  ['7480107', 'Trí tuệ nhân tạo và Khoa học dữ liệu', 'it', UDA_TECH, 15.00, { extraNote: 'Đào tạo chuyên sâu về AI, học máy và khoa học dữ liệu ứng dụng.' }],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', UDA_TECH, 15.00],
  ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', UDA_TECH, 15.00],
  ['7720201', 'Dược học', 'health', UDA_HEALTH, 19.00, { year: 2025, durationYears: 5, tuitionOverride: UDA_TUITION_HEALTH, extraNote: 'Đào tạo Dược sĩ 5 năm; áp dụng ngưỡng sàn khối Sức khỏe Bộ GD&ĐT (THPT 2025: 19,00; học bạ: 24,00).' }],
  ['7720301', 'Điều dưỡng', 'health', UDA_HEALTH, 18.00, { tuitionOverride: UDA_TUITION_HEALTH, extraNote: 'Điểm chuẩn THPT 2026 đạt từ 18,00 điểm (năm 2025: 17,00 điểm); có lộ trình thực tập điều dưỡng tại Nhật Bản, Đức.' }],
  ['7340101', 'Quản trị kinh doanh', 'business', UDA_BIZ, 15.00],
  ['7340115', 'Marketing', 'business', UDA_BIZ, 15.00],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', UDA_TECH, 15.00],
  ['7340301', 'Kế toán', 'business', UDA_BIZ, 15.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', UDA_BIZ, 15.00],
  ['7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, { extraNote: 'Điểm chuẩn THPT 2026 khối Luật đạt 20,00 điểm (Toán hoặc Ngữ văn đạt từ 6,0 trở lên).' }],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7810201', 'Quản trị khách sạn', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7220201', 'Ngôn ngữ Anh', 'language', UDA_LANG, 15.00],
  ['7220209', 'Ngôn ngữ Nhật', 'language', ['D01', 'D06', 'D14', 'D15'], 15.00],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', ['D01', 'DD2', 'D14', 'D15'], 15.00],
]);

// ---------------------------------------------------------------------------
// 4. VNUK — Viện Nghiên cứu và Đào tạo Việt – Anh – ĐH Đà Nẵng (7 ngành)
// ---------------------------------------------------------------------------
const VNUK_URL = 'https://tuyensinh.vnuk.udn.vn/';
const VNUK_TUITION_BIZ = makeTuition(
  45_000_000,
  VNUK_URL,
  'Học phí khối Kinh doanh – Quản trị và Du lịch quốc tế tại VNUK khoảng 45 – 46 triệu/năm.',
  { maxValue: 46_000_000 },
);
const VNUK_TUITION_TECH = makeTuition(
  34_000_000,
  VNUK_URL,
  'Học phí khối Khoa học – Công nghệ và Y sinh tại VNUK khoảng 34 – 35 triệu/năm.',
  { maxValue: 35_000_000 },
);
const vnukMajors = buildRows('VNUK', [
  ['7480101', 'Khoa học và Kỹ thuật máy tính', 'it', ['A00', 'A01', 'D01', 'D07'], 15.30, { tuitionOverride: VNUK_TUITION_TECH, extraNote: 'Điểm chuẩn THPT 2026: 15,30 (học bạ: 19,95; ĐGNL ĐHQG TP.HCM: 628).' }],
  ['7480109', 'Khoa học dữ liệu', 'it', ['A00', 'A01', 'D01', 'D07'], 15.30, { tuitionOverride: VNUK_TUITION_TECH, extraNote: 'Định hướng Khoa học dữ liệu ứng dụng (7480101-CSE / 7480109); điểm chuẩn THPT 2026: 15,30.' }],
  ['7420204', 'Khoa học Y sinh', 'bio', ['B00', 'B08', 'A00', 'D07'], 15.10, { tuitionOverride: VNUK_TUITION_TECH, extraNote: 'Điểm chuẩn THPT 2026: 15,10; đào tạo công nghệ y sinh hiện đại bằng tiếng Anh.' }],
  ['7340120', 'Quản trị và Kinh doanh quốc tế', 'business', ['A00', 'A01', 'D01', 'D07'], 15.10, { tuitionOverride: VNUK_TUITION_BIZ, extraNote: 'Điểm chuẩn THPT 2026: 15,10; chương trình quản trị quốc tế giảng dạy bằng tiếng Anh.' }],
  ['7810201', 'Quản trị Du lịch và Khách sạn quốc tế', 'tourism', ['A01', 'D01', 'D14', 'D15'], 15.00, { tuitionOverride: VNUK_TUITION_BIZ, extraNote: 'Điểm chuẩn THPT 2026: 15,00 (học bạ: 17,13); thực tập tại hệ thống khách sạn 5 sao quốc tế.' }],
  ['7210403', 'Thiết kế sáng tạo', 'media', ['A01', 'D01', 'D14', 'D15'], 15.00, { tuitionOverride: VNUK_TUITION_TECH, extraNote: 'Chương trình định hướng Thiết kế sáng tạo – Tư duy thiết kế số tại VNUK, xét tổ hợp văn hóa.' }],
  ['7510402', 'Công nghệ Nano', 'engineering', ['A00', 'A01', 'D01', 'D07'], 15.10, { tuitionOverride: VNUK_TUITION_TECH, extraNote: 'Chuyên ngành Công nghệ Nano thuộc ngành Công nghệ Vật liệu (7510402); điểm chuẩn THPT 2026: 15,10 (học bạ: 18,47).' }],
]);

// ---------------------------------------------------------------------------
// 5. HUA — Trường Đại học Nghệ thuật – Đại học Huế (6 ngành)
// ---------------------------------------------------------------------------
const HUA_URL = 'https://nghethuathue.edu.vn/';
const HUA_FREE = makeTuition(0, HUA_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const HUA_DESIGN = makeTuition(
  16_500_000,
  HUA_URL,
  'Học phí ~518.000 đ/tín chỉ (~16 – 18 triệu/năm) đối với Hội họa, Điêu khắc, Thiết kế đồ họa và Thiết kế thời trang.',
  { maxValue: 18_000_000 },
);
const HUA_INTERIOR = makeTuition(
  20_000_000,
  HUA_URL,
  'Học phí ngành Thiết kế nội thất khoảng 633.000 đ/tín chỉ (~20 – 22 triệu/năm).',
  { maxValue: 22_000_000 },
);
const huaMajors = buildRows('HUA', [
  ['7140222', 'Sư phạm Mỹ thuật', 'education', ['H00'], 21.51, { method: 'aptitude-thpt', tuitionOverride: HUA_FREE, extraNote: `Thi Năng khiếu Vẽ H00 (2026: 21,51; học bạ + NK: 23,02); ${PEDAGOGY_FREE_NOTE}` }],
  ['7210103', 'Hội họa', 'media', ['H00'], 20.40, { method: 'aptitude-thpt', durationYears: 5, tuitionOverride: HUA_DESIGN, extraNote: 'Thi Năng khiếu Vẽ H00 (điểm chuẩn 2026: 20,40; học bạ + NK: 22,05); đào tạo cử nhân Mỹ thuật 5 năm.' }],
  ['7210105', 'Điêu khắc', 'media', ['H00'], 17.50, { method: 'aptitude-thpt', durationYears: 5, tuitionOverride: HUA_DESIGN, extraNote: 'Thi Năng khiếu Vẽ H00 (điểm chuẩn 2026: 17,50; học bạ + NK: 19,87).' }],
  ['7210403', 'Thiết kế đồ họa', 'media', ['H00'], 18.00, { method: 'aptitude-thpt', tuitionOverride: HUA_DESIGN, extraNote: 'Thi Năng khiếu Vẽ H00 (điểm chuẩn 2026: 18,00; học bạ + NK: 20,25).' }],
  ['7210404', 'Thiết kế thời trang', 'media', ['H00'], 16.50, { method: 'aptitude-thpt', tuitionOverride: HUA_DESIGN, extraNote: 'Thi Năng khiếu Vẽ H00 (điểm chuẩn 2026: 16,50; học bạ + NK: 19,12).' }],
  ['7580108', 'Thiết kế nội thất', 'engineering', ['H00'], 16.50, { method: 'aptitude-thpt', durationYears: 4.5, tuitionOverride: HUA_INTERIOR, extraNote: 'Thi Năng khiếu Vẽ H00 (điểm chuẩn 2026: 16,50; học bạ + NK: 19,12).' }],
]);

// ---------------------------------------------------------------------------
// 6. HAM — Học viện Âm nhạc Huế (5 ngành)
// ---------------------------------------------------------------------------
const HAM_URL = 'https://hocvienamnhachue.edu.vn/';
const HAM_TRAD_TUITION = makeTuition(
  4_500_000,
  HAM_URL,
  'Ngành nghệ thuật truyền thống được giảm 70% học phí theo Nghị định 238/2025/NĐ-CP Điều 16 (còn khoảng 4,5 – 4,8 triệu đồng/năm).',
  { maxValue: 4_800_000 },
);
const hamMajors = buildRows('HAM', [
  ['7210205', 'Thanh nhạc', 'media', ['N00'], 20.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu Âm nhạc riêng khối N00 (điểm chuẩn 2026: 20,00; 2025: 20,50).' }],
  ['7210208', 'Piano', 'media', ['N00'], 21.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu biểu diễn Piano khối N00 (điểm chuẩn 2026 & 2025: 21,00).' }],
  ['7210207', 'Biểu diễn nhạc cụ phương Tây', 'media', ['N00'], 20.00, { method: 'aptitude-thpt', extraNote: 'Đào tạo Violin, Cello, Flute, Guitar, Trumpet... theo tổ hợp N00 (2026: 20,00; 2025: 21,00).' }],
  ['7210210', 'Biểu diễn nhạc cụ truyền thống', 'media', ['N00'], 20.00, { method: 'aptitude-thpt', tuitionOverride: HAM_TRAD_TUITION, extraNote: 'Giảm 70% học phí nghệ thuật truyền thống theo Nghị định 238/2025/NĐ-CP Điều 16 (điểm chuẩn 2026: 20,00).' }],
  ['7210203', 'Sáng tác âm nhạc', 'media', ['N00'], 21.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu sáng tác – hòa âm – ký xướng âm khối N00 (điểm chuẩn 2026 & 2025: 21,00).' }],
]);

// ---------------------------------------------------------------------------
// 7. PXU — Trường Đại học Phú Xuân (8 ngành)
// ---------------------------------------------------------------------------
const PXU_TECH = ['A00', 'A01', 'C01', 'D01'];
const PXU_BIZ = ['A00', 'A01', 'C00', 'D01'];
const pxuMajors = buildRows('PXU', [
  ['7480201', 'Công nghệ thông tin', 'it', PXU_TECH, 15.00],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', PXU_TECH, 15.00],
  ['7340101', 'Quản trị kinh doanh', 'business', PXU_BIZ, 15.00],
  ['7340115', 'Marketing', 'business', PXU_BIZ, 15.00],
  ['7340301', 'Kế toán', 'business', PXU_BIZ, 15.00],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'A01'], 15.00],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D14', 'D15'], 15.00],
]);

// ---------------------------------------------------------------------------
// 8. VUTED — Trường Đại học Sư phạm Kỹ thuật Vinh (12 ngành)
// ---------------------------------------------------------------------------
const VUTED_URL = 'https://vutech.edu.vn/';
const VUTED_TECH = ['A00', 'A01', 'C01', 'D01'];
const VUTED_FREE = makeTuition(0, VUTED_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const vutedMajors = buildRows('VUTED', [
  ['7480201', 'Công nghệ thông tin', 'it', VUTED_TECH, 17.00, { year: 2025 }],
  ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', VUTED_TECH, 17.00, { year: 2025 }],
  ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', VUTED_TECH, 17.00, { year: 2025 }],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', VUTED_TECH, 18.00, { year: 2025 }],
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', VUTED_TECH, 19.50, { year: 2025 }],
  ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', VUTED_TECH, 19.50, { year: 2025 }],
  ['7510206', 'Công nghệ kỹ thuật nhiệt', 'engineering', VUTED_TECH, 16.00, { year: 2025 }],
  ['7480108', 'Công nghệ kỹ thuật máy tính', 'it', VUTED_TECH, 16.00, { year: 2025 }],
  ['7510202', 'Công nghệ chế tạo máy', 'engineering', VUTED_TECH, 17.00, { year: 2025 }],
  ['7340301', 'Kế toán', 'business', VUTED_TECH, 16.00, { year: 2025 }],
  ['7340101', 'Quản trị kinh doanh', 'business', VUTED_TECH, 16.00, { year: 2025 }],
  ['7140246', 'Sư phạm Kỹ thuật công nghiệp', 'education', VUTED_TECH, 19.00, { year: 2025, tuitionOverride: VUTED_FREE, extraNote: `Tên ngành hiện hành: Sư phạm công nghệ / SP Kỹ thuật công nghiệp (7140246); ${PEDAGOGY_FREE_NOTE}` }],
]);

// ---------------------------------------------------------------------------
// 9. NAU — Trường Đại học Nghệ An (10 ngành)
// ---------------------------------------------------------------------------
const NAU_BIZ = ['A00', 'A01', 'C00', 'D01'];
const NAU_AGRI = ['A00', 'B00', 'B08', 'D01'];
const nauMajors = buildRows('NAU', [
  ['7340101', 'Quản trị kinh doanh', 'business', NAU_BIZ, 16.00],
  ['7340301', 'Kế toán', 'business', NAU_BIZ, 16.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', NAU_BIZ, 16.00],
  ['7310101', 'Kinh tế', 'business', NAU_BIZ, 16.00],
  ['7620115', 'Kinh tế nông nghiệp', 'business', ['A00', 'B00', 'C00', 'D01'], 15.00],
  ['7640101', 'Thú y', 'bio', NAU_AGRI, 15.00, { durationYears: 5, extraNote: 'Đào tạo Bác sĩ Thú y chuẩn 5 năm gắn với thực hành lâm sàng và kiểm dịch động vật.' }],
  ['7620109', 'Nông học', 'bio', NAU_AGRI, 15.00],
  ['7620201', 'Lâm học', 'environment', NAU_AGRI, 15.00],
  ['7850103', 'Quản lý đất đai', 'environment', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01'], 16.00],
]);

// ---------------------------------------------------------------------------
// 10. VUC — Trường ĐH Văn hóa, Thể thao và Du lịch Thanh Hóa (12 ngành)
// ---------------------------------------------------------------------------
const VUC_URL = 'https://tucst.edu.vn/';
const VUC_FREE = makeTuition(0, VUC_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const vucMajors = buildRows('VUC', [
  ['7140201', 'Giáo dục Mầm non', 'education', ['M00', 'M01', 'M05', 'M06'], 25.25, { method: 'aptitude-thpt', tuitionOverride: VUC_FREE, extraNote: `Thi Năng khiếu Mầm non khối M; ${PEDAGOGY_FREE_NOTE}` }],
  ['7140202', 'Giáo dục Tiểu học', 'education', ['C00', 'D01', 'A07', 'B00'], 21.88, { tuitionOverride: VUC_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140221', 'Sư phạm Âm nhạc', 'education', ['N00'], 22.25, { method: 'aptitude-thpt', tuitionOverride: VUC_FREE, extraNote: `Thi Năng khiếu Âm nhạc khối N00; ${PEDAGOGY_FREE_NOTE}` }],
  ['7140222', 'Sư phạm Mỹ thuật', 'education', ['H00'], 22.75, { method: 'aptitude-thpt', tuitionOverride: VUC_FREE, extraNote: `Thi Năng khiếu Vẽ khối H00; ${PEDAGOGY_FREE_NOTE}` }],
  ['7229042', 'Quản lý văn hóa', 'social', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7810201', 'Quản trị khách sạn', 'tourism', ['C00', 'D01', 'A00', 'A01'], 15.00],
  ['7210205', 'Thanh nhạc', 'media', ['N00'], 15.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu Thanh nhạc khối N00 kết hợp môn Ngữ văn.' }],
  ['7210403', 'Thiết kế đồ họa', 'media', ['H00'], 16.00, { method: 'aptitude-thpt', extraNote: 'Thi Năng khiếu Vẽ Mỹ thuật khối H00 kết hợp môn Ngữ văn.' }],
  ['7760101', 'Công tác xã hội', 'social', ['C00', 'D01', 'C19', 'C20'], 15.00],
  ['7380101', 'Luật', 'law', ['C00', 'D01', 'C19', 'C20'], 20.00],
  ['7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'A01'], 16.00],
]);

// ---------------------------------------------------------------------------
// 11. QBU — Trường Đại học Quảng Bình (10 ngành)
// ---------------------------------------------------------------------------
const QBU_URL = 'https://qbu.edu.vn/';
const QBU_FREE = makeTuition(0, QBU_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const qbuMajors = buildRows('QBU', [
  ['7140201', 'Giáo dục Mầm non', 'education', ['M00', 'M01', 'M05'], 19.20, { method: 'aptitude-thpt', tuitionOverride: QBU_FREE, extraNote: `Thi Năng khiếu Mầm non khối M; ${PEDAGOGY_FREE_NOTE}` }],
  ['7140202', 'Giáo dục Tiểu học', 'education', ['C00', 'D01', 'A00', 'C03'], 23.25, { tuitionOverride: QBU_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'D01', 'D07'], 22.40, { tuitionOverride: QBU_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'D01', 'D14', 'C19'], 24.15, { tuitionOverride: QBU_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'A01', 'D14', 'D15'], 19.52, { tuitionOverride: QBU_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.50],
  ['7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7810101', 'Du lịch', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7620109', 'Nông học', 'bio', ['A00', 'B00', 'B08', 'D01'], 15.00],
]);

// ---------------------------------------------------------------------------
// 12. QNAM — Trường Đại học Quảng Nam (10 ngành)
// ---------------------------------------------------------------------------
const QNAM_URL = 'https://qnamuni.edu.vn/';
const QNAM_FREE = makeTuition(0, QNAM_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const qnamMajors = buildRows('QNAM', [
  ['7140201', 'Giáo dục Mầm non', 'education', ['M00', 'M01', 'M05'], 22.72, { method: 'aptitude-thpt', tuitionOverride: QNAM_FREE, extraNote: `Thi Năng khiếu Mầm non khối M; ${PEDAGOGY_FREE_NOTE}` }],
  ['7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'C00', 'C03', 'D01'], 25.60, { tuitionOverride: QNAM_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'D01', 'D07'], 25.69, { tuitionOverride: QNAM_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'D01', 'D14', 'X70'], 25.04, { tuitionOverride: QNAM_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', ['A01', 'D01', 'D14', 'D15'], 24.88, { tuitionOverride: QNAM_FREE, extraNote: PEDAGOGY_FREE_NOTE }],
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X01'], 15.00],
  ['7310630', 'Việt Nam học', 'social', ['C00', 'D15', 'X70', 'X74'], 18.00],
  ['7810101', 'Du lịch', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'X25'], 15.00],
  ['7620112', 'Bảo vệ thực vật', 'bio', ['B00', 'B08', 'X01', 'X03'], 15.00],
]);

// ---------------------------------------------------------------------------
// 13. MICE — Trường Đại học Xây dựng Miền Trung (9 ngành)
// ---------------------------------------------------------------------------
const MICE_URL = 'https://tuyensinh.muce.edu.vn/';
const MICE_TECH = ['A00', 'A01', 'C01', 'D01'];
const MICE_TUITION_TECH = makeTuition(
  18_500_000,
  MICE_URL,
  'Học phí khối Kỹ thuật – Kiến trúc – CNTT tại ĐH Xây dựng Miền Trung khoảng 18,5 triệu/năm.',
  { approximate: false },
);
const MICE_TUITION_ECON = makeTuition(
  15_900_000,
  MICE_URL,
  'Học phí khối Kinh tế – Kế toán tại ĐH Xây dựng Miền Trung khoảng 15,9 triệu/năm.',
  { approximate: false },
);
const miceMajors = buildRows('MICE', [
  ['7580101', 'Kiến trúc', 'engineering', ['V00', 'V01', 'V02'], 15.00, { method: 'aptitude-thpt', durationYears: 5, tuitionOverride: MICE_TUITION_TECH, extraNote: 'Thi môn Năng khiếu Vẽ mỹ thuật (tổ hợp V00, V01, V02); đào tạo Kiến trúc sư 5 năm.' }],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', MICE_TECH, 15.00, { tuitionOverride: MICE_TUITION_TECH }],
  ['7580205', 'Kỹ thuật xây dựng công trình giao thông', 'engineering', MICE_TECH, 15.00, { tuitionOverride: MICE_TUITION_TECH }],
  ['7580213', 'Kỹ thuật cấp thoát nước', 'environment', ['A00', 'A01', 'B00', 'D07'], 15.00, { tuitionOverride: MICE_TUITION_TECH }],
  ['7580302', 'Quản lý xây dựng', 'engineering', MICE_TECH, 15.00, { tuitionOverride: MICE_TUITION_TECH }],
  ['7580301', 'Kinh tế xây dựng', 'business', MICE_TECH, 15.00, { durationYears: 4, tuitionOverride: MICE_TUITION_ECON }],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', MICE_TECH, 15.00, { tuitionOverride: MICE_TUITION_TECH }],
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, { durationYears: 4, tuitionOverride: MICE_TUITION_TECH }],
  ['7340301', 'Kế toán', 'business', MICE_TECH, 15.00, { durationYears: 4, tuitionOverride: MICE_TUITION_ECON }],
]);

// ---------------------------------------------------------------------------
// 14. BAV-PY — Học viện Ngân hàng – Phân viện Phú Yên (4 ngành)
// ---------------------------------------------------------------------------
const BAV_COMBO = ['A00', 'A01', 'D01', 'D07'];
const bavPyMajors = buildRows('BAV-PY', [
  ['7340201', 'Tài chính – Ngân hàng', 'business', BAV_COMBO, 15.50],
  ['7340301', 'Kế toán', 'business', BAV_COMBO, 15.50],
  ['7340101', 'Quản trị kinh doanh', 'business', BAV_COMBO, 15.50],
  ['7380107', 'Luật kinh tế', 'law', BAV_COMBO, 15.50, { extraNote: 'Xét tuyển theo quy chuẩn mới khối Pháp luật Bộ GD&ĐT (Toán/Văn từ 6,0 điểm).' }],
]);

// ---------------------------------------------------------------------------
// 15. QTU — Trường Đại học Quang Trung (8 ngành)
// ---------------------------------------------------------------------------
const QTU_URL = 'https://qtu.edu.vn/';
const QTU_TUITION_CARE = makeTuition(
  17_000_000,
  QTU_URL,
  'Học phí khối Điều dưỡng và Du lịch – Khách sạn tại ĐH Quang Trung khoảng 8,5 triệu/học kỳ (~17 triệu/năm).',
  { approximate: false },
);
const qtuMajors = buildRows('QTU', [
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01'], 15.00],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, { durationYears: 4.5 }],
  ['7420201', 'Công nghệ sinh học', 'bio', ['A00', 'B00', 'B08', 'D07'], 15.00],
  ['7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00, { tuitionOverride: QTU_TUITION_CARE }],
  ['7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'B08', 'D07'], 18.00, { tuitionOverride: QTU_TUITION_CARE, extraNote: 'Điểm chuẩn THPT đợt 1 năm 2026: 18,00 điểm (học bạ: 18,00; ĐGNL: 450).' }],
]);

// ---------------------------------------------------------------------------
// 16. FPT-QN — Trường Đại học FPT – Phân hiệu Quy Nhơn (8 ngành)
// ---------------------------------------------------------------------------
const FPT_TECH = ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'];
const FPT_BIZ = ['A00', 'A01', 'C00', 'D01', 'D07'];
const FPT_MEDIA = ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'];
const fptQnMajors = buildRows('FPT-QN', [
  ['7480107', 'Trí tuệ nhân tạo', 'it', FPT_TECH, 18.00, { extraNote: 'Chuyên ngành mũi nhọn tại AI Campus Quy Nhơn (hệ tài năng Khoa học máy tính lấy 21,00 điểm).' }],
  ['7480103', 'Kỹ thuật phần mềm', 'it', FPT_TECH, 18.00],
  ['7480202', 'An toàn thông tin', 'it', FPT_TECH, 18.00],
  ['7210403', 'Thiết kế mỹ thuật số', 'media', FPT_TECH, 18.00, { extraNote: 'Xét tuyển bằng tổ hợp môn văn hóa THPT (không yêu cầu thi năng khiếu Vẽ).' }],
  ['7340115', 'Digital Marketing', 'business', FPT_BIZ, 18.00],
  ['7340120', 'Kinh doanh quốc tế', 'business', FPT_BIZ, 18.00],
  ['7810201', 'Quản trị khách sạn', 'tourism', FPT_BIZ, 18.00],
  ['7320104', 'Truyền thông đa phương tiện', 'media', FPT_MEDIA, 18.00],
]);

// ---------------------------------------------------------------------------
// 17. PTHU — Trường Đại học Phan Thiết (10 ngành)
// ---------------------------------------------------------------------------
const PTHU_BIZ = ['A00', 'A01', 'C00', 'D01'];
const pthuMajors = buildRows('PTHU', [
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01'], 15.00],
  ['7340101', 'Quản trị kinh doanh', 'business', PTHU_BIZ, 15.00],
  ['7340115', 'Marketing', 'business', PTHU_BIZ, 15.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', PTHU_BIZ, 15.00],
  ['7340301', 'Kế toán', 'business', PTHU_BIZ, 15.00],
  ['7380101', 'Luật', 'law', ['A00', 'C00', 'D01', 'C19'], 20.00, { extraNote: 'Điểm chuẩn THPT khối Luật đạt 20,00 điểm theo quy chuẩn đầu vào ngành Pháp luật Bộ GD&ĐT.' }],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7810201', 'Quản trị khách sạn', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'A01'], 15.00],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', ['A00', 'B00', 'B08', 'D07'], 18.00, { extraNote: 'Điểm chuẩn THPT ngành Kỹ thuật xét nghiệm y học đạt 18,00 điểm.' }],
]);

// ---------------------------------------------------------------------------
// 18. UD-CK — Phân hiệu Đại học Đà Nẵng tại Kon Tum (9 ngành)
// ---------------------------------------------------------------------------
const UDCK_URL = 'https://kontum.udn.vn/';
const UDCK_FREE = makeTuition(0, UDCK_URL, PEDAGOGY_FREE_NOTE, { maxValue: 0, approximate: false });
const UDCK_TECH_TUITION = makeTuition(
  18_500_000,
  UDCK_URL,
  'Học phí nhóm ngành Kỹ thuật – CNTT – Nông nghiệp tại Phân hiệu Kon Tum ~577.000 đ/TC (~18,5 triệu/năm).',
);
const udCkMajors = buildRows('UD-CK', [
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, { tuitionOverride: UDCK_TECH_TUITION }],
  ['7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 15.00],
  ['7310101', 'Kinh tế', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00],
  ['7380101', 'Luật', 'law', ['A00', 'C00', 'D01', 'C19'], 20.00, { extraNote: 'Điểm chuẩn THPT năm 2026: 20,00 điểm (áp dụng quy chuẩn ngành Luật).' }],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00],
  ['7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'C00', 'C03', 'D01'], 24.44, { tuitionOverride: UDCK_FREE, extraNote: `Điểm chuẩn THPT năm 2026: 24,44 điểm; ${PEDAGOGY_FREE_NOTE}` }],
  ['7620118', 'Nông nghiệp công nghệ cao', 'bio', ['A00', 'B00', 'B08', 'D01'], 15.00, { tuitionOverride: UDCK_TECH_TUITION, extraNote: 'Đào tạo nông nghiệp ứng dụng công nghệ cao phù hợp điều kiện thổ nhưỡng Tây Nguyên.' }],
]);

export const nwCentralExtraMajors = [
  ...yddMajors,
  ...upesDnMajors,
  ...udaMajors,
  ...vnukMajors,
  ...huaMajors,
  ...hamMajors,
  ...pxuMajors,
  ...vutedMajors,
  ...nauMajors,
  ...vucMajors,
  ...qbuMajors,
  ...qnamMajors,
  ...miceMajors,
  ...bavPyMajors,
  ...qtuMajors,
  ...fptQnMajors,
  ...pthuMajors,
  ...udCkMajors,
];

// Kiểm tra tự động tính nhất quán của dữ liệu ngay khi nạp module
const universityIdSet = new Set(nwCentralExtraUniversities.map((u) => u.id));
for (const [uid, loc] of Object.entries(nwCentralExtraLocations)) {
  if (!universityIdSet.has(uid) || !ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid location/cluster "${loc.cluster}" for ${uid}`);
  }
}
for (const m of nwCentralExtraMajors) {
  const hasAptitude = m.combinations.some((c) => APTITUDE_PREFIXES.has(c[0]));
  if (hasAptitude && m.admissionScores.every((s) => s.method === 'thpt')) {
    throw new Error(`Aptitude combination without aptitude method on ${m.id}`);
  }
}
