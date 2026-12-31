import { fields } from '../shared/domain.mjs';

const CHECKED_AT = '2026-12-28';

const SOURCES = {
  UET: {
    url: 'https://uet.vnu.edu.vn/',
    title: 'Trường Đại học Công nghệ – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.uet.vnu.edu.vn/',
    tuition: 'https://uet.vnu.edu.vn/',
  },
  HUS: {
    url: 'https://hus.vnu.edu.vn/',
    title: 'Trường Đại học Khoa học Tự nhiên – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.hus.vnu.edu.vn/',
    tuition: 'https://hus.vnu.edu.vn/',
  },
  'USSH-HN': {
    url: 'https://ussh.vnu.edu.vn/',
    title: 'Trường Đại học Khoa học Xã hội và Nhân văn – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.ussh.vnu.edu.vn/',
    tuition: 'https://ussh.vnu.edu.vn/',
  },
  ULIS: {
    url: 'https://ulis.vnu.edu.vn/',
    title: 'Trường Đại học Ngoại ngữ – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://ulis.vnu.edu.vn/tuyensinh2026/',
    tuition: 'https://ulis.vnu.edu.vn/',
  },
  UEB: {
    url: 'https://ueb.edu.vn/',
    title: 'Trường Đại học Kinh tế – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.ueb.edu.vn/',
    tuition: 'https://ueb.edu.vn/',
  },
  'UMP-VNU': {
    url: 'https://ump.vnu.edu.vn/',
    title: 'Trường Đại học Y Dược – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://ump.vnu.edu.vn/',
    tuition: 'https://ump.vnu.edu.vn/',
  },
  'UL-VNU': {
    url: 'https://law.vnu.edu.vn/',
    title: 'Trường Đại học Luật – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://law.vnu.edu.vn/',
    tuition: 'https://law.vnu.edu.vn/',
  },
  'UED-VNU': {
    url: 'https://education.vnu.edu.vn/',
    title: 'Trường Đại học Giáo dục – ĐHQG Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://education.vnu.edu.vn/',
    tuition: 'https://education.vnu.edu.vn/',
  },
  HUST: {
    url: 'https://hust.edu.vn/',
    title: 'Đại học Bách khoa Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://ts.hust.edu.vn/',
    tuition: 'https://hust.edu.vn/',
  },
  PTIT: {
    url: 'https://ptit.edu.vn/',
    title: 'Học viện Công nghệ Bưu chính Viễn thông (Cơ sở phía Bắc) — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.ptit.edu.vn/',
    tuition: 'https://ptit.edu.vn/',
  },
  HUCE: {
    url: 'https://huce.edu.vn/',
    title: 'Trường Đại học Xây dựng Hà Nội — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.huce.edu.vn/',
    tuition: 'https://huce.edu.vn/',
  },
  UTC: {
    url: 'https://www.utc.edu.vn/',
    title: 'Trường Đại học Giao thông Vận tải — Cổng thông tin chính thức',
    announcement: 'https://tuyensinh.utc.edu.vn/',
    tuition: 'https://www.utc.edu.vn/',
  },
};

export const northVnuTechUniversities = [
  [
    'UET',
    'Trường Đại học Công nghệ – ĐHQG Hà Nội',
    'QHI',
    'https://uet.vnu.edu.vn/',
    'Đào tạo công nghệ thông tin, trí tuệ nhân tạo, vi mạch, robot và kỹ thuật công nghệ mũi nhọn thuộc ĐHQG Hà Nội.',
    '20 ngành chính quy năm 2026 (CN1–CN21); điểm chuẩn thang 30 áp dụng chung cho THPT và HSA quy đổi.',
    'ĐHQG Hà Nội',
  ],
  [
    'HUS',
    'Trường Đại học Khoa học Tự nhiên – ĐHQG Hà Nội',
    'QHT',
    'https://hus.vnu.edu.vn/',
    'Khoa học cơ bản, toán học, vật lý, hóa học, sinh học, khoa học dữ liệu và công nghệ bán dẫn hàng đầu phía Bắc.',
    '22 ngành/chương trình tiêu biểu 2026 từ QHT01–QHT99 với điểm chuẩn THPT/quy đổi từ HSA và khung học phí 19,1–40 triệu/năm.',
    'ĐHQG Hà Nội',
  ],
  [
    'USSH-HN',
    'Trường Đại học Khoa học Xã hội và Nhân văn – ĐHQG Hà Nội',
    'QHX',
    'https://ussh.vnu.edu.vn/',
    'Khoa học xã hội, nhân văn, báo chí – truyền thông, tâm lý học, du lịch và khu vực học.',
    '22 ngành chủ lực 2026 với điểm chuẩn THPT phân theo nhóm tổ hợp C00 và D/A01 cùng điểm chuẩn HSA tham chiếu.',
    'ĐHQG Hà Nội',
  ],
  [
    'ULIS',
    'Trường Đại học Ngoại ngữ – ĐHQG Hà Nội',
    'QHF',
    'https://ulis.vnu.edu.vn/',
    'Đào tạo sư phạm ngoại ngữ, ngôn ngữ các nước, truyền thông quốc tế và tâm lý học giáo dục.',
    '16 ngành đào tạo 2026; các ngành Sư phạm ngoại ngữ áp dụng chính sách miễn học phí NĐ 116 và hỗ trợ sinh hoạt phí.',
    'ĐHQG Hà Nội',
  ],
  [
    'UEB',
    'Trường Đại học Kinh tế – ĐHQG Hà Nội',
    'QHE',
    'https://ueb.edu.vn/',
    'Kinh tế, kinh tế quốc tế, tài chính – ngân hàng, kế toán và quản trị kinh doanh thuộc ĐHQG Hà Nội.',
    '6 ngành đại học chính quy trong nước 2026 với điểm chuẩn thống nhất THPT và HSA quy đổi.',
    'ĐHQG Hà Nội',
  ],
  [
    'UMP-VNU',
    'Trường Đại học Y Dược – ĐHQG Hà Nội',
    'QHY',
    'https://ump.vnu.edu.vn/',
    'Đào tạo Y khoa, Dược học, Răng – Hàm – Mặt và các ngành kỹ thuật y học, điều dưỡng thuộc ĐHQG Hà Nội.',
    'Đủ 6 ngành chính quy năm 2026 với thời lượng đào tạo chuẩn 4–6 năm và điểm chuẩn THPT/HSA quy đổi.',
    'ĐHQG Hà Nội',
  ],
  [
    'UL-VNU',
    'Trường Đại học Luật – ĐHQG Hà Nội',
    'QHL',
    'https://law.vnu.edu.vn/',
    'Đào tạo Luật học, Luật Kinh doanh, Luật Thương mại quốc tế và định hướng Chất lượng cao thuộc ĐHQG Hà Nội.',
    '4 chương trình trọng điểm 2026 với điểm chuẩn THPT (/30) và điểm chuẩn ĐGNL HSA (/150).',
    'ĐHQG Hà Nội',
  ],
  [
    'UED-VNU',
    'Trường Đại học Giáo dục – ĐHQG Hà Nội',
    'QHS',
    'https://education.vnu.edu.vn/',
    'Đào tạo giáo viên THPT, tiểu học, mầm non, khoa học giáo dục, quản trị công nghệ giáo dục và tâm lý học đường.',
    '15 ngành/chuyên ngành 2026; nhóm Sư phạm và Giáo dục Tiểu học/Mầm non hưởng NĐ 116, nhóm ngoài sư phạm thu học phí theo lộ trình.',
    'ĐHQG Hà Nội',
  ],
  [
    'HUST',
    'Đại học Bách khoa Hà Nội',
    'BKA',
    'https://hust.edu.vn/',
    'Đại học kỹ thuật – công nghệ đầu ngành cả nước về CNTT, AI, tự động hóa, cơ điện tử, điện tử – viễn thông và kinh tế kỹ thuật.',
    '28 chương trình trọng điểm năm 2026 với cả điểm chuẩn THPT (/30) và điểm chuẩn Đánh giá tư duy TSA (/100).',
    'Trường tại Hà Nội',
  ],
  [
    'PTIT',
    'Học viện Công nghệ Bưu chính Viễn thông – Cơ sở phía Bắc',
    'BVH',
    'https://ptit.edu.vn/',
    'Đào tạo mũi nhọn về CNTT, an toàn thông tin, vi mạch bán dẫn, viễn thông, truyền thông đa phương tiện và kinh tế số.',
    '18 ngành chính quy tại cơ sở phía Bắc (BVH) năm 2026 với điểm chuẩn THPT, tổ hợp chuẩn và khung học phí cập nhật.',
    'Trường tại Hà Nội',
  ],
  [
    'HUCE',
    'Trường Đại học Xây dựng Hà Nội',
    'XDA',
    'https://huce.edu.vn/',
    'Trọng điểm quốc gia về kỹ thuật xây dựng, kiến trúc, quy hoạch đô thị, hạ tầng giao thông, tự động hóa và CNTT.',
    '18 ngành/chuyên ngành tiêu biểu tại cơ sở Hà Nội (XDA) năm 2026, tách rõ nhóm ngành kỹ sư 5 năm và cử nhân 4 năm.',
    'Trường tại Hà Nội',
  ],
  [
    'UTC',
    'Trường Đại học Giao thông Vận tải',
    'GHA',
    'https://www.utc.edu.vn/',
    'Đào tạo kỹ thuật công trình giao thông, đường sắt tốc độ cao, ô tô, cơ điện tử, logistics, CNTT và kinh tế vận tải.',
    '20 ngành tại trụ sở chính Hà Nội (GHA) năm 2026 với mã xét tuyển GHA01–GHA32, điểm chuẩn THPT và đơn giá tín chỉ 2026–2027.',
    'Trường tại Hà Nội',
  ],
].map(([id, name, code, website, description, coverage, system]) => ({
  id,
  name,
  code,
  province: 'Hà Nội',
  website,
  description,
  coverage,
  source: {
    url: SOURCES[id].announcement,
    title: SOURCES[id].title,
    kind: 'official',
    checkedAt: CHECKED_AT,
  },
  system,
  institutionType: 'public',
  region: 'Miền Bắc',
}));

export const northVnuTechTuitionRanges = {
  UET: {
    min: 34,
    max: 40,
    label: '34 – 40 triệu/năm (chương trình chuẩn & đặc thù)',
    source: SOURCES.UET.tuition,
  },
  HUS: {
    min: 19.1,
    max: 40,
    label: '19,1 – 40 triệu/năm (2026–2027 tùy nhóm ngành)',
    source: SOURCES.HUS.tuition,
  },
  'USSH-HN': {
    min: 19.1,
    max: 35,
    label: '19,1 – 35 triệu/năm (chương trình chuẩn & CLC)',
    source: SOURCES['USSH-HN'].tuition,
  },
  ULIS: {
    min: 0,
    max: 42,
    label: 'Miễn học phí ngành Sư phạm (NĐ 116) · 31 – 42 triệu/năm ngoài SP',
    source: SOURCES.ULIS.tuition,
  },
  UEB: {
    min: 46,
    max: 54,
    label: '46 – 54 triệu/năm (trong nước 2025–2027)',
    source: SOURCES.UEB.tuition,
  },
  'UMP-VNU': {
    min: 27.6,
    max: 70,
    label: '27,6 – 70 triệu/năm (tùy ngành khối sức khỏe 2025–2027)',
    source: SOURCES['UMP-VNU'].tuition,
  },
  'UL-VNU': {
    min: 27,
    max: 35.8,
    label: '27 – 35,8 triệu/năm (đại trà & chất lượng cao)',
    source: SOURCES['UL-VNU'].tuition,
  },
  'UED-VNU': {
    min: 0,
    max: 19.1,
    label: 'Miễn học phí ngành Sư phạm (NĐ 116) · 17,9 – 19,1 triệu/năm ngoài SP',
    source: SOURCES['UED-VNU'].tuition,
  },
  HUST: {
    min: 28,
    max: 67,
    label: '28 – 35 triệu/năm (CT chuẩn) · 35 – 67 triệu/năm (Elitech/Tiên tiến)',
    source: SOURCES.HUST.tuition,
  },
  PTIT: {
    min: 29.6,
    max: 58.3,
    label: '29,6 – 40,7 triệu/năm (đại trà) · 44,8 – 58,3 triệu/năm (CLC)',
    source: SOURCES.PTIT.tuition,
  },
  HUCE: {
    min: 18.5,
    max: 37,
    label: '18,5 – 20,9 triệu/năm (CT chuẩn) · CLC từ ~37 triệu/năm',
    source: SOURCES.HUCE.tuition,
  },
  UTC: {
    min: 22.5,
    max: 36,
    label: '22,5 – 25,6 triệu/năm (CT chuẩn) · CLC ~36 triệu/năm',
    source: SOURCES.UTC.tuition,
  },
};

export const northVnuTechLocations = {
  UET: {
    lat: 21.0378,
    lng: 105.7825,
    area: 'Nhà E3, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  HUS: {
    lat: 20.9996,
    lng: 105.8055,
    area: '334 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    cluster: 'hanoi-dongda',
    campuses: [
      {
        name: 'Cơ sở chính · Nguyễn Trãi (Thanh Xuân)',
        lat: 20.9996,
        lng: 105.8055,
        area: '334 Nguyễn Trãi, Thanh Xuân, Hà Nội',
        cluster: 'hanoi-dongda',
      },
      {
        name: 'Cơ sở Hòa Lạc (ĐHQGHN)',
        lat: 21.0124,
        lng: 105.5150,
        area: 'Khu đô thị ĐHQGHN, Hòa Lạc, Thạch Thất, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  'USSH-HN': {
    lat: 20.9993,
    lng: 105.8062,
    area: '336 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  ULIS: {
    lat: 21.0411,
    lng: 105.7815,
    area: 'Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  UEB: {
    lat: 21.0370,
    lng: 105.7832,
    area: 'Nhà E4, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  'UMP-VNU': {
    lat: 21.0385,
    lng: 105.7822,
    area: 'Nhà Y1, 144 Xuân Thủy / 2B Phạm Văn Đồng, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  'UL-VNU': {
    lat: 21.0368,
    lng: 105.7830,
    area: 'Nhà E1, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
    campuses: [
      {
        name: 'Cơ sở Xuân Thủy (Cầu Giấy)',
        lat: 21.0368,
        lng: 105.7830,
        area: 'Nhà E1, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
      {
        name: 'Cơ sở Hòa Lạc (HT4)',
        lat: 21.0124,
        lng: 105.5150,
        area: 'Tòa HT4, Khu đô thị ĐHQGHN, Hòa Lạc, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  'UED-VNU': {
    lat: 21.0374,
    lng: 105.7824,
    area: 'Nhà G1, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  HUST: {
    lat: 21.0051,
    lng: 105.8443,
    area: 'Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  PTIT: {
    lat: 20.9806,
    lng: 105.7876,
    area: 'Km10 Nguyễn Trãi, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HUCE: {
    lat: 21.0033,
    lng: 105.8432,
    area: 'Số 55 Giải Phóng, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  UTC: {
    lat: 21.0287,
    lng: 105.8016,
    area: 'Số 3 Cầu Giấy, Láng Thượng, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
};

function buildDuration({ id, universityId, years, source, note, code }) {
  const label = `${years.toLocaleString('vi-VN')} năm`;
  return {
    years,
    programId: id,
    universityId,
    source,
    checkedAt: CHECKED_AT,
    label,
    note,
    quote: `Thời gian đào tạo chuẩn: ${label}.`,
    educationLevel: 'university',
    code,
  };
}

function buildCriteria({
  id,
  universityId,
  code,
  source,
  combinationSource,
  summary,
  formula,
  requirements,
  needs,
  combinations,
}) {
  return {
    year: 2026,
    programId: id,
    universityId,
    programCode: code,
    source,
    combinationSource,
    checkedAt: CHECKED_AT,
    summary,
    formula,
    requirements,
    needs,
    combinations,
  };
}

function buildThptScore({ value, combinations, source, note, methodLabel = 'Xét điểm thi tốt nghiệp THPT' }) {
  return {
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: CHECKED_AT,
    combinations,
    method: 'thpt',
    value,
    scale: 30,
    source,
    methodLabel,
    note,
  };
}

function buildAptitudeScore({ method, value, scale, source, methodLabel, note }) {
  return {
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: CHECKED_AT,
    combinations: [],
    method,
    value,
    scale,
    source,
    methodLabel,
    note,
  };
}

function makeMajor({
  id,
  universityId,
  name,
  code,
  field,
  program,
  tuition,
  combinations,
  combinationsSource,
  sourceUrl,
  sourceTitle,
  admissionScores,
  durationYears,
  durationNote,
  criteriaSummary,
  criteriaFormula,
  criteriaRequirements,
  criteriaNeeds,
  admissionsNote,
}) {
  const fieldData = fields[field];
  if (!fieldData) {
    throw new Error(`Invalid field "${field}" for ${id}`);
  }
  const entry = {
    id,
    universityId,
    name,
    code,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program,
    admissionYear: 2026,
    tuition,
    combinations,
    combinationsSource,
    cutoff: null,
    admissionScores,
    duration: buildDuration({
      id,
      universityId,
      years: durationYears,
      source: sourceUrl,
      note: durationNote,
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId,
      code,
      source: SOURCES[universityId].announcement,
      combinationSource: combinationsSource,
      summary: criteriaSummary,
      formula: criteriaFormula,
      requirements: criteriaRequirements,
      needs: criteriaNeeds,
      combinations,
    }),
    source: {
      url: sourceUrl,
      title: sourceTitle,
      kind: 'official',
      checkedAt: CHECKED_AT,
    },
    verified: true,
  };
  if (admissionsNote) {
    entry.admissionsNote = admissionsNote;
  }
  return entry;
}

const ND116_TUITION = (source) => ({
  value: 0,
  period: 'năm học',
  year: '2026–2027',
  approximate: false,
  source,
  note: 'Miễn 100% học phí + hỗ trợ 3,63 triệu/tháng theo NĐ 116 & NĐ 60/2025',
});

// ---------------------------------------------------------------------------
// 1. UET (QHI) — 20 majors
// ---------------------------------------------------------------------------
const uetRows = [
  ['CN1', '7480201', 'Công nghệ thông tin', 'it', 25.00, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN2', '7480106', 'Kỹ thuật máy tính', 'engineering', 26.63, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN3', '7520401', 'Vật lý kỹ thuật', 'engineering', 25.41, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN4', '7520101', 'Cơ kỹ thuật', 'engineering', 26.13, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN5', '7580201', 'Công nghệ kỹ thuật xây dựng', 'engineering', 22.51, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN6', '7520114', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 26.86, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN7', '7520121', 'Kỹ thuật hàng không vũ trụ', 'engineering', 24.49, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN8', '7480101', 'Khoa học máy tính', 'it', 26.86, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN9', '7520207', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', 26.29, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN10', '7519002', 'Công nghệ nông nghiệp', 'bio', 22.00, ['A00', 'A01', 'A02', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN11', '7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 27.78, ['A00', 'A01', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN12', '7480107', 'Trí tuệ nhân tạo', 'it', 26.26, ['A00', 'A01', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN13', '7520406', 'Kỹ thuật năng lượng', 'engineering', 25.25, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN14', '7480104', 'Hệ thống thông tin', 'it', 25.85, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN15', '7480102', 'Mạng máy tính và truyền thông dữ liệu', 'it', 26.00, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN17', '7520107', 'Kỹ thuật Robot', 'engineering', 26.05, ['A00', 'A01', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN18', '75290A1', 'Thiết kế công nghiệp và Đồ họa', 'media', 23.00, ['A00', 'A01', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN19', '7520309', 'Công nghệ vật liệu', 'engineering', 25.67, ['A00', 'A01', 'X06'], 34_000_000, 'Chuẩn'],
  ['CN20', '7460108', 'Khoa học dữ liệu', 'it', 26.85, ['A00', 'A01', 'X06'], 40_000_000, 'Đặc thù'],
  ['CN21', '7420201', 'Công nghệ sinh học', 'bio', 22.48, ['A00', 'A01', 'A02', 'X06'], 34_000_000, 'Chuẩn'],
];

const uetMajors = uetRows.map(([admCode, code, name, field, cutoff, combos, fee, track]) =>
  makeMajor({
    id: `UET-${admCode}`,
    universityId: 'UET',
    name,
    code,
    field,
    program: `Chương trình ${track} · mã xét tuyển ${admCode}`,
    tuition: {
      value: fee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: SOURCES.UET.tuition,
      note: `Học phí tham khảo ĐH Công nghệ – ĐHQGHN (${(fee / 1_000_000).toLocaleString('vi-VN')} triệu/năm cho nhóm ${track}; khung toàn trường 34–40 triệu/năm).`,
    },
    combinations: combos,
    combinationsSource: SOURCES.UET.announcement,
    sourceUrl: SOURCES.UET.url,
    sourceTitle: SOURCES.UET.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES.UET.announcement,
        note: `Điểm chuẩn 2026 mã ${admCode} (${code}) thang 30, áp dụng chung cho điểm thi THPT và điểm HSA quy đổi theo bảng phân vị ĐHQGHN.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình cử nhân/kỹ sư 4 năm (130–145 tín chỉ) tại Trường ĐH Công nghệ – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, điểm thi Đánh giá năng lực HSA ĐHQGHN quy đổi về thang 30, chứng chỉ quốc tế SAT/IELTS và xét tuyển thẳng.',
    criteriaFormula: 'ĐXT /30 = Tổng 3 môn tổ hợp (hoặc điểm HSA quy đổi theo bảng phân vị ĐHQGHN) + Điểm cộng/ưu tiên theo quy định.',
    criteriaRequirements: [
      `Mã xét tuyển ${admCode} (${code}) áp dụng điểm chuẩn thống nhất giữa các tổ hợp ${combos.join(', ')}.`,
      'Ngưỡng sàn nhận hồ sơ 24,0 điểm đối với nhóm CNTT/AI/KHDL/ĐTVT và 22,0 điểm đối với các ngành kỹ thuật còn lại.',
    ],
    criteriaNeeds: ['Điểm thi THPT tổ hợp A00/A01/X06 hoặc điểm thi HSA ĐHQGHN (tối đa 150)'],
  })
);

// ---------------------------------------------------------------------------
// 2. HUS (QHT) — 22 majors
// ---------------------------------------------------------------------------
const husRows = [
  ['QHT01', '7460101', 'Toán học', 'science', 26.35, ['A00', 'A01', 'C01', 'D07', 'D08', 'X26']],
  ['QHT02', '7460117', 'Toán tin', 'science', 25.69, ['A00', 'A01', 'C01', 'D07', 'D08', 'X26']],
  ['QHT98', '7480101', 'Khoa học máy tính và thông tin', 'it', 25.28, ['A00', 'A01', 'C01', 'D07', 'D08', 'X26']],
  ['QHT93', '7460108', 'Khoa học dữ liệu', 'it', 26.06, ['A00', 'A01', 'C01', 'D07', 'D08', 'X26']],
  ['QHT94', '7520208', 'Kỹ thuật điện tử và tin học', 'engineering', 24.95, ['A00', 'A01', 'C01', 'X06', 'X26']],
  ['QHT99', '7440122', 'Công nghệ bán dẫn', 'engineering', 25.43, ['A00', 'A01', 'A02', 'B00', 'C01', 'C02', 'D07', 'X06']],
  ['QHT03', '7440102', 'Vật lý học', 'science', 24.74, ['A00', 'A01', 'A02', 'C01', 'D07']],
  ['QHT04', '7440122', 'Khoa học vật liệu', 'science', 24.80, ['A00', 'A01', 'B00', 'C01', 'C02', 'D07']],
  ['QHT05', '7520402', 'Công nghệ kỹ thuật hạt nhân', 'engineering', 24.40, ['A00', 'A01', 'C01', 'D07']],
  ['QHT06', '7440112', 'Hóa học', 'science', 24.73, ['A00', 'B00', 'C02', 'D07']],
  ['QHT07', '7510401', 'Công nghệ kỹ thuật hóa học', 'engineering', 24.48, ['A00', 'B00', 'C02', 'D07']],
  ['QHT43', '7720203', 'Hóa dược', 'health', 23.85, ['A00', 'B00', 'C02', 'D07']],
  ['QHT08', '7420101', 'Sinh học', 'bio', 22.00, ['A00', 'A02', 'B00', 'B08', 'D08']],
  ['QHT09', '7420201', 'Công nghệ sinh học', 'bio', 23.20, ['A00', 'A02', 'B00', 'B08', 'D08']],
  ['QHT81', '7420205', 'Sinh dược học', 'bio', 22.24, ['A00', 'A02', 'B00', 'B08', 'D08']],
  ['QHT96', '7540101', 'Khoa học và công nghệ thực phẩm', 'bio', 23.58, ['A00', 'B00', 'D07', 'D08']],
  ['QHT10', '7440217', 'Địa lý tự nhiên', 'science', 24.20, ['A00', 'A01', 'A04', 'C04', 'D01', 'D10']],
  ['QHT13', '7440301', 'Khoa học môi trường', 'environment', 22.23, ['A00', 'A01', 'B00', 'D01', 'D07']],
  ['QHT15', '7510406', 'Công nghệ kỹ thuật môi trường', 'environment', 22.64, ['A00', 'A01', 'B00', 'D07']],
  ['QHT18', '7440201', 'Địa chất học', 'science', 23.23, ['A00', 'A01', 'B00', 'C01', 'D07']],
  ['QHT16', '7440222', 'Khí tượng và khí hậu học', 'science', 23.22, ['A00', 'A01', 'C01', 'D01', 'D07']],
  ['QHT17', '7440228', 'Hải dương học', 'science', 22.40, ['A00', 'A01', 'C01', 'D01', 'D07']],
];

const husMajors = husRows.map(([admCode, code, name, field, cutoff, combos]) =>
  makeMajor({
    id: `HUS-${admCode}`,
    universityId: 'HUS',
    name,
    code,
    field,
    program: `Đại học chính quy · mã xét tuyển ${admCode}`,
    tuition: {
      value: 19_100_000,
      maxValue: 40_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES.HUS.tuition,
      note: 'Khung học phí 2026–2027 dự kiến 19,1–40 triệu/năm tùy nhóm ngành (khoa học cơ bản mức thấp, công nghệ/bán dẫn/dữ liệu mức cao).',
    },
    combinations: combos,
    combinationsSource: SOURCES.HUS.announcement,
    sourceUrl: SOURCES.HUS.url,
    sourceTitle: SOURCES.HUS.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES.HUS.announcement,
        note: `Điểm chuẩn 2026 mã ${admCode} quy về thang 30, áp dụng chung cho THPT (PT100), HSA (PT401) và chứng chỉ quốc tế quy đổi.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình cử nhân khoa học chuẩn 4 năm tại Trường ĐH Khoa học Tự nhiên – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển theo điểm thi tốt nghiệp THPT, điểm ĐGNL HSA của ĐHQGHN, chứng chỉ SAT/A-Level và xét kết hợp chứng chỉ ngoại ngữ.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm HSA/SAT quy đổi tương đương theo bảng ĐHQGHN) + Điểm ưu tiên.',
    criteriaRequirements: [
      `Mã xét tuyển ${admCode} (mã ngành ${code}) áp dụng ngưỡng điểm chuẩn thống nhất giữa các phương thức sau quy đổi.`,
      'Một số ngành mới (Công nghệ bán dẫn, KHMT) có thể tổ chức học tập giai đoạn đầu tại cơ sở Hòa Lạc theo kế hoạch ĐHQGHN.',
    ],
    criteriaNeeds: ['Điểm thi THPT các tổ hợp tự nhiên hoặc điểm HSA ĐHQGHN'],
  })
);

// ---------------------------------------------------------------------------
// 3. USSH-HN (QHX) — 22 majors
// ---------------------------------------------------------------------------
const usshRows = [
  ['QHX01', '7320101', 'Báo chí', 'media', 22.00, null, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX29', '7320104', 'Truyền thông đa phương tiện', 'media', 25.50, null, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX15', '7320108', 'Quan hệ công chúng', 'media', 24.20, null, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX21', '7310401', 'Tâm lý học', 'social', 25.00, 105, ['D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX06', '7310608', 'Đông phương học', 'language', 23.23, null, ['D01', 'D04', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX08', '7310614', 'Hàn Quốc học', 'language', 22.73, null, ['D01', 'D09', 'D10', 'D11', 'D14', 'D15', 'DD2']],
  ['QHX14', '7310613', 'Nhật Bản học', 'language', 21.60, null, ['A01', 'D01', 'D06', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX05', '7310620', 'Đông Nam Á học', 'language', 21.50, null, ['D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX20', '7310601', 'Quốc tế học', 'language', 22.00, 85, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX28', '7310301', 'Xã hội học', 'social', 23.93, 87, ['C00', 'A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15'], 'Tổ hợp C00: 23,93; các tổ hợp A01/D01/D09/D10/D11/D14/D15: 22,43.'],
  ['QHX03', '7760101', 'Công tác xã hội', 'social', 25.17, null, ['C00', 'A01', 'D01', 'D09', 'D14', 'D15'], 'Tổ hợp C00: 25,17; các tổ hợp A01/D01/D09/D14/D15: 23,67.'],
  ['QHX17', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 22.50, null, ['D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX18', '7810201', 'Quản trị khách sạn', 'tourism', 21.24, 80, ['D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX26', '7229030', 'Văn học', 'social', 25.41, null, ['C00', 'D01', 'D09', 'D10', 'D14', 'D15']],
  ['QHX10', '7229010', 'Lịch sử', 'social', 25.50, null, ['C00', 'D01', 'D09', 'D14', 'D15'], 'Tổ hợp C00: 25,50; các tổ hợp D01/D09/D14/D15: 24,00.'],
  ['QHX24', '7229001', 'Triết học', 'social', 22.75, null, ['C00', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15'], 'Tổ hợp C00: 22,75; các tổ hợp D01/D09/D10/D11/D14/D15: 21,25.'],
  ['QHX02', '7310201', 'Chính trị học', 'social', 24.20, null, ['C00', 'D01', 'D09', 'D14', 'D15'], 'Tổ hợp C00: 24,20; các tổ hợp D01/D09/D14/D15: 22,70.'],
  ['QHX09', '7340412', 'Khoa học quản lý', 'business', 19.00, null, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX19', '7340406', 'Quản trị văn phòng', 'business', 19.50, null, ['A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15']],
  ['QHX12', '7229020', 'Ngôn ngữ học', 'social', 23.35, null, ['C00', 'A01', 'D01', 'D09', 'D14', 'D15'], 'Tổ hợp C00: 23,35; các tổ hợp A01/D01/D09/D14/D15: 21,85.'],
  ['QHX11', '7320303', 'Lưu trữ học', 'social', 23.57, null, ['C00', 'D01', 'D09', 'D14', 'D15'], 'Tổ hợp C00: 23,57; các tổ hợp D01/D09/D14/D15: 22,07.'],
  ['QHX27', '7310630', 'Việt Nam học', 'language', 23.00, null, ['C00', 'A01', 'D01', 'D09', 'D10', 'D11', 'D14', 'D15'], 'Tổ hợp C00: 23,00; các tổ hợp A01/D01/D09/D10/D11/D14/D15: 21,50.'],
];

const usshMajors = usshRows.map(([admCode, code, name, field, cutoff, hsaCutoff, combos, comboNote]) => {
  const scores = [
    buildThptScore({
      value: cutoff,
      combinations: combos,
      source: SOURCES['USSH-HN'].announcement,
      note: comboNote
        ? `Điểm chuẩn THPT 2026 mã ${admCode}: ${comboNote}`
        : `Điểm chuẩn THPT 2026 mã ${admCode} (${code}), thang 30.`,
    }),
  ];
  if (hsaCutoff) {
    scores.push(
      buildAptitudeScore({
        method: 'dgnl-hn',
        value: hsaCutoff,
        scale: 150,
        source: SOURCES['USSH-HN'].announcement,
        methodLabel: 'Điểm thi Đánh giá năng lực HSA (ĐHQGHN)',
        note: `Điểm chuẩn HSA (thang 150, bài thi Q21) năm 2026 của ngành ${name}: ${hsaCutoff}/150.`,
      })
    );
  }
  return makeMajor({
    id: `USSH-HN-${admCode}`,
    universityId: 'USSH-HN',
    name,
    code,
    field,
    program: `Đại học chính quy · mã xét tuyển ${admCode}`,
    tuition: {
      value: 19_100_000,
      maxValue: 35_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES['USSH-HN'].tuition,
      note: 'Học phí chương trình chuẩn từ 19,1–35 triệu đồng/năm tùy nhóm ngành (KHXH thuần túy, Báo chí – Truyền thông, CLC).',
    },
    combinations: combos,
    combinationsSource: SOURCES['USSH-HN'].announcement,
    sourceUrl: SOURCES['USSH-HN'].url,
    sourceTitle: SOURCES['USSH-HN'].title,
    admissionScores: scores,
    durationYears: 4,
    durationNote: 'Chương trình cử nhân 4 năm tại Trường ĐH Khoa học Xã hội và Nhân văn – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển thẳng, xét kết quả thi Đánh giá năng lực HSA (mã bài thi Q21) và điểm thi tốt nghiệp THPT.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc HSA quy đổi tương đương theo bảng phân vị ĐHQGHN) + Ưu tiên.',
    criteriaRequirements: [
      comboNote || `Mã ${admCode} xét tuyển công bằng giữa các tổ hợp ${combos.join(', ')}.`,
      'Áp dụng tiêu chí phụ theo thứ tự nguyện vọng nếu thí sinh bằng điểm ở cuối danh sách.',
    ],
    criteriaNeeds: ['Điểm thi THPT theo tổ hợp C00/D01/A01 hoặc kết quả thi HSA (mã bài Q21)'],
  });
});

// ---------------------------------------------------------------------------
// 4. ULIS (QHF) — 16 majors
// ---------------------------------------------------------------------------
const ulisRows = [
  ['7140231', 'Sư phạm tiếng Anh', 'education', 28.12, ['D01', 'A01', 'D07', 'D14', 'D15'], true],
  ['7140234', 'Sư phạm tiếng Trung Quốc', 'education', 28.11, ['D01', 'D04', 'D14', 'D15'], true],
  ['7140236', 'Sư phạm tiếng Nhật', 'education', 27.10, ['D01', 'D06', 'D14', 'D15'], true],
  ['7140237', 'Sư phạm tiếng Hàn Quốc', 'education', 27.60, ['D01', 'DD2', 'D14', 'D15'], true],
  ['7140235', 'Sư phạm tiếng Đức', 'education', 26.10, ['D01', 'D05', 'D14', 'D15'], true],
  ['7220201', 'Ngôn ngữ Anh', 'language', 25.92, ['D01', 'A01', 'D07', 'D14', 'D15'], false],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 25.65, ['D01', 'D04', 'D14', 'D15'], false],
  ['7220209', 'Ngôn ngữ Nhật', 'language', 23.00, ['D01', 'D06', 'D14', 'D15'], false],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 24.30, ['D01', 'DD2', 'D14', 'D15'], false],
  ['7220203', 'Ngôn ngữ Pháp', 'language', 21.45, ['D01', 'D03', 'D14', 'D15'], false],
  ['7220205', 'Ngôn ngữ Đức', 'language', 22.80, ['D01', 'D05', 'D14', 'D15'], false],
  ['7220202', 'Ngôn ngữ Nga', 'language', 22.15, ['D01', 'D02', 'D14', 'D15'], false],
  ['7220211', 'Ngôn ngữ Ả Rập', 'language', 21.05, ['D01', 'D14', 'D15'], false],
  ['7220101', 'Tiếng Việt và Văn hóa Việt Nam', 'language', 22.26, ['D01', 'D14', 'D15'], false],
  ['7320107', 'Truyền thông quốc tế', 'media', 24.49, ['D01', 'A01', 'D14', 'D15'], false],
  ['7310403', 'Tâm lý học giáo dục', 'education', 22.05, ['D01', 'A01', 'D14', 'D15'], false],
];

const ulisMajors = ulisRows.map(([code, name, field, cutoff, combos, isPedagogy]) => {
  const isLowerFee = ['7220202', '7220211', '7220101', '7320107', '7310403'].includes(code);
  const tuition = isPedagogy
    ? ND116_TUITION(SOURCES.ULIS.tuition)
    : {
        value: isLowerFee ? 31_000_000 : 42_000_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: SOURCES.ULIS.tuition,
        note: isLowerFee
          ? 'Mức 3,1 triệu đồng/tháng (~31 triệu/năm; ~860.000 đồng/tín chỉ) áp dụng cho nhóm Ngôn ngữ Nga, Ả Rập, Tiếng Việt & VHVN, Truyền thông quốc tế, Tâm lý học giáo dục.'
          : 'Mức 4,2 triệu đồng/tháng (~42 triệu/năm; ~1.160.000 đồng/tín chỉ) áp dụng cho nhóm Ngôn ngữ Anh, Trung, Nhật, Hàn, Pháp, Đức.',
      };
  return makeMajor({
    id: `ULIS-${code}`,
    universityId: 'ULIS',
    name,
    code,
    field,
    program: isPedagogy ? 'Cử nhân Sư phạm chính quy (NĐ 116)' : 'Cử nhân chính quy',
    tuition,
    combinations: combos,
    combinationsSource: SOURCES.ULIS.announcement,
    sourceUrl: SOURCES.ULIS.url,
    sourceTitle: SOURCES.ULIS.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES.ULIS.announcement,
        note: `Điểm chuẩn 2026 ngành ${name} (${code}) thang 30, áp dụng chung cho các tổ hợp và phương thức xét tuyển của ULIS.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình cử nhân 4 năm tại Trường ĐH Ngoại ngữ – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển thẳng, xét điểm thi THPT, kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS, HSK, JLPT, TOPIK...) và kết quả thi HSA (có hợp phần Tiếng Anh).',
    criteriaFormula: 'ĐXT /30 = Quy đổi tổ hợp 3 môn (kết hợp quy đổi chứng chỉ ngoại ngữ nếu có) hoặc điểm HSA quy đổi + Điểm cộng/ưu tiên.',
    criteriaRequirements: [
      isPedagogy
        ? 'Ngành Sư phạm thuộc diện hưởng hỗ trợ học phí và sinh hoạt phí theo Nghị định 116 (đối với chỉ tiêu đặt hàng/đăng ký cam kết).'
        : 'Các ngành Ngôn ngữ áp dụng một mức điểm chuẩn chung cho tất cả tổ hợp xét tuyển.',
      'Có thể quy đổi chứng chỉ ngoại ngữ quốc tế (IELTS/HSK/JLPT/TOPIK...) theo bảng quy đổi hằng năm của ULIS.',
    ],
    criteriaNeeds: ['Điểm thi THPT / HSA ĐHQGHN hoặc chứng chỉ ngoại ngữ quốc tế tương ứng'],
  });
});

// ---------------------------------------------------------------------------
// 5. UEB (QHE) — 6 majors
// ---------------------------------------------------------------------------
const uebRows = [
  ['7310106', 'Kinh tế quốc tế', 'business', 25.17],
  ['7340301', 'Kế toán', 'business', 24.54],
  ['7310101', 'Kinh tế', 'business', 24.44],
  ['7340101', 'Quản trị kinh doanh', 'business', 24.40],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 24.40],
  ['7310105', 'Kinh tế phát triển', 'business', 24.20],
];
const uebCombos = ['A01', 'D01', 'D09', 'D10', 'C01', 'C03', 'C04', 'X01'];

const uebMajors = uebRows.map(([code, name, field, cutoff]) =>
  makeMajor({
    id: `UEB-${code}`,
    universityId: 'UEB',
    name,
    code,
    field,
    program: 'Cử nhân chính quy trong nước (QHE)',
    tuition: {
      value: 46_000_000,
      maxValue: 48_000_000,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: SOURCES.UEB.tuition,
      note: 'Học phí hệ chính quy trong nước năm 2025–2026 khoảng 46 triệu/năm (4,6 triệu/tháng), dự kiến 2026–2027 khoảng 48 triệu/năm (4,8 triệu/tháng).',
    },
    combinations: uebCombos,
    combinationsSource: SOURCES.UEB.announcement,
    sourceUrl: SOURCES.UEB.url,
    sourceTitle: SOURCES.UEB.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: uebCombos,
        source: SOURCES.UEB.announcement,
        note: `Điểm chuẩn 2026 ngành ${name} (${code}) thang 30, áp dụng chung cho điểm thi THPT và điểm HSA (PT401) quy đổi.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình cử nhân 4 năm tại Trường ĐH Kinh tế – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển điểm thi tốt nghiệp THPT, xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS/TOEFL) và kết quả thi ĐGNL HSA ĐHQGHN.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm HSA quy đổi tương đương theo ĐHQGHN) + Ưu tiên.',
    criteriaRequirements: [
      'Áp dụng mức điểm chuẩn thống nhất giữa THPT và HSA quy đổi thang 30.',
      'Chứng chỉ ngoại ngữ quốc tế được dùng trong diện xét kết hợp theo bảng quy đổi của UEB.',
    ],
    criteriaNeeds: ['Điểm thi THPT thuộc A01/D01/D09/D10/C01/C03/C04/X01 hoặc điểm HSA ĐHQGHN'],
  })
);

// ---------------------------------------------------------------------------
// 6. UMP-VNU (QHY) — 6 majors
// ---------------------------------------------------------------------------
const umpRows = [
  ['7720101', 'Y khoa', 'health', 27.43, ['B00', 'D08'], 6, 55_000_000, 70_000_000],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 27.19, ['B00', 'D08'], 6, 55_000_000, 70_000_000],
  ['7720201', 'Dược học', 'health', 23.39, ['A00', 'D07'], 5, 51_000_000, 70_000_000],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 23.21, ['B00', 'D08'], 4, 27_600_000, 53_200_000],
  ['7720301', 'Điều dưỡng', 'health', 22.76, ['B00', 'D08'], 4, 27_600_000, 53_200_000],
  ['7720602', 'Kỹ thuật hình ảnh y học', 'health', 22.51, ['B00', 'D08'], 4, 27_600_000, 53_200_000],
];

const umpMajors = umpRows.map(([code, name, field, cutoff, combos, years, minFee, maxFee]) =>
  makeMajor({
    id: `UMP-VNU-${code}`,
    universityId: 'UMP-VNU',
    name,
    code,
    field,
    program: `Đại học chính quy · đào tạo ${years} năm`,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: SOURCES['UMP-VNU'].tuition,
      note: `Khung học phí công bố giai đoạn 2025–2027 (${(minFee / 1_000_000).toLocaleString('vi-VN')} – ${(maxFee / 1_000_000).toLocaleString('vi-VN')} triệu/năm theo lộ trình tự chủ nhóm 2).`,
    },
    combinations: combos,
    combinationsSource: SOURCES['UMP-VNU'].announcement,
    sourceUrl: SOURCES['UMP-VNU'].url,
    sourceTitle: SOURCES['UMP-VNU'].title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES['UMP-VNU'].announcement,
        note: `Điểm chuẩn 2026 ngành ${name} (${code}) thang 30, áp dụng chung cho THPT và phương thức quy đổi của ĐHQGHN.`,
      }),
    ],
    durationYears: years,
    durationNote: `Chương trình đào tạo ${years} năm (${years === 6 ? 'Bác sĩ' : years === 5 ? 'Dược sĩ' : 'Cử nhân'}) tại Trường ĐH Y Dược – ĐHQGHN.`,
    criteriaSummary: 'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, điểm ĐGNL HSA ĐHQGHN (Q00) và xét kết hợp chứng chỉ ngoại ngữ quốc tế.',
    criteriaFormula: 'ĐXT /30 = Tổng 3 môn tổ hợp (hoặc điểm HSA quy đổi về thang 30) + Điểm ưu tiên; đáp ứng ngưỡng đảm bảo chất lượng đầu vào khối sức khỏe của Bộ GD&ĐT.',
    criteriaRequirements: [
      `Thời gian đào tạo chuẩn ${years} năm; thí sinh cần đạt ngưỡng sàn khối ngành Sức khỏe có cấp chứng chỉ hành nghề theo quy định Bộ GD&ĐT.`,
      `Tổ hợp xét tuyển chính thức: ${combos.join(', ')}.`,
    ],
    criteriaNeeds: [`Điểm thi THPT (${combos.join('/')}) hoặc điểm thi HSA ĐHQGHN`],
  })
);

// ---------------------------------------------------------------------------
// 7. UL-VNU (QHL) — 4 programs
// ---------------------------------------------------------------------------
const ulCombos = ['A01', 'A07', 'C01', 'C02', 'C03', 'C04', 'D01', 'D03', 'D14', 'D15'];
const ulRows = [
  ['7380101', 'Luật', 'law', 24.52, 102, 27_030_000, 30_430_000, 'Chương trình chuẩn'],
  ['7380107', 'Luật kinh doanh', 'law', 24.83, 104, 28_620_000, 31_800_000, 'Mã ngành Luật Kinh tế (7380107) · chương trình Luật Kinh doanh'],
  ['7380109', 'Luật thương mại quốc tế', 'law', 24.50, 101, 28_620_000, 31_800_000, 'Chương trình chuẩn'],
  ['7380101-CLC', 'Luật chất lượng cao', 'law', 24.52, 102, 31_800_000, 35_800_000, 'Định hướng Chất lượng cao tuyển chọn từ đầu vào ngành Luật (7380101)'],
];

const ulMajors = ulRows.map(([code, name, field, thptCutoff, hsaCutoff, minFee, maxFee, progNote]) =>
  makeMajor({
    id: `UL-VNU-${code}`,
    universityId: 'UL-VNU',
    name,
    code: code.replace('-CLC', ''),
    field,
    program: progNote,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: SOURCES['UL-VNU'].tuition,
      note: `Học phí tham khảo giai đoạn 2025–2027 (${(minFee / 1_000_000).toLocaleString('vi-VN')} – ${(maxFee / 1_000_000).toLocaleString('vi-VN')} triệu/năm).`,
    },
    combinations: ulCombos,
    combinationsSource: SOURCES['UL-VNU'].announcement,
    sourceUrl: SOURCES['UL-VNU'].url,
    sourceTitle: SOURCES['UL-VNU'].title,
    admissionScores: [
      buildThptScore({
        value: thptCutoff,
        combinations: ulCombos,
        source: SOURCES['UL-VNU'].announcement,
        note: `Điểm chuẩn 2026 ngành ${name} thang 30.`,
      }),
      buildAptitudeScore({
        method: 'dgnl-hn',
        value: hsaCutoff,
        scale: 150,
        source: SOURCES['UL-VNU'].announcement,
        methodLabel: 'Điểm thi Đánh giá năng lực HSA (ĐHQGHN)',
        note: `Điểm chuẩn ĐGNL HSA (thang 150, mã bài thi Q00) năm 2026 của ${name}: ${hsaCutoff}/150.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình cử nhân Luật 4 năm tại Trường ĐH Luật – ĐHQGHN.',
    criteriaSummary: 'Xét điểm thi tốt nghiệp THPT (PT100), kết quả thi Đánh giá năng lực HSA ĐHQGHN (PT401) và xét kết hợp chứng chỉ ngoại ngữ quốc tế.',
    criteriaFormula: 'ĐXT THPT /30 = Tổng 3 môn tổ hợp + Ưu tiên; ĐXT HSA /150 = Tổng điểm bài thi HSA (Q00) quy đổi theo đề án.',
    criteriaRequirements: [
      `${progNote}; xét tuyển công bằng giữa 10 tổ hợp ${ulCombos.join(', ')}.`,
      'Sinh viên trúng tuyển ngành Luật có thể đăng ký xét chọn vào chương trình Chất lượng cao theo chỉ tiêu và chuẩn tiếng Anh của trường.',
    ],
    criteriaNeeds: ['Điểm thi THPT thuộc 10 tổ hợp xét tuyển hoặc điểm HSA ĐHQGHN'],
  })
);

// ---------------------------------------------------------------------------
// 8. UED-VNU (QHS) — 15 majors
// ---------------------------------------------------------------------------
const uedRows = [
  ['QHS01', '7140209', 'Sư phạm Toán học', 'education', 27.55, ['A00', 'A01', 'B00', 'B03', 'C01', 'C02', 'D01'], true],
  ['QHS02', '7140211', 'Sư phạm Vật lý', 'education', 26.72, ['A00', 'A01', 'A02', 'C01'], true],
  ['QHS03', '7140212', 'Sư phạm Hóa học', 'education', 27.16, ['A00', 'B00', 'C02', 'D07'], true],
  ['QHS04', '7140213', 'Sư phạm Sinh học', 'education', 25.55, ['A00', 'A02', 'B00', 'B03', 'B08'], true],
  ['QHS05', '7140247', 'Sư phạm Khoa học tự nhiên', 'education', 25.55, ['A00', 'A01', 'A02', 'B00', 'D07'], true],
  ['QHS06', '7140217', 'Sư phạm Ngữ văn', 'education', 27.19, ['C00', 'C03', 'C04', 'D01', 'D14', 'D15'], true],
  ['QHS07', '7140218', 'Sư phạm Lịch sử', 'education', 27.18, ['C00', 'C03', 'D09', 'D14', 'A07'], true],
  ['QHS08', '7140249', 'Sư phạm Lịch sử và Địa lý', 'education', 25.28, ['C00', 'C03', 'C04', 'D09', 'D14', 'D15', 'A07'], true],
  ['QHS09', '7140201', 'Giáo dục Mầm non', 'education', 25.85, ['A00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], true],
  ['QHS10', '7140202', 'Giáo dục Tiểu học', 'education', 27.18, ['A00', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], true],
  ['QHS11', '7140101', 'Khoa học giáo dục', 'education', 19.50, ['A00', 'A01', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], false],
  ['QHS11-QT', '7140114', 'Quản trị trường học', 'education', 19.50, ['A00', 'A01', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], false],
  ['QHS11-CN', '7140103', 'Quản trị công nghệ giáo dục', 'education', 19.50, ['A00', 'A01', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], false],
  ['QHS12', '7310401', 'Tâm lý học', 'education', 22.25, ['A00', 'A01', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], false],
  ['QHS12-TV', '7140118', 'Tham vấn học đường', 'education', 22.25, ['A00', 'A01', 'B00', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D04'], false],
];

const uedMajors = uedRows.map(([admCode, code, name, field, cutoff, combos, isPedagogy]) =>
  makeMajor({
    id: `UED-VNU-${admCode}`,
    universityId: 'UED-VNU',
    name,
    code,
    field,
    program: isPedagogy
      ? `Sư phạm chính quy · mã xét tuyển ${admCode} (NĐ 116)`
      : `Cử nhân ngoài sư phạm · nhóm xét tuyển ${admCode.split('-')[0]}`,
    tuition: isPedagogy
      ? ND116_TUITION(SOURCES['UED-VNU'].tuition)
      : {
          value: 17_900_000,
          maxValue: 19_100_000,
          period: 'năm học',
          year: '2025–2026',
          approximate: true,
          source: SOURCES['UED-VNU'].tuition,
          note: 'Nhóm ngành ngoài Sư phạm (QHS11, QHS12) áp dụng mức học phí khoảng 17,9–19,1 triệu đồng/năm học.',
        },
    combinations: combos,
    combinationsSource: SOURCES['UED-VNU'].announcement,
    sourceUrl: SOURCES['UED-VNU'].url,
    sourceTitle: SOURCES['UED-VNU'].title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES['UED-VNU'].announcement,
        note: `Điểm chuẩn 2026 mã ${admCode.split('-')[0]} (${name}) thang 30.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình đào tạo 4 năm tại Trường ĐH Giáo dục – ĐHQGHN.',
    criteriaSummary: 'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, kết quả ĐGNL HSA ĐHQGHN và chứng chỉ quốc tế SAT/A-Level kết hợp ngoại ngữ.',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc HSA quy đổi tương đương) + Điểm ưu tiên; khối Sư phạm đáp ứng ngưỡng sàn của Bộ GD&ĐT.',
    criteriaRequirements: [
      isPedagogy
        ? 'Ngành đào tạo giáo viên được miễn học phí và hưởng trợ cấp sinh hoạt phí theo Nghị định 116.'
        : `Chuyên ngành thuộc nhóm xét tuyển chung ${admCode.split('-')[0]} của Trường ĐH Giáo dục.`,
      ...(admCode === 'QHS09'
        ? ['Ngành Giáo dục Mầm non có điều kiện đánh giá/thi năng khiếu theo đề án tuyển sinh của trường.']
        : []),
    ],
    criteriaNeeds: ['Điểm thi THPT theo tổ hợp ngành hoặc điểm thi HSA ĐHQGHN'],
  })
);

// ---------------------------------------------------------------------------
// 9. HUST (BKA) — 28 majors (THPT + TSA)
// ---------------------------------------------------------------------------
const hustRows = [
  ['IT-E10', '7480107', 'Khoa học dữ liệu và Trí tuệ nhân tạo (CT Tiên tiến)', 'it', 29.54, 82.12, ['A00', 'A01'], 64_000_000, 67_000_000, 4],
  ['IT1', '7480101', 'Khoa học máy tính', 'it', 29.27, 79.26, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['IT-E15', '7480202', 'An toàn không gian số (CT Tiên tiến)', 'it', 29.01, 76.79, ['A00', 'A01'], 42_000_000, 55_000_000, 4],
  ['IT2', '7480106', 'Kỹ thuật máy tính', 'engineering', 28.91, 75.84, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['IT-E7', '7480201', 'Công nghệ thông tin (Global ICT)', 'it', 28.75, 74.31, ['A00', 'A01'], 42_000_000, 55_000_000, 4],
  ['IT-E6', '7480201', 'Công nghệ thông tin Việt – Nhật', 'it', 27.74, 67.83, ['A00', 'A01', 'D06'], 42_000_000, 55_000_000, 4],
  ['MI1', '7460112', 'Toán – Tin', 'science', 27.97, null, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['MI2', '7340405', 'Hệ thống thông tin quản lý', 'it', 27.83, 68.24, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['EE2', '7520216', 'Kỹ thuật điều khiển – Tự động hóa', 'engineering', 28.98, 76.50, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['EE-E8', '7520216', 'Kỹ thuật điều khiển – Tự động hóa (CT Tiên tiến)', 'engineering', 28.75, 74.31, ['A00', 'A01'], 42_000_000, 55_000_000, 4],
  ['EE1', '7520201', 'Kỹ thuật điện', 'engineering', 28.24, 70.95, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['MS2', '7520309', 'Kỹ thuật vi điện tử và công nghệ nano', 'engineering', 28.64, null, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['MS1', '7520309', 'Kỹ thuật vật liệu', 'engineering', 26.63, 63.06, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['ET1', '7520207', 'Kỹ thuật điện tử – viễn thông', 'engineering', 28.57, 73.13, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['ET-E4', '7520207', 'Kỹ thuật điện tử – viễn thông (CT Tiên tiến)', 'engineering', 28.13, 70.22, ['A00', 'A01'], 42_000_000, 55_000_000, 4],
  ['ME1', '7520114', 'Kỹ thuật cơ điện tử', 'engineering', 28.47, 72.47, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['ME-E1', '7520114', 'Kỹ thuật cơ điện tử (CT Tiên tiến)', 'engineering', 27.83, null, ['A00', 'A01'], 42_000_000, 55_000_000, 4],
  ['ME2', '7520103', 'Kỹ thuật cơ khí', 'engineering', 27.57, 67.10, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['TE1', '7520130', 'Kỹ thuật ô tô', 'engineering', 27.34, 66.11, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['TE2', '7520116', 'Kỹ thuật cơ khí động lực', 'engineering', 27.08, 64.99, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['HE1', '7520115', 'Kỹ thuật nhiệt', 'engineering', 26.85, 64.00, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['CH1', '7520301', 'Kỹ thuật hóa học', 'engineering', 25.50, 58.81, ['A00', 'B00', 'D07'], 28_000_000, 35_000_000, 4],
  ['CH2', '7440112', 'Hóa học', 'science', 24.94, 56.88, ['A00', 'B00', 'D07'], 28_000_000, 35_000_000, 4],
  ['BF1', '7420202', 'Kỹ thuật sinh học', 'bio', 24.56, null, ['A00', 'B00', 'D07'], 28_000_000, 35_000_000, 4],
  ['BF2', '7540101', 'Kỹ thuật thực phẩm', 'bio', 24.60, 55.01, ['A00', 'B00', 'D07'], 28_000_000, 35_000_000, 4],
  ['EV1', '7520320', 'Kỹ thuật môi trường', 'environment', 23.72, 53.42, ['A00', 'A01', 'B00', 'D07'], 28_000_000, 35_000_000, 4],
  ['PH1', '7520401', 'Vật lý kỹ thuật', 'engineering', 27.03, null, ['A00', 'A01'], 28_000_000, 35_000_000, 4],
  ['EM3', '7340101', 'Quản trị kinh doanh', 'business', 24.62, null, ['A00', 'A01', 'D01'], 28_000_000, 35_000_000, 4, 'Tổ hợp A00/A01: 24,62; tổ hợp D01: 24,12 (độ lệch 0,5 điểm).'],
];

const hustMajors = hustRows.map(([admCode, code, name, field, thptCutoff, tsaCutoff, combos, minFee, maxFee, years, extraNote]) => {
  const scores = [
    buildThptScore({
      value: thptCutoff,
      combinations: combos,
      source: SOURCES.HUST.announcement,
      note: extraNote
        ? `Điểm chuẩn THPT 2026 mã ${admCode}: ${extraNote}`
        : `Điểm chuẩn THPT 2026 mã ${admCode} (${code}), thang 30.`,
    }),
  ];
  if (tsaCutoff !== null) {
    scores.push(
      buildAptitudeScore({
        method: 'tsa',
        value: tsaCutoff,
        scale: 100,
        source: SOURCES.HUST.announcement,
        methodLabel: 'Điểm thi Đánh giá tư duy TSA (ĐH Bách khoa Hà Nội)',
        note: `Điểm chuẩn TSA (thang 100) năm 2026 mã ${admCode}: ${tsaCutoff}/100.`,
      })
    );
  }
  return makeMajor({
    id: `HUST-${admCode}`,
    universityId: 'HUST',
    name,
    code: `${code} (${admCode})`,
    field,
    program: admCode.includes('-E') ? `Chương trình Tiên tiến / Elitech · mã ${admCode}` : `Chương trình chuẩn · mã ${admCode}`,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: SOURCES.HUST.tuition,
      note: `Học phí tham khảo ĐH Bách khoa Hà Nội (${(minFee / 1_000_000).toLocaleString('vi-VN')}–${(maxFee / 1_000_000).toLocaleString('vi-VN')} triệu/năm tùy chương trình chuẩn/Elitech/Tiên tiến).`,
    },
    combinations: combos,
    combinationsSource: SOURCES.HUST.announcement,
    sourceUrl: SOURCES.HUST.url,
    sourceTitle: SOURCES.HUST.title,
    admissionScores: scores,
    durationYears: years,
    durationNote: 'Chương trình Cử nhân chuẩn 4 năm; sinh viên có thể học tiếp tích hợp Cử nhân – Kỹ sư chuyên sâu đặc thù 5,5 năm (180 tín chỉ).',
    criteriaSummary: 'Xét tuyển tài năng (XTTN), kết quả thi Đánh giá tư duy TSA (thang 100) và điểm thi tốt nghiệp THPT (thang 30).',
    criteriaFormula: 'ĐXT THPT /30 = Tổng 3 môn tổ hợp (hoặc quy đổi tương đương theo bảng HUST) + Điểm ưu tiên; ĐXT TSA /100 = Điểm bài thi TSA + Điểm cộng ngoại ngữ/ưu tiên.',
    criteriaRequirements: [
      `Mã xét tuyển ${admCode}; một số nhóm ngành áp dụng độ lệch 0,5 điểm giữa tổ hợp KHTN (A00/A01) và D01.`,
      'Hỗ trợ xét chứng chỉ ngoại ngữ quốc tế để cộng điểm thưởng hoặc quy đổi điểm tiếng Anh theo đề án HUST.',
    ],
    criteriaNeeds: ['Điểm thi Đánh giá tư duy TSA hoặc điểm thi THPT theo tổ hợp A00/A01/B00/D07/D01'],
  });
});

// ---------------------------------------------------------------------------
// 10. PTIT (BVH) — 18 majors
// ---------------------------------------------------------------------------
const ptitCombos = ['A00', 'A01', 'D01', 'X06', 'X26'];
const ptitRows = [
  ['7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 26.91],
  ['7480101', 'Khoa học máy tính', 'it', 26.00],
  ['7510301VM', 'Công nghệ vi mạch bán dẫn', 'engineering', 25.64],
  ['7480202', 'An toàn thông tin', 'it', 25.22],
  ['7520207', 'Kỹ thuật điện tử viễn thông', 'engineering', 25.18],
  ['7480107', 'Trí tuệ nhân tạo', 'it', 25.00],
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 24.87],
  ['7320104', 'Truyền thông đa phương tiện', 'media', 24.54],
  ['7520207AT', 'Trí tuệ nhân tạo vạn vật (AIoT)', 'engineering', 24.47],
  ['7510605', 'Logistics và quản trị chuỗi cung ứng', 'business', 24.44],
  ['7480102', 'Mạng máy tính và truyền thông dữ liệu', 'it', 23.70],
  ['7340122', 'Thương mại điện tử', 'business', 23.56],
  ['7340205', 'Công nghệ tài chính (Fintech)', 'business', 23.23],
  ['7480201', 'Công nghệ thông tin', 'it', 23.00],
  ['74802012', 'Công nghệ đa phương tiện', 'media', 22.75],
  ['7340115', 'Marketing', 'business', 22.75],
  ['7320101', 'Báo chí', 'media', 22.00],
  ['7340101', 'Quản trị kinh doanh', 'business', 21.93],
];

const ptitMajors = ptitRows.map(([code, name, field, cutoff]) =>
  makeMajor({
    id: `PTIT-${code}`,
    universityId: 'PTIT',
    name,
    code,
    field,
    program: 'Cơ sở phía Bắc (BVH) · chương trình đại trà',
    tuition: {
      value: 29_600_000,
      maxValue: 40_700_000,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: SOURCES.PTIT.tuition,
      note: 'Học phí chương trình đại trà năm 2025–2026 khoảng 29,6–37,4 triệu/năm; dự kiến 2026–2027 khoảng 35,9–40,7 triệu/năm (chất lượng cao 44,8–58,3 triệu/năm).',
    },
    combinations: ptitCombos,
    combinationsSource: SOURCES.PTIT.announcement,
    sourceUrl: SOURCES.PTIT.url,
    sourceTitle: SOURCES.PTIT.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: ptitCombos,
        source: SOURCES.PTIT.announcement,
        note: `Điểm chuẩn THPT 2026 cơ sở phía Bắc (BVH) ngành ${name} (${code}), thang 30.`,
      }),
    ],
    durationYears: 4,
    durationNote: 'Chương trình đào tạo 4 năm (Kỹ sư/Cử nhân) tại Học viện Công nghệ Bưu chính Viễn thông (Cơ sở Hà Nội).',
    criteriaSummary: 'Xét tuyển tài năng, xét kết quả thi THPT, xét kết hợp học bạ với chứng chỉ quốc tế và xét kết quả thi HSA (sàn 75/150) / TSA (sàn 50/100).',
    criteriaFormula: 'ĐXT THPT /30 = Tổng điểm 3 môn tổ hợp A00/A01/D01/X06/X26 + Điểm ưu tiên.',
    criteriaRequirements: [
      'Áp dụng chung 5 tổ hợp A00, A01, D01, X06, X26 tại cơ sở phía Bắc (BVH).',
      'Thí sinh xét bằng ĐGNL/ĐGTD cần đạt ngưỡng sàn từ 75 điểm HSA hoặc 50 điểm TSA.',
    ],
    criteriaNeeds: ['Điểm thi THPT tổ hợp A00/A01/D01/X06/X26 hoặc điểm HSA/TSA'],
  })
);

// ---------------------------------------------------------------------------
// 11. HUCE (XDA) — 18 majors
// ---------------------------------------------------------------------------
const huceRows = [
  ['XDA37', '7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 28.00, ['A00', 'A01', 'C01', 'X06'], 5],
  ['XDA35', '7520114', 'Kỹ thuật cơ điện tử', 'engineering', 26.67, ['A00', 'A01', 'C01', 'X06'], 5],
  ['XDA36', '7520201', 'Kỹ thuật điện', 'engineering', 26.62, ['A00', 'A01', 'C01', 'X06'], 5],
  ['XDA31', '7520103', 'Kỹ thuật cơ khí', 'engineering', 26.14, ['A00', 'A01', 'C01', 'X06'], 5],
  ['XDA23', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 25.45, ['A00', 'A01', 'C01', 'D01', 'D07', 'X05', 'X06', 'X26'], 4],
  ['XDA38', '7520309', 'Kỹ thuật vật liệu', 'engineering', 25.30, ['A00', 'A01', 'A02', 'B00', 'C01', 'C02', 'D07', 'X06'], 5],
  ['XDA28', '7480202', 'An toàn thông tin', 'it', 24.86, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 4],
  ['XDA30', '7460108', 'Khoa học dữ liệu', 'it', 24.67, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 4],
  ['XDA29', '7480101', 'Khoa học máy tính', 'it', 24.63, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 4],
  ['XDA07', '7580201', 'Kỹ thuật xây dựng', 'engineering', 24.45, ['A00', 'A01', 'C01', 'D01', 'D07', 'X06'], 5],
  ['XDA16', '7580301', 'Kinh tế xây dựng', 'business', 24.35, ['A00', 'A01', 'C01', 'D01', 'D07', 'X05', 'X06', 'X26'], 4],
  ['XDA12', '7580205', 'Kỹ thuật xây dựng công trình giao thông', 'engineering', 24.30, ['A00', 'A01', 'C01', 'D07', 'X06'], 5],
  ['XDA18', '7580302', 'Quản lý xây dựng', 'business', 23.90, ['A00', 'A01', 'C01', 'D01', 'D07', 'X05', 'X06', 'X26'], 4],
  ['XDA26', '7480201', 'Công nghệ thông tin', 'it', 23.76, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 4],
  ['XDA06', '7210404', 'Mỹ thuật đô thị', 'media', 23.47, ['H00', 'H07'], 4],
  ['XDA15', '7580210', 'Kỹ thuật cấp thoát nước', 'environment', 23.10, ['A00', 'A01', 'C01', 'D07', 'X06'], 5],
  ['XDA39', '7520320', 'Kỹ thuật môi trường', 'environment', 22.82, ['A00', 'A01', 'A02', 'B00', 'C01', 'C02', 'D07', 'X06', 'X14'], 5],
  ['XDA01', '7580101', 'Kiến trúc', 'media', 21.87, ['V00', 'V02', 'V10'], 5],
];

const huceMajors = huceRows.map(([admCode, code, name, field, cutoff, combos, years]) => {
  const isAptitude = combos.some((c) => c.startsWith('V') || c.startsWith('H'));
  return makeMajor({
    id: `HUCE-${admCode}`,
    universityId: 'HUCE',
    name,
    code,
    field,
    program: `Cơ sở Hà Nội (XDA) · mã xét tuyển ${admCode}`,
    tuition: {
      value: 18_500_000,
      maxValue: 20_900_000,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: SOURCES.HUCE.tuition,
      note: 'Học phí chương trình chuẩn 2025–2026 bình quân ~18,5 triệu/năm, dự kiến 2026–2027 bình quân ~20,9 triệu/năm; hệ chất lượng cao từ ~37 triệu/năm.',
    },
    combinations: combos,
    combinationsSource: SOURCES.HUCE.announcement,
    sourceUrl: SOURCES.HUCE.url,
    sourceTitle: SOURCES.HUCE.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES.HUCE.announcement,
        note: `Điểm chuẩn 2026 mã ${admCode} (${name}) tại cơ sở Hà Nội (XDA), thang 30.`,
      }),
    ],
    durationYears: years,
    durationNote: years === 5
      ? 'Chương trình Kỹ sư / Kiến trúc sư 5 năm (bậc 7 chuyên sâu đặc thù) tại Trường ĐH Xây dựng Hà Nội.'
      : 'Chương trình Cử nhân 4 năm tại Trường ĐH Xây dựng Hà Nội.',
    criteriaSummary: isAptitude
      ? 'Xét kết quả thi tốt nghiệp THPT kết hợp điểm thi môn Năng khiếu Vẽ Mỹ thuật tại Trường ĐH Xây dựng Hà Nội.'
      : 'Xét tuyển theo điểm thi THPT, học bạ THPT 3 năm, điểm Đánh giá tư duy TSA (HUST), SPT (HNUE) và V-SAT.',
    criteriaFormula: isAptitude
      ? 'ĐXT /30 = Điểm văn hóa THPT + Điểm thi Năng khiếu Vẽ (theo hệ số đề án XDA) + Ưu tiên.'
      : 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm TSA/SPT/V-SAT/Học bạ quy đổi tương đương) + Ưu tiên.',
    criteriaRequirements: [
      isAptitude
        ? `Ngành năng khiếu Kiến trúc/Mỹ thuật xét tổ hợp ${combos.join(', ')} (bắt buộc thi môn Năng khiếu Vẽ).`
        : `Áp dụng tại trụ sở chính Hà Nội (mã ${admCode}); tránh nhầm với phân hiệu miền Nam.`,
    ],
    criteriaNeeds: isAptitude
      ? ['Điểm thi THPT các môn văn hóa và điểm thi môn Năng khiếu Vẽ']
      : ['Điểm thi THPT theo tổ hợp hoặc điểm thi TSA/SPT/V-SAT/Học bạ 3 năm'],
  });
});

// ---------------------------------------------------------------------------
// 12. UTC (GHA) — 20 majors
// ---------------------------------------------------------------------------
const utcRows = [
  ['GHA20', '7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 26.50, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA10', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 26.44, ['A00', 'A01', 'D01', 'C01'], 4, 733_000],
  ['GHA13', '7520103', 'Kỹ thuật cơ khí', 'engineering', 26.01, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA15', '7520130', 'Kỹ thuật ô tô', 'engineering', 25.92, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA21', '7480201', 'Công nghệ thông tin', 'it', 25.80, ['A00', 'A01', 'D01', 'C01', 'X06'], 4, 727_000],
  ['GHA17', '7520114', 'Kỹ thuật cơ điện tử', 'engineering', 25.64, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA22', '7480101', 'Khoa học máy tính', 'it', 25.43, ['A00', 'A01', 'D01', 'C01', 'X06'], 4, 727_000],
  ['GHA24', '7520107', 'Kỹ thuật robot (Robot & Trí tuệ nhân tạo)', 'engineering', 25.25, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA19', '7520207', 'Kỹ thuật điện tử – viễn thông', 'engineering', 25.10, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA32', '7480106', 'Kỹ thuật máy tính (Vi mạch – Bán dẫn)', 'engineering', 24.90, ['A00', 'A01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA08', '7840101', 'Khai thác vận tải', 'business', 24.83, ['A00', 'A01', 'D01', 'C01', 'X06'], 4, 733_000],
  ['GHA08DS', '7840101', 'Khai thác vận tải (Đường sắt tốc độ cao & đô thị)', 'engineering', 23.70, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 733_000],
  ['GHA09', '7840104', 'Kinh tế vận tải', 'business', 24.74, ['A00', 'A01', 'D01', 'C01', 'X06'], 4, 733_000],
  ['GHA06', '7340301', 'Kế toán', 'business', 24.65, ['A00', 'A01', 'D01', 'C01'], 4, 683_000],
  ['GHA18', '7520201', 'Kỹ thuật điện', 'engineering', 24.50, ['A00', 'A01', 'D01', 'C01', 'X06'], 4.5, 727_000],
  ['GHA05', '7340201', 'Tài chính – Ngân hàng', 'business', 24.34, ['A00', 'A01', 'D01', 'C01'], 4, 683_000],
  ['GHA11', '7580301', 'Kinh tế xây dựng', 'business', 24.20, ['A00', 'A01', 'D01', 'C01'], 4, 683_000],
  ['GHA04', '7340101', 'Quản trị kinh doanh', 'business', 24.01, ['A00', 'A01', 'D01', 'C01'], 4, 683_000],
  ['GHA28', '7580201', 'Kỹ thuật xây dựng', 'engineering', 23.53, ['A00', 'A01', 'D01', 'C01', 'D07'], 4.5, 727_000],
  ['GHA27', '7580101', 'Kiến trúc', 'media', 22.23, ['V00', 'V01', 'H00', 'A00'], 5, 727_000],
];

const utcMajors = utcRows.map(([admCode, code, name, field, cutoff, combos, years, creditFee]) => {
  const isAptitude = combos.some((c) => c.startsWith('V') || c.startsWith('H'));
  const approxAnnual = Math.round((creditFee * 34) / 100_000) * 100_000;
  return makeMajor({
    id: `UTC-${admCode}`,
    universityId: 'UTC',
    name,
    code: `${code} (${admCode})`,
    field,
    program: `Trụ sở chính Hà Nội (GHA) · mã xét tuyển ${admCode}`,
    tuition: {
      value: approxAnnual,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES.UTC.tuition,
      note: `Đơn giá tín chỉ chương trình chuẩn 2026–2027: ${creditFee.toLocaleString('vi-VN')} đồng/tín chỉ (~${(approxAnnual / 1_000_000).toLocaleString('vi-VN')} triệu/năm cho ~34 tín chỉ; chương trình CLC 965.000–1.147.000 đồng/tín chỉ).`,
    },
    combinations: combos,
    combinationsSource: SOURCES.UTC.announcement,
    sourceUrl: SOURCES.UTC.url,
    sourceTitle: SOURCES.UTC.title,
    admissionScores: [
      buildThptScore({
        value: cutoff,
        combinations: combos,
        source: SOURCES.UTC.announcement,
        note: `Điểm chuẩn THPT 2026 trụ sở Hà Nội (mã ${admCode}), thang 30.`,
      }),
    ],
    durationYears: years,
    durationNote: `Thời lượng chuẩn ${years.toLocaleString('vi-VN')} năm tại Trường ĐH Giao thông Vận tải (trụ sở chính Hà Nội).`,
    criteriaSummary: isAptitude
      ? 'Xét kết quả thi THPT (A00) hoặc kết hợp điểm thi môn Năng khiếu Vẽ (V00, V01, H00) theo đề án Trường ĐH Giao thông Vận tải.'
      : 'Xét tuyển điểm thi tốt nghiệp THPT (PT1), Học bạ (PT2), điểm ĐGNL ĐHQGHN HSA (PT3) và điểm ĐGTD ĐHBKHN TSA (PT4).',
    criteriaFormula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm Học bạ/HSA/TSA quy đổi tương đương) + Điểm ưu tiên.',
    criteriaRequirements: [
      `Áp dụng tại trụ sở chính Hà Nội (mã trường GHA, mã xét tuyển ${admCode}).`,
      'Áp dụng tiêu chí phụ theo thứ tự nguyện vọng nếu thí sinh bằng điểm ở cuối danh sách.',
    ],
    criteriaNeeds: isAptitude
      ? ['Điểm thi THPT và điểm Năng khiếu Vẽ (nếu chọn V00/V01/H00)']
      : ['Điểm thi THPT theo tổ hợp hoặc kết quả Học bạ/HSA/TSA'],
  });
});

export const northVnuTechMajors = [
  ...uetMajors,
  ...husMajors,
  ...usshMajors,
  ...ulisMajors,
  ...uebMajors,
  ...umpMajors,
  ...ulMajors,
  ...uedMajors,
  ...hustMajors,
  ...ptitMajors,
  ...huceMajors,
  ...utcMajors,
];
