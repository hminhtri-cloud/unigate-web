import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'hanoi-caugiay',
  'hanoi-dongda',
  'hanoi-hadong',
  'hanoi-hoalac',
  'bacninh',
  'vinhphuc',
  'binhduong',
]);

// ---------------------------------------------------------------------------
// Shared builders (aligned with nw-police-military-2026.mjs)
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
// 1. 9 Remaining Police & Military Universities/Academies (Complete 28/28)
// ---------------------------------------------------------------------------
const UNIVERSITY_ROWS = [
  // Khối Bộ Công an (2 trường cuối → đủ 8/8 học viện & ĐH Công an cả nước)
  [
    'HVQTCAND',
    'Học viện Quốc tế – Bộ Công an',
    'BQA',
    'Hà Nội',
    'Miền Bắc',
    'https://bocongan.gov.vn/',
    'Đào tạo cử nhân ngoại ngữ chuyên ngành Công an (Ngôn ngữ Anh, Ngôn ngữ Trung Quốc) phục vụ công tác đối ngoại và hợp tác quốc tế của lực lượng CAND.',
    '2 ngành hệ chính quy (Ngôn ngữ Anh, Ngôn ngữ Trung Quốc) xét kết hợp Bài thi đánh giá Bộ Công an (CA1–CA4) và THPT/chứng chỉ ngoại ngữ quốc tế; miễn 100% học phí theo NĐ 238/2025 Đ.15.',
    'Học viện Quốc tế (Bộ Công an) — Cổng thông tin Bộ Công an',
  ],
  [
    'KTHTCAND',
    'Trường Đại học Kỹ thuật – Hậu cần Công an nhân dân',
    'HCB',
    'Bắc Ninh',
    'Miền Bắc',
    'https://hvktcnan.bocongan.gov.vn/',
    'Đào tạo sĩ quan kỹ thuật, công nghệ thông tin, hậu cần và công nghệ an ninh cho lực lượng Công an nhân dân trên cả nước (nay nâng cấp thành Học viện Kỹ thuật và Công nghệ an ninh).',
    '2 tuyến tuyển sinh chính quy nhóm ngành Kỹ thuật – Hậu cần CAND (phía Bắc mã HCB, phía Nam mã HCN) xét kết hợp THPT + Bài thi Bộ Công an; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Đại học Kỹ thuật – Hậu cần Công an nhân dân — Cổng thông tin chính thức',
  ],
  // Khối Bộ Quốc phòng (7 trường Sĩ quan & ĐH Quân đội cuối)
  [
    'SQCT',
    'Trường Sĩ quan Chính trị (Trường ĐH Chính trị)',
    'LCU',
    'Bắc Ninh',
    'Miền Bắc',
    'https://daihocchinhtri.edu.vn/',
    'Đào tạo sĩ quan chính trị cấp phân đội trình độ đại học chuyên ngành Xây dựng Đảng và chính quyền nhà nước phục vụ Quân đội nhân dân Việt Nam.',
    'Ngành Xây dựng Đảng và chính quyền nhà nước (chỉ tiêu Nam miền Bắc & Nam miền Nam) xét điểm thi THPT và sơ tuyển quân sự; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Chính trị (Trường Đại học Chính trị) — Cổng thông tin chính thức',
  ],
  [
    'SQPB',
    'Trường Sĩ quan Pháo binh',
    'PBH',
    'Hà Nội',
    'Miền Bắc',
    'https://tsqpb.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu pháo binh, pháo phản lực và tên lửa mặt đất cấp phân đội tại Sơn Tây, Hà Nội.',
    'Ngành Chỉ huy tham mưu Pháo binh (7860205) tuyển thí sinh Nam hai miền Bắc – Nam theo tổ hợp A00, A01, C01; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Pháo binh — Cổng thông tin tuyển sinh chính thức',
  ],
  [
    'SQCB',
    'Trường Sĩ quan Công binh (Trường ĐH Ngô Quyền)',
    'SNH',
    'TP. Hồ Chí Minh',
    'Miền Nam',
    'https://tsqcb.edu.vn/',
    'Đào tạo sĩ quan chỉ huy kỹ thuật công binh (cầu đường, vượt sông, công trình phòng thủ, rà phá bom mìn) tại Thủ Dầu Một (khu vực TP.HCM/Bình Dương).',
    'Ngành Chỉ huy kỹ thuật Công binh (7860228) tuyển thí sinh Nam hai miền Bắc – Nam theo tổ hợp A00, A01; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Công binh (Trường Đại học Ngô Quyền) — Cổng thông tin chính thức',
  ],
  [
    'SQTTG',
    'Trường Sĩ quan Tăng – Thiết giáp',
    'TGH',
    'Vĩnh Phúc',
    'Miền Bắc',
    'https://siquantangthietgiap.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu tăng – thiết giáp cấp phân đội phục vụ Binh chủng Tăng – Thiết giáp tại Tam Dương, Vĩnh Phúc.',
    'Ngành Chỉ huy tham mưu Tăng – Thiết giáp (7860206) tuyển thí sinh Nam hai miền Bắc – Nam theo tổ hợp A00, A01, C01; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Tăng – Thiết giáp — Cổng thông tin chính thức',
  ],
  [
    'SQPH',
    'Trường Sĩ quan Phòng hóa',
    'HGH',
    'Hà Nội',
    'Miền Bắc',
    'https://siquanphonghoa.edu.vn/',
    'Đào tạo sĩ quan chỉ huy kỹ thuật hóa học, phòng chống vũ khí hủy diệt lớn, trinh sát phóng xạ – hóa học và xử lý môi trường quân sự tại Sơn Tây, Hà Nội.',
    'Ngành Chỉ huy kỹ thuật Hóa học (7860229) tuyển thí sinh Nam toàn quốc theo tổ hợp A00 (cùng C02, D07); miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Phòng hóa — Cổng thông tin chính thức',
  ],
  [
    'SQDC',
    'Trường Sĩ quan Đặc công',
    'DCH',
    'Hà Nội',
    'Miền Bắc',
    'https://tsqdc.edu.vn/',
    'Đào tạo sĩ quan chỉ huy tham mưu đặc công bộ, đặc công nước, đặc công biệt động và chống khủng bố tại Xuân Mai – Chương Mỹ, Hà Nội.',
    'Ngành Chỉ huy tham mưu Đặc công (7860207) tuyển thí sinh Nam hai miền Bắc – Nam theo tổ hợp A00, A01, C01; miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Trường Sĩ quan Đặc công — Cổng thông tin chính thức',
  ],
  [
    'VHNTQD',
    'Trường Đại học Văn hóa Nghệ thuật Quân đội',
    'ZVH',
    'Hà Nội',
    'Miền Bắc',
    'https://vnq.edu.vn/',
    'Đào tạo sĩ quan, nghệ sĩ, biên đạo múa, nhạc sĩ, cán bộ quản lý văn hóa và nhà báo quân đội trực thuộc Tổng cục Chính trị QĐND Việt Nam.',
    '6 ngành đại học chính quy (Thanh nhạc, Biểu diễn nhạc cụ, Sáng tác âm nhạc, Quản lý văn hóa, Báo chí, Huấn luyện múa); hệ quân sự miễn 100% học phí NĐ 238/2025 Đ.15 & thi năng khiếu/văn hóa theo thông báo trường.',
    'Trường Đại học Văn hóa Nghệ thuật Quân đội — Cổng thông tin chính thức',
  ],
];

export const nwPoliceMilitaryCompleteUniversities = UNIVERSITY_ROWS.map(buildUniversity);

// ---------------------------------------------------------------------------
// 2. Tuition Ranges & GPS Locations (all 9 universities)
// ---------------------------------------------------------------------------
export const nwPoliceMilitaryCompleteTuitionRanges = {
  HVQTCAND: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)',
    source: 'https://bocongan.gov.vn/',
  },
  KTHTCAND: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí (NĐ 238/2025 Đ.15)',
    source: 'https://hvktcnan.bocongan.gov.vn/',
  },
  SQCT: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://daihocchinhtri.edu.vn/',
  },
  SQPB: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://tsqpb.edu.vn/',
  },
  SQCB: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://tsqcb.edu.vn/',
  },
  SQTTG: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://siquantangthietgiap.vn/',
  },
  SQPH: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://siquanphonghoa.edu.vn/',
  },
  SQDC: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://tsqdc.edu.vn/',
  },
  VHNTQD: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí hệ quân sự (NĐ 238/2025 Đ.15)',
    source: 'https://vnq.edu.vn/',
  },
};

export const nwPoliceMilitaryCompleteLocations = {
  HVQTCAND: {
    lat: 20.9675,
    lng: 105.8155,
    area: 'Đường Thanh Liệt, Thanh Trì, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  KTHTCAND: {
    lat: 21.0415,
    lng: 106.0981,
    area: 'Đường Lạc Long Quân, Phường Thuận Thành, Bắc Ninh',
    cluster: 'bacninh',
  },
  SQCT: {
    lat: 21.1835,
    lng: 106.0591,
    area: 'Phường Vệ An – Thụ Ninh, TP. Bắc Ninh, Bắc Ninh',
    cluster: 'bacninh',
  },
  SQPB: {
    lat: 21.1103,
    lng: 105.4807,
    area: 'Xã Thanh Mỹ, Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  SQCB: {
    lat: 10.9785,
    lng: 106.6567,
    area: '229B Bạch Đằng, Phú Cường, Thủ Dầu Một (khu vực TP.HCM/Bình Dương)',
    cluster: 'binhduong',
  },
  SQTTG: {
    lat: 21.3569,
    lng: 105.6150,
    area: 'Xã Kim Long, Tam Dương, Vĩnh Phúc',
    cluster: 'vinhphuc',
  },
  SQPH: {
    lat: 21.0950,
    lng: 105.4850,
    area: 'Xã Sơn Đông, Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  SQDC: {
    lat: 20.8920,
    lng: 105.5880,
    area: 'Thị trấn Xuân Mai – xã Tân Tiến, Chương Mỹ, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  VHNTQD: {
    lat: 21.0172,
    lng: 105.8074,
    area: '101 Nguyễn Chí Thanh, Láng Hạ, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
};

for (const [uid, loc] of Object.entries(nwPoliceMilitaryCompleteLocations)) {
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
// 1) HVQTCAND — Học viện Quốc tế – Bộ Công an (2 ngành)
// ===========================================================================
const HVQTCAND_URL = 'https://bocongan.gov.vn/';
const hvqtcandSource = makeSource(HVQTCAND_URL, 'Học viện Quốc tế (Bộ Công an) — Thông tin tuyển sinh CAND');
const hvqtcandTuition = makeTuition(
  0,
  HVQTCAND_URL,
  'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const hvqtcandRows = [
  [
    '7220201',
    'Ngôn ngữ Anh (hệ Công an)',
    20.58,
    'Điểm chuẩn kết hợp THPT/chứng chỉ ngoại ngữ quốc tế + bài thi đánh giá BCA năm 2026 toàn quốc: Nam 20,58 / Nữ 24,31 (tham khảo 2025: Nam 24,36 / Nữ 25,65).',
    'Bắt buộc có chứng chỉ tiếng Anh quốc tế đạt ngưỡng quy định (IELTS ≥5.5 hoặc tương đương) đối với diện xét tuyển chứng chỉ/tuyển thẳng kết hợp.',
  ],
  [
    '7220204',
    'Ngôn ngữ Trung Quốc (hệ Công an)',
    20.76,
    'Điểm chuẩn kết hợp THPT/chứng chỉ ngoại ngữ quốc tế + bài thi đánh giá BCA năm 2026 toàn quốc: Nam 20,76 / Nữ 23,98 (tham khảo 2025: Nam 21,27 / Nữ 24,82).',
    'Thí sinh xét tuyển phương thức 2 cần có chứng chỉ tiếng Trung quốc tế HSK cấp 4 trở lên theo hướng dẫn của Bộ Công an.',
  ],
];

const hvqtcandMajors = hvqtcandRows.map(([code, name, score, note, certReq], idx) =>
  createMajor({
    universityId: 'HVQTCAND',
    idx: idx + 1,
    code,
    name,
    field: 'language',
    years: 4,
    combos: ['CA1', 'CA2', 'CA3', 'CA4', 'A01', 'D01', 'D04', 'D09', 'D10'],
    tuition: { ...hvqtcandTuition },
    source: hvqtcandSource,
    combinationsSource: HVQTCAND_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA (CA1–CA4)',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: score,
        scale: 30,
        year: 2026,
        source: HVQTCAND_URL,
        combinations: ['CA1', 'CA2', 'CA3', 'CA4'],
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo cử nhân ngoại ngữ hệ Công an 4 năm tại Học viện Quốc tế – Bộ Công an.',
    criteriaSummary:
      'Xét tuyển kết hợp 40% điểm thi THPT (hoặc chứng chỉ ngoại ngữ quốc tế) + 60% điểm Bài thi đánh giá của Bộ Công an (CA1–CA4).',
    criteriaFormula:
      'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi đánh giá BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, thể lực, lý lịch chính trị tại Công an địa phương và đặt nguyện vọng 1 (NV1) vào Học viện Quốc tế.',
      'Tham dự kỳ thi đánh giá của Bộ Công an (CA1–CA4); ' + certReq,
      'Miễn 100% học phí đào tạo hệ chính quy theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Công an, điểm thi THPT / chứng chỉ ngoại ngữ quốc tế và điểm bài thi BCA (CA1–CA4)'],
  }),
);

// ===========================================================================
// 2) KTHTCAND — Trường ĐH Kỹ thuật – Hậu cần Công an nhân dân (2 tuyến/ngành)
// ===========================================================================
const KTHTCAND_URL = 'https://hvktcnan.bocongan.gov.vn/';
const kthtcandSource = makeSource(
  KTHTCAND_URL,
  'Trường ĐH Kỹ thuật – Hậu cần Công an nhân dân — Cổng thông tin tuyển sinh',
);
const kthtcandTuition = makeTuition(
  0,
  KTHTCAND_URL,
  'Miễn 100% học phí đào tạo hệ chính quy Bộ Công an theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const kthtcandRows = [
  [
    '7480200',
    'Kỹ thuật – Hậu cần Công an nhân dân (phía Bắc · mã HCB)',
    21.61,
    'Điểm chuẩn kết hợp THPT + bài thi BCA năm 2026 khu vực phía Bắc (mã trường HCB): Nam 21,61 / Nữ 23,25 (tham khảo 2025 phía Bắc: Nam 21,70 với tiêu chí phụ BCA ≥65,00 / Nữ 25,21).',
    'Thí sinh có hộ khẩu thường trú khu vực phía Bắc (từ TP. Huế/Quảng Trị trở ra theo phân vùng tuyển sinh CAND) đăng ký mã trường HCB.',
  ],
  [
    '7480200-N',
    'Kỹ thuật – Hậu cần Công an nhân dân (phía Nam · mã HCN)',
    18.52,
    'Điểm chuẩn kết hợp THPT + bài thi BCA năm 2026 khu vực phía Nam (mã trường HCN): Nam 18,52 / Nữ 22,48 (tham khảo 2025 phía Nam: Nam 20,53 / Nữ 23,96).',
    'Thí sinh có hộ khẩu thường trú khu vực phía Nam (từ Đà Nẵng trở vào theo phân vùng tuyển sinh CAND) đăng ký mã trường HCN.',
  ],
];

const kthtcandMajors = kthtcandRows.map(([code, name, score, note, regionReq], idx) =>
  createMajor({
    universityId: 'KTHTCAND',
    idx: idx + 1,
    code,
    name,
    field: 'engineering',
    years: 4,
    combos: ['CA1', 'CA2', 'CA3', 'CA4', 'A00', 'A01'],
    tuition: { ...kthtcandTuition },
    source: kthtcandSource,
    combinationsSource: KTHTCAND_URL,
    program: 'Hệ chính quy Bộ Công an · sơ tuyển & bài thi đánh giá BCA (CA1–CA4)',
    admissionScores: [
      makeScore({
        method: 'combined',
        value: score,
        scale: 30,
        year: 2026,
        source: KTHTCAND_URL,
        combinations: ['CA1', 'CA2', 'CA3', 'CA4'],
        note,
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan kỹ thuật – hậu cần CAND 4 năm tại cơ sở Thuận Thành, Bắc Ninh.',
    criteriaSummary:
      'Xét tuyển kết hợp 40% điểm thi THPT (hoặc chứng chỉ ngoại ngữ) + 60% điểm Bài thi đánh giá Bộ Công an theo hai vùng tuyển sinh Bắc (HCB) và Nam (HCN).',
    criteriaFormula:
      'ĐXT /30 = Tổng điểm 3 môn THPT × 2/5 + Điểm bài thi đánh giá BCA (CA1–CA4) × 3/5 + Điểm ưu tiên/thưởng.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, thể lực và lý lịch chính trị tại Công an địa phương, đăng ký NV1 đúng mã vùng tuyển sinh.',
      regionReq,
      'Miễn 100% học phí đào tạo hệ chính quy theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Hồ sơ sơ tuyển Bộ Công an, điểm thi THPT và điểm bài thi đánh giá BCA (CA1–CA4)'],
  }),
);

// ===========================================================================
// 3) SQCT — Trường Sĩ quan Chính trị (Trường ĐH Chính trị) (1 ngành)
// ===========================================================================
const SQCT_URL = 'https://daihocchinhtri.edu.vn/';
const sqctSource = makeSource(SQCT_URL, 'Trường Sĩ quan Chính trị (Trường ĐH Chính trị) — Cổng tuyển sinh');
const sqctTuition = makeTuition(
  0,
  SQCT_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqctMajors = [
  createMajor({
    universityId: 'SQCT',
    idx: 1,
    code: '7310202',
    name: 'Xây dựng Đảng và chính quyền nhà nước (Chỉ huy – Chính trị cấp phân đội)',
    field: 'social',
    years: 4,
    combos: ['C00', 'A00', 'A01', 'C01', 'C03', 'C04', 'D01'],
    tuition: { ...sqctTuition },
    source: sqctSource,
    combinationsSource: SQCT_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chính trị cấp phân đội',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.75,
        scale: 30,
        year: 2026,
        source: SQCT_URL,
        combinations: ['C00', 'A00', 'A01', 'C01', 'C03', 'C04', 'D01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 24,75 (tiêu chí phụ điểm cộng 0,00) / Nam miền Nam 21,50 (tiêu chí phụ điểm ưu tiên ≤0,50, QDA ≥78 hoặc Ngữ văn ≥6,25). Tham khảo 2025: Nam miền Bắc 27,83 / Nam miền Nam 26,82.',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chính trị cấp phân đội 4 năm tại Trường Sĩ quan Chính trị (Bắc Ninh).',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (C00, A00, D01 và các tổ hợp theo đề án quân sự) cho thí sinh Nam đã qua sơ tuyển Bộ Quốc phòng.',
    criteriaFormula:
      'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Ban Tuyển sinh Quân sự Bộ Quốc phòng.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, tiêu chuẩn chính trị tại Ban CHQS quận/huyện và đặt NV1 vào mã trường LCU.',
      'Chỉ tuyển thí sinh Nam toàn quốc, xét tuyển tách riêng hai khu vực Nam miền Bắc và Nam miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (C00/A00/D01)'],
  }),
];

// ===========================================================================
// 4) SQPB — Trường Sĩ quan Pháo binh (1 ngành)
// ===========================================================================
const SQPB_URL = 'https://tsqpb.edu.vn/';
const sqpbSource = makeSource(SQPB_URL, 'Trường Sĩ quan Pháo binh — Cổng thông tin tuyển sinh');
const sqpbTuition = makeTuition(
  0,
  SQPB_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqpbMajors = [
  createMajor({
    universityId: 'SQPB',
    idx: 1,
    code: '7860205',
    name: 'Chỉ huy tham mưu Pháo binh',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...sqpbTuition },
    source: sqpbSource,
    combinationsSource: SQPB_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy tham mưu pháo binh',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 23.48,
        scale: 30,
        year: 2026,
        source: SQPB_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 23,48 / Nam miền Nam 22,89 (tham khảo 2025: Nam miền Bắc 24,40 / Nam miền Nam 22,25).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Pháo binh 4 năm tại Trường Sĩ quan Pháo binh.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) và điểm ĐGNL quân sự cho thí sinh Nam đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe (loại 1/2), thể lực và lý lịch chính trị tại Ban CHQS địa phương, đăng ký NV1 vào mã PBH.',
      'Chỉ tuyển thí sinh Nam trên phạm vi toàn quốc, phân tách điểm chuẩn hai miền Bắc – Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01)'],
  }),
];

// ===========================================================================
// 5) SQCB — Trường Sĩ quan Công binh (Trường ĐH Ngô Quyền) (1 ngành)
// ===========================================================================
const SQCB_URL = 'https://tsqcb.edu.vn/';
const sqcbSource = makeSource(SQCB_URL, 'Trường Sĩ quan Công binh (ĐH Ngô Quyền) — Cổng thông tin tuyển sinh');
const sqcbTuition = makeTuition(
  0,
  SQCB_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqcbMajors = [
  createMajor({
    universityId: 'SQCB',
    idx: 1,
    code: '7860228',
    name: 'Chỉ huy kỹ thuật Công binh',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01'],
    tuition: { ...sqcbTuition },
    source: sqcbSource,
    combinationsSource: SQCB_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy kỹ thuật công binh',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.00,
        scale: 30,
        year: 2026,
        source: SQCB_URL,
        combinations: ['A00', 'A01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 24,00 (tiêu chí phụ QDA ≥90, Toán ≥27) / Nam miền Nam 21,80 (tham khảo 2025: Nam miền Bắc 23,00 / Nam miền Nam 23,23).',
      }),
    ],
    durationNote:
      'Chương trình đào tạo sĩ quan chỉ huy kỹ thuật Công binh 4 năm tại Trường Sĩ quan Công binh (Thủ Dầu Một, TP.HCM/Bình Dương).',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01) và ĐGNL quân sự cho thí sinh Nam đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00 hoặc A01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, thể lực và lý lịch chính trị tại Ban CHQS quận/huyện, đăng ký NV1 vào mã SNH.',
      'Chỉ tuyển thí sinh Nam toàn quốc, xét tuyển phân tách hai miền Bắc – Nam (cơ sở đào tạo chính tại Thủ Dầu Một).',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01)'],
  }),
];

// ===========================================================================
// 6) SQTTG — Trường Sĩ quan Tăng – Thiết giáp (1 ngành)
// ===========================================================================
const SQTTG_URL = 'https://siquantangthietgiap.vn/';
const sqttgSource = makeSource(SQTTG_URL, 'Trường Sĩ quan Tăng – Thiết giáp — Cổng thông tin tuyển sinh');
const sqttgTuition = makeTuition(
  0,
  SQTTG_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqttgMajors = [
  createMajor({
    universityId: 'SQTTG',
    idx: 1,
    code: '7860206',
    name: 'Chỉ huy tham mưu Tăng – Thiết giáp',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...sqttgTuition },
    source: sqttgSource,
    combinationsSource: SQTTG_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy tham mưu tăng – thiết giáp',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.40,
        scale: 30,
        year: 2026,
        source: SQTTG_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 24,40 / Nam miền Nam 22,85 (tham khảo 2025: Nam miền Bắc 24,05 / Nam miền Nam 22,36).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Tăng – Thiết giáp 4 năm tại Tam Dương, Vĩnh Phúc.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) cho thí sinh Nam đạt sơ tuyển quân sự Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, tiêu chuẩn chiều cao/thể lực đặc thù kíp xe tăng – thiết giáp và lý lịch chính trị tại Ban CHQS địa phương.',
      'Đăng ký nguyện vọng 1 (NV1) vào mã TGH; chỉ tuyển thí sinh Nam theo hai vùng Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01)'],
  }),
];

// ===========================================================================
// 7) SQPH — Trường Sĩ quan Phòng hóa (1 ngành)
// ===========================================================================
const SQPH_URL = 'https://siquanphonghoa.edu.vn/';
const sqphSource = makeSource(SQPH_URL, 'Trường Sĩ quan Phòng hóa — Cổng thông tin tuyển sinh');
const sqphTuition = makeTuition(
  0,
  SQPH_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqphMajors = [
  createMajor({
    universityId: 'SQPH',
    idx: 1,
    code: '7860229',
    name: 'Chỉ huy kỹ thuật Hóa học',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'C02', 'D07'],
    tuition: { ...sqphTuition },
    source: sqphSource,
    combinationsSource: SQPH_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy kỹ thuật phòng hóa',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 25.05,
        scale: 30,
        year: 2026,
        source: SQPH_URL,
        combinations: ['A00', 'C02', 'D07'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 25,05 / Nam miền Nam 23,96 (tham khảo 2025: Nam miền Bắc 22,99 / Nam miền Nam 22,45).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy kỹ thuật Hóa học 4 năm tại Trường Sĩ quan Phòng hóa.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (chủ đạo tổ hợp A00 cùng C02, D07) cho thí sinh Nam đạt sơ tuyển Bộ Quốc phòng.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/C02/D07) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe, lý lịch chính trị tại Ban CHQS quận/huyện và đặt NV1 vào mã trường HGH.',
      'Chỉ tuyển thí sinh Nam trên cả nước, phân tách điểm chuẩn hai khu vực Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00)'],
  }),
];

// ===========================================================================
// 8) SQDC — Trường Sĩ quan Đặc công (1 ngành)
// ===========================================================================
const SQDC_URL = 'https://tsqdc.edu.vn/';
const sqdcSource = makeSource(SQDC_URL, 'Trường Sĩ quan Đặc công — Cổng thông tin tuyển sinh');
const sqdcTuition = makeTuition(
  0,
  SQDC_URL,
  'Miễn 100% học phí hệ quân sự theo NĐ 238/2025/NĐ-CP (Điều 15).',
);

const sqdcMajors = [
  createMajor({
    universityId: 'SQDC',
    idx: 1,
    code: '7860207',
    name: 'Chỉ huy tham mưu Đặc công',
    field: 'engineering',
    years: 4,
    combos: ['A00', 'A01', 'C01'],
    tuition: { ...sqdcTuition },
    source: sqdcSource,
    combinationsSource: SQDC_URL,
    program: 'Hệ Đại học Quân sự · đào tạo sĩ quan chỉ huy tham mưu đặc công',
    admissionScores: [
      makeScore({
        method: 'thpt',
        value: 24.20,
        scale: 30,
        year: 2026,
        source: SQDC_URL,
        combinations: ['A00', 'A01', 'C01'],
        note: 'Điểm chuẩn THPT 2026 (chỉ tuyển Nam): Nam miền Bắc 24,20 (tiêu chí phụ QDA ≥90, Toán + XLSL ≥28) / Nam miền Nam 23,25 (tham khảo 2025: Nam miền Bắc 22,50 / Nam miền Nam 21,50).',
      }),
    ],
    durationNote: 'Chương trình đào tạo sĩ quan chỉ huy tham mưu Đặc công 4 năm tại Trường Sĩ quan Đặc công.',
    criteriaSummary:
      'Xét tuyển điểm thi tốt nghiệp THPT (A00, A01, C01) và ĐGNL quân đội cho thí sinh Nam đạt sơ tuyển đặc thù binh chủng Đặc công.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00/A01/C01) + Điểm ưu tiên theo quy chế quân đội.',
    requirements: [
      'Bắt buộc đạt vòng sơ tuyển sức khỏe loại 1, thể lực đặc thù và lý lịch chính trị tại Ban CHQS địa phương, đăng ký NV1 vào mã DCH.',
      'Chỉ tuyển thí sinh Nam toàn quốc, phân tách điểm chuẩn hai khu vực Miền Bắc và Miền Nam.',
      'Miễn 100% học phí hệ quân sự theo Nghị định 238/2025/NĐ-CP (Điều 15).',
    ],
    needs: ['Phiếu sơ tuyển quân sự Bộ Quốc phòng và điểm thi THPT (A00/A01)'],
  }),
];

// ===========================================================================
// 9) VHNTQD — Trường Đại học Văn hóa Nghệ thuật Quân đội (6 ngành)
// ===========================================================================
const VHNTQD_URL = 'https://vnq.edu.vn/';
const vhntqdSource = makeSource(
  VHNTQD_URL,
  'Trường Đại học Văn hóa Nghệ thuật Quân đội — Cổng thông tin tuyển sinh',
);
const vhntqdTuition = makeTuition(
  0,
  VHNTQD_URL,
  'Hệ quân sự miễn 100% học phí theo NĐ 238/2025/NĐ-CP (Điều 15); hệ dân sự (nếu mở chỉ tiêu) thu theo khung công lập.',
);

const vhntqdRows = [
  [
    '7210205',
    'Thanh nhạc',
    'media',
    ['N00', 'N02'],
    'aptitude-thpt',
    18.98,
    'Điểm chuẩn 2025 (tổ hợp N02: Ngữ văn + Ký xướng âm + Kỹ thuật thanh nhạc): 18,98 (môn chuyên ngành ≥8,23); hệ quân sự miễn 100% học phí theo NĐ 238/2025 Đ.15 & thi năng khiếu/văn hóa theo thông báo trường.',
    'Thí sinh dự thi năng khiếu Thanh nhạc (hát, ký xướng âm – thẩm âm) kết hợp điểm Ngữ văn theo đề án tuyển sinh của trường.',
  ],
  [
    '7210207',
    'Biểu diễn nhạc cụ',
    'media',
    ['N00', 'N04'],
    'aptitude-thpt',
    21.00,
    'Điểm chuẩn 2025: Biểu diễn nhạc cụ phương Tây (7210207) đạt 21,00 (chuyên ngành ≥7,20); Biểu diễn nhạc cụ truyền thống (7210210) đạt 20,30 (chuyên ngành ≥8,30); hệ quân sự miễn 100% HP NĐ 238/2025 Đ.15.',
    'Thí sinh dự thi năng khiếu Biểu diễn nhạc cụ (phương Tây/truyền thống) và ký xướng âm kết hợp điểm môn Ngữ văn.',
  ],
  [
    '7210203',
    'Sáng tác âm nhạc',
    'media',
    ['N00', 'N05'],
    'aptitude-thpt',
    21.40,
    'Điểm chuẩn 2025 (tổ hợp N05: Ngữ văn + Hòa thanh + Phát triển chủ đề và phổ thơ): 21,40 (môn chuyên ngành ≥7,90); hệ quân sự miễn 100% học phí theo NĐ 238/2025 Đ.15.',
    'Thí sinh dự thi các môn năng khiếu Sáng tác âm nhạc (Hòa thanh, Phát triển chủ đề và phổ thơ) kết hợp điểm Ngữ văn.',
  ],
  [
    '7229042',
    'Quản lý văn hóa',
    'social',
    ['N00', 'N01', 'C00', 'D01'],
    'aptitude-thpt',
    21.40,
    'Điểm chuẩn 2025 (tổ hợp N01: Ngữ văn + Ghi âm xướng âm + Biểu diễn nghệ thuật): 21,40 (biểu diễn ≥8,50); hệ quân sự miễn 100% học phí theo NĐ 238/2025 Đ.15.',
    'Xét tuyển kết hợp điểm văn hóa (Ngữ văn / THPT) với điểm thi năng khiếu nghệ thuật (N01) hoặc tổ hợp văn hóa theo chỉ tiêu từng năm.',
  ],
  [
    '7320101',
    'Báo chí',
    'media',
    ['C00', 'D01'],
    'thpt',
    27.25,
    'Điểm chuẩn THPT 2025 tổ hợp C00: 27,25; hệ quân sự xét tuyển theo chỉ tiêu Bộ Quốc phòng (Nam/Nữ hai miền Bắc–Nam) và miễn 100% học phí NĐ 238/2025 Đ.15.',
    'Xét tuyển điểm thi tốt nghiệp THPT (C00, D01) kết hợp kiểm tra năng khiếu báo chí/sơ tuyển quân sự đối với chỉ tiêu hệ quân sự.',
  ],
  [
    '7210244',
    'Huấn luyện múa',
    'media',
    ['N00'],
    'aptitude-thpt',
    22.75,
    'Điểm chuẩn 2025 (kết hợp văn hóa & năng khiếu múa): 22,75 (môn chuyên ngành ≥8,00); hệ quân sự miễn 100% học phí theo NĐ 238/2025 Đ.15.',
    'Thí sinh dự thi năng khiếu Thực hành múa / Biên đạo – Huấn luyện múa kết hợp điểm môn Ngữ văn theo quy định của trường.',
  ],
];

const vhntqdMajors = vhntqdRows.map(
  ([code, name, field, combos, method, score, note, aptitudeReq], idx) =>
    createMajor({
      universityId: 'VHNTQD',
      idx: idx + 1,
      code,
      name,
      field,
      years: 4,
      combos,
      tuition: { ...vhntqdTuition },
      source: vhntqdSource,
      combinationsSource: VHNTQD_URL,
      program:
        'Hệ Đại học Quân sự (miễn 100% HP) & Dân sự · thi năng khiếu/văn hóa theo thông báo trường',
      admissionScores: [
        makeScore({
          method,
          value: score,
          scale: 30,
          year: 2025,
          source: VHNTQD_URL,
          combinations: combos,
          note,
        }),
      ],
      durationNote:
        'Chương trình đào tạo cử nhân nghệ thuật/báo chí 4 năm tại Trường Đại học Văn hóa Nghệ thuật Quân đội.',
      criteriaSummary:
        'Hệ quân sự bắt buộc qua sơ tuyển quân sự Bộ Quốc phòng và miễn 100% học phí; xét kết hợp điểm văn hóa THPT với điểm thi năng khiếu (hoặc tổ hợp C00/D01 cho Báo chí) theo thông báo từng năm.',
      criteriaFormula:
        method === 'thpt'
          ? 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (C00/D01) + Điểm ưu tiên theo quy chế tuyển sinh.'
          : 'ĐXT /30 = Điểm văn hóa (Ngữ văn) + Điểm các môn thi Năng khiếu (có môn chuyên ngành đạt ngưỡng sàn) + Điểm ưu tiên.',
      requirements: [
        'Đối với chỉ tiêu hệ quân sự: bắt buộc qua sơ tuyển sức khỏe, chính trị tại Ban CHQS địa phương/đơn vị quân đội và đặt NV1 vào mã ZVH (ZNH).',
        aptitudeReq,
        'Hệ quân sự được miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15); mức điểm chuẩn năng khiếu tham chiếu hệ chính quy công bố tại vnq.edu.vn.',
      ],
      needs: [
        'Hồ sơ sơ tuyển quân sự (nếu xét hệ quân sự), điểm thi/học bạ THPT và kết quả thi Năng khiếu tại VHNTQD',
      ],
    }),
);

// ---------------------------------------------------------------------------
// Export all 16 majors
// ---------------------------------------------------------------------------
export const nwPoliceMilitaryCompleteMajors = [
  ...hvqtcandMajors,
  ...kthtcandMajors,
  ...sqctMajors,
  ...sqpbMajors,
  ...sqcbMajors,
  ...sqttgMajors,
  ...sqphMajors,
  ...sqdcMajors,
  ...vhntqdMajors,
];
