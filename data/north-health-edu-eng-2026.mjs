import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-27';

// ---------------------------------------------------------------------------
// Shared builders
// ---------------------------------------------------------------------------
function buildFieldMeta(field) {
  const f = fields[field];
  if (!f) throw new Error(`Invalid field key: ${field}`);
  return {
    field,
    holland: f.holland,
    description: f.description,
    careers: f.careers,
  };
}

function buildDuration(id, universityId, code, years, source, note) {
  return {
    years,
    programId: id,
    universityId,
    source,
    checkedAt,
    label: `${years.toLocaleString('vi-VN')} năm`,
    note,
    quote: `Thời gian đào tạo chuẩn: ${years.toLocaleString('vi-VN')} năm.`,
    educationLevel: 'university',
    code,
  };
}

function makeSource(url, title, kind = 'official') {
  return { url, title, kind, checkedAt };
}

function makeTuition(value, source, note, { maxValue = null, period = 'năm học', year = '2026–2027', approximate = false } = {}) {
  return {
    value,
    ...(maxValue !== null ? { maxValue } : {}),
    period,
    year,
    approximate,
    source,
    note,
  };
}

function makeScore({
  method = 'thpt',
  value,
  scale = 30,
  year = 2026,
  source,
  announcementSource = source,
  combinations = [],
  combinationScope = 'programme-list',
  note = '',
  extra = {},
}) {
  return {
    method,
    value,
    scale,
    year,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt,
    source,
    announcementSource,
    combinations,
    combinationScope,
    note,
    ...extra,
  };
}

function buildUniversity([id, name, code, province, system, website, description, coverage, sourceTitle]) {
  return {
    id,
    name,
    code,
    province,
    website,
    description,
    coverage,
    source: makeSource(website, sourceTitle),
    system,
    institutionType: 'public',
    region: 'Miền Bắc',
  };
}

// ---------------------------------------------------------------------------
// 1. 16 Northern Universities & Academies
// ---------------------------------------------------------------------------
const UNIVERSITY_ROWS = [
  [
    'HMU',
    'Trường Đại học Y Hà Nội',
    'YHB',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://hmu.edu.vn/',
    'Đào tạo bác sĩ, cử nhân y khoa, y học cổ truyền, y tế công cộng và khoa học sức khỏe trọng điểm quốc gia.',
    '14 ngành chính quy tại trụ sở chính Hà Nội (chưa tính mã phân hiệu Thanh Hóa); điểm chuẩn THPT 2026 và khung học phí theo Đề án tuyển sinh.',
    'Trường Đại học Y Hà Nội — Cổng thông tin chính thức',
  ],
  [
    'HUP',
    'Trường Đại học Dược Hà Nội',
    'DKH',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://tuyensinhdaihoc.hup.edu.vn/',
    'Đào tạo dược học, hóa dược, hóa học và công nghệ sinh học hàng đầu khu vực phía Bắc.',
    'Đầy đủ 4/4 mã ngành đại học chính quy năm 2026 với điểm chuẩn THPT 2026 và học phí dự kiến khóa 2026–2027.',
    'Trường Đại học Dược Hà Nội — Cổng tuyển sinh đại học',
  ],
  [
    'HUPH',
    'Trường Đại học Y tế Công cộng',
    'YTC',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://tuyensinh.huph.edu.vn/',
    'Đào tạo y tế công cộng, dinh dưỡng, xét nghiệm, phục hồi chức năng, công tác xã hội và khoa học dữ liệu y tế.',
    '7 ngành/chương trình đại học chính quy năm 2026 tại Hà Nội kèm học phí tham khảo theo ngành từ đề án trường.',
    'Trường Đại học Y tế Công cộng — Cổng tuyển sinh',
  ],
  [
    'HNUE',
    'Trường Đại học Sư phạm Hà Nội',
    'SPH',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://hnue.edu.vn/',
    'Trường sư phạm trọng điểm quốc gia đào tạo giáo viên, khoa học giáo dục, khoa học cơ bản và ngôn ngữ.',
    '24 ngành đào tạo sư phạm (hưởng chính sách NĐ 116 & NĐ 60/2025) và cử nhân ngoài sư phạm; cập nhật điểm chuẩn THPT 2026.',
    'Trường Đại học Sư phạm Hà Nội — Cổng thông tin và tuyển sinh',
  ],
  [
    'HPU2',
    'Trường Đại học Sư phạm Hà Nội 2',
    'SP2',
    'Vĩnh Phúc',
    'Trường miền Bắc khác',
    'https://tuyensinh.hpu2.edu.vn/',
    'Trường sư phạm chủ lực khu vực trung du – Bắc Bộ tại Xuân Hòa, Phúc Yên, đào tạo giáo viên và cử nhân khoa học – công nghệ.',
    '14 ngành sư phạm (miễn học phí + hỗ trợ sinh hoạt phí NĐ 116) và cử nhân ngoài sư phạm theo bảng điểm chuẩn THPT 2026.',
    'Trường Đại học Sư phạm Hà Nội 2 — Cổng tuyển sinh',
  ],
  [
    'HAUI',
    'Trường Đại học Công nghiệp Hà Nội',
    'DCN',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://tuyensinh.haui.edu.vn/',
    'Đào tạo kỹ thuật công nghiệp, cơ điện tử, tự động hóa, công nghệ thông tin, kinh tế và ngoại ngữ ứng dụng.',
    '22 ngành tiêu biểu chương trình chuẩn tại Hà Nội với điểm chuẩn THPT 2025–2026 và đơn giá học phí theo tín chỉ.',
    'Trường Đại học Công nghiệp Hà Nội — Cổng tuyển sinh',
  ],
  [
    'TLU',
    'Trường Đại học Thủy lợi',
    'TLA',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://ts.tlu.edu.vn/',
    'Đào tạo kỹ thuật công trình thủy, tài nguyên nước, xây dựng, cơ khí, CNTT, kinh tế và luật.',
    '16 ngành trọng điểm tại trụ sở chính Hà Nội (mã TLA), đối chiếu điểm chuẩn THPT 2025–2026.',
    'Trường Đại học Thủy lợi — Cổng thông tin tuyển sinh',
  ],
  [
    'VNUA',
    'Học viện Nông nghiệp Việt Nam',
    'HVN',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://tuyensinh.vnua.edu.vn/',
    'Học viện trọng điểm quốc gia về nông nghiệp, thú y, công nghệ sinh học, thực phẩm, kỹ thuật và kinh tế nông nghiệp.',
    '17 ngành chính quy theo bảng điểm chuẩn THPT 2026 và khung học phí chương trình chuẩn tại Gia Lâm, Hà Nội.',
    'Học viện Nông nghiệp Việt Nam — Cổng tuyển sinh',
  ],
  [
    'HAU',
    'Trường Đại học Kiến trúc Hà Nội',
    'KTA',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://www.hau.edu.vn/',
    'Đào tạo kiến trúc, quy hoạch đô thị, thiết kế mỹ thuật ứng dụng, xây dựng và công nghệ thông tin.',
    '13 ngành thuộc các khối năng khiếu (V00/V01/V02 thang 40, H00/H02 thang 30) và khối kỹ thuật – kinh tế xây dựng năm 2026.',
    'Trường Đại học Kiến trúc Hà Nội — Cổng thông tin chính thức',
  ],
  [
    'HUMG',
    'Trường Đại học Mỏ – Địa chất',
    'MDA',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://dkxt.humg.edu.vn/',
    'Đào tạo dầu khí, địa chất, trắc địa – bản đồ, khai thác mỏ, tự động hóa, CNTT và kinh tế.',
    '13 ngành tiêu biểu với điểm chuẩn THPT 2025–2026 và mức thu tín chỉ đại trà tại Hà Nội.',
    'Trường Đại học Mỏ – Địa chất — Cổng tuyển sinh',
  ],
  [
    'EPU',
    'Trường Đại học Điện lực',
    'DDL',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://epu.edu.vn/',
    'Đào tạo kỹ thuật điện, năng lượng tái tạo, nhiệt điện, tự động hóa, CNTT và quản trị kinh doanh – logistics.',
    '14 ngành chính quy theo bảng điểm chuẩn THPT 2026 chính thức (thang 30) tại Hoàng Quốc Việt, Hà Nội.',
    'Trường Đại học Điện lực — Cổng thông tin và tuyển sinh',
  ],
  [
    'VNAM',
    'Học viện Âm nhạc Quốc gia Việt Nam',
    'NVH',
    'Hà Nội',
    'Trường tại Hà Nội',
    'https://vnam.edu.vn/',
    'Cơ sở đào tạo âm nhạc chuyên nghiệp hàng đầu Việt Nam: biểu diễn, sáng tác, chỉ huy và âm nhạc học.',
    '7 ngành bậc đại học chính quy xét kết hợp thi năng khiếu âm nhạc chuyên ngành và Ngữ văn; nhóm truyền thống được giảm 70% HP (NĐ 238 Đ.16).',
    'Học viện Âm nhạc Quốc gia Việt Nam — Cổng thông tin chính thức',
  ],
  [
    'HVKTQS',
    'Học viện Kỹ thuật Quân sự',
    'KQH',
    'Hà Nội',
    'Công an & Quân đội',
    'https://mta.edu.vn/',
    'Đào tạo kỹ sư quân sự chất lượng cao các lĩnh vực CNTT, an toàn thông tin, điện tử, tự động hóa, cơ khí và xây dựng.',
    '7 chuyên ngành đào tạo kỹ sư quân sự thuộc mã tuyển sinh chung 7860220; miễn 100% học phí hệ quân sự theo NĐ 238/2025.',
    'Học viện Kỹ thuật Quân sự — Cổng thông tin chính thức',
  ],
  [
    'HVQY',
    'Học viện Quân y',
    'YQH',
    'Hà Nội',
    'Công an & Quân đội',
    'https://tuyensinh.hocvienquany.vn/',
    'Đào tạo bác sĩ quân y, dược sĩ quân y và y học dự phòng phục vụ lực lượng vũ trang và y tế quốc gia.',
    '3 ngành hệ quân sự (Y khoa, Dược học, Y học dự phòng); miễn 100% học phí hệ quân sự theo NĐ 238/2025.',
    'Học viện Quân y — Cổng thông tin tuyển sinh',
  ],
  [
    'PPA',
    'Học viện Cảnh sát nhân dân',
    'CSH',
    'Hà Nội',
    'Công an & Quân đội',
    'https://tuyensinh.hvcsnd.edu.vn/',
    'Đào tạo sĩ quan cảnh sát nhân dân, điều tra hình sự và bảo đảm trật tự an toàn xã hội khu vực phía Bắc.',
    '2 nhóm/ngành chính tuyển sinh theo phương thức kết hợp điểm THPT và bài thi đánh giá Bộ Công an (CA1–CA4); miễn 100% học phí NĐ 238 Đ.15.',
    'Học viện Cảnh sát nhân dân — Cổng tuyển sinh',
  ],
  [
    'PSA',
    'Học viện An ninh nhân dân',
    'ANH',
    'Hà Nội',
    'Công an & Quân đội',
    'https://hvannd.edu.vn/',
    'Đào tạo sĩ quan an ninh nhân dân, an ninh mạng và nhân lực y khoa gửi đào tạo cho ngành Công an.',
    '3 ngành trọng tâm hệ chính quy Bộ Công an (xét kết hợp bài thi CA1–CA4 & sơ tuyển); miễn 100% học phí NĐ 238 Đ.15.',
    'Học viện An ninh nhân dân — Cổng thông tin chính thức',
  ],
];

export const northHealthEduEngUniversities = UNIVERSITY_ROWS.map(buildUniversity);

// ---------------------------------------------------------------------------
// 2. Tuition Ranges & GPS Locations (all 16 universities)
// ---------------------------------------------------------------------------
export const northHealthEduEngTuitionRanges = {
  HMU: { min: 16.9, max: 62.2, label: '16,9 – 62,2 triệu/năm (tùy ngành y khoa & cử nhân)', source: 'https://hmu.edu.vn/' },
  HUP: { min: 28, max: 58, label: '28 – 58 triệu/năm (Dược học 58 triệu)', source: 'https://tuyensinhdaihoc.hup.edu.vn/' },
  HUPH: { min: 18.6, max: 34.2, label: '18,6 – 34,2 triệu/năm (tùy ngành)', source: 'https://tuyensinh.huph.edu.vn/' },
  HNUE: { min: 11, max: 17, label: 'Miễn HP + 3,63tr/th ngành SP · 11 – 17 triệu/năm ngoài SP', source: 'https://hnue.edu.vn/' },
  HPU2: { min: 17.9, max: 20.9, label: 'Miễn HP + 3,63tr/th ngành SP · 17,9 – 20,9 triệu/năm ngoài SP', source: 'https://tuyensinh.hpu2.edu.vn/' },
  HAUI: { min: 25, max: 31, label: '25 – 31 triệu/năm (CT chuẩn ~770 nghìn/TC)', source: 'https://tuyensinh.haui.edu.vn/' },
  TLU: { min: 17, max: 25, label: '17 – 25 triệu/năm (tính theo tín chỉ)', source: 'https://ts.tlu.edu.vn/' },
  VNUA: { min: 15, max: 20, label: '15 – 20 triệu/năm (CT đại trà)', source: 'https://tuyensinh.vnua.edu.vn/' },
  HAU: { min: 15.2, max: 18.5, label: '15,2 – 18,5 triệu/năm (CT đại trà)', source: 'https://www.hau.edu.vn/' },
  HUMG: { min: 13, max: 21, label: '13 – 21 triệu/năm (350 – 630 nghìn/TC)', source: 'https://dkxt.humg.edu.vn/' },
  EPU: { min: 18, max: 21, label: '18 – 21 triệu/năm (CT đại trà)', source: 'https://epu.edu.vn/' },
  VNAM: { min: 16.1, max: 17.1, label: '16,1 – 17,1 triệu/năm (nghệ thuật truyền thống giảm 70% HP)', source: 'https://vnam.edu.vn/' },
  HVKTQS: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025)', source: 'https://mta.edu.vn/' },
  HVQY: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025)', source: 'https://tuyensinh.hocvienquany.vn/' },
  PPA: { min: 0, max: 0, label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)', source: 'https://tuyensinh.hvcsnd.edu.vn/' },
  PSA: { min: 0, max: 0, label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)', source: 'https://hvannd.edu.vn/' },
};

export const northHealthEduEngLocations = {
  HMU: { lat: 21.0028, lng: 105.8342, area: 'Số 1 Tôn Thất Tùng, Đống Đa, Hà Nội', cluster: 'hanoi-dongda' },
  HUP: { lat: 21.0212, lng: 105.8588, area: '13–15 Lê Thánh Tông, Hoàn Kiếm, Hà Nội', cluster: 'hanoi-bachkhoa' },
  HUPH: { lat: 21.0714, lng: 105.7768, area: '1A Đức Thắng, Bắc Từ Liêm, Hà Nội', cluster: 'hanoi-caugiay' },
  HNUE: { lat: 21.0378, lng: 105.7836, area: '136 Xuân Thủy, Cầu Giấy, Hà Nội', cluster: 'hanoi-caugiay' },
  HPU2: { lat: 21.3533, lng: 105.7175, area: '32 Nguyễn Văn Linh, Xuân Hòa, Phúc Yên, Vĩnh Phúc', cluster: 'vinhphuc' },
  HAUI: {
    lat: 21.0543,
    lng: 105.7353,
    area: '298 Cầu Diễn, Bắc Từ Liêm, Hà Nội',
    cluster: 'hanoi-caugiay',
    campuses: [
      { name: 'Cơ sở 1 · Cầu Diễn (Bắc Từ Liêm)', lat: 21.0543, lng: 105.7353, area: '298 Cầu Diễn, Bắc Từ Liêm, Hà Nội', cluster: 'hanoi-caugiay' },
      { name: 'Cơ sở 2 · Tây Tựu (Bắc Từ Liêm)', lat: 21.0615, lng: 105.7290, area: 'Phường Tây Tựu, Bắc Từ Liêm, Hà Nội', cluster: 'hanoi-caugiay' },
    ],
  },
  TLU: { lat: 21.0074, lng: 105.8212, area: '175 Tây Sơn, Đống Đa, Hà Nội', cluster: 'hanoi-dongda' },
  VNUA: { lat: 21.0098, lng: 105.9324, area: '236 Ngô Xuân Quảng, Trâu Quỳ, Gia Lâm, Hà Nội', cluster: 'hanoi-longbien' },
  HAU: { lat: 20.9685, lng: 105.7891, area: '129 Trần Phú (Km10 Nguyễn Trãi), Hà Đông, Hà Nội', cluster: 'hanoi-hadong' },
  HUMG: { lat: 21.0722, lng: 105.7735, area: '18 Phố Viên, Đông Ngạc, Bắc Từ Liêm, Hà Nội', cluster: 'hanoi-caugiay' },
  EPU: { lat: 21.0469, lng: 105.7852, area: '235 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', cluster: 'hanoi-caugiay' },
  VNAM: { lat: 21.0234, lng: 105.8236, area: '77 Hào Nam, Ô Chợ Dừa, Đống Đa, Hà Nội', cluster: 'hanoi-dongda' },
  HVKTQS: { lat: 21.0483, lng: 105.7857, area: '236 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', cluster: 'hanoi-caugiay' },
  HVQY: { lat: 20.9781, lng: 105.7925, area: '160 Phùng Hưng, Phúc La, Hà Đông, Hà Nội', cluster: 'hanoi-hadong' },
  PPA: { lat: 21.0670, lng: 105.7644, area: 'Phố Phạm Văn Nghị, Cổ Nhuế 2, Bắc Từ Liêm, Hà Nội', cluster: 'hanoi-caugiay' },
  PSA: { lat: 20.9808, lng: 105.7920, area: '125 Trần Phú, Văn Quán, Hà Đông, Hà Nội', cluster: 'hanoi-hadong' },
};

// ---------------------------------------------------------------------------
// 3. Generic major builder + university-specific configurations
// ---------------------------------------------------------------------------
function createMajor({
  universityId,
  idx,
  code,
  name,
  field,
  years = 4,
  combos,
  tuition,
  source,
  combinationsSource,
  admissionScores,
  program = 'Xem chương trình tại nguồn',
  durationNote,
  criteriaSummary,
  criteriaFormula,
  requirements,
  needs,
  scoreMethodNote = '',
}) {
  const id = `${universityId}-EXP-${String(idx).padStart(3, '0')}`;
  return {
    id,
    universityId,
    name,
    code,
    ...buildFieldMeta(field),
    editorial: true,
    program,
    admissionYear: 2026,
    tuition,
    combinations: [...combos],
    cutoff: null,
    source,
    verified: true,
    admissionScores,
    combinationsSource,
    duration: buildDuration(id, universityId, code, years, source.url, durationNote),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId,
      programCode: code,
      source: combinationsSource,
      combinationSource: combinationsSource,
      checkedAt,
      summary: criteriaSummary,
      formula: criteriaFormula,
      requirements: scoreMethodNote ? [...requirements, scoreMethodNote] : requirements,
      needs,
      combinations: [...combos],
    },
  };
}

// ===========================================================================
// 1) HMU — Trường Đại học Y Hà Nội (14 ngành tại trụ sở Hà Nội)
// ===========================================================================
const HMU_URL = 'https://hmu.edu.vn/';
const hmuSource = makeSource(HMU_URL, 'Trường Đại học Y Hà Nội — Đề án tuyển sinh và điểm chuẩn 2026');
const hmuRows = [
  ['7720101', 'Y khoa', 'health', 6, ['B00'], 28.50, 28.13, 62_200_000, 'Khối bác sĩ tự chủ tài chính (tham khảo Đề án/QĐ 3319 HMU: ~62,2 triệu/năm).'],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 6, ['B00'], 27.57, 27.34, 62_200_000, 'Khối bác sĩ tự chủ tài chính (~62,2 triệu/năm).'],
  ['7720115', 'Y học cổ truyền', 'health', 6, ['A00', 'B00'], 24.70, 23.50, 62_200_000, 'Khối bác sĩ tự chủ tài chính (~62,2 triệu/năm).'],
  ['7720110', 'Y học dự phòng', 'health', 6, ['A00', 'B00', 'D07'], 20.25, 17.00, 45_000_000, 'Khối ngành bác sĩ/y học dự phòng (~45–55,2 triệu/năm tùy lộ trình khóa học).'],
  ['7720701', 'Y tế công cộng', 'health', 4, ['A01', 'D01', 'D07', 'D10'], 20.80, 21.20, 45_000_000, 'Khối cử nhân khoa học sức khỏe (~45–55,2 triệu/năm, có năm tính theo mức Đề án tự chủ).'],
  ['7720401', 'Dinh dưỡng', 'health', 4, ['A00', 'B00', 'D07'], 20.50, 18.75, 45_000_000, 'Khối cử nhân khoa học sức khỏe (~45–55,2 triệu/năm).'],
  ['7720301', 'Điều dưỡng', 'health', 4, ['A00', 'B00', 'D07'], 22.99, 22.25, 45_000_000, 'Chương trình chuẩn/tiên tiến (~45–55,2 triệu/năm).'],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, ['A00', 'B00'], 24.17, 23.72, 45_000_000, 'Khối kỹ thuật y học (~45–55,2 triệu/năm).'],
  ['7720602', 'Kỹ thuật hình ảnh y học', 'health', 4, ['A00', 'B00'], 23.75, 23.57, 45_000_000, 'Khối kỹ thuật y học (~45–55,2 triệu/năm).'],
  ['7720609', 'Khúc xạ nhãn khoa', 'health', 4, ['A00', 'B00'], 23.10, 23.23, 45_000_000, 'Khối kỹ thuật y học (~45–55,2 triệu/năm).'],
  ['7720603', 'Kỹ thuật phục hồi chức năng', 'health', 4, ['A00', 'B00'], 23.70, 22.50, 45_000_000, 'Khối kỹ thuật y học (~45–55,2 triệu/năm).'],
  ['7720302', 'Hộ sinh', 'health', 4, ['A00', 'B00', 'D07'], 21.80, 20.35, 45_000_000, 'Khối cử nhân khoa học sức khỏe (~45–55,2 triệu/năm).'],
  ['7310401', 'Tâm lý học', 'social', 4, ['A01', 'D01', 'D07', 'D10'], 25.30, 23.70, 16_900_000, 'Khối ngành xã hội tại HMU (~16,9 triệu/năm).'],
  ['7760101', 'Công tác xã hội', 'social', 4, ['A01', 'D01', 'D07', 'D10'], 17.75, 17.00, 16_900_000, 'Khối ngành xã hội tại HMU (~16,9 triệu/năm).'],
];

const hmuMajors = hmuRows.map(([code, name, field, years, combos, score2026, score2025, fee, feeNote], idx) =>
  createMajor({
    universityId: 'HMU',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: makeTuition(fee, HMU_URL, feeNote, { approximate: true, year: '2025–2026' }),
    source: hmuSource,
    combinationsSource: HMU_URL,
    admissionScores: [
      makeScore({
        value: score2026,
        year: 2026,
        source: HMU_URL,
        combinations: combos,
        note: `Điểm chuẩn THPT 2026 tại trụ sở chính Hà Nội (tham khảo 2025: ${score2025}).`,
      }),
    ],
    durationNote: `Chương trình đào tạo chính quy ${years} năm tại ĐH Y Hà Nội (trụ sở Hà Nội).`,
    criteriaSummary: 'Xét điểm thi tốt nghiệp THPT 2026, xét tuyển thẳng và xét ĐGNL ĐHSP Hà Nội (SPT) ở một số ngành cử nhân.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn thi THPT theo tổ hợp + Điểm cộng chứng chỉ quốc tế (nếu áp dụng) + Điểm ưu tiên.',
    requirements: [
      field === 'health'
        ? 'Đáp ứng ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe năm 2026 do Bộ GD&ĐT quy định.'
        : 'Đạt ngưỡng đảm bảo chất lượng đầu vào đại học chính quy năm 2026 của HMU.',
      'Áp dụng cho mã tuyển sinh tại cơ sở Hà Nội (không gộp phân hiệu Thanh Hóa).',
    ],
    needs: [`Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 2) HUP — Trường Đại học Dược Hà Nội (4 ngành)
// ===========================================================================
const HUP_URL = 'https://tuyensinhdaihoc.hup.edu.vn/';
const hupSource = makeSource(HUP_URL, 'Trường Đại học Dược Hà Nội — Cổng tuyển sinh đại học');
const hupRows = [
  ['7720201', 'Dược học', 'health', 5, ['A00', 'B00'], 23.50, 24.50, 58_000_000, 'Học phí dự kiến năm học 2026–2027 ngành Dược học: ~58 triệu/năm.'],
  ['7720203', 'Hóa dược', 'health', 4, ['A00'], 22.75, 23.56, 38_500_000, 'Học phí dự kiến năm học 2026–2027 ngành Hóa dược: ~38,5 triệu/năm.'],
  ['7440112', 'Hóa học', 'science', 4, ['A00', 'D07'], 22.10, 20.85, 28_000_000, 'Học phí dự kiến năm học 2026–2027 ngành Hóa học: ~28 triệu/năm.'],
  ['7420201', 'Công nghệ sinh học', 'bio', 4, ['B00', 'B08'], 21.35, 20.00, 28_000_000, 'Học phí dự kiến năm học 2026–2027 ngành Công nghệ sinh học: ~28 triệu/năm.'],
];

const hupMajors = hupRows.map(([code, name, field, years, combos, score2026, score2025, fee, feeNote], idx) =>
  createMajor({
    universityId: 'HUP',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: makeTuition(fee, HUP_URL, feeNote, { approximate: true, year: '2026–2027' }),
    source: hupSource,
    combinationsSource: HUP_URL,
    admissionScores: [
      makeScore({
        value: score2026,
        year: 2026,
        source: HUP_URL,
        combinations: combos,
        note: `Điểm chuẩn THPT 2026 chính thức (2025: ${score2025}). Ngoài ra trường còn xét học bạ trường chuyên, SAT/A-Level và TSA (riêng Dược học).`,
      }),
    ],
    durationNote: `Chương trình chính quy ${years} năm tại ĐH Dược Hà Nội.`,
    criteriaSummary: 'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT kết hợp thành tích/trường chuyên, SAT/A-Level và ĐGTD (TSA) đối với Dược học.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm cộng khuyến khích/ưu tiên theo đề án HUP.',
    requirements: [
      field === 'health'
        ? 'Ngành Dược học/Hóa dược áp dụng ngưỡng sàn khối Sức khỏe và điều kiện học lực theo quy chế 2026.'
        : 'Đạt ngưỡng ĐBCL đầu vào đại học chính quy năm 2026 của HUP.',
    ],
    needs: [`Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 3) HUPH — Trường Đại học Y tế Công cộng (7 ngành)
// ===========================================================================
const HUPH_URL = 'https://tuyensinh.huph.edu.vn/';
const huphSource = makeSource(HUPH_URL, 'Trường Đại học Y tế Công cộng — Thông tin tuyển sinh');
const huphRows = [
  ['7720701', 'Y tế công cộng', 'health', 4, ['B00', 'B03', 'B08', 'C02', 'D01', 'D13'], 20.00, 27_140_000],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, ['A00', 'A01', 'B00', 'B08', 'C01', 'D01'], 20.25, 34_220_000],
  ['7720401', 'Dinh dưỡng', 'health', 4, ['B00', 'B03', 'B08', 'C02', 'D01', 'D07'], 22.00, 27_140_000],
  ['7760101', 'Công tác xã hội', 'social', 4, ['C00', 'C20', 'D01', 'D14', 'D15', 'D66'], 22.90, 18_590_000],
  ['7720603', 'Kỹ thuật phục hồi chức năng', 'health', 4, ['A00', 'A01', 'B00', 'B03', 'C01', 'D01'], 22.00, 34_220_000],
  ['7460108', 'Khoa học dữ liệu', 'it', 4, ['A00', 'A01', 'B00', 'D01', 'D07'], 18.80, 25_900_000],
  ['7720802', 'Quản lý bệnh viện', 'health', 4, ['A00', 'B00', 'D01', 'D07'], null, 27_140_000],
];

const huphMajors = huphRows.map(([code, name, field, years, combos, score2026, fee], idx) =>
  createMajor({
    universityId: 'HUPH',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: makeTuition(fee, HUPH_URL, `Học phí tham khảo theo Đề án tuyển sinh ĐH Y tế Công cộng (~${(fee / 1_000_000).toFixed(2)} triệu/năm).`, { approximate: true, year: '2025–2026' }),
    source: huphSource,
    combinationsSource: HUPH_URL,
    admissionScores: score2026 !== null
      ? [
          makeScore({
            value: score2026,
            year: 2026,
            source: HUPH_URL,
            combinations: combos,
            note: 'Điểm chuẩn trúng tuyển phương thức THPT năm 2026 của ĐH Y tế Công cộng.',
          }),
        ]
      : [],
    durationNote: `Chương trình Cử nhân ${name} chính quy (${years} năm) tại ĐH Y tế Công cộng.`,
    criteriaSummary: 'Xét tuyển theo điểm thi tốt nghiệp THPT, học bạ THPT và ĐGNL ĐHQG Hà Nội (HSA) cho nhóm ngành phân tích dữ liệu.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế tuyển sinh 2026.',
    requirements: [
      field === 'health'
        ? 'Các ngành cấp chứng chỉ/khối sức khỏe áp dụng ngưỡng sàn Bộ GD&ĐT và tiêu chuẩn sức khỏe tuyển sinh.'
        : 'Đạt ngưỡng ĐBCL đầu vào đại học chính quy của ĐH Y tế Công cộng.',
      ...(score2026 === null ? ['Quản lý bệnh viện / Tổ chức quản lý y tế là định hướng đào tạo mở tuyển theo thông báo từng đợt của trường.'] : []),
    ],
    needs: [`Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 4) HNUE — Trường Đại học Sư phạm Hà Nội (24 ngành)
// ===========================================================================
const HNUE_URL = 'https://hnue.edu.vn/';
const hnueSource = makeSource(HNUE_URL, 'Trường Đại học Sư phạm Hà Nội — Thông tin tuyển sinh và điểm chuẩn 2026');
const hnueSpTuition = makeTuition(0, HNUE_URL, 'Miễn 100% học phí và hỗ trợ 3,63 triệu/tháng sinh hoạt phí theo Nghị định 116/2020 & NĐ 60/2025.');
const hnueNonSpTuition = makeTuition(11_000_000, HNUE_URL, 'Ngành ngoài sư phạm thu theo tín chỉ (tham khảo ~11–17 triệu/năm tùy nhóm ngành).', { maxValue: 17_000_000, approximate: true, year: '2025–2026' });

const hnueRows = [
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01'], 28.95, 'thpt'],
  ['7140210', 'Sư phạm Tin học', 'education', true, ['A01', 'X06'], 23.96, 'thpt'],
  ['7140211', 'Sư phạm Vật lý', 'education', true, ['A00', 'A01'], 28.77, 'thpt'],
  ['7140212', 'Sư phạm Hóa học', 'education', true, ['A00', 'B00'], 28.99, 'thpt'],
  ['7140213', 'Sư phạm Sinh học', 'education', true, ['B00', 'A02'], 25.50, 'thpt'],
  ['7140217', 'Sư phạm Ngữ văn', 'education', true, ['C00', 'D01'], 28.71, 'thpt'],
  ['7140218', 'Sư phạm Lịch sử', 'education', true, ['C00'], 28.61, 'thpt'],
  ['7140219', 'Sư phạm Địa lý', 'education', true, ['C00'], 28.50, 'thpt'],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['D01'], 26.80, 'thpt'],
  ['7140233', 'Sư phạm Tiếng Pháp', 'education', true, ['D01', 'D03'], 20.60, 'thpt'],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', true, ['A00', 'A02', 'B00'], 26.50, 'thpt'],
  ['7140249', 'Sư phạm Lịch sử – Địa lý', 'education', true, ['C00', 'D09'], 28.40, 'thpt'],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['D01'], 28.15, 'thpt'],
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M00'], 23.93, 'aptitude-thpt'],
  ['7140203', 'Giáo dục Đặc biệt', 'education', true, ['C00', 'D01'], 26.53, 'thpt'],
  ['7140204', 'Giáo dục Công dân', 'education', true, ['X70', 'X74', 'X78'], 26.18, 'thpt'],
  ['7140205', 'Giáo dục Chính trị', 'education', true, ['X70', 'X74', 'X78'], 26.83, 'thpt'],
  ['7140208', 'Giáo dục Quốc phòng và An ninh', 'education', true, ['C03', 'C04'], 25.41, 'thpt'],
  ['7140206', 'Giáo dục Thể chất', 'sports', true, ['M02', 'M03'], 26.63, 'aptitude-thpt'],
  ['7140114', 'Quản lý giáo dục', 'education', false, ['C03', 'D01', 'X01'], 25.65, 'thpt'],
  ['7480201', 'Công nghệ thông tin', 'it', false, ['A00', 'A01'], 22.50, 'thpt'],
  ['7310630', 'Việt Nam học', 'social', false, ['C00', 'D01'], 25.00, 'thpt'],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['D01'], 24.56, 'thpt'],
  ['7310403', 'Tâm lý học giáo dục', 'education', false, ['C00', 'D01'], 25.50, 'thpt'],
  ['7760101', 'Công tác xã hội', 'social', false, ['C00', 'D01'], 24.00, 'thpt'],
];

const hnueMajors = hnueRows.map(([code, name, field, isSp, combos, score2026, method], idx) =>
  createMajor({
    universityId: 'HNUE',
    idx: idx + 1,
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: isSp ? { ...hnueSpTuition } : { ...hnueNonSpTuition },
    source: hnueSource,
    combinationsSource: HNUE_URL,
    admissionScores: [
      makeScore({
        method,
        value: score2026,
        year: 2026,
        source: HNUE_URL,
        combinations: combos,
        note: method === 'aptitude-thpt'
          ? 'Điểm chuẩn 2026 phương thức kết hợp kết quả THPT và thi năng khiếu do HNUE tổ chức.'
          : 'Điểm chuẩn THPT 2026 tại HNUE (mã SPH). Ngoài THPT, trường còn xét theo kỳ thi ĐGNL SPT riêng.',
      }),
    ],
    durationNote: isSp
      ? 'Chương trình đào tạo giáo viên chính quy chuẩn 4 năm tại ĐH Sư phạm Hà Nội.'
      : 'Chương trình cử nhân ngoài sư phạm 4 năm tại ĐH Sư phạm Hà Nội.',
    criteriaSummary: 'Xét kết quả thi THPT 2026, Đánh giá năng lực (SPT) của HNUE, xét tuyển thẳng và thi năng khiếu (với ngành Mầm non, TDTT).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm văn hóa + điểm năng khiếu) + Điểm ưu tiên.',
    requirements: isSp
      ? [
          'Đáp ứng ngưỡng ĐBCL đầu vào ngành đào tạo giáo viên của Bộ GD&ĐT.',
          'Thuộc diện hỗ trợ 100% học phí & sinh hoạt phí 3,63 triệu/tháng theo NĐ 116 & NĐ 60/2025 (kèm cam kết công tác ngành giáo dục).',
        ]
      : ['Ngành cử nhân ngoài sư phạm đóng học phí theo tín chỉ quy định của trường, không hưởng chế độ đặt hàng NĐ 116.'],
    needs: [
      method === 'aptitude-thpt'
        ? 'Dự thi môn năng khiếu tại HNUE kết hợp điểm THPT'
        : `Điểm thi THPT 2026 (${combos.join(', ')}) hoặc điểm ĐGNL SPT`,
    ],
  }),
);

// ===========================================================================
// 5) HPU2 — Trường Đại học Sư phạm Hà Nội 2 (14 ngành, Vĩnh Phúc)
// ===========================================================================
const HPU2_URL = 'https://tuyensinh.hpu2.edu.vn/';
const hpu2Source = makeSource(HPU2_URL, 'Trường Đại học Sư phạm Hà Nội 2 — Cổng tuyển sinh');
const hpu2SpTuition = makeTuition(0, HPU2_URL, 'Miễn 100% học phí & hỗ trợ 3,63 triệu/tháng sinh hoạt phí theo Nghị định 116 & NĐ 60/2025.');

const hpu2Rows = [
  ['7140201', 'Giáo dục Mầm non', 'education', true, ['M05', 'M11', 'M27', 'M28'], 24.98, 'aptitude-thpt', 0],
  ['7140202', 'Giáo dục Tiểu học', 'education', true, ['C01', 'C03', 'C04', 'D01'], 26.73, 'thpt', 0],
  ['7140204', 'Giáo dục Công dân', 'education', true, ['X01', 'X70', 'X74', 'X78'], 24.60, 'thpt', 0],
  ['7140206', 'Giáo dục Thể chất', 'sports', true, ['T00', 'T01', 'T02', 'T07'], 24.79, 'aptitude-thpt', 0],
  ['7140209', 'Sư phạm Toán học', 'education', true, ['A00', 'A01', 'D07', 'X26'], 27.51, 'thpt', 0],
  ['7140210', 'Sư phạm Tin học', 'education', true, ['A00', 'A01', 'D01', 'X06'], 24.75, 'thpt', 0],
  ['7140211', 'Sư phạm Vật lý', 'education', true, ['A00', 'A01', 'C01', 'D11'], 26.38, 'thpt', 0],
  ['7140212', 'Sư phạm Hóa học', 'education', true, ['A00', 'B00', 'D07', 'X10'], 26.62, 'thpt', 0],
  ['7140213', 'Sư phạm Sinh học', 'education', true, ['A02', 'B00', 'B03', 'B08'], 25.25, 'thpt', 0],
  ['7140217', 'Sư phạm Ngữ văn', 'education', true, ['C00', 'D01', 'X70', 'X74'], 27.20, 'thpt', 0],
  ['7140218', 'Sư phạm Lịch sử', 'education', true, ['A07', 'C00', 'C03', 'D14'], 27.15, 'thpt', 0],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', true, ['A01', 'D01', 'D12', 'D14'], 27.43, 'thpt', 0],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', true, ['A00', 'A02', 'B00', 'B03'], 25.57, 'thpt', 0],
  ['7140249', 'Sư phạm Lịch sử – Địa lý', 'education', true, ['A07', 'C00', 'C03', 'D14'], 26.88, 'thpt', 0],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['A01', 'D01', 'D12', 'D14'], 25.28, 'thpt', 19_100_000],
  ['7480201', 'Công nghệ thông tin', 'it', false, ['A00', 'A01', 'D01', 'X26'], 21.56, 'thpt', 20_900_000],
  ['7810301', 'Quản lý thể dục thể thao', 'sports', false, ['T00', 'T01', 'T02', 'A00'], 20.25, 'aptitude-thpt', 19_100_000],
];

const hpu2Majors = hpu2Rows.map(([code, name, field, isSp, combos, score2026, method, fee], idx) =>
  createMajor({
    universityId: 'HPU2',
    idx: idx + 1,
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: isSp
      ? { ...hpu2SpTuition }
      : makeTuition(fee, HPU2_URL, 'Ngành ngoài sư phạm thu theo khung học phí công lập chưa tự chủ (~17,9–20,9 triệu/năm tùy khối ngành).', { approximate: true, year: '2025–2026' }),
    source: hpu2Source,
    combinationsSource: HPU2_URL,
    admissionScores: [
      makeScore({
        method,
        value: score2026,
        year: code === '7810301' ? 2025 : 2026,
        source: HPU2_URL,
        combinations: combos,
        note: code === '7810301'
          ? 'Điểm chuẩn THPT kết hợp thi năng khiếu năm 2025 tại HPU2.'
          : 'Điểm chuẩn chính thức năm 2026 tại ĐH Sư phạm Hà Nội 2 (Xuân Hòa, Vĩnh Phúc).',
      }),
    ],
    durationNote: `Chương trình đào tạo 4 năm tại ĐH Sư phạm Hà Nội 2 (Phúc Yên, Vĩnh Phúc).`,
    criteriaSummary: 'Xét điểm thi THPT 2026, học bạ THPT, ĐGNL ĐHQG Hà Nội/TP.HCM, kỳ thi độc lập HPU2 và thi năng khiếu với ngành đặc thù.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Bộ GD&ĐT.',
    requirements: isSp
      ? [
          'Ngành Sư phạm miễn 100% học phí và hưởng trợ cấp 3,63 triệu/tháng theo NĐ 116 & NĐ 60/2025.',
          'Đáp ứng ngưỡng đảm bảo chất lượng đầu vào khối đào tạo giáo viên.',
        ]
      : ['Ngành cử nhân ngoài sư phạm đóng học phí theo quy định công lập, không thuộc diện hỗ trợ NĐ 116.'],
    needs: [
      method === 'aptitude-thpt'
        ? 'Dự thi môn năng khiếu theo tổ hợp xét tuyển của HPU2'
        : `Điểm thi THPT 2026 (${combos.join(', ')}) hoặc kỳ thi độc lập HPU2`,
    ],
  }),
);

// ===========================================================================
// 6) HAUI — Trường Đại học Công nghiệp Hà Nội (22 ngành)
// ===========================================================================
const HAUI_URL = 'https://tuyensinh.haui.edu.vn/';
const hauiSource = makeSource(HAUI_URL, 'Trường Đại học Công nghiệp Hà Nội — Cổng tuyển sinh');
const hauiTuition = makeTuition(25_000_000, HAUI_URL, 'Chương trình chuẩn tính theo tín chỉ (~770.000 đ/TC, ước tính 25–31 triệu/năm).', { maxValue: 31_000_000, approximate: true, year: '2025–2026' });

const hauiRows = [
  ['7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'X06', 'X07'], 22.00, 2026],
  ['7480101', 'Khoa học máy tính', 'it', ['A00', 'A01'], 23.72, 2025],
  ['7480103', 'Kỹ thuật phần mềm', 'it', ['A00', 'A01', 'X06', 'X07'], 20.85, 2026],
  ['7480202', 'An toàn thông tin', 'it', ['A00', 'A01'], 23.43, 2025],
  ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', ['A00', 'A01'], 23.72, 2025],
  ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', ['A00', 'A01'], 26.50, 2026],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'X06', 'X07'], 22.75, 2026],
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', ['A00', 'A01'], 25.14, 2026],
  ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', ['A00', 'A01'], 27.39, 2026],
  ['7510401', 'Công nghệ kỹ thuật hóa học', 'engineering', ['A00', 'B00', 'D07'], 22.25, 2026],
  ['7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A01', 'B00'], 21.50, 2026],
  ['7540204', 'Công nghệ dệt, may', 'engineering', ['A00', 'A01', 'D01'], 17.00, 2026],
  ['7210404', 'Thiết kế thời trang', 'media', ['C01', 'D01'], 21.60, 2026],
  ['7340301', 'Kế toán', 'business', ['A01', 'D01', 'X25'], 19.00, 2026],
  ['7340302', 'Kiểm toán', 'business', ['A01', 'D01', 'X25'], 17.75, 2026],
  ['7340201', 'Tài chính – Ngân hàng', 'business', ['A01', 'D01', 'X25'], 19.00, 2026],
  ['7340101', 'Quản trị kinh doanh', 'business', ['A01', 'D01', 'X25'], 19.00, 2026],
  ['7340115', 'Marketing', 'business', ['A01', 'D01', 'X25'], 22.50, 2025],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A01', 'D01', 'X25'], 23.48, 2026],
  ['7220201', 'Ngôn ngữ Anh', 'language', ['D01'], 20.50, 2026],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04'], 23.72, 2026],
  ['7220209', 'Ngôn ngữ Nhật', 'language', ['D01', 'D06'], 18.25, 2026],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', ['D01', 'DD2'], 21.00, 2026],
];

const hauiMajors = hauiRows.map(([code, name, field, combos, score, year], idx) =>
  createMajor({
    universityId: 'HAUI',
    idx: idx + 1,
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: { ...hauiTuition },
    source: hauiSource,
    combinationsSource: HAUI_URL,
    admissionScores: [
      makeScore({
        value: score,
        year,
        source: HAUI_URL,
        combinations: combos,
        note: `Điểm chuẩn THPT năm ${year} chương trình chuẩn tại ĐH Công nghiệp Hà Nội (mã DCN).`,
      }),
    ],
    durationNote: 'Chương trình đào tạo đại học chính quy chuẩn 4 năm tại ĐH Công nghiệp Hà Nội.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG Hà Nội (HSA), ĐGTD (TSA) và chứng chỉ quốc tế.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm cộng ưu tiên theo quy chế.',
    requirements: ['Áp dụng cho chương trình chuẩn (các chương trình tiếng Anh có mã riêng và học phí ~36–44 triệu/năm).'],
    needs: [`Điểm thi THPT ${year} theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 7) TLU — Trường Đại học Thủy lợi (16 ngành)
// ===========================================================================
const TLU_URL = 'https://ts.tlu.edu.vn/';
const tluSource = makeSource(TLU_URL, 'Trường Đại học Thủy lợi — Cổng tuyển sinh');
const tluTuition = makeTuition(17_000_000, TLU_URL, 'Học phí tính theo tín chỉ khối kỹ thuật – kinh tế hệ đại trà (~17–25 triệu/năm).', { maxValue: 25_000_000, approximate: true, year: '2025–2026' });

const tluRows = [
  ['TLA101', 'Kỹ thuật xây dựng công trình thủy', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 19.75, 2026],
  ['TLA102', 'Kỹ thuật tài nguyên nước', 'environment', 4.5, ['A00', 'A01', 'C01', 'D01'], 18.49, 2025],
  ['TLA104', 'Kỹ thuật xây dựng', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 20.76, 2026],
  ['TLA107', 'Kỹ thuật cấp thoát nước', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 18.00, 2025],
  ['TLA105', 'Kỹ thuật cơ khí', 'engineering', 4.5, ['A00', 'A01', 'C01'], 23.49, 2026],
  ['TLA123', 'Kỹ thuật ô tô', 'engineering', 4.5, ['A00', 'A01', 'C01'], 22.76, 2026],
  ['TLA120', 'Kỹ thuật cơ điện tử', 'engineering', 4.5, ['A00', 'A01', 'C01'], 23.33, 2025],
  ['TLA112', 'Kỹ thuật điện', 'engineering', 4.5, ['A00', 'A01', 'C01'], 22.00, 2025],
  ['TLA106', 'Công nghệ thông tin', 'it', 4, ['A00', 'A01', 'D01'], 23.01, 2026],
  ['TLA117', 'Kỹ thuật phần mềm', 'it', 4, ['A00', 'A01', 'D01'], 21.55, 2025],
  ['TLA126', 'Trí tuệ nhân tạo và khoa học dữ liệu', 'it', 4, ['A00', 'A01', 'D01'], 22.12, 2025],
  ['TLA401', 'Kinh tế', 'business', 4, ['A00', 'A01', 'D01'], 21.38, 2026],
  ['TLA402', 'Quản trị kinh doanh', 'business', 4, ['A00', 'A01', 'D01'], 21.29, 2026],
  ['TLA403', 'Kế toán', 'business', 4, ['A00', 'A01', 'D01'], 22.12, 2026],
  ['TLA407', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, ['A00', 'A01', 'D01'], 23.73, 2026],
  ['TLA301', 'Luật', 'law', 4, ['A00', 'A01', 'C00', 'D01'], 22.25, 2026],
];

const tluMajors = tluRows.map(([code, name, field, years, combos, score, year], idx) =>
  createMajor({
    universityId: 'TLU',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: { ...tluTuition },
    source: tluSource,
    combinationsSource: TLU_URL,
    admissionScores: [
      makeScore({
        value: score,
        year,
        source: TLU_URL,
        combinations: combos,
        note: `Điểm chuẩn THPT năm ${year} tại trụ sở chính Hà Nội (mã ${code}).`,
      }),
    ],
    durationNote: `Chương trình đào tạo ${years} năm tại ĐH Thủy lợi (trụ sở Hà Nội).`,
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, xét tuyển kết hợp và điểm Đánh giá tư duy (TSA) tại cơ sở Hà Nội.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: ['Điểm chuẩn áp dụng cho trụ sở chính Hà Nội (mã TLA), không gộp phân hiệu phía Nam (TLS).'],
    needs: [`Điểm thi THPT ${year} theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 8) VNUA — Học viện Nông nghiệp Việt Nam (17 ngành)
// ===========================================================================
const VNUA_URL = 'https://tuyensinh.vnua.edu.vn/';
const vnuaSource = makeSource(VNUA_URL, 'Học viện Nông nghiệp Việt Nam — Cổng tuyển sinh');
const vnuaTuition = makeTuition(15_000_000, VNUA_URL, 'Học phí đại trà ước tính ~15–20 triệu/năm tùy khối ngành và số tín chỉ đăng ký.', { maxValue: 20_000_000, approximate: true, year: '2025–2026' });

const vnuaRows = [
  ['7640101', 'Thú y', 'bio', 5, ['A00', 'A01', 'B00', 'D07'], 20.30],
  ['7620105', 'Chăn nuôi', 'bio', 4, ['A00', 'A01', 'B00', 'D01'], 16.00],
  ['7620109', 'Nông học', 'bio', 4, ['A00', 'A01', 'B00', 'D07'], 16.00],
  ['7620112', 'Bảo vệ thực vật', 'bio', 4, ['A00', 'A01', 'B00', 'D07'], 16.00],
  ['7420201', 'Công nghệ sinh học', 'bio', 4, ['A00', 'A01', 'B00', 'B08'], 19.00],
  ['7540101', 'Công nghệ thực phẩm', 'bio', 4, ['A00', 'A01', 'B00', 'D01'], 19.00],
  ['7620301', 'Nuôi trồng thủy sản', 'bio', 4, ['A00', 'A01', 'B00', 'D07'], 16.00],
  ['7850103', 'Quản lý đất đai', 'environment', 4, ['A00', 'A01', 'B00', 'D01'], 16.00],
  ['7440301', 'Khoa học môi trường', 'environment', 4, ['A00', 'A01', 'B00', 'B08'], 16.00],
  ['7520103', 'Kỹ thuật cơ khí', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 21.50],
  ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 20.30],
  ['7480201', 'Công nghệ thông tin', 'it', 4, ['A00', 'A01', 'B08', 'D01'], 17.00],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, ['A00', 'A01', 'D01'], 21.00],
  ['7620115', 'Kinh tế nông nghiệp', 'business', 4, ['A00', 'A01', 'D01'], 16.50],
  ['7340301', 'Kế toán', 'business', 4, ['A00', 'A01', 'D01'], 17.00],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, ['A00', 'A01', 'D01'], 17.00],
  ['7380101', 'Luật', 'law', 4, ['A00', 'A01', 'C00', 'D01'], 20.00],
];

const vnuaMajors = vnuaRows.map(([code, name, field, years, combos, score2026], idx) =>
  createMajor({
    universityId: 'VNUA',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: { ...vnuaTuition },
    source: vnuaSource,
    combinationsSource: VNUA_URL,
    admissionScores: [
      makeScore({
        value: score2026,
        year: 2026,
        source: VNUA_URL,
        combinations: combos,
        note: 'Điểm chuẩn THPT năm 2026 tại Học viện Nông nghiệp Việt Nam (mã HVN).',
      }),
    ],
    durationNote: `Chương trình đào tạo ${years} năm tại Học viện Nông nghiệp Việt Nam (Gia Lâm, Hà Nội).`,
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, xét học bạ THPT và xét kết hợp chứng chỉ quốc tế / kỳ thi Khởi nghiệp sáng tạo VNUA.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm cộng ưu tiên theo quy chế.',
    requirements: ['Ngành Thú y (5 năm) và khối Kỹ thuật (4,5 năm) có lộ trình đào tạo kỹ sư/bác sĩ thú y riêng.'],
    needs: [`Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 9) HAU — Trường Đại học Kiến trúc Hà Nội (13 ngành)
// ===========================================================================
const HAU_URL = 'https://www.hau.edu.vn/';
const hauSource = makeSource(HAU_URL, 'Trường Đại học Kiến trúc Hà Nội — Thông tin tuyển sinh');

const hauRows = [
  ['7580101', 'Kiến trúc', 'engineering', 5, ['V00', 'V01', 'V02'], 28.27, 40, 'aptitude-thpt', 17_500_000],
  ['7580105', 'Quy hoạch vùng và đô thị', 'engineering', 5, ['V00', 'V01', 'V02'], 25.92, 40, 'aptitude-thpt', 17_500_000],
  ['7580102', 'Kiến trúc cảnh quan', 'engineering', 5, ['V00', 'V01', 'V02'], 25.92, 40, 'aptitude-thpt', 17_500_000],
  ['7580108', 'Thiết kế nội thất', 'media', 4.5, ['H00', 'H02'], 22.75, 30, 'aptitude-thpt', 17_500_000],
  ['7210403', 'Thiết kế đồ họa', 'media', 4.5, ['H00', 'H02'], 23.47, 30, 'aptitude-thpt', 16_000_000],
  ['7210404', 'Thiết kế thời trang', 'media', 4.5, ['H00', 'H02'], 22.50, 30, 'aptitude-thpt', 16_000_000],
  ['7210105', 'Điêu khắc', 'media', 5, ['H00', 'H02'], 22.50, 30, 'aptitude-thpt', 16_000_000],
  ['7480201_1', 'Công nghệ đa phương tiện', 'media', 4, ['A00', 'C01', 'D01'], 21.35, 30, 'thpt', 17_500_000],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', 4.5, ['A00', 'C01', 'D01'], 20.85, 30, 'thpt', 17_500_000],
  ['7580301', 'Kinh tế xây dựng', 'business', 4, ['A00', 'C01', 'D01'], 21.00, 30, 'thpt', 17_500_000],
  ['7580302', 'Quản lý xây dựng', 'business', 4, ['A00', 'C01', 'D01'], 19.00, 30, 'thpt', 17_500_000],
  ['7580210', 'Kỹ thuật hạ tầng đô thị', 'engineering', 4.5, ['A00', 'C01', 'D01'], 18.50, 30, 'thpt', 17_500_000],
  ['7480201', 'Công nghệ thông tin', 'it', 4, ['A00', 'A01', 'D01'], 18.50, 30, 'thpt', 17_500_000],
];

const hauMajors = hauRows.map(([code, name, field, years, combos, score2026, scale, method, fee], idx) =>
  createMajor({
    universityId: 'HAU',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: makeTuition(fee, HAU_URL, 'Học phí chương trình đại trà tại ĐH Kiến trúc Hà Nội (~15,2–18,5 triệu/năm).', { maxValue: 18_500_000, approximate: true, year: '2025–2026' }),
    source: hauSource,
    combinationsSource: HAU_URL,
    admissionScores: [
      makeScore({
        method,
        value: score2026,
        scale,
        year: 2026,
        source: HAU_URL,
        combinations: combos,
        note: scale === 40
          ? 'Điểm chuẩn 2026 thang 40 (tổ hợp V00/V01/V02, môn Vẽ mỹ thuật nhân hệ số 2).'
          : method === 'aptitude-thpt'
            ? 'Điểm chuẩn 2026 thang 30 kết hợp thi năng khiếu (Hình họa mỹ thuật & Bố cục trang trí màu — tổ hợp H00/H02).'
            : 'Điểm chuẩn THPT 2026 thang 30 tại ĐH Kiến trúc Hà Nội.',
      }),
    ],
    durationNote: `Chương trình chính quy ${years} năm tại ĐH Kiến trúc Hà Nội.`,
    criteriaSummary: method === 'aptitude-thpt'
      ? `Xét tuyển kết hợp điểm văn hóa THPT với thi năng khiếu mỹ thuật (${combos.join(', ')}) do HAU tổ chức.`
      : 'Xét tuyển điểm thi tốt nghiệp THPT 2026 và học bạ THPT cho khối kỹ thuật – công nghệ – kinh tế xây dựng.',
    criteriaFormula: scale === 40
      ? 'ĐXT /40 = Toán + Lý/Văn/Anh + Vẽ mỹ thuật × 2 + Điểm ưu tiên quy đổi.'
      : 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc Ngữ văn + Hình họa + Bố cục màu) + Điểm ưu tiên.',
    requirements: method === 'aptitude-thpt'
      ? ['Bắt buộc dự thi môn Năng khiếu (Vẽ mỹ thuật hoặc Hình họa + Bố cục trang trí màu) theo lịch thi của HAU.']
      : ['Áp dụng cho chương trình đại trà tại Hà Đông, Hà Nội.'],
    needs: [
      method === 'aptitude-thpt'
        ? `Dự thi năng khiếu tại HAU (${combos.join(', ')}) và điểm thi THPT`
        : `Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`,
    ],
  }),
);

// ===========================================================================
// 10) HUMG — Trường Đại học Mỏ – Địa chất (13 ngành)
// ===========================================================================
const HUMG_URL = 'https://dkxt.humg.edu.vn/';
const humgSource = makeSource(HUMG_URL, 'Trường Đại học Mỏ – Địa chất — Cổng tuyển sinh');
const humgTuition = makeTuition(13_000_000, HUMG_URL, 'Học phí thu theo tín chỉ (~350.000–630.000 đ/TC, ước tính ~13–21 triệu/năm tùy khối ngành).', { maxValue: 21_000_000, approximate: true, year: '2025–2026' });

const humgRows = [
  ['7520604', 'Kỹ thuật dầu khí', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D07'], 20.50, 2026],
  ['7520501', 'Kỹ thuật địa chất', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 16.50, 2026],
  ['7520503', 'Kỹ thuật trắc địa – bản đồ', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 17.00, 2026],
  ['7520601', 'Kỹ thuật mỏ', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 19.00, 2026],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', 4.5, ['A00', 'A01', 'C01', 'D01'], 17.00, 2026],
  ['7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 4.5, ['A00', 'A01', 'D07'], 24.75, 2026],
  ['7520114', 'Kỹ thuật cơ điện tử', 'engineering', 4.5, ['A00', 'A01', 'C01'], 23.50, 2025],
  ['7480201', 'Công nghệ thông tin', 'it', 4, ['A00', 'A01', 'D01', 'D07'], 21.00, 2026],
  ['7460108', 'Khoa học dữ liệu', 'it', 4, ['A01', 'D01', 'D07', 'B08'], 20.50, 2026],
  ['7850101', 'Quản lý tài nguyên và môi trường', 'environment', 4, ['A00', 'B00', 'C04', 'D01'], 19.50, 2026],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, ['A00', 'A01', 'C01', 'D01'], 22.60, 2026],
  ['7340301', 'Kế toán', 'business', 4, ['A00', 'A01', 'C01', 'D01'], 23.25, 2026],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 4, ['A00', 'A01', 'C01', 'D01'], 23.15, 2026],
];

const humgMajors = humgRows.map(([code, name, field, years, combos, score, year], idx) =>
  createMajor({
    universityId: 'HUMG',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: { ...humgTuition },
    source: humgSource,
    combinationsSource: HUMG_URL,
    admissionScores: [
      makeScore({
        value: score,
        year,
        source: HUMG_URL,
        combinations: combos,
        note: `Điểm chuẩn THPT năm ${year} tại ĐH Mỏ – Địa chất (mã MDA).`,
      }),
    ],
    durationNote: `Chương trình chính quy ${years} năm tại ĐH Mỏ – Địa chất (Hà Nội).`,
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG Hà Nội (HSA) và ĐGTD Bách khoa Hà Nội (TSA).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm cộng ưu tiên.',
    requirements: ['Đạt ngưỡng ĐBCL đầu vào theo thông báo của HUMG.'],
    needs: [`Điểm thi THPT ${year} theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 11) EPU — Trường Đại học Điện lực (14 ngành)
// ===========================================================================
const EPU_URL = 'https://epu.edu.vn/';
const epuSource = makeSource(EPU_URL, 'Trường Đại học Điện lực — Thông tin tuyển sinh và điểm chuẩn 2026');
const epuTuition = makeTuition(18_000_000, EPU_URL, 'Học phí hệ đại trà dao động khoảng 18–21 triệu/năm tùy khối ngành và số tín chỉ đăng ký.', { maxValue: 21_000_000, approximate: true, year: '2025–2026' });

const epuRows = [
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4.5, ['A00', 'A01', 'D07'], 24.15],
  ['7510403', 'Công nghệ kỹ thuật năng lượng', 'engineering', 4.5, ['A00', 'A01', 'D07'], 20.50],
  ['7510401', 'Công nghệ kỹ thuật nhiệt', 'engineering', 4.5, ['A00', 'A01', 'D07'], 20.25],
  ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4.5, ['A00', 'A01', 'D07'], 24.60],
  ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4.5, ['A00', 'A01', 'D07'], 23.50],
  ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 4.5, ['A00', 'A01', 'D07'], 24.25],
  ['7480201', 'Công nghệ thông tin', 'it', 4, ['A00', 'A01', 'D01', 'D07'], 21.35],
  ['7510102', 'Công nghệ kỹ thuật công trình xây dựng', 'engineering', 4.5, ['A00', 'A01', 'D01'], 21.25],
  ['7510407', 'Quản lý năng lượng', 'business', 4, ['A00', 'A01', 'D01', 'D07'], 18.50],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 21.25],
  ['7340115', 'Marketing', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 22.00],
  ['7340301', 'Kế toán', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 21.50],
  ['7340302', 'Kiểm toán', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 21.00],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 21.25],
  ['7380107', 'Luật kinh tế', 'law', 4, ['A01', 'D01', 'D09', 'D10'], 20.50],
  ['7340122', 'Thương mại điện tử', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 22.75],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, ['A01', 'D01', 'D09', 'D10'], 23.25],
];

const epuMajors = epuRows.map(([code, name, field, years, combos, score2026], idx) =>
  createMajor({
    universityId: 'EPU',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: { ...epuTuition },
    source: epuSource,
    combinationsSource: EPU_URL,
    admissionScores: [
      makeScore({
        value: score2026,
        year: 2026,
        source: EPU_URL,
        combinations: combos,
        note: 'Điểm chuẩn THPT năm 2026 chính thức tại ĐH Điện lực (mã DDL).',
      }),
    ],
    durationNote: `Chương trình chính quy ${years} năm tại ĐH Điện lực (Hà Nội).`,
    criteriaSummary: 'Xét điểm thi tốt nghiệp THPT 2026, học bạ THPT và xét kết hợp chứng chỉ tiếng Anh / ĐGNL theo đề án EPU.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm cộng ưu tiên theo quy chế.',
    requirements: ['Đạt ngưỡng đảm bảo chất lượng đầu vào năm 2026 của ĐH Điện lực.'],
    needs: [`Điểm thi THPT 2026 theo tổ hợp ${combos.join(', ')}`],
  }),
);

// ===========================================================================
// 12) VNAM — Học viện Âm nhạc Quốc gia Việt Nam (7 ngành, thi năng khiếu)
// ===========================================================================
const VNAM_URL = 'https://vnam.edu.vn/';
const vnamSource = makeSource(VNAM_URL, 'Học viện Âm nhạc Quốc gia Việt Nam — Đề án tuyển sinh và biểu phí');

const vnamRows = [
  ['7210205', 'Thanh nhạc', 17_100_000, 'Bao gồm Nhạc lý – Xướng âm và chuyên ngành Thanh nhạc.'],
  ['7210208', 'Piano', 17_100_000, 'Yêu cầu thi năng khiếu Piano cổ điển và Kiến thức âm nhạc tổng hợp.'],
  ['7210207', 'Biểu diễn nhạc cụ phương Tây', 17_100_000, 'Bao gồm Dây (Violin, Cello...), Kèn, Gõ giao hưởng, Guitar, Organ/Accordion.'],
  ['7210210', 'Biểu diễn nhạc cụ truyền thống', 17_100_000, 'Ngành nghệ thuật truyền thống: giảm 70% học phí theo Nghị định 238/2025/NĐ-CP (Điều 16).'],
  ['7210203', 'Sáng tác âm nhạc', 16_100_000, 'Thi chuyên ngành Sáng tác, Nhạc lý – Xướng âm và kiểm tra Piano phổ thông.'],
  ['7210204', 'Chỉ huy âm nhạc', 16_100_000, 'Thi năng khiếu Chỉ huy (dàn nhạc/hợp xướng), Kiến thức âm nhạc và Piano phổ thông.'],
  ['7210201', 'Âm nhạc học', 17_100_000, 'Thi chuyên ngành Âm nhạc học, Kiến thức âm nhạc tổng hợp và Piano phổ thông.'],
];

const vnamMajors = vnamRows.map(([code, name, fee, extraNote], idx) =>
  createMajor({
    universityId: 'VNAM',
    idx: idx + 1,
    code,
    name,
    field: 'media',
    years: 4,
    combos: ['N00'],
    tuition: makeTuition(
      fee,
      VNAM_URL,
      name === 'Biểu diễn nhạc cụ truyền thống'
        ? `Học phí gốc ~${(fee / 1_000_000).toFixed(1)} triệu/năm; thuộc nhóm nghệ thuật truyền thống được GIẢM 70% học phí theo NĐ 238/2025/NĐ-CP (Điều 16).`
        : `Học phí hệ đại học chính quy theo biểu phí VNAM (~${(fee / 1_000_000).toFixed(1)} triệu/năm hoặc 460–518 nghìn/TC); nhóm nghệ thuật đặc thù áp dụng chính sách giảm 70% theo NĐ 238/2025 (Điều 16) tùy chuyên ngành.`,
      { approximate: true, year: '2025–2026' },
    ),
    source: vnamSource,
    combinationsSource: VNAM_URL,
    admissionScores: [],
    program: 'Thi tuyển năng khiếu âm nhạc kết hợp xét Ngữ văn · xem đề án VNAM',
    durationNote: `Chương trình đại học chính quy ngành ${name} tại Học viện Âm nhạc Quốc gia Việt Nam (4 năm).`,
    criteriaSummary: 'Không sử dụng điểm 3 môn thi THPT độc lập; xét tuyển dựa trên kết quả thi tuyển các môn Năng khiếu âm nhạc do VNAM tổ chức kết hợp điểm môn Ngữ văn.',
    criteriaFormula: 'ĐXT = Điểm thi môn Năng khiếu chuyên ngành (nhân hệ số theo quy chế VNAM) + Kiến thức âm nhạc tổng hợp + Ngữ văn đạt ngưỡng.',
    requirements: [
      'Thí sinh dự thi trực tiếp các phần thi năng khiếu chuyên môn âm nhạc do Học viện Âm nhạc Quốc gia Việt Nam tổ chức.',
      'Đạt ngưỡng môn Ngữ văn (từ điểm thi tốt nghiệp THPT hoặc học bạ THPT theo quy chế từng năm).',
      extraNote,
    ],
    needs: ['Hồ sơ thi năng khiếu âm nhạc tại VNAM và kết quả môn Ngữ văn THPT'],
  }),
);

// ===========================================================================
// 13) HVKTQS — Học viện Kỹ thuật Quân sự (7 chuyên ngành quân sự mã 7860220)
// ===========================================================================
const HVKTQS_URL = 'https://mta.edu.vn/';
const hvktqsSource = makeSource(HVKTQS_URL, 'Học viện Kỹ thuật Quân sự — Cổng thông tin tuyển sinh');
const hvktqsTuition = makeTuition(0, HVKTQS_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP.');

const hvktqsRows = [
  ['7860220-CNTT', 'Công nghệ thông tin', 'it'],
  ['7860220-ATTT', 'An toàn thông tin', 'it'],
  ['7860220-DTVT', 'Kỹ thuật điện tử – viễn thông', 'engineering'],
  ['7860220-DKTDH', 'Kỹ thuật điều khiển và tự động hóa', 'engineering'],
  ['7860220-CK', 'Kỹ thuật cơ khí', 'engineering'],
  ['7860220-CDT', 'Kỹ thuật cơ điện tử', 'engineering'],
  ['7860220-XD', 'Kỹ thuật xây dựng', 'engineering'],
];

const hvktqsMajors = hvktqsRows.map(([code, name, field], idx) =>
  createMajor({
    universityId: 'HVKTQS',
    idx: idx + 1,
    code,
    name,
    field,
    years: 5,
    combos: ['A00', 'A01', 'X06'],
    tuition: { ...hvktqsTuition },
    source: hvktqsSource,
    combinationsSource: HVKTQS_URL,
    program: 'Hệ Kỹ sư quân sự (tuyển chung mã 7860220 · phân chuyên ngành sau trúng tuyển)',
    admissionScores: [
      makeScore({
        value: 27.61,
        year: 2026,
        source: HVKTQS_URL,
        combinations: ['A00', 'A01', 'X06'],
        note: 'Điểm chuẩn THPT 2026 chung cho mã ngành 7860220 (Chỉ huy, quản lý kỹ thuật — đối tượng Nam miền Bắc: 27,61; tham khảo 2025: 27,75). Thí sinh nữ và miền Nam áp dụng mức chuẩn riêng.',
      }),
    ],
    durationNote: 'Chương trình đào tạo Kỹ sư quân sự 5 năm tại Học viện Kỹ thuật Quân sự.',
    criteriaSummary: 'Tuyển sinh hệ quân sự theo mã nhóm ngành 7860220 (Chỉ huy, quản lý kỹ thuật); bắt buộc qua sơ tuyển quân sự địa phương và đăng ký NV1.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/X06) + Điểm ưu tiên theo quy định Ban Tuyển sinh Quân sự Bộ Quốc phòng.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển sức khỏe, lý lịch chính trị tại Ban CHQS quận/huyện và đặt nguyện vọng 1 (NV1) vào HVKTQS.',
      'Điểm chuẩn phân biệt theo giới tính (Nam/Nữ) và khu vực (Miền Bắc/Miền Nam); mức 27,61 áp dụng cho Nam miền Bắc năm 2026.',
      'Miễn 100% học phí hệ quân sự và hưởng chế độ học viên quân đội theo NĐ 238/2025.',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT 2026 (A00/A01/X06)'],
  }),
);

// ===========================================================================
// 14) HVQY — Học viện Quân y (3 ngành hệ quân sự)
// ===========================================================================
const HVQY_URL = 'https://tuyensinh.hocvienquany.vn/';
const hvqySource = makeSource(HVQY_URL, 'Học viện Quân y — Cổng thông tin tuyển sinh');
const hvqyTuition = makeTuition(0, HVQY_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP.');

const hvqyRows = [
  ['7720101', 'Y khoa', 6, ['A00', 'B00'], 28.39, 2026, 'Điểm chuẩn THPT 2026 đối tượng Nam miền Bắc: 28,39 (tham khảo 2025: 27,94).'],
  ['7720201', 'Dược học', 5, ['A00', 'B00'], 25.41, 2025, 'Điểm chuẩn THPT 2025 đối tượng Nam miền Bắc: 25,41; chỉ tiêu tuyển sinh từng năm phụ thuộc kế hoạch Bộ Quốc phòng.'],
  ['7720110', 'Y học dự phòng', 6, ['A00', 'B00'], null, null, 'Chỉ tiêu hệ quân sự phân bổ theo kế hoạch đào tạo từng năm của Bộ Quốc phòng.'],
];

const hvqyMajors = hvqyRows.map(([code, name, years, combos, score, year, scoreNote], idx) =>
  createMajor({
    universityId: 'HVQY',
    idx: idx + 1,
    code,
    name,
    field: 'health',
    years,
    combos,
    tuition: { ...hvqyTuition },
    source: hvqySource,
    combinationsSource: HVQY_URL,
    program: 'Hệ Quân y · đào tạo sĩ quan quân đội',
    admissionScores: score !== null
      ? [
          makeScore({
            value: score,
            year,
            source: HVQY_URL,
            combinations: combos,
            note: scoreNote,
          }),
        ]
      : [],
    durationNote: `Chương trình đào tạo sĩ quan quân y ${years} năm tại Học viện Quân y.`,
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00/B00) cho thí sinh đạt sơ tuyển quân sự Bộ Quốc phòng và đặt NV1.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00 hoặc B00) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc qua sơ tuyển sức khỏe, chính trị tại Ban CHQS địa phương và đăng ký NV1.',
      'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP.',
      ...(score === null ? [scoreNote] : []),
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Quốc phòng và điểm thi THPT (A00/B00)'],
  }),
);

// ===========================================================================
// 15) PPA — Học viện Cảnh sát nhân dân (2 ngành chính, bài thi BCA CA1–CA4)
// ===========================================================================
const PPA_URL = 'https://tuyensinh.hvcsnd.edu.vn/';
const ppaSource = makeSource(PPA_URL, 'Học viện Cảnh sát nhân dân — Cổng tuyển sinh');
const ppaTuition = makeTuition(0, PPA_URL, 'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).');

const ppaRows = [
  ['7860100', 'Nghiệp vụ Cảnh sát', 23.71, 'Nhóm ngành chung Nghiệp vụ Cảnh sát tại Học viện CSND; điểm chuẩn 2025 vùng 2 (Đồng bằng Bắc Bộ): Nam 23,71 / Nữ 26,01.'],
  ['7860104', 'Điều tra hình sự', 23.71, 'Chuyên ngành thuộc nhóm Nghiệp vụ Cảnh sát (7860100/7860104); điểm chuẩn xét chung theo vùng tuyển sinh & giới tính (Vùng 2 Nam 23,71 / Nữ 26,01).'],
];

const ppaMajors = ppaRows.map(([code, name, score, note], idx) =>
  createMajor({
    universityId: 'PPA',
    idx: idx + 1,
    code,
    name,
    field: 'law',
    years: 4,
    combos: ['CA1', 'CA2', 'CA3', 'CA4', 'A00', 'A01', 'C03', 'D01'],
    tuition: { ...ppaTuition },
    source: ppaSource,
    combinationsSource: PPA_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: score,
        scale: 30,
        year: 2025,
        source: PPA_URL,
        combinations: ['CA1', 'CA2', 'CA3', 'CA4'],
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan cảnh sát 4 năm tại Học viện Cảnh sát nhân dân.',
    criteriaSummary: 'Xét tuyển kết hợp 40% điểm thi THPT (quy đổi thang 30) + 60% điểm bài thi đánh giá Bộ Công an (mã CA1–CA4, thang 100 quy về 30).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển tại Công an cấp địa phương (sức khỏe, thể lực, chính trị) và đặt NV1.',
      'Tham dự kỳ thi đánh giá của Bộ Công an với một trong các mã bài thi CA1, CA2, CA3, CA4.',
      'Miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Công an địa phương, điểm thi THPT và điểm bài thi đánh giá Bộ Công an (CA1–CA4)'],
  }),
);

// ===========================================================================
// 16) PSA — Học viện An ninh nhân dân (3 ngành chính, bài thi BCA CA1–CA4)
// ===========================================================================
const PSA_URL = 'https://hvannd.edu.vn/';
const psaSource = makeSource(PSA_URL, 'Học viện An ninh nhân dân — Cổng thông tin tuyển sinh');
const psaTuition = makeTuition(0, PSA_URL, 'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).');

const psaRows = [
  ['7860100', 'Nghiệp vụ An ninh', 'law', 4, ['CA1', 'CA2', 'CA3', 'CA4', 'A00', 'A01', 'C03', 'D01'], 21.23, 'Điểm chuẩn kết hợp THPT + BCA năm 2026: Nam 21,23 / Nữ 24,30.'],
  ['7860114', 'An ninh mạng và phòng chống tội phạm sử dụng công nghệ cao', 'it', 4, ['CA1', 'CA2', 'A00', 'A01', 'X26'], 19.01, 'Điểm chuẩn kết hợp THPT + BCA năm 2026 phía Bắc: Nam 19,01 / Nữ 24,07.'],
  ['7720101', 'Y khoa (gửi đào tạo)', 'health', 6, ['CA2', 'CA3', 'B00'], null, 'Chỉ tiêu tuyển sinh gửi đào tạo ngành Y khoa tại Học viện Quân y theo kế hoạch từng năm của Bộ Công an.'],
];

const psaMajors = psaRows.map(([code, name, field, years, combos, score, note], idx) =>
  createMajor({
    universityId: 'PSA',
    idx: idx + 1,
    code,
    name,
    field,
    years,
    combos,
    tuition: { ...psaTuition },
    source: psaSource,
    combinationsSource: PSA_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA',
    admissionScores: score !== null
      ? [
          makeScore({
            method: 'combined',
            value: score,
            scale: 30,
            year: 2026,
            source: PSA_URL,
            combinations: combos.filter((c) => c.startsWith('CA')),
            note,
          }),
        ]
      : [],
    durationNote: `Chương trình đào tạo ${years} năm thuộc Học viện An ninh nhân dân.`,
    criteriaSummary: 'Xét tuyển kết hợp điểm thi THPT và bài thi đánh giá của Bộ Công an (CA1–CA4); bắt buộc sơ tuyển Công an địa phương.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển của Bộ Công an tại địa phương và đăng ký NV1.',
      'Dự thi bài thi đánh giá Bộ Công an (CA1–CA4) phù hợp với ngành đăng ký.',
      'Miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15).',
      ...(score === null ? [note] : []),
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Công an, điểm thi THPT và bài thi đánh giá BCA (CA1–CA4)'],
  }),
);

// ---------------------------------------------------------------------------
// Export all 188 majors
// ---------------------------------------------------------------------------
export const northHealthEduEngMajors = [
  ...hmuMajors,
  ...hupMajors,
  ...huphMajors,
  ...hnueMajors,
  ...hpu2Majors,
  ...hauiMajors,
  ...tluMajors,
  ...vnuaMajors,
  ...hauMajors,
  ...humgMajors,
  ...epuMajors,
  ...vnamMajors,
  ...hvktqsMajors,
  ...hvqyMajors,
  ...ppaMajors,
  ...psaMajors,
];
