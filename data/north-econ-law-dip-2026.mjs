// Dữ liệu mở rộng 2026 cho 11 trường đại học / học viện công lập trọng điểm
// khối Kinh tế, Tài chính, Luật, Ngoại giao, Báo chí, Ngôn ngữ tại Hà Nội:
// NEU (25), FTU (15), AOF (12), BA (15), TMU (17), HLU (6), DAV (10), AJC (18), HANU (20), NAPA (9), TUU (16).
// Tổng cộng: 163 ngành/chương trình đào tạo chính quy tại cơ sở Hà Nội.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';

export const NORTH_ECON_LAW_CHECKED_AT = '2026-12-27';

const ALLOWED_CLUSTERS = new Set([
  'hanoi-bachkhoa',
  'hanoi-dongda',
  'hanoi-caugiay',
  'hanoi-hadong',
  'hanoi-longbien',
]);

export const northEconLawUniversities = [
  {
    id: 'NEU',
    name: 'Đại học Kinh tế Quốc dân',
    code: 'KHA',
    province: 'Hà Nội',
    website: 'https://neu.edu.vn/',
    description: 'Đại học trọng điểm quốc gia đào tạo khối kinh tế, quản trị, tài chính, luật và khoa học dữ liệu tại Hà Nội.',
    coverage: '25 ngành chủ lực chính quy năm 2026 tại Hà Nội; điểm chuẩn quy đổi tương đương thang 30 từ các phương thức xét tuyển.',
    source: {
      url: 'https://daotao.neu.edu.vn/',
      title: 'Đại học Kinh tế Quốc dân — Cổng thông tin tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'FTU',
    name: 'Trường Đại học Ngoại thương – Trụ sở chính Hà Nội',
    code: 'NTH',
    province: 'Hà Nội',
    website: 'https://ftu.edu.vn/',
    description: 'Trường đại học đầu ngành về kinh tế đối ngoại, kinh doanh quốc tế, tài chính, luật thương mại quốc tế và ngôn ngữ thương mại.',
    coverage: '15 ngành chủ lực năm 2026 tại Trụ sở chính Hà Nội (mã NTH); tách rõ ngành xét thang 30 và các ngành ngôn ngữ/công nghệ xét thang 40.',
    source: {
      url: 'https://thongtintuyensinh.ftu.edu.vn/',
      title: 'Trường Đại học Ngoại thương — Cổng thông tin tuyển sinh chính quy 2026 (NTH)',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'AOF',
    name: 'Học viện Tài chính',
    code: 'HTC',
    province: 'Hà Nội',
    website: 'https://hvtc.edu.vn/',
    description: 'Học viện trọng điểm trực thuộc Bộ Tài chính về tài chính – ngân hàng, kế toán, kiểm toán, hải quan và kinh tế.',
    coverage: '12 ngành đại học chính quy năm 2026 tại trụ sở chính Hà Nội (mã HTC).',
    source: {
      url: 'https://hvtc.edu.vn/',
      title: 'Học viện Tài chính — Thông tin tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'BA',
    name: 'Học viện Ngân hàng',
    code: 'NHH',
    province: 'Hà Nội',
    website: 'https://hvnh.edu.vn/',
    description: 'Cơ sở đào tạo trọng điểm trực thuộc Ngân hàng Nhà nước Việt Nam về tài chính – ngân hàng, công nghệ tài chính, luật kinh tế và kinh doanh.',
    coverage: '15 ngành đại học chính quy năm 2026 tại trụ sở chính Hà Nội (mã NHH); điểm chuẩn quy về tổ hợp gốc D01 thang 30.',
    source: {
      url: 'https://tuyensinh.hvnh.edu.vn/',
      title: 'Học viện Ngân hàng — Cổng tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'TMU',
    name: 'Trường Đại học Thương mại',
    code: 'TMA',
    province: 'Hà Nội',
    website: 'https://tmu.edu.vn/',
    description: 'Trường đại học công lập uy tín về thương mại, marketing, thương mại điện tử, logistics, quản trị kinh doanh và ngoại ngữ thương mại.',
    coverage: '17 ngành đại học chính quy năm 2026 tại Hà Nội (mã TMA).',
    source: {
      url: 'https://tuyensinh.tmu.edu.vn/',
      title: 'Trường Đại học Thương mại — Cổng tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HLU',
    name: 'Trường Đại học Luật Hà Nội',
    code: 'LPH',
    province: 'Hà Nội',
    website: 'https://hlu.edu.vn/',
    description: 'Cơ sở đào tạo luật trọng điểm quốc gia trực thuộc Bộ Tư pháp tại Hà Nội.',
    coverage: '6 ngành/chương trình đào tạo năm 2026 tại trụ sở chính Hà Nội (mã LPH), ghi nhận đầy đủ điểm chuẩn theo tổ hợp.',
    source: {
      url: 'https://tuyensinh.hlu.edu.vn/',
      title: 'Trường Đại học Luật Hà Nội — Thông tin tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'DAV',
    name: 'Học viện Ngoại giao',
    code: 'HQT',
    province: 'Hà Nội',
    website: 'https://dav.edu.vn/',
    description: 'Học viện đầu ngành trực thuộc Bộ Ngoại giao đào tạo quan hệ quốc tế, truyền thông quốc tế, luật quốc tế và kinh tế quốc tế.',
    coverage: '10 ngành đào tạo chính quy năm 2026 tại Hà Nội (mã HQT), thang 30.',
    source: {
      url: 'https://tuyensinh.dav.edu.vn/',
      title: 'Học viện Ngoại giao — Cổng tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'AJC',
    name: 'Học viện Báo chí và Tuyên truyền',
    code: 'HBT',
    province: 'Hà Nội',
    website: 'https://ajc.hcma.vn/',
    description: 'Cơ sở đào tạo trọng điểm về báo chí, truyền thông, quan hệ công chúng và các ngành lý luận chính trị tại Hà Nội.',
    coverage: '18 ngành chính quy năm 2026 tại Hà Nội (mã HBT); tách rõ nhóm Báo chí/Xuất bản thang 40 (Ngữ văn hệ số 2) và chính sách miễn học phí khối lý luận chính trị.',
    source: {
      url: 'https://ajc.hcma.vn/',
      title: 'Học viện Báo chí và Tuyên truyền — Cổng thông tin tuyển sinh 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HANU',
    name: 'Trường Đại học Hà Nội',
    code: 'NHF',
    province: 'Hà Nội',
    website: 'https://www.hanu.vn/',
    description: 'Trường đại học công lập hàng đầu về đào tạo ngoại ngữ và các ngành kinh tế, truyền thông, CNTT giảng dạy bằng ngoại ngữ.',
    coverage: '20 ngành chính quy năm 2026 tại Hà Nội (mã NHF), điểm chuẩn thang 40 (môn Ngoại ngữ nhân hệ số 2).',
    source: {
      url: 'https://tuyensinh.hanu.vn/',
      title: 'Trường Đại học Hà Nội — Cổng thông tin tuyển sinh chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'NAPA',
    name: 'Học viện Hành chính Quốc gia',
    code: 'HCH',
    province: 'Hà Nội',
    website: 'https://www1.napa.vn/',
    description: 'Học viện công lập trọng điểm về quản lý nhà nước, hành chính công, quản trị nhân lực, luật – thanh tra và lưu trữ học (nay là Học viện Hành chính và Quản trị công).',
    coverage: '9 ngành đại học chính quy năm 2026 tại trụ sở chính Hà Nội (mã HCH).',
    source: {
      url: 'https://apag.edu.vn/',
      title: 'Học viện Hành chính Quốc gia / Hành chính và Quản trị công — Tuyển sinh 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'TUU',
    name: 'Trường Đại học Công đoàn',
    code: 'LDA',
    province: 'Hà Nội',
    website: 'https://dhcd.edu.vn/',
    description: 'Trường đại học công lập trực thuộc Tổng Liên đoàn Lao động Việt Nam, nổi bật với các ngành quan hệ lao động, bảo hộ lao động, quản trị nhân lực, luật và công tác xã hội.',
    coverage: '16 ngành đại học chính quy năm 2026 tại Hà Nội (mã LDA).',
    source: {
      url: 'https://tuyensinh.dhcd.edu.vn/',
      title: 'Trường Đại học Công đoàn — Cổng tuyển sinh đại học chính quy 2026',
      kind: 'official',
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    },
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
];

export const northEconLawTuitionRanges = {
  NEU: {
    min: 18,
    max: 65,
    label: '18 – 25 triệu/năm (chuẩn) · 40 – 65 triệu/năm (CLC/POHE)',
    source: 'https://daotao.neu.edu.vn/',
  },
  FTU: {
    min: 25.5,
    max: 88,
    label: '25,5 – 32 triệu/năm (chuẩn) · 49 – 88 triệu/năm (CLC/tiên tiến)',
    source: 'https://thongtintuyensinh.ftu.edu.vn/',
  },
  AOF: {
    min: 22,
    max: 55,
    label: '22 – 28 triệu/năm (chuẩn) · 50 – 55 triệu/năm (định hướng CCQT)',
    source: 'https://hvtc.edu.vn/',
  },
  BA: {
    min: 27.8,
    max: 45,
    label: '27,8 – 29,4 triệu/năm (chuẩn) · ~45 triệu/năm (CLC)',
    source: 'https://tuyensinh.hvnh.edu.vn/',
  },
  TMU: {
    min: 24,
    max: 42,
    label: '24 – 28 triệu/năm (chuẩn) · 38,5 – 42 triệu/năm (IPOP)',
    source: 'https://tuyensinh.tmu.edu.vn/',
  },
  HLU: {
    min: 29.4,
    max: 64.8,
    label: '840 nghìn/tín chỉ (~29,4 tr/năm chuẩn) · 1,852 tr/tín chỉ (CLC)',
    source: 'https://tuyensinh.hlu.edu.vn/',
  },
  DAV: {
    min: 34,
    max: 53,
    label: '34 – 45 triệu/năm (2025–2026) · 50 – 53 triệu/năm (2026–2027)',
    source: 'https://tuyensinh.dav.edu.vn/',
  },
  AJC: {
    min: 0,
    max: 39,
    label: 'Miễn 100% HP (lý luận chính trị NĐ 238) · ~18 – 39 triệu/năm (chuẩn & CLC)',
    source: 'https://ajc.hcma.vn/',
  },
  HANU: {
    min: 24,
    max: 52,
    label: '780 nghìn – 1,7 triệu/tín chỉ (~24 – 52 triệu/năm tùy chương trình)',
    source: 'https://tuyensinh.hanu.vn/',
  },
  NAPA: {
    min: 17.9,
    max: 20.9,
    label: '17,9 – 20,9 triệu/năm (hệ công lập chính quy)',
    source: 'https://apag.edu.vn/',
  },
  TUU: {
    min: 20.85,
    max: 32,
    label: '20,85 – 25,85 triệu/năm (đại trà) · ~32 triệu/năm (IPOP)',
    source: 'https://tuyensinh.dhcd.edu.vn/',
  },
};

export const northEconLawLocations = {
  NEU: {
    lat: 20.9998,
    lng: 105.8435,
    area: '207 Giải Phóng, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  FTU: {
    lat: 21.0226,
    lng: 105.8052,
    area: '91 Chùa Láng, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  AOF: {
    lat: 21.0759,
    lng: 105.7729,
    area: '58 Lê Văn Hiến, Đông Ngạc, Bắc Từ Liêm, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  BA: {
    lat: 21.0095,
    lng: 105.8291,
    area: '12 Chùa Bộc, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  TMU: {
    lat: 21.0366,
    lng: 105.7750,
    area: '79 Hồ Tùng Mậu, Mai Dịch, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  HLU: {
    lat: 21.0212,
    lng: 105.8100,
    area: '87 Nguyễn Chí Thanh, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  DAV: {
    lat: 21.0229,
    lng: 105.8055,
    area: '69 Chùa Láng, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  AJC: {
    lat: 21.0368,
    lng: 105.7876,
    area: '36 Xuân Thủy, Dịch Vọng Hậu, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  HANU: {
    lat: 20.9850,
    lng: 105.7904,
    area: 'Km9 Nguyễn Trãi, Trung Văn / Văn Quán, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  NAPA: {
    lat: 21.0257,
    lng: 105.8117,
    area: '77 Nguyễn Chí Thanh, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
    campuses: [
      {
        name: 'Trụ sở chính · Nguyễn Chí Thanh (Đống Đa)',
        lat: 21.0257,
        lng: 105.8117,
        area: '77 Nguyễn Chí Thanh, Đống Đa, Hà Nội',
        cluster: 'hanoi-dongda',
      },
      {
        name: 'Cơ sở Xuân La (Tây Hồ)',
        lat: 21.0675,
        lng: 105.8049,
        area: '36 Xuân La, Tây Hồ, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  TUU: {
    lat: 21.0065,
    lng: 105.8258,
    area: '169 Tây Sơn, Quang Trung, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
};

const SCHOOL_CONFIG = {
  NEU: {
    program: 'Chương trình cử nhân chính quy tại Hà Nội (KHA)',
    source: northEconLawUniversities[0].source,
    scoreSource: 'https://daotao.neu.edu.vn/',
    combinationSource: 'https://daotao.neu.edu.vn/',
    tuition: {
      value: 18_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://daotao.neu.edu.vn/',
      note: 'Khung học phí chương trình chuẩn tại NEU (18–25 triệu/năm); các chương trình CLC, POHE và giảng dạy bằng tiếng Anh có mức thu từ 40–65 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://daotao.neu.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại Đại học Kinh tế Quốc dân (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển thẳng, điểm thi tốt nghiệp THPT và xét tuyển kết hợp (HSA, TSA, SAT, ACT, IELTS + điểm thi) quy đổi tương đương về thang 30.',
      formula: 'ĐXT /30 = Điểm quy đổi tương đương phương thức (THPT / ĐGNL / CCQT) + Điểm cộng (nếu có) + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn năm 2026 của NEU được quy đổi về chung thang 30 áp dụng đồng nhất cho các phương thức xét tuyển.',
        'Các tổ hợp cơ bản gồm A00, A01, D01, D07 (một số ngành luật/xã hội xét thêm C03, C04, D09, D10).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc điểm quy đổi chứng chỉ quốc tế / ĐGNL HSA / ĐGTD TSA'],
    },
  },
  FTU: {
    program: 'Chương trình đại học chính quy tại Trụ sở chính Hà Nội (NTH)',
    source: northEconLawUniversities[1].source,
    scoreSource: 'https://thongtintuyensinh.ftu.edu.vn/',
    combinationSource: 'https://thongtintuyensinh.ftu.edu.vn/',
    tuition: {
      value: 25_500_000,
      maxValue: 32_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://thongtintuyensinh.ftu.edu.vn/',
      note: 'Học phí chương trình tiêu chuẩn tại FTU Hà Nội (~25,5–32 triệu/năm); chương trình CLC/tiên tiến từ 49–88 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://thongtintuyensinh.ftu.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Trụ sở chính ĐH Ngoại thương Hà Nội (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT, xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS ≥ 6.5) và kết quả ĐGNL/ĐGTD.',
      formula: 'ĐXT /30 = Tổng 3 môn tổ hợp A00 (hoặc /40 với môn chính nhân hệ số 2 ở nhóm Ngôn ngữ/Công nghệ) + Điểm ưu tiên.',
      requirements: [
        'Tại trụ sở Hà Nội (NTH), nhóm ngành Kinh tế – Quản trị – Luật xét thang 30; nhóm Ngôn ngữ (Ngoại ngữ ×2) và Khoa học máy tính/AI (Toán ×2) xét thang 40.',
        'Xét tuyển kết hợp cho phép quy đổi chứng chỉ quốc tế (như IELTS ≥ 6.5) theo bảng quy đổi của FTU.',
      ],
      needs: ['Điểm thi THPT theo tổ hợp A00/A01/D01/D07 hoặc hồ sơ xét tuyển kết hợp IELTS/SAT/HSA'],
    },
  },
  AOF: {
    program: 'Chương trình đại học chính quy tại Hà Nội (HTC)',
    source: northEconLawUniversities[2].source,
    scoreSource: 'https://hvtc.edu.vn/',
    combinationSource: 'https://hvtc.edu.vn/',
    tuition: {
      value: 22_000_000,
      maxValue: 28_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hvtc.edu.vn/',
      note: 'Khung học phí chương trình chuẩn tại Học viện Tài chính (22–28 triệu/năm); chương trình định hướng chứng chỉ quốc tế ~50–55 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://hvtc.edu.vn/',
      note: 'Chương trình cử nhân chính quy chuẩn tại Học viện Tài chính (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT, xét tuyển kết hợp học sinh giỏi/IELTS/SAT và kết quả ĐGNL/ĐGTD trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00, A01, D01, D07, X06, X26) + Điểm ưu tiên; xét tiêu chí phụ điểm Toán và thứ tự nguyện vọng.',
      requirements: [
        'Nhiều ngành tại AOF áp dụng tiêu chí phụ khi thí sinh bằng điểm chuẩn (điểm môn Toán THPT và thứ tự nguyện vọng).',
        'Một số định hướng chứng chỉ quốc tế (ACCA, ICAEW CFAB, CMA, FIATA) có mức điểm chuẩn và học phí riêng.',
      ],
      needs: ['Điểm thi THPT (lưu ý điểm môn Toán phục vụ tiêu chí phụ) và thứ tự nguyện vọng'],
    },
  },
  BA: {
    program: 'Chương trình đại học chính quy tại Hà Nội (NHH)',
    source: northEconLawUniversities[3].source,
    scoreSource: 'https://tuyensinh.hvnh.edu.vn/',
    combinationSource: 'https://tuyensinh.hvnh.edu.vn/',
    tuition: {
      value: 27_800_000,
      maxValue: 29_400_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.hvnh.edu.vn/',
      note: 'Học phí chương trình chuẩn năm học 2025–2026: khối Kinh doanh/Luật ~27,8 triệu/năm, khối CNTT/Toán ~29,4 triệu/năm; CLC ~45 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.hvnh.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Học viện Ngân hàng (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT, học bạ kết hợp chứng chỉ quốc tế/HSG và ĐGNL (HSA, V-SAT) quy đổi về tổ hợp gốc D01 thang 30.',
      formula: 'ĐXT /30 (tổ hợp gốc D01) = Tổng 3 môn tổ hợp + Điểm ưu tiên (A00 cao hơn D01 0,5 điểm; C00/C03 thấp hơn 0,5 điểm).',
      requirements: [
        'Mức điểm chuẩn công bố của Học viện Ngân hàng năm 2026 quy về tổ hợp gốc D01 trên thang 30.',
        'Tổ hợp A01, D07, D09, D14 không chênh lệch so với D01; A00 cao hơn 0,5 điểm; C00, C03 thấp hơn 0,5 điểm.',
      ],
      needs: ['Điểm thi THPT theo D01/A00/A01/D07 hoặc chứng chỉ IELTS/HSA/V-SAT nếu xét tuyển kết hợp'],
    },
  },
  TMU: {
    program: 'Chương trình đại học chính quy tại Hà Nội (TMA)',
    source: northEconLawUniversities[4].source,
    scoreSource: 'https://tuyensinh.tmu.edu.vn/',
    combinationSource: 'https://tuyensinh.tmu.edu.vn/',
    tuition: {
      value: 24_000_000,
      maxValue: 28_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.tmu.edu.vn/',
      note: 'Học phí chương trình chuẩn tại TMU từ 24–28 triệu/năm; chương trình định hướng chuyên sâu nghề nghiệp quốc tế (IPOP) ~38,5–42 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.tmu.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại Trường ĐH Thương mại (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT (PT100), ĐGNL/ĐGTD (PT402), kết hợp chứng chỉ quốc tế/HSG với THPT hoặc học bạ trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp gốc + Điểm ưu tiên (tổ hợp A00 cao hơn 0,5 điểm so với tổ hợp khác ở PT100).',
      requirements: [
        'Theo thông báo trúng tuyển 2026 của TMU, điểm chuẩn tổ hợp A00 cao hơn 0,5 điểm so với mức chuẩn chung của ngành.',
        'Các chương trình IPOP có mã xét tuyển và mức học phí riêng.',
      ],
      needs: ['Điểm thi THPT hoặc kết quả HSA/TSA/chứng chỉ ngoại ngữ quốc tế'],
    },
  },
  HLU: {
    program: 'Chương trình đại học chính quy tại Trụ sở chính Hà Nội (LPH)',
    source: northEconLawUniversities[5].source,
    scoreSource: 'https://tuyensinh.hlu.edu.vn/',
    combinationSource: 'https://tuyensinh.hlu.edu.vn/',
    tuition: {
      value: 840_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: false,
      source: 'https://tuyensinh.hlu.edu.vn/',
      note: 'Đơn giá tham chiếu chương trình chuẩn (~840.000 đ/tín chỉ, tổng khóa ~140 tín chỉ); chương trình Chất lượng cao ~1.852.000 đ/tín chỉ các học phần chuyên môn.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.hlu.edu.vn/',
      note: 'Chương trình cử nhân Luật chính quy chuẩn tại ĐH Luật Hà Nội (khoảng 4 năm / ~140 tín chỉ).',
    },
    criteria: {
      summary: 'Xét tuyển thẳng, điểm thi tốt nghiệp THPT và xét tuyển học bạ tại trụ sở chính Hà Nội (mã trường LPH) theo từng tổ hợp môn.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn theo tổ hợp cụ thể (A00, A01, C00, D01–D06) + Điểm ưu tiên.',
      requirements: [
        'Năm 2026, HLU công bố điểm chuẩn riêng theo từng nhóm tổ hợp: A00 thường cao hơn D01/C00 khoảng 1,48 điểm ở ngành Luật và Luật Kinh tế.',
      ],
      needs: ['Điểm thi THPT hoặc học bạ THPT theo đúng tổ hợp đăng ký (D01, C00, A00, A01...)'],
    },
  },
  DAV: {
    program: 'Chương trình đại học chính quy tại Hà Nội (HQT)',
    source: northEconLawUniversities[6].source,
    scoreSource: 'https://tuyensinh.dav.edu.vn/',
    combinationSource: 'https://tuyensinh.dav.edu.vn/',
    tuition: {
      value: 50_000_000,
      maxValue: 53_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: 'https://tuyensinh.dav.edu.vn/',
      note: 'Học phí dự kiến năm học 2026–2027 của Học viện Ngoại giao (50–53 triệu/năm với các ngành chuẩn; 2025–2026 là 34–45 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.dav.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Học viện Ngoại giao (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT (PT100) và xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế với học bạ/ĐGNL quốc tế (PT410, PT415) trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (riêng ngành Quan hệ quốc tế tổ hợp C00 cao hơn 1,5 điểm so với các tổ hợp khác).',
      requirements: [
        'Điểm chuẩn PT100 (THPT) và PT410/415 (xét tuyển kết hợp) cùng quy về thang 30.',
        'Ngành Quan hệ quốc tế áp dụng mức lệch +1,5 điểm đối với tổ hợp C00 (27,75 so với 26,25 năm 2026).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc chứng chỉ ngoại ngữ quốc tế (IELTS/TOEFL) cho diện xét tuyển kết hợp'],
    },
  },
  AJC: {
    program: 'Chương trình đại học chính quy tại Hà Nội (HBT)',
    source: northEconLawUniversities[7].source,
    scoreSource: 'https://ajc.hcma.vn/',
    combinationSource: 'https://ajc.hcma.vn/',
    tuition: {
      value: 559_000,
      maxValue: 1_200_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: true,
      source: 'https://ajc.hcma.vn/',
      note: 'Hệ chuẩn ~559–571 nghìn đ/tín chỉ; hệ CLC ~1,04–1,2 triệu đ/tín chỉ. Các ngành đào tạo giảng viên lý luận chính trị (Triết học Mác–Lênin, Kinh tế chính trị, Lịch sử Đảng...) được miễn 100% học phí theo NĐ 238/2025.',
    },
    duration: {
      years: 4,
      source: 'https://ajc.hcma.vn/',
      note: 'Chương trình đại học chính quy tại Học viện Báo chí và Tuyên truyền (4 năm, ~130 tín chỉ).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT, xét tuyển kết hợp chứng chỉ quốc tế và xét tuyển học bạ; tách thang 40 (Ngữ văn ×2) cho nhóm Báo chí/Xuất bản và thang 30 cho các ngành còn lại.',
      formula: 'Nhóm Báo chí/Xuất bản: ĐXT /40 = (Ngữ văn × 2) + 2 môn còn lại + Ưu tiên quy đổi; các ngành khác: ĐXT /30 = Tổng 3 môn + Ưu tiên.',
      requirements: [
        'Các ngành Báo chí và Xuất bản nhân hệ số 2 môn Ngữ văn (thang 40); tổ hợp D14/D15/X78 thường cao hơn D01 từ 0,5–1,0 điểm.',
        'Các ngành lý luận chính trị (Triết học Mác–Lênin, Kinh tế chính trị, Chính trị học, Xây dựng Đảng...) áp dụng chính sách miễn học phí theo NĐ 238/2025 (Điều 15).',
      ],
      needs: ['Điểm thi THPT 2026 (lưu ý hệ số 2 Ngữ văn ở nhóm Báo chí/Xuất bản) hoặc chứng chỉ tiếng Anh quốc tế'],
    },
  },
  HANU: {
    program: 'Chương trình đại học chính quy tại Hà Nội (NHF)',
    source: northEconLawUniversities[8].source,
    scoreSource: 'https://tuyensinh.hanu.vn/',
    combinationSource: 'https://tuyensinh.hanu.vn/',
    tuition: {
      value: 780_000,
      maxValue: 1_700_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.hanu.vn/',
      note: 'Đơn giá 780.000 – 1.700.000 đ/tín chỉ tùy ngành chuẩn hay chương trình tiên tiến/giảng dạy bằng ngoại ngữ (~145–152 tín chỉ toàn khóa).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.hanu.vn/',
      note: 'Chương trình cử nhân chính quy tại Trường Đại học Hà Nội (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT, xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế và xét tuyển thẳng; tất cả các ngành công bố điểm chuẩn trên thang 40.',
      formula: 'ĐXT /40 = (Môn Ngoại ngữ × 2) + 2 môn còn lại trong tổ hợp + Điểm ưu tiên quy đổi sang thang 40.',
      requirements: [
        'Toàn bộ 28 mã tuyển sinh năm 2026 của HANU tính điểm chuẩn trên thang 40 với môn Ngoại ngữ nhân hệ số 2.',
        'Các ngành khối kinh tế, truyền thông và CNTT được giảng dạy bằng tiếng Anh (riêng Truyền thông doanh nghiệp dạy bằng tiếng Pháp).',
      ],
      needs: ['Điểm thi THPT có môn Ngoại ngữ (nhân hệ số 2) hoặc chứng chỉ ngoại ngữ quốc tế để xét tuyển kết hợp'],
    },
  },
  NAPA: {
    program: 'Chương trình đại học chính quy tại Trụ sở chính Hà Nội (HCH)',
    source: northEconLawUniversities[9].source,
    scoreSource: 'https://apag.edu.vn/',
    combinationSource: 'https://apag.edu.vn/',
    tuition: {
      value: 17_900_000,
      maxValue: 20_900_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://apag.edu.vn/',
      note: 'Học phí đại học chính quy công lập tham khảo của Học viện Hành chính và Quản trị công (1,79 – 2,09 triệu/tháng).',
    },
    duration: {
      years: 4,
      source: 'https://apag.edu.vn/',
      note: 'Chương trình cử nhân chính quy chuẩn tại Học viện Hành chính Quốc gia / Hành chính và Quản trị công (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG và xét tuyển thẳng trên thang 30 tại cơ sở Hà Nội (mã HCH).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp gốc + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn năm 2026 tại cơ sở Hà Nội (mã ngành đuôi HN) dao động từ 20,00 đến 24,10 điểm trên thang 30.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL theo tổ hợp của ngành'],
    },
  },
  TUU: {
    program: 'Chương trình đại học chính quy tại Hà Nội (LDA)',
    source: northEconLawUniversities[10].source,
    scoreSource: 'https://tuyensinh.dhcd.edu.vn/',
    combinationSource: 'https://tuyensinh.dhcd.edu.vn/',
    tuition: {
      value: 20_850_000,
      maxValue: 25_850_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.dhcd.edu.vn/',
      note: 'Học phí chương trình đại trà tại ĐH Công đoàn từ 20,85 – 25,85 triệu/năm tùy khối ngành; chương trình IPOP ~32 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.dhcd.edu.vn/',
      note: 'Chương trình cử nhân chính quy chuẩn tại Trường Đại học Công đoàn (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHSP Hà Nội và xét tuyển thẳng trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn năm 2026 tại ĐH Công đoàn dao động từ 15,06 đến 22,78 điểm theo thang 30.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL ĐHSP Hà Nội'],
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
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo) || !knownCombinations[combo]) {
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
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: NORTH_ECON_LAW_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale,
    source: cfg.scoreSource,
    combinations: s.combinations ?? [],
    ...(s.methodLabel ? { methodLabel: s.methodLabel } : {}),
    ...(s.combinationScope ? { combinationScope: s.combinationScope } : {}),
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
    source: { ...cfg.source },
    verified: true,
    admissionScores,
    duration: {
      years,
      programId: id,
      universityId,
      source: cfg.duration.source,
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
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
      checkedAt: NORTH_ECON_LAW_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

// 1. NEU — Đại học Kinh tế Quốc dân (25 ngành)
const NEU_COMBO_BIZ = ['A00', 'A01', 'D01', 'D07'];
const NEU_COMBO_LAW = ['A00', 'A01', 'C03', 'C04', 'D01'];
const neuMajors = [
  ['NEU-2026-001', '7340302', 'Kiểm toán', 'business', NEU_COMBO_BIZ, 28.84],
  ['NEU-2026-002', '7340122', 'Thương mại điện tử', 'business', NEU_COMBO_BIZ, 28.62],
  ['NEU-2026-003', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', NEU_COMBO_BIZ, 28.53],
  ['NEU-2026-004', '7340120', 'Kinh doanh quốc tế', 'business', NEU_COMBO_BIZ, 28.50],
  ['NEU-2026-005', '7310106', 'Kinh tế quốc tế', 'business', NEU_COMBO_BIZ, 28.30],
  ['NEU-2026-006', '7340405', 'Hệ thống thông tin quản lý', 'it', NEU_COMBO_BIZ, 28.01],
  ['NEU-2026-007', '7340115', 'Marketing', 'business', NEU_COMBO_BIZ, 27.99],
  ['NEU-2026-008', '7340121', 'Kinh doanh thương mại', 'business', NEU_COMBO_BIZ, 27.94],
  ['NEU-2026-009', '7320108', 'Quan hệ công chúng', 'media', ['A01', 'D01', 'D07'], 27.58],
  ['NEU-2026-010', '7310104', 'Kinh tế đầu tư', 'business', NEU_COMBO_BIZ, 27.56],
  ['NEU-2026-011', '7340205', 'Công nghệ tài chính', 'business', NEU_COMBO_BIZ, 27.52],
  ['NEU-2026-012', '7340201', 'Tài chính – Ngân hàng', 'business', NEU_COMBO_BIZ, 27.43],
  ['NEU-2026-013', '7340301', 'Kế toán', 'business', NEU_COMBO_BIZ, 27.30],
  ['NEU-2026-014', '7310107', 'Thống kê kinh tế', 'science', NEU_COMBO_BIZ, 27.29],
  ['NEU-2026-015', '7340404', 'Quản trị nhân lực', 'business', NEU_COMBO_BIZ, 27.25],
  ['NEU-2026-016', '7310108', 'Toán kinh tế', 'science', NEU_COMBO_BIZ, 27.22],
  ['NEU-2026-017', '7340101', 'Quản trị kinh doanh', 'business', NEU_COMBO_BIZ, 26.85],
  ['NEU-2026-018', '7310105', 'Kinh tế phát triển', 'business', NEU_COMBO_BIZ, 26.79],
  ['NEU-2026-019', '7380107', 'Luật kinh tế', 'law', NEU_COMBO_LAW, 26.62],
  ['NEU-2026-020', '7310101', 'Kinh tế', 'business', NEU_COMBO_BIZ, 26.64],
  ['NEU-2026-021', '7460108', 'Khoa học dữ liệu', 'it', NEU_COMBO_BIZ, 26.52, 'Mã xét tuyển EP15 (Khoa học dữ liệu trong Kinh tế và Kinh doanh).'],
  ['NEU-2026-022', '7220201', 'Ngôn ngữ Anh', 'language', ['D01'], 26.46],
  ['NEU-2026-023', '7480101', 'Khoa học máy tính', 'it', NEU_COMBO_BIZ, 26.19],
  ['NEU-2026-024', '7810201', 'Quản trị khách sạn', 'tourism', NEU_COMBO_BIZ, 26.08],
  ['NEU-2026-025', '7340116', 'Bất động sản', 'business', NEU_COMBO_BIZ, 25.36],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'NEU',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        method: 'thpt-equivalent',
        value,
        scale: 30,
        methodLabel: 'Điểm chuẩn quy đổi 2026 · thang 30',
        note: 'Điểm trúng tuyển năm 2026 của NEU quy đổi tương đương về thang 30 áp dụng chung cho các phương thức.',
      },
    ],
  }),
);

// 2. FTU — Trường Đại học Ngoại thương – Trụ sở chính Hà Nội (15 ngành)
const FTU_COMBO = ['A00', 'A01', 'D01', 'D07'];
const ftuMajors = [
  ['FTU-2026-001', '7310106', 'Kinh tế đối ngoại (Tiêu chuẩn & CLC)', 'business', FTU_COMBO, 28.75, 30, 'thpt', 'Chương trình Tiên tiến Kinh tế đối ngoại (NTHKT01) lấy 29,70 điểm; Tiêu chuẩn/CLC lấy 28,75 điểm.'],
  ['FTU-2026-002', '7340120', 'Kinh doanh quốc tế', 'business', FTU_COMBO, 28.75, 30, 'thpt', 'Chương trình Tiên tiến i-Hons Kinh doanh quốc tế và Phân tích dữ liệu lấy 29,50 điểm; Tiêu chuẩn/CLC lấy 28,75 điểm.'],
  ['FTU-2026-003', '7510605', 'Logistics và quản lý chuỗi cung ứng (Kinh doanh số)', 'business', FTU_COMBO, 28.70, 30, 'thpt', 'Chương trình định hướng nghề nghiệp quốc tế Logistics toàn cầu và đổi mới chuỗi cung ứng tại Hà Nội.'],
  ['FTU-2026-004', '7310106', 'Kinh tế quốc tế', 'business', FTU_COMBO, 28.00, 30, 'thpt'],
  ['FTU-2026-005', '7340301', 'Kế toán – Kiểm toán', 'business', FTU_COMBO, 27.10, 30, 'thpt', 'Chương trình Tiêu chuẩn / Định hướng ACCA / Kiểm toán tích hợp công nghệ.'],
  ['FTU-2026-006', '7340201', 'Tài chính – Ngân hàng', 'business', FTU_COMBO, 27.00, 30, 'thpt', 'Chương trình Tiên tiến Tài chính – Ngân hàng lấy 28,70 điểm; Tiêu chuẩn/CLC lấy 27,00 điểm.'],
  ['FTU-2026-007', '7340205', 'Công nghệ tài chính', 'business', FTU_COMBO, 27.00, 30, 'thpt', 'Chương trình Công nghệ tài chính và Tài chính bền vững.'],
  ['FTU-2026-008', '7340101', 'Quản trị kinh doanh', 'business', FTU_COMBO, 26.60, 30, 'thpt', 'Chương trình Tiên tiến lấy 26,75 điểm; Tiêu chuẩn/CLC lấy 26,60 điểm.'],
  ['FTU-2026-009', '7810201', 'Quản trị khách sạn', 'tourism', FTU_COMBO, 26.60, 30, 'thpt'],
  ['FTU-2026-010', '7380101', 'Luật', 'law', ['A00', 'A01', 'D01'], 25.00, 30, 'thpt', 'Bao gồm chuyên ngành Luật thương mại quốc tế và Luật kinh doanh tại trụ sở chính NTH.'],
  ['FTU-2026-011', '7480101', 'Khoa học máy tính và dữ liệu', 'it', ['A00', 'A01', 'D01', 'X06', 'X26'], 34.66, 40, 'thpt-weighted', 'Nhóm ngành Công nghệ & Trí tuệ nhân tạo tại FTU Hà Nội xét trên thang 40 (môn Toán nhân hệ số 2).'],
  ['FTU-2026-012', '7220204', 'Ngôn ngữ Trung Quốc (Tiếng Trung thương mại)', 'language', ['D01', 'D04'], 36.00, 40, 'thpt-weighted', 'Xét tuyển trên thang 40 (môn Ngoại ngữ nhân hệ số 2).'],
  ['FTU-2026-013', '7220201', 'Ngôn ngữ Anh (Tiếng Anh thương mại)', 'language', ['D01'], 33.88, 40, 'thpt-weighted', 'Xét tuyển trên thang 40 (môn Tiếng Anh nhân hệ số 2).'],
  ['FTU-2026-014', '7220203', 'Ngôn ngữ Pháp (Tiếng Pháp thương mại)', 'language', ['D01', 'D03'], 32.25, 40, 'thpt-weighted', 'Xét tuyển trên thang 40 (môn Ngoại ngữ nhân hệ số 2).'],
  ['FTU-2026-015', '7220209', 'Ngôn ngữ Nhật (Tiếng Nhật thương mại)', 'language', ['D01', 'D06'], 32.15, 40, 'thpt-weighted', 'Xét tuyển trên thang 40 (môn Ngoại ngữ nhân hệ số 2).'],
].map(([id, code, name, field, combinations, value, scale, method, extraNote]) =>
  buildMajor({
    id,
    universityId: 'FTU',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        method,
        value,
        scale,
        methodLabel: scale === 40 ? 'THPT nhân hệ số 2 · thang 40' : 'THPT · thang 30',
        note: `Điểm chuẩn trúng tuyển THPT 2026 tại FTU Hà Nội (NTH), thang ${scale}.`,
      },
    ],
  }),
);

// 3. AOF — Học viện Tài chính (12 ngành)
const AOF_COMBO = ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'];
const aofMajors = [
  ['AOF-2026-001', '7340302', 'Kiểm toán', 'business', AOF_COMBO, 28.07, 'Ngành có điểm chuẩn cao nhất Học viện Tài chính năm 2026; áp dụng tiêu chí phụ điểm Toán THPT.'],
  ['AOF-2026-002', '7340301', 'Kế toán', 'business', AOF_COMBO, 26.70],
  ['AOF-2026-003', '7340201', 'Tài chính – Ngân hàng', 'business', AOF_COMBO, 26.66],
  ['AOF-2026-004', '7310104', 'Kinh tế đầu tư', 'business', AOF_COMBO, 26.56],
  ['AOF-2026-005', '7340115', 'Marketing', 'business', AOF_COMBO, 26.29],
  ['AOF-2026-006', '7310101', 'Kinh tế', 'business', AOF_COMBO, 26.00],
  ['AOF-2026-007', '7340405', 'Hệ thống thông tin quản lý (Tin học Tài chính kế toán)', 'it', AOF_COMBO, 25.73],
  ['AOF-2026-008', '7340101', 'Quản trị kinh doanh', 'business', AOF_COMBO, 25.72, 'Tiêu chí phụ: Điểm Toán THPT ≥ 8,50; thứ tự nguyện vọng ≤ 2.'],
  ['AOF-2026-009', '7380107', 'Luật kinh doanh', 'law', ['A00', 'A01', 'D01', 'D07'], 25.57],
  ['AOF-2026-010', '7310108', 'Toán kinh tế (Toán tài chính)', 'science', AOF_COMBO, 25.54, 'Chương trình gồm Toán tài chính và Thống kê ứng dụng trong tài chính; tiêu chí phụ Toán ≥ 8,50.'],
  ['AOF-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D07'], 25.37],
  ['AOF-2026-012', '7510605', 'Hải quan và Logistics', 'business', AOF_COMBO, 24.44, 'Chương trình định hướng chứng chỉ quốc tế FIATA thuộc khối Tài chính – Ngân hàng.'],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'AOF',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển năm 2026 tại Học viện Tài chính (HTC), thang 30.',
      },
    ],
  }),
);

// 4. BA — Học viện Ngân hàng (15 ngành)
const BA_COMBO_STD = ['A00', 'A01', 'D01', 'D07', 'D09'];
const baMajors = [
  ['BA-2026-001', '7340120', 'Kinh doanh quốc tế', 'business', BA_COMBO_STD, 26.61],
  ['BA-2026-002', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', BA_COMBO_STD, 26.28],
  ['BA-2026-003', '7340201', 'Tài chính', 'business', BA_COMBO_STD, 26.08],
  ['BA-2026-004', '7340302', 'Kiểm toán', 'business', BA_COMBO_STD, 26.06],
  ['BA-2026-005', '7340301', 'Kế toán', 'business', BA_COMBO_STD, 25.83],
  ['BA-2026-006', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'C03', 'D01', 'D14'], 25.75],
  ['BA-2026-007', '7340405', 'Hệ thống thông tin quản lý', 'it', BA_COMBO_STD, 25.74],
  ['BA-2026-008', '7340201', 'Ngân hàng', 'business', BA_COMBO_STD, 25.62],
  ['BA-2026-009', '7340115', 'Marketing', 'business', BA_COMBO_STD, 25.56],
  ['BA-2026-010', '7340205', 'Công nghệ tài chính', 'business', BA_COMBO_STD, 25.48],
  ['BA-2026-011', '7340201', 'Ngân hàng số', 'business', BA_COMBO_STD, 25.42],
  ['BA-2026-012', '7340101', 'Quản trị kinh doanh', 'business', BA_COMBO_STD, 25.40],
  ['BA-2026-013', '7310104', 'Kinh tế đầu tư', 'business', BA_COMBO_STD, 25.35],
  ['BA-2026-014', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D07', 'D09', 'D14'], 25.05],
  ['BA-2026-015', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 24.20],
].map(([id, code, name, field, combinations, value]) =>
  buildMajor({
    id,
    universityId: 'BA',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        method: 'thpt-equivalent',
        value,
        scale: 30,
        methodLabel: 'THPT · Tổ hợp gốc D01 (thang 30)',
        note: 'Điểm chuẩn 2026 quy về tổ hợp gốc D01 thang 30 (A00 +0,5 điểm; C00/C03 -0,5 điểm).',
      },
    ],
  }),
);

// 5. TMU — Trường Đại học Thương mại (17 ngành)
const TMU_COMBO = ['A00', 'A01', 'D01', 'D07'];
const tmuMajors = [
  ['TMU-2026-001', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', TMU_COMBO, 26.50],
  ['TMU-2026-002', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04'], 25.75],
  ['TMU-2026-003', '7340120', 'Kinh doanh quốc tế', 'business', TMU_COMBO, 25.25],
  ['TMU-2026-004', '7340122', 'Thương mại điện tử', 'business', TMU_COMBO, 25.00],
  ['TMU-2026-005', '7340115', 'Marketing (Marketing số)', 'business', TMU_COMBO, 24.50],
  ['TMU-2026-006', '7340301', 'Kế toán', 'business', TMU_COMBO, 24.50],
  ['TMU-2026-007', '7340302', 'Kiểm toán', 'business', TMU_COMBO, 24.50],
  ['TMU-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', TMU_COMBO, 23.75],
  ['TMU-2026-009', '7340404', 'Quản trị nhân lực', 'business', TMU_COMBO, 23.75],
  ['TMU-2026-010', '7340405', 'Hệ thống thông tin quản lý', 'it', TMU_COMBO, 23.50],
  ['TMU-2026-011', '7340101', 'Quản trị kinh doanh', 'business', TMU_COMBO, 23.25],
  ['TMU-2026-012', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D07'], 23.00],
  ['TMU-2026-013', '7380107', 'Luật kinh tế', 'law', TMU_COMBO, 22.50],
  ['TMU-2026-014', '7810201', 'Quản trị khách sạn', 'tourism', TMU_COMBO, 22.50],
  ['TMU-2026-015', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', TMU_COMBO, 22.50],
  ['TMU-2026-016', '7310109', 'Kinh tế số', 'business', TMU_COMBO, 21.50, 'Chương trình Kinh tế số – Phân tích dữ liệu trong kinh tế và kinh doanh (IPOP).'],
  ['TMU-2026-017', '7480101', 'Khoa học máy tính', 'it', TMU_COMBO, 21.50, 'Định hướng Ứng dụng trí tuệ nhân tạo trong kinh doanh.'],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'TMU',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn THPT 2026 tại TMU (tổ hợp A00 cao hơn 0,5 điểm so với các tổ hợp A01/D01/D07).',
      },
    ],
  }),
);

// 6. HLU — Trường Đại học Luật Hà Nội (6 ngành/chương trình tại Hà Nội)
const hluMajors = [
  buildMajor({
    id: 'HLU-2026-001',
    universityId: 'HLU',
    code: '7380107',
    name: 'Luật kinh tế',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'D01', 'D02', 'D03', 'D04', 'D05', 'D06'],
    scores: [
      { method: 'thpt', value: 25.95, scale: 30, combinations: ['C00', 'D01', 'D02', 'D03', 'D04', 'D05', 'D06'], combinationScope: 'specific', methodLabel: 'THPT · C00, D01–D06', note: 'Điểm chuẩn THPT 2026 nhóm tổ hợp C00, D01–D06.' },
      { method: 'thpt', value: 27.43, scale: 30, combinations: ['A00'], combinationScope: 'specific', methodLabel: 'THPT · A00', note: 'Điểm chuẩn THPT 2026 tổ hợp A00.' },
      { method: 'thpt', value: 26.21, scale: 30, combinations: ['A01'], combinationScope: 'specific', methodLabel: 'THPT · A01', note: 'Điểm chuẩn THPT 2026 tổ hợp A01.' },
    ],
  }),
  buildMajor({
    id: 'HLU-2026-002',
    universityId: 'HLU',
    code: '7380101',
    name: 'Luật',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'D01', 'D02', 'D03', 'D04', 'D05', 'D06'],
    scores: [
      { method: 'thpt', value: 24.12, scale: 30, combinations: ['C00', 'D01', 'D02', 'D03', 'D04', 'D05', 'D06'], combinationScope: 'specific', methodLabel: 'THPT · C00, D01–D06', note: 'Điểm chuẩn THPT 2026 nhóm tổ hợp C00, D01–D06 tại trụ sở chính Hà Nội.' },
      { method: 'thpt', value: 25.60, scale: 30, combinations: ['A00'], combinationScope: 'specific', methodLabel: 'THPT · A00', note: 'Điểm chuẩn THPT 2026 tổ hợp A00.' },
      { method: 'thpt', value: 24.38, scale: 30, combinations: ['A01'], combinationScope: 'specific', methodLabel: 'THPT · A01', note: 'Điểm chuẩn THPT 2026 tổ hợp A01.' },
    ],
  }),
  buildMajor({
    id: 'HLU-2026-003',
    universityId: 'HLU',
    code: '7380109',
    name: 'Luật thương mại quốc tế',
    field: 'law',
    combinations: ['A01', 'D01'],
    scores: [
      { method: 'thpt', value: 24.22, scale: 30, combinations: ['D01'], combinationScope: 'specific', methodLabel: 'THPT · D01', note: 'Điểm chuẩn THPT 2026 tổ hợp D01.' },
      { method: 'thpt', value: 24.48, scale: 30, combinations: ['A01'], combinationScope: 'specific', methodLabel: 'THPT · A01', note: 'Điểm chuẩn THPT 2026 tổ hợp A01.' },
    ],
  }),
  buildMajor({
    id: 'HLU-2026-004',
    universityId: 'HLU',
    code: '7220201',
    name: 'Ngôn ngữ Anh (chuyên ngành tiếng Anh pháp lý)',
    field: 'language',
    combinations: ['A01', 'D01'],
    scores: [
      { method: 'thpt', value: 23.09, scale: 30, combinations: ['D01'], combinationScope: 'specific', methodLabel: 'THPT · D01', note: 'Điểm chuẩn THPT 2026 tổ hợp D01.' },
      { method: 'thpt', value: 23.35, scale: 30, combinations: ['A01'], combinationScope: 'specific', methodLabel: 'THPT · A01', note: 'Điểm chuẩn THPT 2026 tổ hợp A01.' },
    ],
  }),
  buildMajor({
    id: 'HLU-2026-005',
    universityId: 'HLU',
    code: '7380101',
    name: 'Luật (Chương trình Chất lượng cao)',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'D01'],
    program: 'Chương trình Chất lượng cao tại ĐH Luật Hà Nội (LPH)',
    tuitionOverride: {
      value: 1_852_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: false,
      source: 'https://tuyensinh.hlu.edu.vn/',
      note: 'Học phần chuyên môn CLC ~1.852.000 đ/tín chỉ; học phần chung/thực tập 840.000 đ/tín chỉ.',
    },
    extraNote: 'Tuyển sinh từ thí sinh trúng tuyển ngành Luật đáp ứng điều kiện tiếng Anh theo quy định của trường.',
    scores: [
      { method: 'thpt', value: 24.12, scale: 30, combinations: ['C00', 'D01'], combinationScope: 'specific', methodLabel: 'THPT · nền ngành Luật (C00, D01)', note: 'Ngưỡng nền trúng tuyển ngành Luật 2026 tại trụ sở Hà Nội.' },
    ],
  }),
  buildMajor({
    id: 'HLU-2026-006',
    universityId: 'HLU',
    code: '7380107',
    name: 'Luật kinh tế (Chương trình Chất lượng cao)',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'D01'],
    program: 'Chương trình Chất lượng cao tại ĐH Luật Hà Nội (LPH)',
    tuitionOverride: {
      value: 1_852_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: false,
      source: 'https://tuyensinh.hlu.edu.vn/',
      note: 'Học phần chuyên môn CLC ~1.852.000 đ/tín chỉ.',
    },
    extraNote: 'Tuyển sinh từ thí sinh trúng tuyển ngành Luật kinh tế đáp ứng chuẩn ngoại ngữ đầu vào.',
    scores: [
      { method: 'thpt', value: 25.95, scale: 30, combinations: ['C00', 'D01'], combinationScope: 'specific', methodLabel: 'THPT · nền ngành Luật kinh tế (C00, D01)', note: 'Ngưỡng nền trúng tuyển ngành Luật kinh tế 2026 tại trụ sở Hà Nội.' },
    ],
  }),
];

// 7. DAV — Học viện Ngoại giao (10 ngành)
const DAV_COMBO = ['A00', 'A01', 'D01', 'D03', 'D04', 'D06', 'DD2', 'D07', 'D09', 'D10', 'D14', 'D15'];
const davMajors = [
  ['DAV-2026-001', '7310206', 'Quan hệ quốc tế', 'language', ['C00', ...DAV_COMBO], 26.25, 27.75],
  ['DAV-2026-002', '7320107', 'Truyền thông quốc tế', 'media', DAV_COMBO, 26.00],
  ['DAV-2026-003', '7340120', 'Kinh doanh quốc tế', 'business', DAV_COMBO, 25.42],
  ['DAV-2026-004', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D09', 'D10', 'D14', 'D15'], 25.25],
  ['DAV-2026-005', '7380108', 'Luật quốc tế', 'law', DAV_COMBO, 25.07],
  ['DAV-2026-006', '7310106', 'Kinh tế quốc tế', 'business', DAV_COMBO, 25.00],
  ['DAV-2026-007', '7380109', 'Luật thương mại quốc tế', 'law', DAV_COMBO, 24.87],
  ['DAV-2026-008', '7310601', 'Châu Á – Thái Bình Dương học (Hoa Kỳ / Trung Quốc học)', 'language', DAV_COMBO, 24.50, 'Khối khu vực học của Học viện Ngoại giao (Trung Quốc học / Hoa Kỳ học).'],
  ['DAV-2026-009', '7310614', 'Hàn Quốc học', 'language', ['D01', 'DD2', 'D14', 'D15'], 23.75],
  ['DAV-2026-010', '7310612', 'Nhật Bản học', 'language', ['D01', 'D06', 'D14', 'D15'], 23.75],
].map(([id, code, name, field, combinations, value, c00OrNote]) => {
  const isC00 = typeof c00OrNote === 'number';
  const scores = isC00
    ? [
        { method: 'thpt', value, scale: 30, combinations: DAV_COMBO, combinationScope: 'specific', methodLabel: 'THPT · A00, A01, D01–D15', note: 'Điểm chuẩn PT100 năm 2026 tại DAV.' },
        { method: 'thpt', value: c00OrNote, scale: 30, combinations: ['C00'], combinationScope: 'specific', methodLabel: 'THPT · C00', note: 'Tổ hợp C00 ngành Quan hệ quốc tế cao hơn 1,5 điểm so với tổ hợp khác.' },
      ]
    : [{ method: 'thpt', value, scale: 30, note: 'Điểm chuẩn PT100 năm 2026 tại Học viện Ngoại giao (HQT).' }];
  return buildMajor({
    id,
    universityId: 'DAV',
    code,
    name,
    field,
    combinations,
    extraNote: typeof c00OrNote === 'string' ? c00OrNote : undefined,
    scores,
  });
});

// 8. AJC — Học viện Báo chí và Tuyên truyền (17 ngành)
const AJC_FREE_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://ajc.hcma.vn/',
  note: 'Miễn 100% học phí theo Nghị định 238/2025/NĐ-CP (Điều 15) đối với các ngành/chuyên ngành giảng viên lý luận chính trị (Triết học Mác–Lênin, Chủ nghĩa xã hội khoa học, Kinh tế chính trị, Lịch sử Đảng, Tư tưởng Hồ Chí Minh).',
};

const ajcMajors = [
  ['AJC-2026-001', '7320101', 'Báo chí', 'media', ['D01', 'D14', 'D15', 'X78'], 32.83, 40, 'thpt-weighted', false, 'Thang 40 (Ngữ văn ×2): Báo truyền hình 32,83; Báo mạng điện tử 32,05; Báo in 31,10 (D14/D15/X78).'],
  ['AJC-2026-002', '7320401', 'Xuất bản', 'media', ['D01', 'D14', 'D15', 'X78'], 29.60, 40, 'thpt-weighted', false, 'Thang 40 (Ngữ văn ×2): Xuất bản điện tử 29,60; Biên tập xuất bản 29,50 (D14/D15/X78).'],
  ['AJC-2026-003', '7320104', 'Truyền thông đa phương tiện', 'media', ['D01', 'D14', 'D15', 'X78'], 27.23, 30, 'thpt'],
  ['AJC-2026-004', '7320108', 'Quan hệ công chúng', 'media', ['D01', 'D14', 'D15', 'X78'], 27.23, 30, 'thpt', false, 'Truyền thông marketing 27,23 (D14/D15/X78); QHCC chuyên nghiệp 26,86.'],
  ['AJC-2026-005', '7320109', 'Quảng cáo', 'media', ['D01', 'D14', 'D15', 'X78'], 26.56, 30, 'thpt', false, 'Chuyên ngành Truyền thông sáng tạo và Quảng cáo.'],
  ['AJC-2026-006', '7320105', 'Truyền thông đại chúng', 'media', ['D01', 'D14', 'D15', 'X78'], 26.23, 30, 'thpt'],
  ['AJC-2026-007', '7320107', 'Truyền thông quốc tế', 'media', ['D01', 'D14', 'D15', 'X78'], 26.00, 30, 'thpt'],
  ['AJC-2026-008', '7310206', 'Quan hệ quốc tế', 'language', ['D01', 'D14', 'D15', 'X78'], 25.70, 30, 'thpt'],
  ['AJC-2026-009', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'X78'], 25.17, 30, 'thpt'],
  ['AJC-2026-010', '7310101', 'Kinh tế (Quản lý kinh tế)', 'business', ['D01', 'C03', 'X01', 'X02'], 24.50, 30, 'thpt'],
  ['AJC-2026-011', '7310205', 'Quản lý nhà nước', 'business', ['D01', 'C03', 'X01', 'X02'], 23.75, 30, 'thpt'],
  ['AJC-2026-012', '7760101', 'Công tác xã hội', 'social', ['C03', 'C04', 'D01', 'X01'], 25.35, 30, 'thpt'],
  ['AJC-2026-013', '7310301', 'Xã hội học', 'social', ['C03', 'C04', 'D01', 'X01'], 25.01, 30, 'thpt'],
  ['AJC-2026-014', '7229010', 'Lịch sử (Lịch sử Đảng Cộng sản Việt Nam)', 'social', ['C03', 'C04', 'D01', 'X01'], 26.48, 30, 'thpt', true, 'Miễn 100% học phí theo NĐ 238/2025 (Đ.15) đối với ngành đào tạo giảng viên lý luận chính trị.'],
  ['AJC-2026-015', '7310102', 'Kinh tế chính trị', 'business', ['C03', 'C04', 'D01', 'X01'], 25.94, 30, 'thpt-equivalent', true, 'Miễn 100% học phí theo NĐ 238/2025 (Đ.15).'],
  ['AJC-2026-016', '7310201', 'Chính trị học', 'social', ['C03', 'C04', 'D01', 'X01'], 24.70, 30, 'thpt', true, 'Miễn 100% học phí cho chuyên ngành lý luận chính trị theo NĐ 238/2025 (Đ.15).'],
  ['AJC-2026-017', '7310202', 'Xây dựng Đảng và chính quyền nhà nước', 'social', ['C03', 'C04', 'D01', 'X01'], 23.65, 30, 'thpt', true, 'Miễn 100% học phí theo NĐ 238/2025 (Đ.15).'],
  ['AJC-2026-018', '7229001', 'Triết học', 'social', ['C03', 'C04', 'D01', 'X01'], 22.26, 30, 'thpt', true, 'Chuyên ngành Triết học Mác–Lênin được miễn 100% học phí theo NĐ 238/2025 (Đ.15).'],
].map(([id, code, name, field, combinations, value, scale, method, isFree, extraNote]) =>
  buildMajor({
    id,
    universityId: 'AJC',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isFree ? AJC_FREE_TUITION : undefined,
    extraNote,
    scores: [
      {
        method,
        value,
        scale,
        methodLabel: scale === 40 ? 'THPT (Ngữ văn ×2) · thang 40' : 'THPT · thang 30',
        note: `Điểm chuẩn trúng tuyển 2026 tại Học viện Báo chí và Tuyên truyền (HBT), thang ${scale}.`,
      },
    ],
  }),
);

// 9. HANU — Trường Đại học Hà Nội (18 ngành, tất cả thang 40 Ngoại ngữ ×2)
const hanuMajors = [
  ['HANU-2026-001', '7220201', 'Ngôn ngữ Anh', 'language', ['D01'], 34.45],
  ['HANU-2026-002', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04'], 34.20],
  ['HANU-2026-003', '7220210', 'Ngôn ngữ Hàn Quốc', 'language', ['D01', 'D04', 'D06', 'DD2'], 32.14],
  ['HANU-2026-004', '7310206', 'Quan hệ quốc tế (dạy bằng tiếng Anh)', 'language', ['D01', 'D14', 'D15'], 30.33],
  ['HANU-2026-005', '7320104', 'Truyền thông đa phương tiện (dạy bằng tiếng Anh)', 'media', ['D01', 'D14', 'D15'], 29.60],
  ['HANU-2026-006', '7340115', 'Marketing (dạy bằng tiếng Anh)', 'business', ['A01', 'D01', 'D07'], 29.13],
  ['HANU-2026-007', '7220209', 'Ngôn ngữ Nhật', 'language', ['D01', 'D06'], 29.07],
  ['HANU-2026-008', '7310601', 'Quốc tế học (dạy bằng tiếng Anh)', 'language', ['D01', 'D14', 'D15'], 28.73],
  ['HANU-2026-009', '7810103', 'Quản trị dịch vụ du lịch và lữ hành (dạy bằng tiếng Anh)', 'tourism', ['D01', 'D14', 'D15'], 27.47],
  ['HANU-2026-010', '7220205', 'Ngôn ngữ Đức', 'language', ['D01', 'D05'], 27.33],
  ['HANU-2026-011', '7340201', 'Tài chính – Ngân hàng (dạy bằng tiếng Anh)', 'business', ['A01', 'D01', 'D07'], 25.73],
  ['HANU-2026-012', '7220203', 'Ngôn ngữ Pháp', 'language', ['D01', 'D03'], 25.67],
  ['HANU-2026-013', '7220206', 'Ngôn ngữ Tây Ban Nha', 'language', ['D01', 'D10'], 24.60],
  ['HANU-2026-014', '7340205', 'Công nghệ tài chính (dạy bằng tiếng Anh)', 'business', ['A01', 'D01', 'D07'], 24.53],
  ['HANU-2026-015', '7340101', 'Quản trị kinh doanh (dạy bằng tiếng Anh)', 'business', ['A01', 'D01', 'D07'], 24.13],
  ['HANU-2026-016', '7220202', 'Ngôn ngữ Nga', 'language', ['D01', 'D02', 'D03', 'D10'], 23.73],
  ['HANU-2026-017', '7340301', 'Kế toán (dạy bằng tiếng Anh)', 'business', ['A01', 'D01', 'D07'], 23.53],
  ['HANU-2026-018', '7220208', 'Ngôn ngữ Italia', 'language', ['D01', 'D10'], 23.20],
  ['HANU-2026-019', '7220207', 'Ngôn ngữ Bồ Đào Nha', 'language', ['D01', 'D04', 'D10'], 23.13],
  ['HANU-2026-020', '7480201', 'Công nghệ thông tin (dạy bằng tiếng Anh)', 'it', ['A01', 'D01'], 22.00],
].map(([id, code, name, field, combinations, value]) =>
  buildMajor({
    id,
    universityId: 'HANU',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        method: 'thpt-weighted',
        value,
        scale: 40,
        methodLabel: 'THPT (Ngoại ngữ ×2) · thang 40',
        note: 'Điểm chuẩn THPT năm 2026 tại ĐH Hà Nội (NHF) trên thang 40, môn Ngoại ngữ nhân hệ số 2.',
      },
    ],
  }),
);

// 10. NAPA — Học viện Hành chính Quốc gia (9 ngành tại cơ sở Hà Nội)
const napaMajors = [
  ['NAPA-2026-001', '7340404', 'Quản trị nhân lực', 'business', ['A01', 'C01', 'C04', 'D01'], 24.10],
  ['NAPA-2026-002', '7380101', 'Luật (chuyên ngành Thanh tra)', 'law', ['C00', 'C04', 'D01'], 23.90],
  ['NAPA-2026-003', '7229040', 'Văn hóa học', 'social', ['C04', 'D01', 'D14', 'D15'], 23.70],
  ['NAPA-2026-004', '7340406', 'Quản trị văn phòng', 'business', ['C00', 'C04', 'D01'], 23.50],
  ['NAPA-2026-005', '7310101', 'Kinh tế (chuyên ngành Kinh tế du lịch)', 'business', ['A01', 'C01', 'D01', 'D10'], 23.35],
  ['NAPA-2026-006', '7340403', 'Quản lý văn hóa', 'social', ['C04', 'D01', 'D14', 'D15'], 23.35],
  ['NAPA-2026-007', '7310205', 'Quản lý nhà nước', 'business', ['C04', 'D01', 'D14', 'D15'], 22.95],
  ['NAPA-2026-008', '7310201', 'Chính trị học', 'social', ['C00', 'C03', 'C04', 'D01'], 22.70, 'Tổ hợp C00 lấy 24,70 điểm; C03/C04/D01 lấy 22,70 điểm.'],
  ['NAPA-2026-009', '7320303', 'Lưu trữ học', 'social', ['C00', 'D01'], 22.70],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'NAPA',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại Trụ sở chính Hà Nội (mã ngành đuôi HN), thang 30.',
      },
    ],
  }),
);

// 11. TUU — Trường Đại học Công đoàn (12 ngành)
const TUU_COMBO_BIZ = ['A01', 'D01', 'D07', 'D09', 'D10', 'X25', 'X26'];
const TUU_COMBO_SOC = ['C00', 'C03', 'D01', 'D14', 'X70'];
const tuuMajors = [
  ['TUU-2026-001', '7310401', 'Tâm lý học', 'social', ['B00', ...TUU_COMBO_SOC], 22.78],
  ['TUU-2026-002', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D11', 'D14', 'D15'], 22.43],
  ['TUU-2026-003', '7380107', 'Luật kinh tế', 'law', ['A01', 'C00', 'C03', 'D01', 'D14', 'X25', 'X70'], 21.10],
  ['TUU-2026-004', '7320105', 'Truyền thông đại chúng', 'media', TUU_COMBO_SOC, 21.08],
  ['TUU-2026-005', '7380101', 'Luật', 'law', TUU_COMBO_SOC, 20.50],
  ['TUU-2026-006', '7760101', 'Công tác xã hội', 'social', TUU_COMBO_SOC, 20.25],
  ['TUU-2026-007', '7810101', 'Du lịch', 'tourism', ['A01', 'C00', 'D01', 'D14'], 19.80],
  ['TUU-2026-008', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 19.63],
  ['TUU-2026-009', '7310101', 'Kinh tế', 'business', TUU_COMBO_BIZ, 16.28],
  ['TUU-2026-010', '7340201', 'Tài chính – Ngân hàng', 'business', TUU_COMBO_BIZ, 15.60],
  ['TUU-2026-011', '7340101', 'Quản trị kinh doanh', 'business', TUU_COMBO_BIZ, 15.50],
  ['TUU-2026-012', '7340301', 'Kế toán', 'business', TUU_COMBO_BIZ, 15.50],
  ['TUU-2026-013', '7340404', 'Quản trị nhân lực', 'business', TUU_COMBO_BIZ, 15.50],
  ['TUU-2026-014', '7310301', 'Xã hội học', 'social', TUU_COMBO_SOC, 15.50],
  ['TUU-2026-015', '7340408', 'Quan hệ lao động', 'business', TUU_COMBO_BIZ, 15.13],
  ['TUU-2026-016', '7850201', 'Bảo hộ lao động', 'environment', ['A00', 'A01', 'B00', 'C01', 'D01', 'D07'], 15.06],
].map(([id, code, name, field, combinations, value]) =>
  buildMajor({
    id,
    universityId: 'TUU',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Công đoàn (LDA), thang 30.',
      },
    ],
  }),
);

export const northEconLawMajors = [
  ...neuMajors,
  ...ftuMajors,
  ...aofMajors,
  ...baMajors,
  ...tmuMajors,
  ...hluMajors,
  ...davMajors,
  ...ajcMajors,
  ...hanuMajors,
  ...napaMajors,
  ...tuuMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm ngay khi nạp module
for (const [uid, loc] of Object.entries(northEconLawLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
