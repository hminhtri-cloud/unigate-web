// Dữ liệu mở rộng 2026 cho 12 trường đại học công lập trọng điểm khu vực
// Đại học Huế (8 trường thành viên tại TP. Huế) và Bắc Trung Bộ (Nghệ An, Thanh Hóa, Hà Tĩnh):
// HUMP (10), HUED (19), HUEC (14), HUSC (18), HUFL (11), HUL (2), HUAF (14), HUHT (7),
// VINHUNI (22), VMU-NA (5), HDU (16), HTU (11).
// Tổng cộng: 149 ngành/chương trình đào tạo chính quy.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';
import {
  APTITUDE_COMBINATIONS,
  EXTENDED_ACADEMIC_COMBINATIONS,
} from '../shared/aptitude-exams.mjs';

export const CENTRAL_HUE_NORTH_CHECKED_AT = '2026-12-27';

const ALLOWED_CLUSTERS = new Set(['hue', 'nghean', 'thanhhoa', 'hatinh']);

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
  checkedAt: CENTRAL_HUE_NORTH_CHECKED_AT,
});

const makeTuition = (
  value,
  source,
  note,
  { maxValue = null, period = 'năm học', year = '2025–2026', approximate = false } = {},
) => ({
  value,
  ...(maxValue !== null ? { maxValue } : {}),
  period,
  year,
  approximate,
  source,
  note,
});

export const centralHueNorthUniversities = [
  {
    id: 'HUMP',
    name: 'Trường Đại học Y – Dược – Đại học Huế',
    code: 'DHY',
    province: 'TP. Huế',
    website: 'https://huemed-univ.edu.vn/',
    description:
      'Trường đại học y dược trọng điểm khu vực miền Trung – Tây Nguyên trực thuộc Đại học Huế, đào tạo bác sĩ, dược sĩ và nhân lực khoa học sức khỏe.',
    coverage:
      '10 ngành đào tạo chính quy năm 2026 với điểm chuẩn THPT thang 30 và mức học phí công bố theo từng ngành (năm học 2025–2026).',
    source: makeSource(
      'https://huemed-univ.edu.vn/',
      'Trường Đại học Y – Dược – Đại học Huế — Cổng thông tin tuyển sinh chính thức',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUED',
    name: 'Trường Đại học Sư phạm – Đại học Huế',
    code: 'DHS',
    province: 'TP. Huế',
    website: 'https://dhsphue.edu.vn/',
    description:
      'Trường sư phạm trọng điểm khu vực miền Trung trực thuộc Đại học Huế, đào tạo giáo viên các cấp và cử nhân khoa học giáo dục, hệ thống thông tin.',
    coverage:
      '19 ngành đại học chính quy năm 2026; các ngành đào tạo giáo viên áp dụng chính sách miễn 100% học phí và hỗ trợ 3,63 triệu/tháng theo NĐ 116.',
    source: makeSource(
      'https://dhsphue.edu.vn/',
      'Trường Đại học Sư phạm – Đại học Huế — Cổng thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUEC',
    name: 'Trường Đại học Kinh tế – Đại học Huế',
    code: 'DHK',
    province: 'TP. Huế',
    website: 'https://hce.edu.vn/',
    description:
      'Trường thành viên của Đại học Huế đào tạo khối kinh tế, quản trị kinh doanh, marketing, thương mại điện tử, tài chính – ngân hàng, kế toán và logistics.',
    coverage:
      '14 ngành đại học chính quy tiêu biểu năm 2026 tại TP. Huế; riêng ngành Kinh tế chính trị được miễn 100% học phí theo quy định hiện hành.',
    source: makeSource(
      'https://hce.edu.vn/',
      'Trường Đại học Kinh tế – Đại học Huế — Cổng thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUSC',
    name: 'Trường Đại học Khoa học – Đại học Huế',
    code: 'DHT',
    province: 'TP. Huế',
    website: 'https://husc.edu.vn/',
    description:
      'Trường đại học đa ngành trực thuộc Đại học Huế về công nghệ thông tin, bán dẫn – vi mạch, kiến trúc, khoa học tự nhiên, báo chí – truyền thông và xã hội nhân văn.',
    coverage:
      '18 ngành chính quy trọng điểm năm 2026 tại TP. Huế; bao gồm Kiến trúc (V00/V01/V02) và Triết học (chuyên ngành Mác–Lênin miễn học phí theo NĐ 238/2025).',
    source: makeSource(
      'https://husc.edu.vn/',
      'Trường Đại học Khoa học – Đại học Huế — Cổng thông tin tuyển sinh 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUFL',
    name: 'Trường Đại học Ngoại ngữ – Đại học Huế',
    code: 'DHF',
    province: 'TP. Huế',
    website: 'https://huflis.edu.vn/',
    description:
      'Trường đại học chuyên ngữ trọng điểm khu vực miền Trung trực thuộc Đại học Huế, đào tạo sư phạm ngoại ngữ, ngôn ngữ nước ngoài và quốc tế học.',
    coverage:
      '11 ngành đại học chính quy năm 2026; tách rõ nhóm Sư phạm ngoại ngữ (miễn HP + hỗ trợ NĐ 116) và các ngành Ngôn ngữ / Quốc tế học / Việt Nam học.',
    source: makeSource(
      'https://huflis.edu.vn/',
      'Trường Đại học Ngoại ngữ – Đại học Huế — Thông tin tuyển sinh 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUL',
    name: 'Trường Đại học Luật – Đại học Huế',
    code: 'DHA',
    province: 'TP. Huế',
    website: 'https://hul.edu.vn/',
    description:
      'Cơ sở đào tạo luật công lập trọng điểm khu vực miền Trung – Tây Nguyên trực thuộc Đại học Huế.',
    coverage:
      'Đầy đủ 2/2 ngành đại học chính quy (Luật, Luật kinh tế) năm 2026 với điểm chuẩn THPT thang 30 và ngưỡng đầu vào khối Pháp luật.',
    source: makeSource(
      'https://hul.edu.vn/',
      'Trường Đại học Luật – Đại học Huế — Cổng thông tin tuyển sinh 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUAF',
    name: 'Trường Đại học Nông Lâm – Đại học Huế',
    code: 'DHL',
    province: 'TP. Huế',
    website: 'https://huaf.edu.vn/',
    description:
      'Trường đại học thành viên của Đại học Huế đào tạo thú y, nông học, công nghệ thực phẩm, lâm nghiệp, thủy sản, quản lý đất đai và cơ khí nông nghiệp.',
    coverage:
      '14 ngành đại học chính quy năm 2026 theo bảng điểm chuẩn THPT thang 30 và khung thu tín chỉ tại TP. Huế.',
    source: makeSource(
      'https://huaf.edu.vn/',
      'Trường Đại học Nông Lâm – Đại học Huế — Cổng thông tin tuyển sinh 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HUHT',
    name: 'Trường Du lịch – Đại học Huế',
    code: 'DHD',
    province: 'TP. Huế',
    website: 'https://huht.hueuni.edu.vn/',
    description:
      'Đơn vị đào tạo chuyên sâu về du lịch, lữ hành, khách sạn, nhà hàng và du lịch điện tử trực thuộc Đại học Huế.',
    coverage:
      '7 ngành đại học chính quy năm 2026 theo bảng điểm chuẩn THPT và đơn giá tín chỉ chính thức của Đại học Huế.',
    source: makeSource(
      'https://huht.hueuni.edu.vn/',
      'Trường Du lịch – Đại học Huế — Thông tin tuyển sinh 2026',
    ),
    system: 'Đại học Huế',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'VINHUNI',
    name: 'Trường Đại học Vinh',
    code: 'TDV',
    province: 'Nghệ An',
    website: 'https://vinhuni.edu.vn/',
    description:
      'Đại học trọng điểm quốc gia khu vực Bắc Trung Bộ tại TP. Vinh, Nghệ An; nổi bật với khối Sư phạm, CNTT, Kỹ thuật, Kinh tế, Luật và Ngôn ngữ.',
    coverage:
      '22 ngành đại học chính quy trọng điểm năm 2026; các ngành Sư phạm áp dụng chính sách miễn học phí và sinh hoạt phí theo Nghị định 116.',
    source: makeSource(
      'https://vinhuni.edu.vn/',
      'Trường Đại học Vinh — Cổng thông tin tuyển sinh đại học chính quy 2026',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'VMU-NA',
    name: 'Trường Đại học Y khoa Vinh',
    code: 'YKV',
    province: 'Nghệ An',
    website: 'https://vmu.edu.vn/',
    description:
      'Trường đại học công lập chuyên ngành khoa học sức khỏe khu vực Bắc Trung Bộ đặt tại TP. Vinh, tỉnh Nghệ An.',
    coverage:
      '5 ngành trọng tâm (Y khoa, Y học dự phòng, Điều dưỡng, Kỹ thuật xét nghiệm y học, Y tế công cộng); ghi nhận điểm chuẩn THPT 2026 cho 4 ngành tuyển sinh bậc ĐH chính quy.',
    source: makeSource(
      'https://vmu.edu.vn/',
      'Trường Đại học Y khoa Vinh — Cổng thông tin tuyển sinh chính thức',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HDU',
    name: 'Trường Đại học Hồng Đức',
    code: 'HDT',
    province: 'Thanh Hóa',
    website: 'https://hdu.edu.vn/',
    description:
      'Trường đại học công lập đa ngành trọng điểm của tỉnh Thanh Hóa, thế mạnh về đào tạo giáo viên, kinh tế, luật, CNTT, kỹ thuật và nông nghiệp.',
    coverage:
      '16 ngành đại học chính quy năm 2026; tách rõ các ngành Sư phạm miễn học phí theo NĐ 116 và khối ngoài sư phạm theo Quyết định học phí của trường.',
    source: makeSource(
      'https://hdu.edu.vn/',
      'Trường Đại học Hồng Đức — Cổng thông tin tuyển sinh 2026',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'HTU',
    name: 'Trường Đại học Hà Tĩnh',
    code: 'HHT',
    province: 'Hà Tĩnh',
    website: 'https://htu.edu.vn/',
    description:
      'Trường đại học công lập đa ngành tại tỉnh Hà Tĩnh, đào tạo giáo viên, CNTT, kinh tế, luật, ngoại ngữ và nông – lâm – ngư nghiệp.',
    coverage:
      '11 ngành đại học chính quy năm 2026 đối chiếu từ công bố điểm chuẩn THPT đợt 1 và khung thu học phí công lập của trường.',
    source: makeSource(
      'https://ts.htu.edu.vn/',
      'Trường Đại học Hà Tĩnh — Cổng thông tin tuyển sinh đại học chính quy 2026',
    ),
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
];

export const centralHueNorthTuitionRanges = {
  HUMP: {
    min: 36.6,
    max: 61.1,
    label: '36,6 – 43 triệu/năm (Điều dưỡng/YTCC/XN) · 55 – 61,1 triệu/năm (YHCT/Dược/RHM/Y khoa)',
    source: 'https://huemed-univ.edu.vn/',
  },
  HUED: {
    min: 0,
    max: 18.5,
    label: 'Miễn 100% HP + 3,63 tr/tháng (ngành SP theo NĐ 116) · 16,9 – 18,5 triệu/năm (ngoài SP)',
    source: 'https://dhsphue.edu.vn/',
  },
  HUEC: {
    min: 0,
    max: 28,
    label: 'Miễn 100% HP (Kinh tế chính trị) · ~21,6 – 28 triệu/năm (700–900 nghìn/tín chỉ)',
    source: 'https://hce.edu.vn/',
  },
  HUSC: {
    min: 0,
    max: 18,
    label: '440 – 545 nghìn/tín chỉ (~13,2 – 18 triệu/năm; Triết học Mác–Lênin miễn HP NĐ 238)',
    source: 'https://husc.edu.vn/',
  },
  HUFL: {
    min: 0,
    max: 26,
    label: 'Miễn 100% HP + 3,63 tr/tháng (SP Ngoại ngữ NĐ 116) · 19,1 – 26 triệu/năm (Ngôn ngữ/QT)',
    source: 'https://huflis.edu.vn/',
  },
  HUL: {
    min: 16,
    max: 31.8,
    label: '16 – 18 triệu/năm (hệ chuẩn) · ~31,8 triệu/năm (hệ chất lượng cao)',
    source: 'https://hul.edu.vn/',
  },
  HUAF: {
    min: 15,
    max: 18.5,
    label: '440 – 510 nghìn/tín chỉ (~15 – 18,5 triệu/năm tùy khối ngành)',
    source: 'https://huaf.edu.vn/',
  },
  HUHT: {
    min: 13.8,
    max: 15,
    label: '460 nghìn/tín chỉ (~13,8 – 15 triệu/năm học chương trình chuẩn)',
    source: 'https://huht.hueuni.edu.vn/',
  },
  VINHUNI: {
    min: 0,
    max: 15.5,
    label: 'Miễn 100% HP + hỗ trợ SHP (SP theo NĐ 116) · 11,4 – 15,5 triệu/năm (ngoài SP)',
    source: 'https://vinhuni.edu.vn/',
  },
  'VMU-NA': {
    min: 28,
    max: 39,
    label: '28 – 39 triệu/năm (Y khoa ~3,9 triệu/tháng; các ngành sức khỏe công lập)',
    source: 'https://vmu.edu.vn/',
  },
  HDU: {
    min: 0,
    max: 15.2,
    label: 'Miễn 100% HP + hỗ trợ SHP (SP theo NĐ 116) · 13,1 – 15,2 triệu/năm (ngoài SP)',
    source: 'https://hdu.edu.vn/',
  },
  HTU: {
    min: 0,
    max: 18,
    label: 'Miễn 100% HP + hỗ trợ SHP (SP theo NĐ 116) · 15,4 – 18 triệu/năm (ngoài SP)',
    source: 'https://htu.edu.vn/',
  },
};

export const centralHueNorthLocations = {
  HUMP: {
    lat: 16.4594,
    lng: 107.5873,
    area: '06 Ngô Quyền, Thuận Hóa, TP. Huế',
    cluster: 'hue',
  },
  HUED: {
    lat: 16.468,
    lng: 107.5924,
    area: '34 Lê Lợi, Thuận Hóa, TP. Huế',
    cluster: 'hue',
  },
  HUEC: {
    lat: 16.4472,
    lng: 107.6001,
    area: '99 Hồ Đắc Di, An Cựu, TP. Huế',
    cluster: 'hue',
    campuses: [
      {
        name: 'Cơ sở chính · 99 Hồ Đắc Di (An Cựu)',
        lat: 16.4472,
        lng: 107.6001,
        area: '99 Hồ Đắc Di, An Cựu, TP. Huế',
        cluster: 'hue',
      },
      {
        name: 'Cơ sở 2 · 100 Phùng Hưng (Phú Xuân)',
        lat: 16.4762,
        lng: 107.5728,
        area: '100 Phùng Hưng, Phú Xuân, TP. Huế',
        cluster: 'hue',
      },
    ],
  },
  HUSC: {
    lat: 16.4597,
    lng: 107.5927,
    area: '77 Nguyễn Huệ, Thuận Hóa, TP. Huế',
    cluster: 'hue',
  },
  HUFL: {
    lat: 16.4427,
    lng: 107.5991,
    area: '57 Nguyễn Khoa Chiêm, An Cựu, TP. Huế',
    cluster: 'hue',
  },
  HUL: {
    lat: 16.445,
    lng: 107.57,
    area: '20 Võ Văn Kiệt, An Cựu, TP. Huế',
    cluster: 'hue',
  },
  HUAF: {
    lat: 16.4775,
    lng: 107.5667,
    area: '102 Phùng Hưng, Phú Xuân, TP. Huế',
    cluster: 'hue',
  },
  HUHT: {
    lat: 16.4784,
    lng: 107.6001,
    area: '22 Lâm Hoằng, Vỹ Dạ, TP. Huế',
    cluster: 'hue',
  },
  VINHUNI: {
    lat: 18.6653,
    lng: 105.6941,
    area: '182 Lê Duẩn, TP. Vinh, Nghệ An',
    cluster: 'nghean',
  },
  'VMU-NA': {
    lat: 18.6791,
    lng: 105.6815,
    area: '161 Nguyễn Phong Sắc, TP. Vinh, Nghệ An',
    cluster: 'nghean',
  },
  HDU: {
    lat: 19.7896,
    lng: 105.7723,
    area: '565 Quang Trung, TP. Thanh Hóa, Thanh Hóa',
    cluster: 'thanhhoa',
  },
  HTU: {
    lat: 18.2704,
    lng: 106.0121,
    area: 'Xã Cẩm Bình, tỉnh Hà Tĩnh',
    cluster: 'hatinh',
    campuses: [
      {
        name: 'Cơ sở chính · Cẩm Bình',
        lat: 18.2704,
        lng: 106.0121,
        area: 'Xã Cẩm Bình, tỉnh Hà Tĩnh',
        cluster: 'hatinh',
      },
      {
        name: 'Cơ sở Đại Nài · 447 đường 26/3',
        lat: 18.3326,
        lng: 105.9022,
        area: '447 đường 26/3, Đại Nài, TP. Hà Tĩnh',
        cluster: 'hatinh',
      },
    ],
  },
};

const UNI_BY_ID = Object.fromEntries(centralHueNorthUniversities.map((u) => [u.id, u]));

const SCHOOL_CONFIG = {
  HUMP: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Y – Dược – ĐH Huế (DHY)',
    scoreSource: 'https://huemed-univ.edu.vn/',
    combinationSource: 'https://huemed-univ.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đào tạo cử nhân/bác sĩ/dược sĩ chính quy tại ĐH Y – Dược – ĐH Huế.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT, xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS/TOEFL) và xét tuyển thẳng theo quy định của Bộ GD&ĐT và ĐH Huế.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (B00, D07, B08, A00) + Điểm ưu tiên.',
    requirements: [
      'Ngành Y khoa, Răng – Hàm – Mặt, Dược học, Y học cổ truyền và khối điều dưỡng – kỹ thuật y học phải đạt ngưỡng đảm bảo chất lượng đầu vào khối Sức khỏe của Bộ GD&ĐT.',
    ],
    needs: ['Điểm thi THPT 2026 theo tổ hợp B00/D07/B08/A00 hoặc chứng chỉ tiếng Anh quốc tế'],
  },
  HUED: {
    program: 'Chương trình đào tạo chính quy tại Trường ĐH Sư phạm – ĐH Huế (DHS)',
    scoreSource: 'https://dhsphue.edu.vn/',
    combinationSource: 'https://dhsphue.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đại học chính quy 4 năm tại Trường ĐH Sư phạm – ĐH Huế.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL (ĐHQG, ĐHSP Hà Nội/TP.HCM) và kết hợp thi năng khiếu đối với Giáo dục Mầm non, Giáo dục Thể chất, Sư phạm Âm nhạc.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc văn hóa + năng khiếu) + Điểm ưu tiên.',
    requirements: [
      'Các ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL đầu vào của Bộ GD&ĐT.',
    ],
    needs: ['Điểm thi THPT 2026 / học bạ / ĐGNL; thi năng khiếu nếu đăng ký khối M, T, N'],
  },
  HUEC: {
    program: 'Chương trình cử nhân chính quy tại Trường ĐH Kinh tế – ĐH Huế (DHK)',
    scoreSource: 'https://hce.edu.vn/',
    combinationSource: 'https://hce.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình cử nhân chính quy 4 năm tại Trường ĐH Kinh tế – ĐH Huế.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển thẳng trên thang 30.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Học phí thu theo tín chỉ (~700.000–900.000 đ/tín chỉ tùy ngành); riêng Kinh tế chính trị được miễn 100% học phí.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ / kết quả ĐGNL ĐHQG TP.HCM'],
  },
  HUSC: {
    program: 'Chương trình đào tạo chính quy tại Trường ĐH Khoa học – ĐH Huế (DHT)',
    scoreSource: 'https://husc.edu.vn/',
    combinationSource: 'https://husc.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình cử nhân/kỹ sư chính quy tại Trường ĐH Khoa học – ĐH Huế.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT, xét tuyển riêng/thẳng và thi năng khiếu Vẽ mỹ thuật đối với ngành Kiến trúc (V00, V01, V02).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Các chương trình định hướng Công nghệ bán dẫn và Thiết kế vi mạch áp dụng điều kiện điểm đầu vào môn Toán/Vật lý theo đề án tuyển sinh của trường.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ; thi Vẽ mỹ thuật nếu đăng ký Kiến trúc'],
  },
  HUFL: {
    program: 'Chương trình đào tạo chính quy tại Trường ĐH Ngoại ngữ – ĐH Huế (DHF)',
    scoreSource: 'https://huflis.edu.vn/',
    combinationSource: 'https://huflis.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình cử nhân chính quy 4 năm tại Trường ĐH Ngoại ngữ – ĐH Huế.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT và xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế trên thang 30.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (kèm tiêu chí phụ môn Ngoại ngữ ở một số ngành sư phạm).',
    requirements: [
      'Các ngành Sư phạm ngoại ngữ áp dụng ngưỡng ĐBCL đầu vào nhóm Đào tạo giáo viên và hưởng chế độ NĐ 116.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ kết hợp chứng chỉ ngoại ngữ quốc tế'],
  },
  HUL: {
    program: 'Chương trình cử nhân Luật chính quy tại Trường ĐH Luật – ĐH Huế (DHA)',
    scoreSource: 'https://hul.edu.vn/',
    combinationSource: 'https://hul.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình cử nhân Luật chính quy 4 năm tại Trường ĐH Luật – ĐH Huế.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT và xét tuyển thẳng theo quy định của ĐH Huế và chuẩn chương trình đào tạo lĩnh vực Pháp luật.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Tuân thủ chuẩn đầu vào khối ngành Pháp luật của Bộ GD&ĐT.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT đạt ngưỡng quy chuẩn khối Pháp luật'],
  },
  HUAF: {
    program: 'Chương trình đào tạo chính quy tại Trường ĐH Nông Lâm – ĐH Huế (DHL)',
    scoreSource: 'https://huaf.edu.vn/',
    combinationSource: 'https://huaf.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình kỹ sư/cử nhân chính quy tại Trường ĐH Nông Lâm – ĐH Huế (Thú y 5 năm).',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT và xét tuyển thẳng theo đề án tuyển sinh Đại học Huế.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Học phí thu theo tín chỉ (440.000–510.000 đ/tín chỉ tùy khối ngành).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp của ngành'],
  },
  HUHT: {
    program: 'Chương trình cử nhân chính quy tại Trường Du lịch – ĐH Huế (DHD)',
    scoreSource: 'https://huht.hueuni.edu.vn/',
    combinationSource: 'https://huht.hueuni.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình cử nhân chính quy 4 năm tại Trường Du lịch – ĐH Huế.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT và xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế trên thang 30.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Học phí tham chiếu 460.000 đ/tín chỉ (~13,8 triệu đồng/năm học chương trình chuẩn).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / chứng chỉ ngoại ngữ quốc tế'],
  },
  VINHUNI: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Vinh (TDV)',
    scoreSource: 'https://vinhuni.edu.vn/',
    combinationSource: 'https://vinhuni.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đào tạo đại học chính quy chuẩn 4 năm tại Trường ĐH Vinh.',
    criteriaSummary:
      'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL (HSA/V-ACT/SPT) và thi năng khiếu đối với Giáo dục Mầm non.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (quy đổi môn chính nhân hệ số về thang 30 nếu áp dụng) + Điểm ưu tiên.',
    requirements: [
      'Khối ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL của Bộ GD&ĐT và được miễn học phí + hỗ trợ sinh hoạt phí theo Nghị định 116.',
    ],
    needs: ['Điểm thi THPT 2026 / học bạ / ĐGNL; dự thi năng khiếu nếu chọn Giáo dục Mầm non'],
  },
  'VMU-NA': {
    program: 'Chương trình đào tạo chính quy tại Trường ĐH Y khoa Vinh (YKV)',
    scoreSource: 'https://vmu.edu.vn/',
    combinationSource: 'https://vmu.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đào tạo nhân lực y tế chính quy tại Trường ĐH Y khoa Vinh.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT (áp dụng cho một số ngành cử nhân kèm điều kiện học lực) và xét tuyển thẳng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (B00, A00, D07) + Điểm ưu tiên.',
    requirements: [
      'Thí sinh đăng ký khối ngành sức khỏe có cấp chứng chỉ hành nghề phải đáp ứng ngưỡng điểm sàn của Bộ GD&ĐT.',
    ],
    needs: ['Điểm thi THPT 2026 theo tổ hợp B00/A00/D07'],
  },
  HDU: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Hồng Đức (HDT)',
    scoreSource: 'https://hdu.edu.vn/',
    combinationSource: 'https://hdu.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đào tạo đại học chính quy 4 năm tại Trường ĐH Hồng Đức.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT, kết quả ĐGNL/ĐGTD và thi năng khiếu đối với Giáo dục Mầm non.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Các ngành Sư phạm áp dụng ngưỡng đầu vào của Bộ GD&ĐT và chế độ miễn học phí + hỗ trợ sinh hoạt phí theo NĐ 116.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT; thi năng khiếu đối với Giáo dục Mầm non'],
  },
  HTU: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Hà Tĩnh (HHT)',
    scoreSource: 'https://ts.htu.edu.vn/',
    combinationSource: 'https://ts.htu.edu.vn/',
    durationYears: 4,
    durationNote: 'Chương trình đại học chính quy 4 năm tại Trường ĐH Hà Tĩnh.',
    criteriaSummary:
      'Xét điểm thi tốt nghiệp THPT, học bạ THPT và các kỳ thi đánh giá năng lực/tư duy (V-ACT, HSA, TSA, SPT) trên thang 30.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Các ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL đầu vào của Bộ GD&ĐT và hưởng chính sách Nghị định 116.',
    ],
    needs: ['Điểm thi THPT 2026 / học bạ / ĐGNL; dự thi năng khiếu đối với Giáo dục Mầm non'],
  },
};

function validateCombos(id, combos, isAptitude) {
  for (const combo of combos) {
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo) || !ALL_KNOWN_COMBINATIONS.has(combo)) {
      throw new Error(`Invalid or unknown combination "${combo}" for ${id}`);
    }
    const isAptCombo = APTITUDE_PREFIXES.has(combo[0]);
    if (isAptCombo && !isAptitude) {
      throw new Error(`Aptitude combination "${combo}" attached to non-aptitude major ${id}`);
    }
  }
}

function buildMajor({
  id,
  universityId,
  code,
  name,
  field,
  combos,
  tuition,
  score2026 = null,
  method = 'thpt',
  durationYears,
  durationNote,
  extraNote,
  scoreNote,
}) {
  const uni = UNI_BY_ID[universityId];
  const cfg = SCHOOL_CONFIG[universityId];
  const fieldData = fields[field];
  if (!uni || !cfg || !fieldData) {
    throw new Error(`Invalid universityId (${universityId}) or field (${field}) for ${id}`);
  }
  if (!/^\d{7}$/.test(code)) {
    throw new Error(`Invalid 7-digit MOET code "${code}" for ${id}`);
  }

  const isAptitude = method === 'aptitude-thpt';
  validateCombos(id, combos, isAptitude);

  const years = durationYears ?? cfg.durationYears;
  const label = `${years.toLocaleString('vi-VN')} năm`;

  const requirements = [...cfg.requirements];
  if (field === 'law') {
    requirements.push(
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn và điểm môn Toán/Ngữ văn đạt từ 6,0/10 trở lên.',
    );
  }
  if (extraNote) {
    requirements.push(extraNote);
  }

  const admissionScores =
    score2026 !== null
      ? [
          {
            year: 2026,
            scoreType: 'cutoff',
            round: 'Đợt 1',
            checkedAt: CENTRAL_HUE_NORTH_CHECKED_AT,
            method,
            value: score2026,
            scale: 30,
            source: cfg.scoreSource,
            combinations: [...combos],
            combinationScope: 'programme-list',
            note:
              scoreNote ||
              (isAptitude
                ? `Điểm chuẩn trúng tuyển năm 2026 kết hợp kết quả THPT và thi môn năng khiếu tại ${uni.name} (${uni.code}), thang 30.`
                : `Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại ${uni.name} (${uni.code}), thang 30.`),
          },
        ]
      : [];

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
    program: cfg.program,
    admissionYear: 2026,
    tuition: { ...tuition },
    combinations: [...combos],
    combinationsSource: cfg.combinationSource,
    cutoff: null,
    source: { ...uni.source },
    verified: true,
    admissionScores,
    duration: {
      years,
      programId: id,
      universityId,
      source: uni.website,
      checkedAt: CENTRAL_HUE_NORTH_CHECKED_AT,
      label,
      note: durationNote || cfg.durationNote,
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
      checkedAt: CENTRAL_HUE_NORTH_CHECKED_AT,
      summary: cfg.criteriaSummary,
      formula: cfg.criteriaFormula,
      requirements,
      needs: [...cfg.needs],
      combinations: [...combos],
    },
  };
}

// ============================================================================
// 1. HUMP — Trường Đại học Y – Dược – Đại học Huế (10 ngành)
// ============================================================================
const HUMP_URL = 'https://huemed-univ.edu.vn/';
const HUMP_MED_COMBOS = ['B00', 'D07', 'B08'];
const HUMP_HEALTH_COMBOS = ['B00', 'B08', 'D07', 'A00'];
const humpMajors = [
  ['7720101', 'Y khoa', 'health', 6, HUMP_MED_COMBOS, 26.0, 61_100_000],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 6, HUMP_MED_COMBOS, 25.25, 61_100_000],
  ['7720201', 'Dược học', 'health', 5, ['A00', 'B00', 'D07'], 21.85, 61_100_000],
  ['7720115', 'Y học cổ truyền', 'health', 6, HUMP_MED_COMBOS, 22.5, 55_000_000],
  ['7720602', 'Kỹ thuật hình ảnh y học', 'health', 4, HUMP_HEALTH_COMBOS, 20.75, 43_000_000],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, HUMP_HEALTH_COMBOS, 20.0, 43_000_000],
  ['7720301', 'Điều dưỡng', 'health', 4, HUMP_HEALTH_COMBOS, 19.1, 43_000_000],
  ['7720110', 'Y học dự phòng', 'health', 6, HUMP_MED_COMBOS, 18.0, 43_000_000],
  ['7720302', 'Hộ sinh', 'health', 4, HUMP_HEALTH_COMBOS, 18.0, 40_000_000],
  ['7720701', 'Y tế công cộng', 'health', 4, HUMP_HEALTH_COMBOS, 17.0, 36_600_000],
].map(([code, name, field, durationYears, combos, score2026, fee], idx) =>
  buildMajor({
    id: `HUMP-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUMP',
    code,
    name,
    field,
    combos,
    durationYears,
    score2026,
    tuition: makeTuition(
      fee,
      HUMP_URL,
      `Học phí trọn gói năm học 2025–2026 ngành ${name} tại ĐH Y – Dược – ĐH Huế: ${(fee / 1_000_000).toLocaleString('vi-VN')} triệu đồng/năm.`,
    ),
  }),
);

// ============================================================================
// 2. HUED — Trường Đại học Sư phạm – Đại học Huế (19 ngành)
// ============================================================================
const HUED_URL = 'https://dhsphue.edu.vn/';
const HUED_SP_TUITION = makeTuition(
  0,
  HUED_URL,
  'Miễn 100% học phí và hỗ trợ 3,63 triệu đồng/tháng chi phí sinh hoạt theo Nghị định 116/2020/NĐ-CP & NĐ 60/2025.',
);
const HUED_TECH_TUITION = makeTuition(
  18_500_000,
  HUED_URL,
  'Ngành ngoài sư phạm khối Kỹ thuật/Công nghệ tại ĐH Sư phạm – ĐH Huế: mức trần dự kiến ~18,5 triệu đồng/năm học 2025–2026.',
);
const HUED_SOC_TUITION = makeTuition(
  16_900_000,
  HUED_URL,
  'Ngành ngoài sư phạm khối Khoa học xã hội tại ĐH Sư phạm – ĐH Huế: mức trần dự kiến ~16,9 triệu đồng/năm học 2025–2026.',
);

const huedMajors = [
  ['7140218', 'Sư phạm Lịch sử', 'education', true, ['C00', 'C19', 'D14'], 25.86, 'thpt'],
  ['7140217', 'Sư phạm Ngữ văn', 'education', true, ['C00', 'C19', 'D01', 'D66'], 25.73, 'thpt'],
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01', 'D07'], 25.65, 'thpt'],
  ['7140211', 'Sư phạm Vật lý', 'education', true, ['A00', 'A01', 'A02'], 25.4, 'thpt'],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['B03', 'C00', 'C03', 'C04', 'C14', 'D01', 'X01'], 25.1, 'thpt'],
  ['7140219', 'Sư phạm Địa lý', 'education', true, ['C00', 'C20', 'D15'], 24.94, 'thpt'],
  ['7140249', 'Sư phạm Lịch sử – Địa lý', 'education', true, ['C00', 'C19', 'C20', 'D66'], 24.88, 'thpt'],
  ['7140206', 'Giáo dục Thể chất', 'sports', true, ['T00', 'T01', 'T06', 'T10'], 24.47, 'aptitude-thpt'],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', true, ['A00', 'B00', 'D07'], 24.43, 'thpt'],
  ['7140221', 'Sư phạm Âm nhạc', 'education', true, ['N00'], 24.21, 'aptitude-thpt'],
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M00', 'M01'], 24.12, 'aptitude-thpt'],
  ['7140212', 'Sư phạm Hóa học', 'education', true, ['A00', 'B00', 'D07'], 24.06, 'thpt'],
  ['7140210', 'Sư phạm Tin học', 'education', true, ['A00', 'A01', 'D01', 'X06'], 23.0, 'thpt'],
  ['7140213', 'Sư phạm Sinh học', 'education', true, ['A02', 'B00', 'B03', 'B08'], 22.5, 'thpt'],
  ['7140204', 'Giáo dục Công dân', 'education', true, ['C00', 'C19', 'C20', 'D66', 'X01', 'X70', 'X74', 'X78'], 22.0, 'thpt'],
  ['7140205', 'Giáo dục Chính trị', 'education', true, ['C00', 'C19', 'C20', 'D66', 'X01', 'X70', 'X74', 'X78'], 22.0, 'thpt'],
  ['7140208', 'Giáo dục Quốc phòng và An ninh', 'education', true, ['C00', 'C19', 'C20', 'D66', 'X01', 'X70', 'X74', 'X78'], 20.5, 'thpt'],
  ['7310403', 'Tâm lý học giáo dục', 'education', false, ['B00', 'C00', 'C20', 'D01', 'X01', 'X70', 'X74'], 24.11, 'thpt'],
  ['7480104', 'Hệ thống thông tin', 'it', false, ['C01', 'C02', 'D01', 'X02'], 21.27, 'thpt'],
].map(([code, name, field, isSp, combos, score2026, method], idx) =>
  buildMajor({
    id: `HUED-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUED',
    code,
    name,
    field,
    combos,
    score2026,
    method,
    tuition: isSp
      ? HUED_SP_TUITION
      : field === 'it'
        ? HUED_TECH_TUITION
        : HUED_SOC_TUITION,
    extraNote: isSp
      ? 'Ngành đào tạo giáo viên được miễn 100% học phí và hưởng trợ cấp sinh hoạt 3,63 triệu đồng/tháng theo Nghị định 116.'
      : 'Ngành cử nhân ngoài sư phạm đóng học phí theo mức trần quy định của trường, không hưởng chế độ NĐ 116.',
  }),
);

// ============================================================================
// 3. HUEC — Trường Đại học Kinh tế – Đại học Huế (14 ngành)
// ============================================================================
const HUEC_URL = 'https://hce.edu.vn/';
const HUEC_COMBO_BIZ = ['A00', 'A01', 'C03', 'C04', 'D01', 'D07', 'X01', 'X26'];
const HUEC_FREE_TUITION = makeTuition(
  0,
  HUEC_URL,
  'Ngành Kinh tế chính trị được miễn 100% học phí theo chính sách khuyến khích đào tạo lý luận chính trị.',
);
const HUEC_FEE_700 = makeTuition(
  700_000,
  HUEC_URL,
  'Đơn giá tín chỉ ~700.000 đồng/tín chỉ (ước tính ~21,6 triệu đồng/năm theo tiến độ chuẩn).',
  { period: 'tín chỉ' },
);
const HUEC_FEE_750 = makeTuition(
  700_000,
  HUEC_URL,
  'Đơn giá tín chỉ nhóm ngành Thương mại điện tử, Logistics, Tài chính – Ngân hàng, Kinh tế quốc tế: ~700.000–800.000 đồng/tín chỉ.',
  { maxValue: 800_000, period: 'tín chỉ', approximate: true },
);
const HUEC_FEE_900 = makeTuition(
  900_000,
  HUEC_URL,
  'Đơn giá tín chỉ nhóm ngành Kế toán, Quản trị kinh doanh, Marketing: ~900.000 đồng/tín chỉ (tương đương ~28 triệu/năm).',
  { period: 'tín chỉ' },
);

const huecMajors = [
  ['7340115', 'Marketing', 'business', HUEC_COMBO_BIZ, 20.5, HUEC_FEE_900],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', HUEC_COMBO_BIZ, 20.0, HUEC_FEE_750],
  ['7340201', 'Tài chính – Ngân hàng', 'business', HUEC_COMBO_BIZ, 19.0, HUEC_FEE_750],
  ['7340301', 'Kế toán', 'business', HUEC_COMBO_BIZ, 19.0, HUEC_FEE_900],
  ['7340122', 'Thương mại điện tử', 'business', HUEC_COMBO_BIZ, 18.0, HUEC_FEE_750],
  ['7340101', 'Quản trị kinh doanh', 'business', HUEC_COMBO_BIZ, 18.0, HUEC_FEE_900],
  ['7340120', 'Kinh doanh quốc tế', 'business', HUEC_COMBO_BIZ, 17.5, HUEC_FEE_750],
  ['7340405', 'Hệ thống thông tin quản lý', 'it', HUEC_COMBO_BIZ, 17.0, HUEC_FEE_700],
  ['7340404', 'Quản trị nhân lực', 'business', HUEC_COMBO_BIZ, 16.5, HUEC_FEE_750],
  ['7310106', 'Kinh tế quốc tế', 'business', HUEC_COMBO_BIZ, 16.5, HUEC_FEE_750],
  ['7340302', 'Kiểm toán', 'business', HUEC_COMBO_BIZ, 16.5, HUEC_FEE_700],
  ['7310101', 'Kinh tế', 'business', HUEC_COMBO_BIZ, 16.0, HUEC_FEE_700],
  ['7620115', 'Kinh tế nông nghiệp', 'business', ['A00', 'A01', 'B00', 'C04', 'D01'], 15.0, HUEC_FEE_700],
  ['7310102', 'Kinh tế chính trị', 'business', ['C00', 'C03', 'C04', 'D01', 'X01', 'X70'], 15.0, HUEC_FREE_TUITION, 'Miễn 100% học phí theo chính sách khuyến khích đào tạo giảng viên lý luận chính trị.'],
].map(([code, name, field, combos, score2026, tuition, extraNote], idx) =>
  buildMajor({
    id: `HUEC-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUEC',
    code,
    name,
    field,
    combos,
    score2026,
    tuition,
    extraNote,
  }),
);

// ============================================================================
// 4. HUSC — Trường Đại học Khoa học – Đại học Huế (18 ngành)
// ============================================================================
const HUSC_URL = 'https://husc.edu.vn/';
const HUSC_FEE_SOC = makeTuition(
  440_000,
  HUSC_URL,
  'Đơn giá tham chiếu nhóm ngành Khoa học xã hội và Nhân văn tại ĐH Khoa học – ĐH Huế: ~440.000 đồng/tín chỉ.',
  { period: 'tín chỉ' },
);
const HUSC_FEE_SCI = makeTuition(
  505_000,
  HUSC_URL,
  'Đơn giá tham chiếu nhóm ngành Khoa học tự nhiên tại ĐH Khoa học – ĐH Huế: ~505.000 đồng/tín chỉ.',
  { period: 'tín chỉ' },
);
const HUSC_FEE_ENG = makeTuition(
  545_000,
  HUSC_URL,
  'Đơn giá tham chiếu nhóm ngành Kỹ thuật, Công nghệ, Kiến trúc tại ĐH Khoa học – ĐH Huế: ~545.000 đồng/tín chỉ.',
  { period: 'tín chỉ' },
);
const HUSC_FREE_PHIL = makeTuition(
  0,
  HUSC_URL,
  'Chuyên ngành Triết học Mác–Lênin được miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15).',
);

const huscMajors = [
  ['7229010', 'Lịch sử', 'social', ['C00', 'C19', 'D01', 'D14'], 23.0, 'thpt', 4, HUSC_FEE_SOC],
  ['7440102', 'Vật lý học', 'science', ['A00', 'A01', 'A02', 'C01'], 22.75, 'thpt', 4, HUSC_FEE_SCI, 'Gồm chương trình đào tạo định hướng Công nghệ bán dẫn (22,75 điểm năm 2026).'],
  ['7510302', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', ['A00', 'A01', 'C01', 'D01'], 22.75, 'thpt', 4, HUSC_FEE_ENG, 'Bao gồm chương trình định hướng Thiết kế vi mạch (22,75 điểm năm 2026).'],
  ['7229030', 'Văn học', 'social', ['C00', 'C19', 'D01', 'D14'], 22.5, 'thpt', 4, HUSC_FEE_SOC],
  ['7320111', 'Truyền thông đa phương tiện', 'media', ['C00', 'C03', 'D01', 'D14', 'X70'], 20.0, 'thpt', 4, HUSC_FEE_SOC, 'Mã ngành Truyền thông số / Truyền thông đa phương tiện (7320111) tại ĐH Khoa học Huế.'],
  ['7760101', 'Công tác xã hội', 'social', ['C00', 'C19', 'D01', 'X70'], 19.0, 'thpt', 4, HUSC_FEE_SOC],
  ['7320101', 'Báo chí', 'media', ['C00', 'C03', 'C19', 'D01', 'X70'], 18.5, 'thpt', 4, HUSC_FEE_SOC],
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X26'], 17.5, 'thpt', 4, HUSC_FEE_ENG],
  ['7480103', 'Kỹ thuật phần mềm', 'it', ['A00', 'A01', 'D01', 'X26'], 17.5, 'thpt', 4, HUSC_FEE_ENG],
  ['7460108', 'Khoa học dữ liệu', 'it', ['A00', 'A01', 'D01', 'X06'], 17.25, 'thpt', 4, HUSC_FEE_ENG],
  ['7420201', 'Công nghệ sinh học', 'bio', ['A00', 'A02', 'B00', 'D07'], 17.0, 'thpt', 4, HUSC_FEE_SCI],
  ['7510401', 'Công nghệ kỹ thuật hóa học', 'engineering', ['A00', 'B00', 'C02', 'D07'], 17.0, 'thpt', 4, HUSC_FEE_ENG],
  ['7580101', 'Kiến trúc', 'engineering', ['V00', 'V01', 'V02'], 16.0, 'aptitude-thpt', 5, HUSC_FEE_ENG, 'Xét kết hợp điểm thi THPT và điểm thi môn Năng khiếu Vẽ mỹ thuật (tổ hợp V00, V01, V02).'],
  ['7229001', 'Triết học', 'social', ['A00', 'C19', 'D01', 'D66', 'X70', 'X78'], 16.0, 'thpt', 4, HUSC_FREE_PHIL, 'Chuyên ngành Triết học Mác–Lênin được miễn 100% học phí theo Nghị định 238/2025/NĐ-CP.'],
  ['7440112', 'Hóa học', 'science', ['A00', 'B00', 'C02', 'D07'], 16.0, 'thpt', 4, HUSC_FEE_SCI],
  ['7460112', 'Toán ứng dụng', 'science', ['A00', 'A01', 'D01', 'D07'], 15.5, 'thpt', 4, HUSC_FEE_SCI],
  ['7310301', 'Xã hội học', 'social', ['C00', 'C19', 'D01', 'D14'], 15.5, 'thpt', 4, HUSC_FEE_SOC],
  ['7440301', 'Khoa học môi trường', 'environment', ['A00', 'B00', 'D07', 'D08'], 15.0, 'thpt', 4, HUSC_FEE_SCI],
].map(([code, name, field, combos, score2026, method, durationYears, tuition, extraNote], idx) =>
  buildMajor({
    id: `HUSC-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUSC',
    code,
    name,
    field,
    combos,
    score2026,
    method,
    durationYears,
    tuition,
    extraNote,
  }),
);

// ============================================================================
// 5. HUFL — Trường Đại học Ngoại ngữ – Đại học Huế (11 ngành)
// ============================================================================
const HUFL_URL = 'https://huflis.edu.vn/';
const HUFL_SP_TUITION = makeTuition(
  0,
  HUFL_URL,
  'Miễn 100% học phí và hỗ trợ 3,63 triệu đồng/tháng sinh hoạt phí theo Nghị định 116/2020/NĐ-CP.',
);
const HUFL_LANG_TUITION = makeTuition(
  19_100_000,
  HUFL_URL,
  'Học phí khối Ngôn ngữ / Quốc tế học năm 2025–2026: khoảng 19,1 – 26,0 triệu đồng/năm (tùy số tín chỉ đăng ký).',
  { maxValue: 26_030_000, approximate: true },
);

const huflMajors = [
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['D01', 'D14', 'D15'], 27.77],
  ['7140234', 'Sư phạm Tiếng Trung Quốc', 'education', true, ['D01', 'D04', 'D15'], 27.7],
  ['7140233', 'Sư phạm Tiếng Pháp', 'education', true, ['D01', 'D03', 'D15'], 23.7],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', false, ['D01', 'D04', 'D15'], 23.5],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['D01', 'D14', 'D15'], 20.5],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', false, ['D01', 'D14', 'D15'], 20.5],
  ['7220209', 'Ngôn ngữ Nhật', 'language', false, ['D01', 'D06', 'D15'], 15.5],
  ['7220203', 'Ngôn ngữ Pháp', 'language', false, ['D01', 'D03', 'D14', 'D15'], 15.0],
  ['7220202', 'Ngôn ngữ Nga', 'language', false, ['D01', 'D02', 'D14', 'D15'], 15.0],
  ['7310601', 'Quốc tế học', 'language', false, ['D01', 'D14', 'D15', 'D66', 'X78'], 15.0],
  ['7310630', 'Việt Nam học', 'language', false, ['C00', 'D01', 'D14', 'D15', 'D66'], 15.0],
].map(([code, name, field, isSp, combos, score2026], idx) =>
  buildMajor({
    id: `HUFL-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUFL',
    code,
    name,
    field,
    combos,
    score2026,
    tuition: isSp ? HUFL_SP_TUITION : HUFL_LANG_TUITION,
    extraNote: isSp
      ? 'Ngành đào tạo giáo viên được miễn 100% học phí và hưởng trợ cấp sinh hoạt 3,63 triệu/tháng theo NĐ 116.'
      : undefined,
  }),
);

// ============================================================================
// 6. HUL — Trường Đại học Luật – Đại học Huế (2 ngành)
// ============================================================================
const HUL_URL = 'https://hul.edu.vn/';
const HUL_TUITION = makeTuition(
  16_000_000,
  HUL_URL,
  'Học phí hệ chuẩn năm học 2025–2026 khoảng 16 – 18 triệu đồng/năm (~1,3 triệu/tháng); hệ chất lượng cao ~31,8 triệu/năm.',
  { maxValue: 18_000_000, approximate: true },
);
const HUL_COMBOS = ['A00', 'C00', 'C20', 'D01', 'D66'];
const hulMajors = [
  ['7380101', 'Luật', 'law', HUL_COMBOS, 20.0],
  ['7380107', 'Luật kinh tế', 'law', HUL_COMBOS, 20.0],
].map(([code, name, field, combos, score2026], idx) =>
  buildMajor({
    id: `HUL-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUL',
    code,
    name,
    field,
    combos,
    score2026,
    tuition: HUL_TUITION,
  }),
);

// ============================================================================
// 7. HUAF — Trường Đại học Nông Lâm – Đại học Huế (14 ngành)
// ============================================================================
const HUAF_URL = 'https://huaf.edu.vn/';
const HUAF_FEE_AGRI = makeTuition(
  440_000,
  HUAF_URL,
  'Đơn giá tham chiếu nhóm ngành Nông – Lâm – Thủy sản: ~440.000 đồng/tín chỉ (~15 – 17 triệu/năm).',
  { period: 'tín chỉ' },
);
const HUAF_FEE_TECH = makeTuition(
  510_000,
  HUAF_URL,
  'Đơn giá tham chiếu nhóm ngành Kỹ thuật – Công nghệ – Thú y: ~510.000 đồng/tín chỉ (~17 – 18,5 triệu/năm).',
  { period: 'tín chỉ' },
);

const huafMajors = [
  ['7640101', 'Thú y', 'bio', 5, ['A00', 'B00', 'C04', 'D01'], 20.0, HUAF_FEE_TECH],
  ['7540101', 'Công nghệ thực phẩm', 'bio', 4, ['A00', 'B00', 'B03', 'D08'], 18.0, HUAF_FEE_TECH],
  ['7520114', 'Kỹ thuật cơ – điện tử', 'engineering', 4, ['A00', 'A01', 'A02', 'B00'], 18.0, HUAF_FEE_TECH],
  ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, ['A00', 'A01', 'A02', 'B00'], 17.0, HUAF_FEE_TECH],
  ['7620105', 'Chăn nuôi', 'bio', 4, ['A00', 'A02', 'B00', 'D08'], 16.0, HUAF_FEE_AGRI],
  ['7540106', 'Đảm bảo chất lượng và an toàn thực phẩm', 'bio', 4, ['A00', 'B00', 'B03', 'D08'], 16.0, HUAF_FEE_TECH],
  ['7620110', 'Khoa học cây trồng (Nông học)', 'bio', 4, ['A00', 'B00', 'B03', 'D08'], 15.0, HUAF_FEE_AGRI],
  ['7620112', 'Bảo vệ thực vật', 'bio', 4, ['A00', 'B00', 'B03', 'D08'], 15.0, HUAF_FEE_AGRI],
  ['7620301', 'Nuôi trồng thủy sản', 'bio', 4, ['A00', 'B00', 'B03', 'D01'], 15.0, HUAF_FEE_AGRI],
  ['7620205', 'Lâm nghiệp', 'environment', 4, ['A00', 'A02', 'B00', 'B03'], 15.0, HUAF_FEE_AGRI],
  ['7620211', 'Quản lý tài nguyên rừng', 'environment', 4, ['A00', 'B00', 'C03', 'C04'], 15.0, HUAF_FEE_AGRI],
  ['7850103', 'Quản lý đất đai', 'environment', 4, ['A01', 'C00', 'C01', 'C03'], 15.0, HUAF_FEE_AGRI],
  ['7620116', 'Phát triển nông thôn', 'business', 4, ['A07', 'B03', 'C00', 'C04'], 15.0, HUAF_FEE_AGRI],
  ['7620102', 'Khuyến nông', 'bio', 4, ['A07', 'B03', 'C00', 'C04'], 15.0, HUAF_FEE_AGRI],
].map(([code, name, field, durationYears, combos, score2026, tuition], idx) =>
  buildMajor({
    id: `HUAF-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUAF',
    code,
    name,
    field,
    combos,
    durationYears,
    score2026,
    tuition,
  }),
);

// ============================================================================
// 8. HUHT — Trường Du lịch – Đại học Huế (7 ngành)
// ============================================================================
const HUHT_URL = 'https://huht.hueuni.edu.vn/';
const HUHT_TUITION = makeTuition(
  460_000,
  HUHT_URL,
  'Đơn giá thu theo tín chỉ chương trình chuẩn: 460.000 đồng/tín chỉ (~13,8 triệu đồng/năm học).',
  { period: 'tín chỉ' },
);
const HUHT_COMBOS = ['C00', 'D01', 'A07', 'C03', 'C04'];
const huhtMajors = [
  ['7810104', 'Quản trị du lịch và khách sạn', 'tourism', ['A00', 'C00', 'D01', 'D10', 'X01', 'X70'], 21.5],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'C00', 'D01', 'D10', 'X01', 'X70'], 21.0],
  ['7810101', 'Du lịch', 'tourism', HUHT_COMBOS, 20.5],
  ['7340101', 'Quản trị kinh doanh', 'business', ['C01', 'C04', 'D01', 'X01'], 19.5],
  ['7810201', 'Quản trị khách sạn', 'tourism', HUHT_COMBOS, 17.0],
  ['7810202', 'Quản trị nhà hàng và dịch vụ ăn uống', 'tourism', HUHT_COMBOS, 16.0],
  ['7810102', 'Du lịch điện tử', 'tourism', ['A00', 'A01', 'D01', 'D10', 'X01'], 15.0],
].map(([code, name, field, combos, score2026], idx) =>
  buildMajor({
    id: `HUHT-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HUHT',
    code,
    name,
    field,
    combos,
    score2026,
    tuition: HUHT_TUITION,
  }),
);

// ============================================================================
// 9. VINHUNI — Trường Đại học Vinh (22 ngành)
// ============================================================================
const VINH_URL = 'https://vinhuni.edu.vn/';
const VINH_SP_TUITION = makeTuition(
  0,
  VINH_URL,
  'Miễn 100% học phí và hỗ trợ chi phí sinh hoạt theo Nghị định 116/2020/NĐ-CP dành cho sinh viên Sư phạm.',
);
const VINH_BIZ_TUITION = makeTuition(
  414_000,
  VINH_URL,
  'Khối Kinh doanh, Quản lý, Pháp luật: 414.000 đồng/tín chỉ (~12,5 – 14 triệu đồng/năm học).',
  { period: 'tín chỉ' },
);
const VINH_TECH_TUITION = makeTuition(
  460_000,
  VINH_URL,
  'Khối CNTT, Kỹ thuật, Công nghệ: 460.000 – 489.000 đồng/tín chỉ (~14 – 15,5 triệu đồng/năm học).',
  { maxValue: 489_000, period: 'tín chỉ', approximate: true },
);
const VINH_LANG_TUITION = makeTuition(
  379_500,
  VINH_URL,
  'Khối Ngôn ngữ, Nhân văn: 379.500 – 414.000 đồng/tín chỉ (~11,4 – 13 triệu đồng/năm học).',
  { maxValue: 414_000, period: 'tín chỉ', approximate: true },
);

const vinhMajors = [
  ['7140218', 'Sư phạm Lịch sử', 'education', true, ['C00', 'C19', 'D14'], 26.15, 'thpt'],
  ['7140217', 'Sư phạm Ngữ văn', 'education', true, ['C00', 'C19', 'D01'], 25.85, 'thpt'],
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01', 'A02', 'B00'], 25.5, 'thpt', 'Bản đại trà lấy 25,50 điểm; lớp tài năng (7140209TN) lấy 26,50 điểm.'],
  ['7140249', 'Sư phạm Lịch sử – Địa lý', 'education', true, ['C00', 'C19', 'C20', 'D09'], 25.35, 'thpt'],
  ['7140219', 'Sư phạm Địa lý', 'education', true, ['C00', 'C04', 'D15'], 25.25, 'thpt'],
  ['7140211', 'Sư phạm Vật lý', 'education', true, ['A00', 'A01', 'A02'], 25.15, 'thpt'],
  ['7140212', 'Sư phạm Hóa học', 'education', true, ['A00', 'B00', 'D07'], 24.75, 'thpt'],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['C01', 'C03', 'C04', 'D01'], 24.55, 'thpt'],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', true, ['A00', 'A02', 'B00'], 24.5, 'thpt'],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['D01', 'D14', 'D15'], 24.5, 'thpt', 'Yêu cầu điểm môn Tiếng Anh ≥ 6,5 (lớp tài năng 25,65 điểm).'],
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M00', 'M01'], 23.85, 'aptitude-thpt'],
  ['7140213', 'Sư phạm Sinh học', 'education', true, ['A02', 'B00', 'B03'], 23.3, 'thpt'],
  ['7140210', 'Sư phạm Tin học', 'education', true, ['A01', 'D01', 'D07', 'X26'], 22.0, 'thpt'],
  ['7340301', 'Kế toán', 'business', false, ['A00', 'A01', 'C01', 'D01'], 22.0, 'thpt'],
  ['7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', false, ['A00', 'A01', 'A02', 'C01'], 21.5, 'thpt'],
  ['7340101', 'Quản trị kinh doanh', 'business', false, ['A00', 'A01', 'C01', 'D01'], 20.75, 'thpt'],
  ['7340201', 'Tài chính – Ngân hàng', 'business', false, ['A00', 'A01', 'C01', 'D01'], 20.0, 'thpt'],
  ['7380101', 'Luật', 'law', false, ['C00', 'C03', 'D01', 'D14', 'X70'], 20.0, 'thpt'],
  ['7480201', 'Công nghệ thông tin', 'it', false, ['A00', 'A01', 'D07', 'X26'], 19.5, 'thpt'],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['D01', 'D14', 'D15'], 19.25, 'thpt'],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', false, ['A00', 'A01', 'C01', 'D01'], 18.5, 'thpt'],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', false, ['A01', 'C01', 'C04', 'D01'], 17.0, 'thpt'],
].map(([code, name, field, isSp, combos, score2026, method, extraNote], idx) =>
  buildMajor({
    id: `VINHUNI-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'VINHUNI',
    code,
    name,
    field,
    combos,
    score2026,
    method,
    tuition: isSp
      ? VINH_SP_TUITION
      : ['it', 'engineering'].includes(field)
        ? VINH_TECH_TUITION
        : field === 'language'
          ? VINH_LANG_TUITION
          : VINH_BIZ_TUITION,
    extraNote: isSp
      ? [
          'Ngành Sư phạm được miễn 100% học phí và hưởng trợ cấp sinh hoạt phí theo Nghị định 116.',
          extraNote,
        ]
          .filter(Boolean)
          .join(' ')
      : extraNote,
  }),
);

// ============================================================================
// 10. VMU-NA — Trường Đại học Y khoa Vinh (5 ngành)
// ============================================================================
const VMU_URL = 'https://vmu.edu.vn/';
const VMU_HIGH_FEE = makeTuition(
  39_000_000,
  VMU_URL,
  'Học phí khối Bác sĩ năm học 2025–2026 tại ĐH Y khoa Vinh: khoảng 3,9 triệu đồng/tháng (~39 triệu/năm học).',
  { approximate: true },
);
const VMU_STD_FEE = makeTuition(
  28_000_000,
  VMU_URL,
  'Học phí khối Cử nhân sức khỏe năm học 2025–2026 tại ĐH Y khoa Vinh: tham khảo khoảng 28 – 34 triệu/năm.',
  { maxValue: 34_000_000, approximate: true },
);

const vmuMajors = [
  ['7720101', 'Y khoa', 'health', 6, ['A00', 'B00'], 23.5, VMU_HIGH_FEE],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, ['A00', 'B00', 'D07'], 23.25, VMU_STD_FEE],
  ['7720301', 'Điều dưỡng', 'health', 4, ['A00', 'B00', 'D07'], 19.0, VMU_STD_FEE],
  ['7720110', 'Y học dự phòng', 'health', 6, ['A00', 'B00', 'D07'], 18.0, VMU_HIGH_FEE],
  ['7720701', 'Y tế công cộng', 'health', 4, ['B00', 'D07'], null, VMU_STD_FEE, 'Trường có mã ngành Cử nhân Y tế công cộng (7720701), nhưng các mùa tuyển sinh gần đây tập trung chỉ tiêu ĐH chính quy cho Y khoa, Dược học, Y học dự phòng, Điều dưỡng và Xét nghiệm y học.'],
].map(([code, name, field, durationYears, combos, score2026, tuition, extraNote], idx) =>
  buildMajor({
    id: `VMU-NA-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'VMU-NA',
    code,
    name,
    field,
    combos,
    durationYears,
    score2026,
    tuition,
    extraNote,
  }),
);

// ============================================================================
// 11. HDU — Trường Đại học Hồng Đức (16 ngành)
// ============================================================================
const HDU_URL = 'https://hdu.edu.vn/';
const HDU_SP_TUITION = makeTuition(
  0,
  HDU_URL,
  'Miễn 100% học phí và hỗ trợ 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP dành cho sinh viên Sư phạm.',
);
const HDU_BIZ_TUITION = makeTuition(
  13_057_000,
  HDU_URL,
  'Theo QĐ 1698/QĐ-ĐHHĐ năm học 2025–2026: khối Kinh doanh, Quản lý, Luật là 13.057.000 đồng/năm học.',
);
const HDU_LANG_TUITION = makeTuition(
  13_893_000,
  HDU_URL,
  'Theo QĐ 1698/QĐ-ĐHHĐ năm học 2025–2026: khối Du lịch, Ngôn ngữ là 13.893.000 đồng/năm học.',
);
const HDU_TECH_TUITION = makeTuition(
  15_191_000,
  HDU_URL,
  'Theo QĐ 1698/QĐ-ĐHHĐ năm học 2025–2026: khối CNTT, Kỹ thuật, Nông nghiệp là 15.191.000 đồng/năm học.',
);

const hduMajors = [
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01', 'A04', 'C01', 'X06'], 27.92, 'thpt'],
  ['7140217', 'Sư phạm Ngữ văn', 'education', true, ['C00', 'C19', 'C20', 'D01'], 27.46, 'thpt'],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['A01', 'D01', 'D09', 'D10'], 27.1, 'thpt'],
  ['7140218', 'Sư phạm Lịch sử', 'education', true, ['C00', 'C19', 'C20', 'D14'], 27.08, 'thpt'],
  ['7140219', 'Sư phạm Địa lý', 'education', true, ['C00', 'C04', 'C20', 'D15'], 26.73, 'thpt'],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', true, ['A00', 'A02', 'B00'], 26.0, 'thpt'],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['B03', 'C02', 'C04', 'D01'], 25.51, 'thpt'],
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M00', 'M01', 'M05', 'M11'], 25.41, 'aptitude-thpt'],
  ['7380101', 'Luật', 'law', false, ['C00', 'C03', 'C19', 'D14', 'X70'], 20.0, 'thpt'],
  ['7480201', 'Công nghệ thông tin', 'it', false, ['B03', 'C01', 'C02', 'C04', 'D01'], 17.5, 'thpt'],
  ['7340101', 'Quản trị kinh doanh', 'business', false, ['A00', 'C04', 'C14', 'D01'], 17.5, 'thpt'],
  ['7340301', 'Kế toán', 'business', false, ['C01', 'C03', 'C04', 'C14', 'D01', 'X01'], 17.5, 'thpt'],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['D01', 'D14', 'D15'], 17.5, 'thpt'],
  ['7340201', 'Tài chính – Ngân hàng', 'business', false, ['C01', 'C03', 'C04', 'C14', 'D01', 'X01'], 15.0, 'thpt'],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', false, ['A00', 'A01', 'B00', 'D01'], 15.0, 'thpt'],
  ['7810101', 'Du lịch', 'tourism', false, ['C00', 'C19', 'D01'], 15.0, 'thpt'],
].map(([code, name, field, isSp, combos, score2026, method], idx) =>
  buildMajor({
    id: `HDU-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HDU',
    code,
    name,
    field,
    combos,
    score2026,
    method,
    tuition: isSp
      ? HDU_SP_TUITION
      : ['it', 'engineering'].includes(field)
        ? HDU_TECH_TUITION
        : ['language', 'tourism'].includes(field)
          ? HDU_LANG_TUITION
          : HDU_BIZ_TUITION,
    extraNote: isSp
      ? 'Ngành đào tạo giáo viên được miễn 100% học phí và hưởng hỗ trợ sinh hoạt phí theo Nghị định 116.'
      : undefined,
  }),
);

// ============================================================================
// 12. HTU — Trường Đại học Hà Tĩnh (11 ngành)
// ============================================================================
const HTU_URL = 'https://ts.htu.edu.vn/';
const HTU_SP_TUITION = makeTuition(
  0,
  HTU_URL,
  'Miễn 100% học phí và hỗ trợ chi phí sinh hoạt theo Nghị định 116/2020/NĐ-CP dành cho sinh viên Sư phạm.',
);
const HTU_TECH_TUITION = makeTuition(
  18_000_000,
  HTU_URL,
  'Khối CNTT, Kỹ thuật, Khoa học tự nhiên tại ĐH Hà Tĩnh: khoảng 1,8 triệu đồng/tháng (~18 triệu/năm học).',
  { approximate: true },
);
const HTU_STD_TUITION = makeTuition(
  15_400_000,
  HTU_URL,
  'Khối Kinh tế, Luật, Ngôn ngữ, Nông nghiệp tại ĐH Hà Tĩnh: khoảng 1,54 triệu đồng/tháng (~15,4 triệu/năm học).',
  { approximate: true },
);

const htuMajors = [
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01', 'A02', 'X06', 'X10'], 25.5, 'thpt'],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['D01', 'D10', 'D14', 'D15', 'D66', 'X78'], 24.87, 'thpt'],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['B03', 'C04', 'C14', 'D01', 'X01'], 24.43, 'thpt'],
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M00', 'M01'], 23.18, 'aptitude-thpt'],
  ['7380101', 'Luật', 'law', false, ['C01', 'C02', 'C03', 'C04', 'C14', 'D01', 'X01'], 20.0, 'thpt'],
  ['7480201', 'Công nghệ thông tin', 'it', false, ['A00', 'A01', 'A02', 'C01', 'X02', 'X06', 'X14', 'X26'], 15.0, 'thpt'],
  ['7340101', 'Quản trị kinh doanh', 'business', false, ['B03', 'C01', 'C02', 'C03', 'C04', 'C14', 'D01', 'X01', 'X02'], 15.0, 'thpt'],
  ['7340301', 'Kế toán', 'business', false, ['B03', 'C01', 'C02', 'C03', 'C04', 'C14', 'D01', 'X01', 'X02'], 15.0, 'thpt'],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['D01', 'D10', 'D14', 'D15', 'D66', 'X78'], 15.0, 'thpt'],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', false, ['C00', 'C04', 'D01', 'D04', 'X01'], 15.0, 'thpt'],
  ['7620110', 'Khoa học cây trồng (Nông nghiệp công nghệ cao)', 'bio', false, ['A00', 'B00', 'B03', 'C01', 'C02', 'C04', 'C14', 'D01', 'D07', 'X01'], 15.0, 'thpt'],
].map(([code, name, field, isSp, combos, score2026, method], idx) =>
  buildMajor({
    id: `HTU-2026-${String(idx + 1).padStart(3, '0')}`,
    universityId: 'HTU',
    code,
    name,
    field,
    combos,
    score2026,
    method,
    tuition: isSp
      ? HTU_SP_TUITION
      : field === 'it'
        ? HTU_TECH_TUITION
        : HTU_STD_TUITION,
    extraNote: isSp
      ? 'Ngành đào tạo giáo viên được miễn 100% học phí và hưởng hỗ trợ sinh hoạt phí theo Nghị định 116.'
      : undefined,
  }),
);

export const centralHueNorthMajors = [
  ...humpMajors,
  ...huedMajors,
  ...huecMajors,
  ...huscMajors,
  ...huflMajors,
  ...hulMajors,
  ...huafMajors,
  ...huhtMajors,
  ...vinhMajors,
  ...vmuMajors,
  ...hduMajors,
  ...htuMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm ngay khi nạp module
for (const [uid, loc] of Object.entries(centralHueNorthLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
