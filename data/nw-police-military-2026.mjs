import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'hcm-south',
  'hanoi-hadong',
  'hanoi-hoalac',
  'hanoi-longbien',
  'hanoi-caugiay',
  'dongnai',
  'khanhhoa',
]);

// ---------------------------------------------------------------------------
// Shared builders (aligned with north-health-edu-eng-2026.mjs)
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

function buildDuration(id, universityId, code, years, source, note, educationLevel = 'university') {
  return {
    years,
    programId: id,
    universityId,
    source,
    checkedAt,
    label: `${years.toLocaleString('vi-VN')} năm`,
    note,
    quote: `Thời gian đào tạo chuẩn: ${years.toLocaleString('vi-VN')} năm.`,
    educationLevel,
    code,
  };
}

function makeSource(url, title, kind = 'official') {
  return { url, title, kind, checkedAt };
}

function makeTuition(
  value,
  source,
  note,
  { maxValue = null, period = 'năm học', year = '2026–2027', approximate = false } = {},
) {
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

function buildUniversity([
  id,
  name,
  code,
  province,
  region,
  website,
  description,
  coverage,
  sourceTitle,
]) {
  return {
    id,
    name,
    code,
    province,
    website,
    description,
    coverage,
    source: makeSource(website, sourceTitle),
    system: 'Công an & Quân đội',
    institutionType: 'public',
    region,
  };
}

// ---------------------------------------------------------------------------
// 1. 13 Police & Military Universities/Academies (North – Central – South)
// ---------------------------------------------------------------------------
const UNIVERSITY_ROWS = [
  // Khối Công an nhân dân (3 trường)
  [
    'CSND',
    'Trường Đại học Cảnh sát nhân dân',
    'CSS',
    'TP. Hồ Chí Minh',
    'Miền Nam',
    'https://dhcsnd.edu.vn/',
    'Đào tạo sĩ quan cảnh sát nhân dân, điều tra hình sự và bảo đảm trật tự an toàn xã hội khu vực phía Nam (từ Đà Nẵng trở vào).',
    '2 ngành/nhóm ngành trọng tâm xét kết hợp THPT và bài thi đánh giá Bộ Công an (CA1–CA4); miễn 100% học phí theo NĐ 238/2025 Đ.15.',
    'Trường Đại học Cảnh sát nhân dân — Cổng thông tin chính thức',
  ],
  [
    'PCCC',
    'Trường Đại học Phòng cháy Chữa cháy',
    'PCH',
    'Hà Nội',
    'Miền Bắc',
    'https://daihocpccc.edu.vn/',
    'Đào tạo sĩ quan và kỹ sư phòng cháy chữa cháy, cứu nạn cứu hộ trực thuộc Bộ Công an (cơ sở đào tạo hệ Công an và hệ dân sự).',
    '2 chương trình (hệ Công an miễn 100% HP theo NĐ 238 Đ.15; hệ dân sự mã DS7860113 đóng học phí công lập ~18,5–20,9 triệu/năm).',
    'Trường Đại học Phòng cháy Chữa cháy — Cổng thông tin chính thức',
  ],
  [
    'HCA',
    'Học viện Chính trị Công an nhân dân',
    'HCA',
    'Hà Nội',
    'Miền Bắc',
    'https://hvctcand.bocongan.gov.vn/',
    'Đào tạo sĩ quan công tác đảng, công tác chính trị, xây dựng lực lượng Công an nhân dân trình độ đại học và sau đại học.',
    'Ngành Xây dựng Đảng và chính quyền nhà nước (7310202) tuyển sinh toàn quốc (phía Bắc – phía Nam); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Học viện Chính trị Công an nhân dân — Cổng thông tin chính thức',
  ],
  // Khối Quân đội nhân dân (10 trường)
  [
    'HVBP',
    'Học viện Biên phòng',
    'BPH',
    'Hà Nội',
    'Miền Bắc',
    'https://www.hvbp.edu.vn/',
    'Đào tạo sĩ quan chỉ huy biên phòng và cử nhân luật phục vụ quản lý, bảo vệ chủ quyền an ninh biên giới quốc gia.',
    '2 ngành hệ đại học quân sự (Biên phòng, Luật) xét tuyển theo điểm thi THPT và sơ tuyển Bộ Quốc phòng; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Học viện Biên phòng — Cổng thông tin chính thức',
  ],
  [
    'HVPKKQ',
    'Học viện Phòng không – Không quân',
    'PKH',
    'Hà Nội',
    'Miền Bắc',
    'https://hocvienpkkq.com/',
    'Đào tạo sĩ quan chỉ huy tham mưu phòng không, không quân, tác chiến điện tử và kỹ sư kỹ thuật hàng không quân sự.',
    '2 ngành hệ đại học quân sự (Chỉ huy tham mưu PK-KQ & Tác chiến điện tử; Kỹ thuật hàng không); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Học viện Phòng không – Không quân — Cổng thông tin chính thức',
  ],
  [
    'HVHC',
    'Học viện Hậu cần',
    'HEH',
    'Hà Nội',
    'Miền Bắc',
    'https://hocvienhaucan.edu.vn/',
    'Đào tạo sĩ quan hậu cần, tài chính quân sự và quản lý vật tư – doanh trại phục vụ toàn quân.',
    '2 hướng ngành trọng tâm hệ quân sự (Hậu cần quân sự và chuyên ngành Tài chính – Ngân hàng quân sự thuộc mã 7860218); miễn 100% học phí NĐ 238/2025.',
    'Học viện Hậu cần — Cổng thông tin chính thức',
  ],
  [
    'HVKHQS',
    'Học viện Khoa học Quân sự',
    'NQH',
    'Hà Nội',
    'Miền Bắc',
    'https://hvkhqs.edu.vn/',
    'Đào tạo sĩ quan trinh sát kỹ thuật, ngoại ngữ quân sự (Anh, Nga, Trung Quốc) và quan hệ quốc tế về quốc phòng.',
    '5 ngành hệ quân sự chính quy năm 2026 tại Hà Nội; miễn 100% học phí hệ quân sự theo NĐ 238/2025 Đ.15.',
    'Học viện Khoa học Quân sự — Cổng thông tin chính thức',
  ],
  [
    'HVCTQS',
    'Học viện Chính trị',
    'LCH',
    'Hà Nội',
    'Miền Bắc',
    'https://daihocchinhtri.edu.vn/',
    'Đào tạo sĩ quan chính trị, giảng viên khoa học xã hội nhân văn và cán bộ công tác đảng, công tác chính trị trong Quân đội nhân dân Việt Nam.',
    'Ngành Xây dựng Đảng và chính quyền nhà nước (mã tuyển sinh LCH – Trường Sĩ quan Chính trị); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Học viện Chính trị / Trường Sĩ quan Chính trị — Cổng thông tin chính thức',
  ],
  [
    'SQLQ1',
    'Trường Sĩ quan Lục quân 1',
    'LAH',
    'Hà Nội',
    'Miền Bắc',
    'https://www.sqlq1.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu lục quân cấp phân đội khu vực phía Bắc (Đại học Trần Quốc Tuấn) tại Sơn Tây, Hà Nội.',
    'Ngành Chỉ huy tham mưu Lục quân (7860201) tuyển Nam từ Hà Tĩnh trở ra Bắc; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Lục quân 1 — Cổng thông tin chính thức',
  ],
  [
    'SQLQ2',
    'Trường Sĩ quan Lục quân 2 (ĐH Nguyễn Huệ)',
    'LBH',
    'Đồng Nai',
    'Miền Nam',
    'https://daihocnguyenhue.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu lục quân cấp phân đội khu vực phía Nam (Trường Đại học Nguyễn Huệ) tại Biên Hòa, Đồng Nai.',
    'Ngành Chỉ huy tham mưu Lục quân (7860201) tuyển Nam các quân khu phía Nam (từ Quảng Trị trở vào); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Lục quân 2 (Đại học Nguyễn Huệ) — Cổng thông tin chính thức',
  ],
  [
    'HVHQ',
    'Học viện Hải quân',
    'HQH',
    'Khánh Hòa',
    'Miền Trung',
    'https://hocvienhaiquan.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu tàu mặt nước, tàu ngầm và các lực lượng Hải quân nhân dân Việt Nam tại Nha Trang.',
    'Ngành Chỉ huy tham mưu Hải quân (7860202) tuyển thí sinh Nam toàn quốc (phía Bắc – phía Nam); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Học viện Hải quân — Cổng thông tin chính thức',
  ],
  [
    'SQTT',
    'Trường Sĩ quan Thông tin',
    'TTH',
    'Khánh Hòa',
    'Miền Trung',
    'https://tcu.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu thông tin liên lạc và tác chiến không gian mạng (Trường Đại học Thông tin Liên lạc) tại Nha Trang.',
    'Ngành Chỉ huy tham mưu Thông tin (7860219) tuyển Nam hai miền Bắc – Nam; miễn 100% học phí hệ quân sự theo NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Thông tin — Cổng thông tin chính thức',
  ],
  [
    'SQKQ',
    'Trường Sĩ quan Không quân',
    'KGH',
    'Khánh Hòa',
    'Miền Trung',
    'https://tsqkq.edu.vn/',
    'Đào tạo phi công quân sự, sĩ quan điều khiển UAV và nhân viên kỹ thuật hàng không phục vụ Quân chủng Phòng không – Không quân.',
    '2 ngành hệ quân sự (Phi công quân sự bậc đại học và Kỹ thuật hàng không bậc cao đẳng/đại học quân sự); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Không quân — Cổng thông tin chính thức',
  ],
];

export const nwPoliceMilitaryUniversities = UNIVERSITY_ROWS.map(buildUniversity);

// ---------------------------------------------------------------------------
// 2. Tuition Ranges & GPS Locations (all 13 universities)
// ---------------------------------------------------------------------------
export const nwPoliceMilitaryTuitionRanges = {
  CSND: { min: 0, max: 0, label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)', source: 'https://dhcsnd.edu.vn/' },
  PCCC: {
    min: 0,
    max: 20.9,
    label: 'Miễn 100% HP hệ Công an (NĐ 238 Đ.15) · ~18,5–20,9 triệu/năm hệ dân sự',
    source: 'https://daihocpccc.edu.vn/',
  },
  HCA: { min: 0, max: 0, label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)', source: 'https://hvctcand.bocongan.gov.vn/' },
  HVBP: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://www.hvbp.edu.vn/' },
  HVPKKQ: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://hocvienpkkq.com/' },
  HVHC: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://hocvienhaucan.edu.vn/' },
  HVKHQS: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://hvkhqs.edu.vn/' },
  HVCTQS: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://daihocchinhtri.edu.vn/' },
  SQLQ1: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://www.sqlq1.edu.vn/' },
  SQLQ2: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://daihocnguyenhue.edu.vn/' },
  HVHQ: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://hocvienhaiquan.edu.vn/' },
  SQTT: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://tcu.edu.vn/' },
  SQKQ: { min: 0, max: 0, label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)', source: 'https://tsqkq.edu.vn/' },
};

export const nwPoliceMilitaryLocations = {
  CSND: {
    lat: 10.7344,
    lng: 106.6978,
    area: '36 Nguyễn Hữu Thọ, Tân Phong, Quận 7, TP. Hồ Chí Minh',
    cluster: 'hcm-south',
  },
  PCCC: {
    lat: 20.9982,
    lng: 105.7975,
    area: '243 Khuất Duy Tiến, Nhân Chính, Thanh Xuân, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HCA: {
    lat: 21.2655,
    lng: 105.8422,
    area: 'Thôn Lương Châu, Tiên Dược, Sóc Sơn, Hà Nội',
    cluster: 'hanoi-longbien',
  },
  HVBP: {
    lat: 21.1136,
    lng: 105.4930,
    area: 'Số 1 Thanh Vị, Sơn Lộc, Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  HVPKKQ: {
    lat: 21.0991,
    lng: 105.4828,
    area: 'Kim Sơn, Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  HVHC: {
    lat: 21.0672,
    lng: 105.8749,
    area: 'Phường Ngọc Thụy, Long Biên, Hà Nội',
    cluster: 'hanoi-longbien',
  },
  HVKHQS: {
    lat: 20.9934,
    lng: 105.8365,
    area: '322E Lê Trọng Tấn, Phương Liệt, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HVCTQS: {
    lat: 20.9863,
    lng: 105.5131,
    area: 'Xã Thạch Hòa, Thạch Thất, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  SQLQ1: {
    lat: 21.0543,
    lng: 105.5125,
    area: 'Xã Cổ Đông, Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  SQLQ2: {
    lat: 10.8797,
    lng: 106.9546,
    area: 'Đường số 6, Long Đức 1, Tam Phước, Biên Hòa, Đồng Nai',
    cluster: 'dongnai',
  },
  HVHQ: {
    lat: 12.2168,
    lng: 109.2067,
    area: '30 Trần Phú, Vĩnh Nguyên, Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
  SQTT: {
    lat: 12.2755,
    lng: 109.1950,
    area: '101 Mai Xuân Thưởng, Vĩnh Hòa, Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
  SQKQ: {
    lat: 12.2420,
    lng: 109.1935,
    area: 'Số 3 Biệt Thự, Lộc Thọ, Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
};

for (const [uid, loc] of Object.entries(nwPoliceMilitaryLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster for ${uid}: ${loc.cluster}`);
  }
}

// ---------------------------------------------------------------------------
// 3. Generic major builder
// ---------------------------------------------------------------------------
function createMajor({
  universityId,
  idx,
  code,
  name,
  field,
  years = 4,
  educationLevel = 'university',
  combos,
  tuition,
  source,
  combinationsSource,
  admissionScores,
  program,
  durationNote,
  criteriaSummary,
  criteriaFormula,
  requirements,
  needs,
}) {
  const id = `${universityId}-EXP-${String(idx).padStart(3, '0')}`;
  return {
    id,
    universityId,
    name,
    code,
    ...buildFieldMeta(field),
    editorial: true,
    ...(educationLevel === 'college' ? { educationLevel: 'college' } : {}),
    program,
    admissionYear: 2026,
    tuition,
    combinations: [...combos],
    cutoff: null,
    source,
    verified: true,
    admissionScores,
    combinationsSource,
    duration: buildDuration(id, universityId, code, years, source.url, durationNote, educationLevel),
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
      requirements,
      needs,
      combinations: [...combos],
    },
  };
}

// ===========================================================================
// 1) CSND — Trường Đại học Cảnh sát nhân dân (2 ngành)
// ===========================================================================
const CSND_URL = 'https://dhcsnd.edu.vn/';
const csndSource = makeSource(CSND_URL, 'Trường Đại học Cảnh sát nhân dân — Cổng tuyển sinh');
const csndTuition = makeTuition(0, CSND_URL, 'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).');

const csndRows = [
  [
    '7860100',
    'Nghiệp vụ Cảnh sát',
    20.85,
    'Điểm chuẩn kết hợp THPT + bài thi BCA năm 2026 phía Nam: Nam 20,85 (tiêu chí phụ BCA ≥57,75) / Nữ 22,95; tham khảo 2025 vùng V4–V8: Nam 19,60–23,53 / Nữ 15,95–26,28.',
  ],
  [
    '7860104',
    'Điều tra hình sự',
    20.85,
    'Chuyên ngành thuộc nhóm Nghiệp vụ Cảnh sát (7860100/7860104), xét chung điểm chuẩn phía Nam năm 2026: Nam 20,85 / Nữ 22,95 (2025 Vùng 6 ĐNB: Nam 21,33 / Nữ 25,67).',
  ],
];

const csndMajors = csndRows.map(([code, name, score, note], idx) =>
  createMajor({
    universityId: 'CSND',
    idx: idx + 1,
    code,
    name,
    field: 'law',
    years: 4,
    combos: ['CA1', 'CA2', 'CA3', 'CA4', 'A00', 'A01', 'C03', 'D01'],
    tuition: { ...csndTuition },
    source: csndSource,
    combinationsSource: CSND_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: score,
        scale: 30,
        year: 2026,
        source: CSND_URL,
        combinations: ['CA1', 'CA2', 'CA3', 'CA4'],
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan cảnh sát 4 năm tại Trường Đại học Cảnh sát nhân dân.',
    criteriaSummary: 'Xét tuyển kết hợp 40% điểm thi THPT (hoặc chứng chỉ ngoại ngữ quốc tế) + 60% điểm bài thi đánh giá Bộ Công an (CA1–CA4).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển tại Công an địa phương từ Đà Nẵng trở vào (sức khỏe, thể lực, lý lịch chính trị) và đặt NV1.',
      'Tham dự bài thi đánh giá của Bộ Công an (mã CA1, CA2, CA3 hoặc CA4) phù hợp tổ hợp THPT đăng ký.',
      'Miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Công an địa phương, điểm thi THPT và điểm bài thi đánh giá BCA (CA1–CA4)'],
  }),
);

// ===========================================================================
// 2) PCCC — Trường Đại học Phòng cháy Chữa cháy (2 ngành: hệ Công an & hệ dân sự)
// ===========================================================================
const PCCC_URL = 'https://daihocpccc.edu.vn/';
const pcccSource = makeSource(PCCC_URL, 'Trường Đại học Phòng cháy Chữa cháy — Cổng tuyển sinh');

const pcccMajors = [
  createMajor({
    universityId: 'PCCC',
    idx: 1,
    code: '7860113',
    name: 'Phòng cháy chữa cháy và cứu nạn cứu hộ (hệ Công an)',
    field: 'engineering',
    years: 4,
    combos: ['CA1', 'A00', 'A01'],
    tuition: makeTuition(0, PCCC_URL, 'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).'),
    source: pcccSource,
    combinationsSource: PCCC_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: 21.10,
        scale: 30,
        year: 2025,
        source: PCCC_URL,
        combinations: ['CA1'],
        note: 'Điểm chuẩn kết hợp THPT + bài thi BCA năm 2025 phía Bắc: Nam 21,10 (tiêu chí phụ BCA ≥60,00) / Nữ 24,23; phía Nam: Nam 19,75 / Nữ 23,62.',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan PCCC & CNCH 4 năm (hệ Công an) tại Trường Đại học PCCC.',
    criteriaSummary: 'Xét tuyển kết hợp điểm THPT và bài thi đánh giá Bộ Công an (CA1); bắt buộc đạt sơ tuyển Công an địa phương.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi BCA (CA1) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển sức khỏe, thể lực và lý lịch chính trị tại Công an cấp địa phương, đặt NV1 vào PCH.',
      'Dự thi bài thi đánh giá của Bộ Công an mã CA1 (kết hợp tổ hợp A00/A01).',
      'Miễn 100% học phí hệ Công an theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Công an, điểm thi THPT (A00/A01) và điểm bài thi BCA (CA1)'],
  }),
  createMajor({
    universityId: 'PCCC',
    idx: 2,
    code: '7860113-DS',
    name: 'Phòng cháy chữa cháy và cứu nạn cứu hộ (hệ dân sự)',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01', 'D01', 'D07'],
    tuition: makeTuition(
      20_900_000,
      PCCC_URL,
      'Hệ dân sự ngoài ngành Công an thu học phí công lập (~1,85 triệu/tháng, tương đương 18,5–20,9 triệu/năm học).',
      { approximate: true },
    ),
    source: pcccSource,
    combinationsSource: PCCC_URL,
    program: 'Hệ Dân sự (mã xét tuyển DS7860113) · đóng học phí công lập',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 15.00,
        scale: 30,
        year: 2026,
        source: PCCC_URL,
        combinations: ['A00', 'A01', 'D01', 'D07'],
        note: 'Điểm chuẩn THPT 2026 hệ dân sự (mã DS7860113) toàn quốc: 15,00 điểm (tham khảo 2025: 17,80 điểm); không yêu cầu sơ tuyển công an.',
      }),
    ],
    durationNote: 'Chương trình đào tạo kỹ sư PCCC & CNCH hệ dân sự 4 năm tại Trường Đại học PCCC.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (tổ hợp A00, A01, D01, D07) trên phạm vi toàn quốc đối với hệ dân sự mã DS7860113.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/D01/D07) + Điểm ưu tiên theo quy chế Bộ GD&ĐT.',
    requirements: [
      'Không yêu cầu sơ tuyển lý lịch Công an đối với hệ dân sự (DS7860113), thí sinh tự túc học phí theo khung công lập.',
      'Đạt ngưỡng đảm bảo chất lượng đầu vào theo công bố tuyển sinh hệ dân sự năm 2026 (15,00 điểm).',
      'Đáp ứng điều kiện sức khỏe cơ bản để học tập thực hành kỹ thuật phòng cháy và cứu nạn cứu hộ.',
    ],
    needs: ['Kết quả thi tốt nghiệp THPT (A00/A01/D01/D07) và học bạ THPT'],
  }),
];

// ===========================================================================
// 3) HCA — Học viện Chính trị Công an nhân dân (1 ngành)
// ===========================================================================
const HCA_URL = 'https://hvctcand.bocongan.gov.vn/';
const hcaSource = makeSource(HCA_URL, 'Học viện Chính trị Công an nhân dân — Cổng thông tin tuyển sinh');
const hcaTuition = makeTuition(0, HCA_URL, 'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hcaMajors = [
  createMajor({
    universityId: 'HCA',
    idx: 1,
    code: '7310202',
    name: 'Xây dựng Đảng và chính quyền nhà nước',
    field: 'social',
    years: 4,
    combos: ['CA1', 'CA2', 'CA3', 'CA4', 'A01', 'C00', 'C03', 'D01'],
    tuition: { ...hcaTuition },
    source: hcaSource,
    combinationsSource: HCA_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: 22.07,
        scale: 30,
        year: 2026,
        source: HCA_URL,
        combinations: ['CA1', 'CA2', 'CA3', 'CA4'],
        note: 'Điểm chuẩn kết hợp THPT + bài thi BCA năm 2026 phía Bắc: Nam 22,07 / Nữ 24,28; phía Nam: Nam 20,46 / Nữ 22,86.',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chính trị Công an 4 năm tại Học viện Chính trị CAND.',
    criteriaSummary: 'Xét tuyển kết hợp điểm thi THPT (hoặc chứng chỉ ngoại ngữ quốc tế) với bài thi đánh giá Bộ Công an (CA1–CA4).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Bắt buộc qua vòng sơ tuyển Công an địa phương (sức khỏe, thể lực, lý lịch chính trị trong sạch) và đặt NV1.',
      'Tham dự kỳ thi đánh giá của Bộ Công an với mã bài thi CA1–CA4 phù hợp.',
      'Miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Công an, điểm thi THPT và điểm bài thi đánh giá BCA (CA1–CA4)'],
  }),
];

// ===========================================================================
// 4) HVBP — Học viện Biên phòng (2 ngành)
// ===========================================================================
const HVBP_URL = 'https://www.hvbp.edu.vn/';
const hvbpSource = makeSource(HVBP_URL, 'Học viện Biên phòng — Cổng thông tin tuyển sinh');
const hvbpTuition = makeTuition(0, HVBP_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvbpRows = [
  [
    '7860214',
    'Biên phòng',
    23.96,
    2026,
    ['A01', 'C00', 'C01', 'D01'],
    'Điểm chuẩn THPT 2026 (tuyển Nam): miền Bắc 23,96 (QK4: 24,68; QK5: 21,75; QK7: 22,75; QK9: 22,50). Tham khảo 2025 C00 miền Bắc: 27,94.',
  ],
  [
    '7380101',
    'Luật',
    28.20,
    2025,
    ['A01', 'C00', 'C01', 'D01'],
    'Điểm chuẩn THPT 2025 tổ hợp C00: Nam miền Bắc 28,20 / Nam miền Nam 27,30 (chỉ tiêu từng năm theo phân bổ của Bộ Quốc phòng).',
  ],
];

const hvbpMajors = hvbpRows.map(([code, name, score, year, combos, note], idx) =>
  createMajor({
    universityId: 'HVBP',
    idx: idx + 1,
    code,
    name,
    field: 'law',
    years: 4,
    combos,
    tuition: { ...hvbpTuition },
    source: hvbpSource,
    combinationsSource: HVBP_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan biên phòng',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: score,
        scale: 30,
        year,
        source: HVBP_URL,
        combinations: combos,
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan hệ đại học quân sự 4 năm tại Học viện Biên phòng.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (và các phương thức ĐGNL theo đề án quân sự) cho thí sinh Nam đã qua sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Ban Tuyển sinh Quân sự Bộ Quốc phòng.',
    requirements: [
      'Bắt buộc qua sơ tuyển sức khỏe, lý lịch chính trị tại Ban CHQS quận/huyện và đăng ký NV1 vào Học viện Biên phòng.',
      'Điểm chuẩn phân theo vùng tuyển sinh (Miền Bắc và các Quân khu 4, 5, 7, 9) và chỉ tiêu từng năm của Bộ Quốc phòng.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi tốt nghiệp THPT'],
  }),
);

// ===========================================================================
// 5) HVPKKQ — Học viện Phòng không – Không quân (2 ngành)
// ===========================================================================
const HVPKKQ_URL = 'https://hocvienpkkq.com/';
const hvpkkqSource = makeSource(HVPKKQ_URL, 'Học viện Phòng không – Không quân — Cổng thông tin tuyển sinh');
const hvpkkqTuition = makeTuition(0, HVPKKQ_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvpkkqRows = [
  [
    '7860226',
    'Chỉ huy tham mưu Phòng không, Không quân và Tác chiến điện tử',
    4,
    23.50,
    2026,
    'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): miền Bắc 23,50 / miền Nam 21,85 (tổ hợp A00, A01, C01). Tham khảo 2025: 23,25–25,50.',
  ],
  [
    '7520120',
    'Kỹ thuật hàng không',
    5,
    26.50,
    2025,
    'Điểm chuẩn THPT 2025 đối tượng Nam: miền Bắc 26,50 / miền Nam 25,17 (chương trình đào tạo kỹ sư hàng không quân sự 5 năm).',
  ],
];

const hvpkkqMajors = hvpkkqRows.map(([code, name, years, score, year, note], idx) =>
  createMajor({
    universityId: 'HVPKKQ',
    idx: idx + 1,
    code,
    name,
    field: 'engineering',
    years,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...hvpkkqTuition },
    source: hvpkkqSource,
    combinationsSource: HVPKKQ_URL,
    program: `Hệ Đại học Quân sự · đào tạo ${years === 5 ? 'kỹ sư quân sự' : 'sĩ quan chỉ huy'}`,
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: score,
        scale: 30,
        year,
        source: HVPKKQ_URL,
        combinations: ['A00', 'A01', 'C01'],
        note,
      }),
    ],
    durationNote: `Chương trình đào tạo ${years} năm tại Học viện Phòng không – Không quân.`,
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) và ĐGNL quân đội cho thí sinh Nam đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển sức khỏe, thể lực và lý lịch chính trị tại Ban CHQS địa phương, đăng ký NV1.',
      'Chỉ tuyển thí sinh Nam trên cả nước, phân tách điểm chuẩn theo hai khu vực Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01)'],
  }),
);

// ===========================================================================
// 6) HVHC — Học viện Hậu cần (2 ngành)
// ===========================================================================
const HVHC_URL = 'https://hocvienhaucan.edu.vn/';
const hvhcSource = makeSource(HVHC_URL, 'Học viện Hậu cần — Cổng thông tin tuyển sinh');
const hvhcTuition = makeTuition(0, HVHC_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvhcRows = [
  [
    '7860218',
    'Hậu cần quân sự',
    'Điểm chuẩn THPT 2026 hệ quân sự: Nam miền Bắc 26,98 / Nam miền Nam 25,65 (tham khảo 2025: Nam Bắc 26,00, Nữ Bắc 28,33, Nam Nam 23,67, Nữ Nam 27,83).',
  ],
  [
    '7860218-TC',
    'Tài chính – Ngân hàng quân sự',
    'Chuyên ngành Tài chính quân sự thuộc mã tuyển sinh chung Hậu cần quân sự (7860218), điểm chuẩn hệ quân sự 2026: Nam miền Bắc 26,98 / Nam miền Nam 25,65.',
  ],
];

const hvhcMajors = hvhcRows.map(([code, name, note], idx) =>
  createMajor({
    universityId: 'HVHC',
    idx: idx + 1,
    code,
    name,
    field: 'business',
    years: 4,
    combos: ['A00', 'A01', 'C01', 'X06'],
    tuition: { ...hvhcTuition },
    source: hvhcSource,
    combinationsSource: HVHC_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan hậu cần & tài chính quân sự',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 26.98,
        scale: 30,
        year: 2026,
        source: HVHC_URL,
        combinations: ['A00', 'A01', 'C01', 'X06'],
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan hậu cần, tài chính quân sự 4 năm tại Học viện Hậu cần.',
    criteriaSummary: 'Xét tuyển điểm thi THPT (A00, A01, C01, X06) và ĐGNL quân sự cho thí sinh đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Ban Tuyển sinh Quân sự Bộ Quốc phòng.',
    requirements: [
      'Bắt buộc đạt sơ tuyển sức khỏe và lý lịch chính trị tại Ban CHQS địa phương, đăng ký NV1 vào Học viện Hậu cần.',
      'Điểm chuẩn xét chung mã 7860218 theo khu vực Miền Bắc / Miền Nam và phân chuyên ngành (Hậu cần, Tài chính) sau nhập học.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01/X06)'],
  }),
);

// ===========================================================================
// 7) HVKHQS — Học viện Khoa học Quân sự (5 ngành)
// ===========================================================================
const HVKHQS_URL = 'https://hvkhqs.edu.vn/';
const hvkhqsSource = makeSource(HVKHQS_URL, 'Học viện Khoa học Quân sự — Cổng thông tin tuyển sinh');
const hvkhqsTuition = makeTuition(0, HVKHQS_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvkhqsRows = [
  [
    '7860231',
    'Trinh sát kỹ thuật',
    'engineering',
    ['A00', 'A01'],
    27.61,
    2026,
    'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): miền Bắc 27,61 / miền Nam 26,03 (tham khảo 2025: Bắc 26,50 / Nam 26,09).',
  ],
  [
    '7220201',
    'Ngôn ngữ Anh',
    'language',
    ['D01'],
    27.49,
    2026,
    'Điểm chuẩn THPT 2026: Nam 27,49 / Nữ 29,76 (tham khảo 2025: Nam 26,38 / Nữ 28,01; môn Ngoại ngữ nhân hệ số quy về thang 30).',
  ],
  [
    '7220202',
    'Ngôn ngữ Nga',
    'language',
    ['D01', 'D02'],
    26.64,
    2026,
    'Điểm chuẩn THPT 2026: Nam 26,64 / Nữ 27,32 (tham khảo 2025: Nam 24,19 / Nữ 29,17).',
  ],
  [
    '7220204',
    'Ngôn ngữ Trung Quốc',
    'language',
    ['D01', 'D04'],
    24.68,
    2025,
    'Điểm chuẩn THPT 2025: Nam 24,68 / Nữ 28,89 (chỉ tiêu từng năm phân bổ theo kế hoạch của Bộ Quốc phòng).',
  ],
  [
    '7310206',
    'Quan hệ quốc tế về quốc phòng',
    'language',
    ['D01'],
    27.35,
    2025,
    'Điểm chuẩn THPT 2025: Nam 27,35 / Nữ 30,00 (tuyển sinh cả thí sinh Nam và Nữ trên phạm vi toàn quốc).',
  ],
];

const hvkhqsMajors = hvkhqsRows.map(([code, name, field, combos, score, year, note], idx) =>
  createMajor({
    universityId: 'HVKHQS',
    idx: idx + 1,
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: { ...hvkhqsTuition },
    source: hvkhqsSource,
    combinationsSource: HVKHQS_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chuyên ngành quân sự – đối ngoại',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: score,
        scale: 30,
        year,
        source: HVKHQS_URL,
        combinations: combos,
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan hệ quân sự 4 năm tại Học viện Khoa học Quân sự.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (và ĐGNL quân sự) đối với thí sinh đạt sơ tuyển Bộ Quốc phòng; nhóm ngôn ngữ xét nhân hệ số ngoại ngữ quy thang 30.',
    criteriaFormula:
      field === 'language'
        ? 'ĐXT /30 = (Môn 1 + Môn 2 + Ngoại ngữ × 2) × 3/4 + Điểm ưu tiên (theo quy định tuyển sinh khối Ngoại ngữ HVKHQS).'
        : 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, tiêu chuẩn chính trị tại Ban CHQS quận/huyện và đặt NV1 vào Học viện Khoa học Quân sự.',
      'Điểm chuẩn phân biệt rõ giữa đối tượng Nam và Nữ (chỉ tiêu Nữ các ngành ngôn ngữ, quan hệ quốc tế thường rất cạnh tranh).',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi tốt nghiệp THPT'],
  }),
);

// ===========================================================================
// 8) HVCTQS — Học viện Chính trị (1 ngành)
// ===========================================================================
const HVCTQS_URL = 'https://daihocchinhtri.edu.vn/';
const hvctqsSource = makeSource(HVCTQS_URL, 'Học viện Chính trị / Trường Sĩ quan Chính trị — Cổng tuyển sinh');
const hvctqsTuition = makeTuition(0, HVCTQS_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvctqsMajors = [
  createMajor({
    universityId: 'HVCTQS',
    idx: 1,
    code: '7310202',
    name: 'Xây dựng Đảng và chính quyền nhà nước',
    field: 'social',
    years: 4,
    combos: ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'],
    tuition: { ...hvctqsTuition },
    source: hvctqsSource,
    combinationsSource: HVCTQS_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chính trị',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.75,
        scale: 30,
        year: 2026,
        source: HVCTQS_URL,
        combinations: ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): miền Bắc 24,75 / miền Nam 21,50 (tham khảo 2025 miền Bắc: 27,83).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chính trị 4 năm tại Học viện Chính trị (Trường Sĩ quan Chính trị).',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT cho thí sinh Nam đạt sơ tuyển quân sự Bộ Quốc phòng trên toàn quốc.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Ban Tuyển sinh Quân sự Bộ Quốc phòng.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển sức khỏe, chính trị tại Ban CHQS địa phương và đặt NV1 vào mã trường LCH.',
      'Chỉ tuyển thí sinh Nam, xét tuyển phân tách theo hai khu vực Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi tốt nghiệp THPT'],
  }),
];

// ===========================================================================
// 9) SQLQ1 — Trường Sĩ quan Lục quân 1 (1 ngành)
// ===========================================================================
const SQLQ1_URL = 'https://www.sqlq1.edu.vn/';
const sqlq1Source = makeSource(SQLQ1_URL, 'Trường Sĩ quan Lục quân 1 — Cổng thông tin tuyển sinh');
const sqlq1Tuition = makeTuition(0, SQLQ1_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const sqlq1Majors = [
  createMajor({
    universityId: 'SQLQ1',
    idx: 1,
    code: '7860201',
    name: 'Chỉ huy tham mưu Lục quân',
    field: 'social',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...sqlq1Tuition },
    source: sqlq1Source,
    combinationsSource: SQLQ1_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy lục quân phía Bắc',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 25.33,
        scale: 30,
        year: 2026,
        source: SQLQ1_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam từ Hà Tĩnh trở ra Bắc): 25,33 kèm tiêu chí phụ (tham khảo 2025: 24,20).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Lục quân 4 năm tại Trường Sĩ quan Lục quân 1.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) đối với thí sinh Nam từ tỉnh Hà Tĩnh trở ra phía Bắc đã qua sơ tuyển.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe loại 1/2, lý lịch chính trị tại Ban CHQS quận/huyện và đặt NV1 vào SQLQ1.',
      'Phạm vi tuyển sinh: thí sinh Nam có hộ khẩu thường trú từ tỉnh Hà Tĩnh trở ra phía Bắc.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01)'],
  }),
];

// ===========================================================================
// 10) SQLQ2 — Trường Sĩ quan Lục quân 2 / ĐH Nguyễn Huệ (1 ngành)
// ===========================================================================
const SQLQ2_URL = 'https://daihocnguyenhue.edu.vn/';
const sqlq2Source = makeSource(SQLQ2_URL, 'Trường Sĩ quan Lục quân 2 (ĐH Nguyễn Huệ) — Cổng thông tin tuyển sinh');
const sqlq2Tuition = makeTuition(0, SQLQ2_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const sqlq2Majors = [
  createMajor({
    universityId: 'SQLQ2',
    idx: 1,
    code: '7860201',
    name: 'Chỉ huy tham mưu Lục quân',
    field: 'social',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...sqlq2Tuition },
    source: sqlq2Source,
    combinationsSource: SQLQ2_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy lục quân phía Nam',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 23.56,
        scale: 30,
        year: 2026,
        source: SQLQ2_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam từ Quảng Trị trở vào Nam): dao động 23,56–25,28 tùy Quân khu (tham khảo 2025: 21,75–23,72).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Lục quân 4 năm tại Trường Sĩ quan Lục quân 2.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) đối với thí sinh Nam các quân khu phía Nam (từ Quảng Trị trở vào).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Đạt tiêu chuẩn sơ tuyển sức khỏe, thể lực và lý lịch chính trị tại Ban CHQS địa phương, đăng ký NV1 vào mã trường LBH.',
      'Phạm vi tuyển sinh: thí sinh Nam từ tỉnh Quảng Trị trở vào Nam, xét điểm chuẩn theo từng Quân khu (QK4, QK5, QK7, QK9).',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01)'],
  }),
];

// ===========================================================================
// 11) HVHQ — Học viện Hải quân (1 ngành)
// ===========================================================================
const HVHQ_URL = 'https://hocvienhaiquan.edu.vn/';
const hvhqSource = makeSource(HVHQ_URL, 'Học viện Hải quân — Cổng thông tin tuyển sinh');
const hvhqTuition = makeTuition(0, HVHQ_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const hvhqMajors = [
  createMajor({
    universityId: 'HVHQ',
    idx: 1,
    code: '7860202',
    name: 'Chỉ huy tham mưu Hải quân',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...hvhqTuition },
    source: hvhqSource,
    combinationsSource: HVHQ_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan hải quân',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.75,
        scale: 30,
        year: 2026,
        source: HVHQ_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): miền Bắc 24,75 / miền Nam 24,07 (tham khảo 2025: Bắc 23,96 / Nam 23,08).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Hải quân 4 năm tại Học viện Hải quân.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) và ĐGNL quân sự cho thí sinh Nam đạt sơ tuyển hải quân.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, thể lực (đáp ứng tiêu chuẩn đi biển) và lý lịch chính trị tại Ban CHQS địa phương, đặt NV1.',
      'Chỉ tuyển thí sinh Nam toàn quốc, phân tách mức điểm chuẩn hai khu vực Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01)'],
  }),
];

// ===========================================================================
// 12) SQTT — Trường Sĩ quan Thông tin (1 ngành)
// ===========================================================================
const SQTT_URL = 'https://tcu.edu.vn/';
const sqttSource = makeSource(SQTT_URL, 'Trường Sĩ quan Thông tin — Cổng thông tin tuyển sinh');
const sqttTuition = makeTuition(0, SQTT_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const sqttMajors = [
  createMajor({
    universityId: 'SQTT',
    idx: 1,
    code: '7860219',
    name: 'Chỉ huy tham mưu Thông tin',
    field: 'it',
    years: 4,
    combos: ['A00', 'A01', 'C01', 'X06'],
    tuition: { ...sqttTuition },
    source: sqttSource,
    combinationsSource: SQTT_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan thông tin & tác chiến không gian mạng',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.20,
        scale: 30,
        year: 2026,
        source: SQTT_URL,
        combinations: ['A00', 'A01', 'C01', 'X06'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): miền Bắc 24,20 / miền Nam 23,72 (tham khảo 2025: ~23,84); bao gồm hướng Thông tin và Tác chiến không gian mạng.',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Thông tin 4 năm tại Trường Sĩ quan Thông tin.',
    criteriaSummary: 'Xét tuyển điểm thi THPT (A00, A01, C01, X06) và ĐGNL quân đội cho thí sinh Nam đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01/X06) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, chính trị tại Ban CHQS quận/huyện và đặt nguyện vọng 1 (NV1) vào mã trường TTH.',
      'Chỉ tuyển thí sinh Nam toàn quốc (phân vùng Miền Bắc từ Hà Tĩnh trở ra, Miền Nam từ Quảng Trị trở vào).',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01/C01/X06)'],
  }),
];

// ===========================================================================
// 13) SQKQ — Trường Sĩ quan Không quân (2 ngành)
// ===========================================================================
const SQKQ_URL = 'https://tsqkq.edu.vn/';
const sqkqSource = makeSource(SQKQ_URL, 'Trường Sĩ quan Không quân — Cổng thông tin tuyển sinh');
const sqkqTuition = makeTuition(0, SQKQ_URL, 'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).');

const sqkqRows = [
  [
    '7860203',
    'Phi công quân sự',
    4,
    'university',
    23.96,
    'Điểm chuẩn THPT 2026 (tuyển Nam toàn quốc đã qua khám tuyển phi công): 23,96 (tham khảo 2025: 18,60).',
    'Hệ Đại học Quân sự · đào tạo phi công quân sự (chỉ tuyển Nam qua khám tuyển y học hàng không)',
    'Bắt buộc vượt qua vòng khám tuyển sức khỏe đặc thù phi công quân sự do Quân chủng PK-KQ tổ chức kết luận đủ điều kiện và đặt NV1.',
  ],
  [
    '6510304',
    'Kỹ thuật hàng không (bậc Cao đẳng/Đại học quân sự)',
    3,
    'college',
    23.23,
    'Điểm chuẩn THPT 2026 hệ Cao đẳng Kỹ thuật hàng không (mã 6510304, tuyển Nam): miền Bắc 23,23 / miền Nam 22,94 (tham khảo 2025: Bắc 19,05 / Nam 22,85).',
    'Hệ Cao đẳng Quân sự · đào tạo kỹ thuật hàng không (3 năm, liên thông đại học theo kế hoạch BQP)',
    'Bắt buộc qua sơ tuyển sức khỏe, chính trị tại Ban CHQS địa phương (theo tiêu chuẩn kỹ thuật hàng không quân sự) và đặt NV1.',
  ],
];

const sqkqMajors = sqkqRows.map(
  ([code, name, years, educationLevel, score, note, program, specialReq], idx) =>
    createMajor({
      universityId: 'SQKQ',
      idx: idx + 1,
      code,
      name,
      field: 'engineering',
      years,
      educationLevel,
      combos: ['A00', 'A01'],
      tuition: { ...sqkqTuition },
      source: sqkqSource,
      combinationsSource: SQKQ_URL,
      program,
      admissionScores: [
        makeScore({
          method: 'thpt',
          value: score,
          scale: 30,
          year: 2026,
          source: SQKQ_URL,
          combinations: ['A00', 'A01'],
          note,
        }),
      ],
      durationNote: `Chương trình đào tạo quân sự ${years} năm tại Trường Sĩ quan Không quân.`,
      criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01) và ĐGNL quân đội cho thí sinh Nam đủ điều kiện sơ tuyển Quân chủng PK-KQ.',
      criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00 hoặc A01) + Điểm ưu tiên theo quy chế quân đội.',
      requirements: [
        specialReq,
        'Chỉ tuyển thí sinh Nam trên cả nước; điểm chuẩn tách biệt giữa hệ Phi công quân sự và Kỹ thuật hàng không (Miền Bắc / Miền Nam).',
        'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
      ],
      needs: ['Hồ sơ sơ tuyển Quân chủng PK-KQ / Ban CHQS địa phương và điểm thi THPT (A00/A01)'],
    }),
);

// ---------------------------------------------------------------------------
// Export all 23 majors
// ---------------------------------------------------------------------------
export const nwPoliceMilitaryMajors = [
  ...csndMajors,
  ...pcccMajors,
  ...hcaMajors,
  ...hvbpMajors,
  ...hvpkkqMajors,
  ...hvhcMajors,
  ...hvkhqsMajors,
  ...hvctqsMajors,
  ...sqlq1Majors,
  ...sqlq2Majors,
  ...hvhqMajors,
  ...sqttMajors,
  ...sqkqMajors,
];
