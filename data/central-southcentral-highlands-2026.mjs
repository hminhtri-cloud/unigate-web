// Dữ liệu mở rộng 2026 cho 10 trường đại học trọng điểm khu vực Nam Trung Bộ & Tây Nguyên:
// Nam Trung Bộ (6): QNU (21), NTU (20), KHU (12), TBD (10), PYU (11), PDU (12)
// Tây Nguyên (4): DLU (20), YERSIN (14), TTN (20), BMU (4)
// Tổng cộng: 144 ngành/chương trình đào tạo đại học chính quy năm 2026.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';

export const CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT = '2026-12-27';

const ALLOWED_CLUSTERS = new Set([
  'binhdinh',
  'phuyen',
  'quangngai',
  'khanhhoa',
  'lamdong',
  'taynguyen',
]);

// Tổ hợp năng khiếu chỉ được phép gắn cho đúng ngành năng khiếu tương ứng.
const APTITUDE_COMBINATIONS = new Set([
  'M00', 'M01', 'M02', 'M03', 'M09',
  'V00', 'V01', 'V02',
  'H00', 'H01', 'H02',
  'T00', 'T01',
]);

export const centralSouthHighlandsUniversities = [
  {
    id: 'QNU',
    name: 'Trường Đại học Quy Nhơn',
    code: 'DQN',
    province: 'Bình Định',
    website: 'https://qnu.edu.vn/',
    description: 'Trường đại học công lập đa ngành trọng điểm khu vực Nam Trung Bộ – Tây Nguyên, thế mạnh về Sư phạm (miễn 100% học phí NĐ 116), CNTT – AI, Kỹ thuật, Kinh tế và Luật.',
    coverage: '21 ngành chủ lực chính quy năm 2026 tại TP. Quy Nhơn (DQN), ghi nhận điểm chuẩn THPT (/30) đợt 1 năm 2026.',
    source: {
      url: 'https://qnu.edu.vn/',
      title: 'Trường Đại học Quy Nhơn — Cổng thông tin tuyển sinh chính quy 2026 (DQN)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'NTU',
    name: 'Trường Đại học Nha Trang',
    code: 'TSN',
    province: 'Khánh Hòa',
    website: 'https://ntu.edu.vn/',
    description: 'Trường đại học công lập tự chủ trọng điểm về khoa học thủy sản, công nghệ thực phẩm, kỹ thuật tàu thủy – cơ khí – điện – ô tô, kinh tế, du lịch và ngôn ngữ tại Khánh Hòa.',
    coverage: '20 ngành đại học chính quy năm 2026 tại Nha Trang (TSN); tổ hợp năm 2026 gồm Toán, Ngữ văn và môn thứ 3 (ánh xạ về mã tổ hợp 3 ký tự chuẩn).',
    source: {
      url: 'https://tuyensinh.ntu.edu.vn/',
      title: 'Trường Đại học Nha Trang — Cổng thông tin tuyển sinh 2026 (TSN)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'KHU',
    name: 'Trường Đại học Khánh Hòa',
    code: 'UKH',
    province: 'Khánh Hòa',
    website: 'https://ukh.edu.vn/',
    description: 'Trường đại học công lập trực thuộc UBND tỉnh Khánh Hòa đào tạo đa ngành về Sư phạm (NĐ 116), Du lịch – Khách sạn, Ngôn ngữ, Truyền thông và Khoa học ứng dụng.',
    coverage: '12 ngành đại học chính quy năm 2026 tại Nha Trang (UKH), cập nhật điểm chuẩn THPT (/30) đợt 1 năm 2026.',
    source: {
      url: 'https://ukh.edu.vn/',
      title: 'Trường Đại học Khánh Hòa — Thông tin tuyển sinh đại học chính quy 2026 (UKH)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'TBD',
    name: 'Trường Đại học Thái Bình Dương',
    code: 'TBD',
    province: 'Khánh Hòa',
    website: 'https://tbd.edu.vn/',
    description: 'Trường đại học tư thục định hướng ứng dụng tại Nha Trang với chương trình cử nhân rút ngắn 3,5 năm, học phí ổn định toàn khóa và gắn kết doanh nghiệp.',
    coverage: '10 ngành đại học chính quy năm 2026 tại Khánh Hòa (TBD), đối chiếu điểm chuẩn THPT 2026.',
    source: {
      url: 'https://tbd.edu.vn/',
      title: 'Trường Đại học Thái Bình Dương — Thông tin tuyển sinh 2026 (TBD)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'PYU',
    name: 'Trường Đại học Phú Yên',
    code: 'DPY',
    province: 'Phú Yên',
    website: 'https://pyu.edu.vn/',
    description: 'Trường đại học công lập trực thuộc UBND tỉnh Phú Yên, nòng cốt đào tạo giáo viên (NĐ 116), CNTT, kinh tế, du lịch, nông nghiệp và ngoại ngữ tại Tuy Hòa.',
    coverage: '11 ngành đại học chính quy đang mở tuyển năm 2026 tại Phú Yên (DPY); ngành Việt Nam học tạm dừng tuyển từ năm 2026.',
    source: {
      url: 'https://pyu.edu.vn/',
      title: 'Trường Đại học Phú Yên — Cổng thông tin tuyển sinh 2026 (DPY)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'PDU',
    name: 'Trường Đại học Phạm Văn Đồng',
    code: 'DPQ',
    province: 'Quảng Ngãi',
    website: 'https://pdu.edu.vn/',
    description: 'Trường đại học công lập trực thuộc UBND tỉnh Quảng Ngãi, đào tạo Sư phạm (miễn 100% học phí NĐ 116), Công nghệ thông tin, Kỹ thuật cơ khí – cơ điện tử và Kinh tế.',
    coverage: '12 ngành trình độ đại học chính quy năm 2026 tại TP. Quảng Ngãi (DPQ).',
    source: {
      url: 'https://pdu.edu.vn/',
      title: 'Trường Đại học Phạm Văn Đồng — Cổng thông tin tuyển sinh 2026 (DPQ)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'DLU',
    name: 'Trường Đại học Đà Lạt',
    code: 'TDL',
    province: 'Lâm Đồng',
    website: 'https://dlu.edu.vn/',
    description: 'Trường đại học công lập trọng điểm khu vực Tây Nguyên với thế mạnh truyền thống về Sư phạm (NĐ 116), Kỹ thuật hạt nhân, Sinh học – Nông nghiệp công nghệ cao, Du lịch, Luật và Ngôn ngữ.',
    coverage: '20 ngành đại học chính quy năm 2026 tại TP. Đà Lạt (TDL), ghi nhận điểm chuẩn THPT (/30) đợt 1 năm 2026.',
    source: {
      url: 'https://dlu.edu.vn/',
      title: 'Trường Đại học Đà Lạt — Thông tin tuyển sinh đại học chính quy 2026 (TDL)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường Tây Nguyên',
    institutionType: 'public',
    region: 'Tây Nguyên',
  },
  {
    id: 'YERSIN',
    name: 'Trường Đại học Yersin Đà Lạt',
    code: 'DYD',
    province: 'Lâm Đồng',
    website: 'https://yersin.edu.vn/',
    description: 'Trường đại học tư thục tại Đà Lạt áp dụng mô hình cử nhân rút ngắn 3 năm (3 học kỳ/năm), nổi bật với khối Sức khỏe, Kiến trúc – Nội thất, CNTT, Du lịch, Truyền thông và Ngôn ngữ.',
    coverage: '14 ngành đại học chính quy năm 2026 tại Đà Lạt (DYD), đối chiếu điểm chuẩn THPT 2026.',
    source: {
      url: 'https://yersin.edu.vn/',
      title: 'Trường Đại học Yersin Đà Lạt — Thông tin tuyển sinh 2026 (DYD)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường Tây Nguyên',
    institutionType: 'private',
    region: 'Tây Nguyên',
  },
  {
    id: 'TTN',
    name: 'Trường Đại học Tây Nguyên',
    code: 'TTN',
    province: 'Đắk Lắk',
    website: 'https://ttn.edu.vn/',
    description: 'Trường đại học công lập đa ngành trọng điểm vùng Tây Nguyên tại Buôn Ma Thuột, mạnh về Y – Dược, Sư phạm (miễn 100% HP NĐ 116), Nông – Lâm – Thú y, Kinh tế và CNTT.',
    coverage: '20 ngành chủ lực chính quy năm 2026 tại TP. Buôn Ma Thuột (TTN), ghi nhận điểm chuẩn THPT (/30) đợt 1 năm 2026.',
    source: {
      url: 'https://ttn.edu.vn/',
      title: 'Trường Đại học Tây Nguyên — Cổng thông tin tuyển sinh 2026 (TTN)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường Tây Nguyên',
    institutionType: 'public',
    region: 'Tây Nguyên',
  },
  {
    id: 'BMU',
    name: 'Trường Đại học Y Dược Buôn Ma Thuột',
    code: 'BMU',
    province: 'Đắk Lắk',
    website: 'https://bmu.edu.vn/',
    description: 'Trường đại học tư thục chuyên sâu khối khoa học sức khỏe tại vùng Tây Nguyên, đào tạo Y khoa, Dược học, Điều dưỡng và Y tế công cộng gắn với Bệnh viện Đại học Y Dược Buôn Ma Thuột.',
    coverage: '4 ngành cốt lõi khối Sức khỏe năm 2026 tại TP. Buôn Ma Thuột (BMU), giữ ổn định học phí toàn khóa.',
    source: {
      url: 'https://bmu.edu.vn/',
      title: 'Trường Đại học Y Dược Buôn Ma Thuột — Tuyển sinh 2026 (BMU)',
      kind: 'official',
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
    },
    system: 'Trường Tây Nguyên',
    institutionType: 'private',
    region: 'Tây Nguyên',
  },
];

export const centralSouthHighlandsTuitionRanges = {
  QNU: {
    min: 0,
    max: 14.5,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · ~11,4 – 14,5 triệu/năm (ngoài sư phạm)',
    source: 'https://qnu.edu.vn/',
  },
  NTU: {
    min: 17.5,
    max: 34,
    label: '17,5 – 22 triệu/năm (chương trình chuẩn) · 28 – 34 triệu/năm (đặc biệt/CLC)',
    source: 'https://tuyensinh.ntu.edu.vn/',
  },
  KHU: {
    min: 0,
    max: 16.9,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · 13,86 – 16,90 triệu/năm (ngoài sư phạm)',
    source: 'https://ukh.edu.vn/',
  },
  TBD: {
    min: 25.9,
    max: 45,
    label: '740 nghìn/tín chỉ (~25,9 – 29,6 triệu/năm chuẩn) · ~45 triệu/năm (CLC)',
    source: 'https://tbd.edu.vn/',
  },
  PYU: {
    min: 0,
    max: 14.8,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · 12,6 – 14,8 triệu/năm (ngoài sư phạm)',
    source: 'https://pyu.edu.vn/',
  },
  PDU: {
    min: 0,
    max: 21,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · 14 – 21 triệu/năm (ngoài sư phạm)',
    source: 'https://pdu.edu.vn/',
  },
  DLU: {
    min: 0,
    max: 24,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · 15 – 24 triệu/năm (ngoài sư phạm)',
    source: 'https://dlu.edu.vn/',
  },
  YERSIN: {
    min: 30,
    max: 39,
    label: '10 – 13 triệu/học kỳ (~30 – 39 triệu/năm, 3 học kỳ/năm, CT 3 năm)',
    source: 'https://yersin.edu.vn/',
  },
  TTN: {
    min: 0,
    max: 32,
    label: 'Miễn 100% HP (Sư phạm NĐ 116) · 14 – 18,5 tr/năm (đại trà) · ~22 – 32 tr/năm (Y Dược)',
    source: 'https://ttn.edu.vn/',
  },
  BMU: {
    min: 20,
    max: 65,
    label: '20 – 65 triệu/năm (YTCC 20 tr · Điều dưỡng 25 tr · Dược 40 tr · Y khoa 65 tr)',
    source: 'https://bmu.edu.vn/',
  },
};

export const centralSouthHighlandsLocations = {
  QNU: {
    lat: 13.7594,
    lng: 109.2174,
    area: '170 An Dương Vương, Nguyễn Văn Cừ, TP. Quy Nhơn, Bình Định',
    cluster: 'binhdinh',
  },
  NTU: {
    lat: 12.2682,
    lng: 109.2018,
    area: '02 Nguyễn Đình Chiểu, Vĩnh Thọ, TP. Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
  KHU: {
    lat: 12.2452,
    lng: 109.1955,
    area: '01 Nguyễn Chánh, Lộc Thọ, TP. Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
  TBD: {
    lat: 12.2855,
    lng: 109.1804,
    area: '79 Mai Thị Dõng, Vĩnh Ngọc, TP. Nha Trang, Khánh Hòa',
    cluster: 'khanhhoa',
  },
  PYU: {
    lat: 13.1031,
    lng: 109.3094,
    area: '01 Nguyễn Văn Huyên, Phường 9, TP. Tuy Hòa, Phú Yên',
    cluster: 'phuyen',
  },
  PDU: {
    lat: 15.1060,
    lng: 108.8052,
    area: '509 Phan Đình Phùng, Chánh Lộ, TP. Quảng Ngãi, Quảng Ngãi',
    cluster: 'quangngai',
    campuses: [
      {
        name: 'Cơ sở 1 · Phan Đình Phùng (Chánh Lộ)',
        lat: 15.1060,
        lng: 108.8052,
        area: '509 Phan Đình Phùng, Chánh Lộ, TP. Quảng Ngãi, Quảng Ngãi',
        cluster: 'quangngai',
      },
      {
        name: 'Cơ sở 2 · Quang Trung (TP. Quảng Ngãi)',
        lat: 15.1154,
        lng: 108.7982,
        area: '986 Quang Trung, TP. Quảng Ngãi, Quảng Ngãi',
        cluster: 'quangngai',
      },
    ],
  },
  DLU: {
    lat: 11.9561,
    lng: 108.4454,
    area: '01 Phù Đổng Thiên Vương, Phường 8, TP. Đà Lạt, Lâm Đồng',
    cluster: 'lamdong',
  },
  YERSIN: {
    lat: 11.9442,
    lng: 108.4385,
    area: '27 Tôn Thất Tùng, Phường 8, TP. Đà Lạt, Lâm Đồng',
    cluster: 'lamdong',
  },
  TTN: {
    lat: 12.6507,
    lng: 108.0262,
    area: '567 Lê Duẩn, Ea Tam, TP. Buôn Ma Thuột, Đắk Lắk',
    cluster: 'taynguyen',
  },
  BMU: {
    lat: 12.6985,
    lng: 108.0532,
    area: '298 Hà Huy Tập, Tân An, TP. Buôn Ma Thuột, Đắk Lắk',
    cluster: 'taynguyen',
  },
};

const PEDAGOGY_FREE_NOTE =
  'Miễn 100% học phí và được hỗ trợ sinh hoạt phí (3,63 triệu đồng/tháng) theo Nghị định 116/2020/NĐ-CP và NĐ 60/2025/NĐ-CP đối với sinh viên sư phạm đăng ký theo quy định.';

const makeFreeTuition = (source) => ({
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source,
  note: PEDAGOGY_FREE_NOTE,
});

const SCHOOL_CONFIG = {
  QNU: {
    program: 'Chương trình đại học chính quy tại TP. Quy Nhơn (DQN)',
    source: centralSouthHighlandsUniversities[0].source,
    scoreSource: 'https://qnu.edu.vn/',
    combinationSource: 'https://qnu.edu.vn/',
    tuition: {
      value: 11_400_000,
      maxValue: 13_950_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://qnu.edu.vn/',
      note: 'Học phí thu theo tín chỉ: khối Xã hội/Kinh tế/Ngôn ngữ ~45,5 triệu/4 năm (~11,4 triệu/năm); CNTT/Du lịch/KHTN ~54,3 triệu/4 năm (~13,6 triệu/năm); Kỹ thuật ~62,8 triệu/4,5 năm (~14 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://qnu.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Quy Nhơn (khối Kỹ thuật 4,5 năm).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT 2026 (/30), học bạ THPT, ĐGNL ĐHQG-HCM / ĐHSP Hà Nội và tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (riêng Giáo dục Mầm non kết hợp điểm thi Năng khiếu).',
      requirements: [
        'Điểm chuẩn THPT đợt 1 năm 2026 tại ĐH Quy Nhơn dao động từ 15,00 đến 25,50 điểm.',
        'Các ngành đào tạo giáo viên áp dụng ngưỡng đảm bảo chất lượng đầu vào theo quy định của Bộ GD&ĐT.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL theo tổ hợp của ngành'],
    },
  },
  NTU: {
    program: 'Chương trình đại học chính quy tại Nha Trang (TSN)',
    source: centralSouthHighlandsUniversities[1].source,
    scoreSource: 'https://tuyensinh.ntu.edu.vn/',
    combinationSource: 'https://tuyensinh.ntu.edu.vn/',
    tuition: {
      value: 18_000_000,
      maxValue: 22_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.ntu.edu.vn/',
      note: 'Học phí chương trình chuẩn tại ĐH Nha Trang khoảng 17,5 – 22 triệu/năm tùy khối ngành; chương trình đặc biệt/CLC từ 28 – 34 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.ntu.edu.vn/',
      note: 'Chương trình cử nhân 4 năm tại Trường Đại học Nha Trang (khối Kỹ thuật 4,5 năm).',
    },
    criteria: {
      summary: 'Xét tuyển bằng điểm thi tốt nghiệp THPT, ĐGNL ĐHQG-HCM, ĐGNL ĐHQG-HN và chứng chỉ ngoại ngữ quốc tế quy đổi.',
      formula: 'ĐXT /30 = Điểm 3 môn tổ hợp (Toán + Ngữ văn + môn 3; quy đổi tương đương về thang 30 theo hệ số tổ hợp T2V*/TVAL của NTU).',
      requirements: [
        'Năm 2026, các tổ hợp của NTU gồm môn Toán, Ngữ văn và 1 môn thứ 3 (như T2VA, T2VC, T2VTi, T2VL... tương ứng chuẩn D01, X03, X02, C01...).',
        'Một số ngành kinh tế, du lịch, ngôn ngữ có điều kiện điểm môn Tiếng Anh THPT (từ 5,0 đến 7,0 trở lên tùy ngành/chương trình).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc kết quả ĐGNL ĐHQG-HCM / ĐHQG-HN'],
    },
  },
  KHU: {
    program: 'Chương trình đại học chính quy tại Nha Trang (UKH)',
    source: centralSouthHighlandsUniversities[2].source,
    scoreSource: 'https://ukh.edu.vn/',
    combinationSource: 'https://ukh.edu.vn/',
    tuition: {
      value: 13_860_000,
      maxValue: 16_896_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ukh.edu.vn/',
      note: 'Học phí đại học chính quy ngoài sư phạm tại ĐH Khánh Hòa khoảng 13,86 – 16,90 triệu/năm (360.000 – 460.000 đ/tín chỉ).',
    },
    duration: {
      years: 4,
      source: 'https://ukh.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Khánh Hòa.',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT 2026, học bạ THPT và điểm thi ĐGNL ĐHQG-HCM (V-ACT).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên khu vực/đối tượng.',
      requirements: [
        'Điểm chuẩn THPT đợt 1 năm 2026 dao động từ 15,00 (các ngành ngoài sư phạm) đến 24,88 điểm (Sư phạm Toán học).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả V-ACT'],
    },
  },
  TBD: {
    program: 'Chương trình đại học chính quy tại Nha Trang (TBD)',
    source: centralSouthHighlandsUniversities[3].source,
    scoreSource: 'https://tbd.edu.vn/',
    combinationSource: 'https://tbd.edu.vn/',
    tuition: {
      value: 27_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://tbd.edu.vn/',
      note: 'Đơn giá cố định toàn khóa 740.000 đ/tín chỉ (~96,2 triệu/130 tín chỉ trong 3,5 năm, tương đương ~27,5 triệu/năm); Luật 140 TC (~25,9 triệu/năm); Kỹ thuật/CNTT 160 TC (~29,6 triệu/năm).',
    },
    duration: {
      years: 3.5,
      source: 'https://tbd.edu.vn/',
      note: 'Chương trình cử nhân ứng dụng rút ngắn 3,5 năm tại Trường Đại học Thái Bình Dương (CNTT/Luật 4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT 2026, học bạ THPT (từ 18,0 điểm), điểm xét tốt nghiệp THPT và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT năm 2026: ngành Luật đạt 20,00 điểm; các ngành còn lại đạt 15,00 điểm.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT'],
    },
  },
  PYU: {
    program: 'Chương trình đại học chính quy tại Tuy Hòa (DPY)',
    source: centralSouthHighlandsUniversities[4].source,
    scoreSource: 'https://pyu.edu.vn/',
    combinationSource: 'https://pyu.edu.vn/',
    tuition: {
      value: 12_600_000,
      maxValue: 14_800_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://pyu.edu.vn/',
      note: 'Học phí hệ chính quy ngoài sư phạm tại ĐH Phú Yên khoảng 12,6 – 14,8 triệu/năm (470.000 – 560.000 đ/tín chỉ).',
    },
    duration: {
      years: 4,
      source: 'https://pyu.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn 4 năm tại Trường Đại học Phú Yên.',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT 2026, học bạ THPT và thi năng khiếu (riêng Giáo dục Mầm non).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (Giáo dục Mầm non kết hợp điểm thi Năng khiếu).',
      requirements: [
        'Điểm chuẩn THPT 2026: khối Sư phạm từ 21,25 – 24,49 điểm; khối ngoài Sư phạm từ 15,00 – 16,35 điểm.',
      ],
      needs: ['Điểm thi THPT 2026 (hoặc học bạ THPT đối với ngành ngoài sư phạm)'],
    },
  },
  PDU: {
    program: 'Chương trình đại học chính quy tại TP. Quảng Ngãi (DPQ)',
    source: centralSouthHighlandsUniversities[5].source,
    scoreSource: 'https://pdu.edu.vn/',
    combinationSource: 'https://pdu.edu.vn/',
    tuition: {
      value: 14_500_000,
      maxValue: 21_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://pdu.edu.vn/',
      note: 'Học phí ngoài sư phạm thu theo tín chỉ: Kinh tế/QL (~607.000 đ/TC, ~14,5–18 triệu/năm); CNTT/Kỹ thuật (~709.000 đ/TC, ~17–21 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://pdu.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm tại Trường Đại học Phạm Văn Đồng.',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT 2026, học bạ THPT (lớp 10, 11, 12), ĐGNL ĐHQG-HCM và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT đợt 1 năm 2026: khối Sư phạm bậc đại học từ 20,00 – 22,30 điểm; khối Kinh tế/CNTT/Kỹ thuật 15,00 điểm.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL ĐHQG-HCM'],
    },
  },
  DLU: {
    program: 'Chương trình đại học chính quy tại Đà Lạt (TDL)',
    source: centralSouthHighlandsUniversities[6].source,
    scoreSource: 'https://dlu.edu.vn/',
    combinationSource: 'https://dlu.edu.vn/',
    tuition: {
      value: 15_000_000,
      maxValue: 24_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://dlu.edu.vn/',
      note: 'Học phí hệ đại trà ngoài sư phạm tại ĐH Đà Lạt từ 15 – 24 triệu/năm (~420.000 – 650.000 đ/tín chỉ tùy nhóm ngành).',
    },
    duration: {
      years: 4,
      source: 'https://dlu.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Đà Lạt (Kỹ thuật hạt nhân 4,5 năm).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT 2026, học bạ THPT, điểm ĐGNL ĐHQG-HCM / ĐHQG-HN và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (không nhân hệ số) + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT đợt 1 năm 2026 tại ĐH Đà Lạt dao động từ 16,50 đến 24,80 điểm.',
        'Một số ngành đặc thù như Kỹ thuật hạt nhân, Ngôn ngữ Anh áp dụng ngưỡng điểm tối thiểu của môn Toán/Vật lý hoặc Tiếng Anh.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL'],
    },
  },
  YERSIN: {
    program: 'Chương trình đại học chính quy tại Đà Lạt (DYD)',
    source: centralSouthHighlandsUniversities[7].source,
    scoreSource: 'https://yersin.edu.vn/',
    combinationSource: 'https://yersin.edu.vn/',
    tuition: {
      value: 31_500_000,
      maxValue: 33_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://yersin.edu.vn/',
      note: 'Học phí trung bình 10 – 11 triệu/học kỳ (~30 – 33 triệu/năm theo lộ trình 3 học kỳ/năm, ổn định không tăng toàn khóa); khối Sức khỏe có mức thu riêng cao hơn.',
    },
    duration: {
      years: 3,
      source: 'https://yersin.edu.vn/',
      note: 'Chương trình cử nhân rút ngắn 3 năm (3 học kỳ/năm) tại ĐH Yersin Đà Lạt (Kiến trúc/Điều dưỡng/Dược học 3,5–4,5 năm).',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi THPT 2026, học bạ THPT, kết quả ĐGNL ĐHQG-HCM và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Khối ngành Sức khỏe tuân thủ ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT (Dược học yêu cầu học lực lớp 12 Giỏi hoặc điểm xét tốt nghiệp ≥ 8,0; Điều dưỡng Khá hoặc ≥ 6,5).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL ĐHQG-HCM'],
    },
  },
  TTN: {
    program: 'Chương trình đại học chính quy tại Buôn Ma Thuột (TTN)',
    source: centralSouthHighlandsUniversities[8].source,
    scoreSource: 'https://ttn.edu.vn/',
    combinationSource: 'https://ttn.edu.vn/',
    tuition: {
      value: 15_500_000,
      maxValue: 18_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ttn.edu.vn/',
      note: 'Học phí theo tín chỉ: Kinh tế/Xã hội ~460.000–550.000 đ/TC (~14–16,5 triệu/năm); Kỹ thuật/Nông-Lâm ~510.000–600.000 đ/TC (~15,5–18,5 triệu/năm); Điều dưỡng/XN y học ~660.000 đ/TC (~22–24 triệu/năm); Y khoa ~870.000 đ/TC (~30–32 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://ttn.edu.vn/',
      note: 'Chương trình đại học chính quy 4 năm tại ĐH Tây Nguyên (Thú y 5 năm; Y khoa 6 năm).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi THPT 2026, học bạ THPT, ĐGNL ĐHQG-HCM và thi năng khiếu (Giáo dục Mầm non/Thể chất).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Các ngành Y khoa, Điều dưỡng, Kỹ thuật xét nghiệm y học và Sư phạm áp dụng ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL ĐHQG-HCM'],
    },
  },
  BMU: {
    program: 'Chương trình đại học chính quy khối Sức khỏe tại Buôn Ma Thuột (BMU)',
    source: centralSouthHighlandsUniversities[9].source,
    scoreSource: 'https://bmu.edu.vn/',
    combinationSource: 'https://bmu.edu.vn/',
    tuition: {
      value: 25_000_000,
      maxValue: 65_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://bmu.edu.vn/',
      note: 'Học phí giữ ổn định suốt toàn khóa tại BMU: Y khoa 32,5 tr/HK (65 tr/năm); Dược học 20 tr/HK (40 tr/năm); Điều dưỡng 12,5 tr/HK (25 tr/năm); Y tế công cộng 10 tr/HK (20 tr/năm).',
    },
    duration: {
      years: 4,
      source: 'https://bmu.edu.vn/',
      note: 'Điều dưỡng/Y tế công cộng 4 năm; Dược học 5 năm; Y khoa 6 năm.',
    },
    criteria: {
      summary: 'Xét tuyển điểm thi tốt nghiệp THPT 2026, học bạ THPT và ĐGNL ĐHQG-HCM theo ngưỡng chất lượng khối Sức khỏe của Bộ GD&ĐT.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (B00, A00, A02, D07) + Điểm ưu tiên.',
      requirements: [
        'Y khoa và Dược học yêu cầu thí sinh có học lực lớp 12 xếp loại Giỏi hoặc điểm xét tốt nghiệp THPT từ 8,0 trở lên.',
        'Điều dưỡng yêu cầu học lực lớp 12 xếp loại Khá trở lên hoặc điểm xét tốt nghiệp THPT từ 6,5 trở lên.',
      ],
      needs: ['Điểm thi THPT 2026 (hoặc học bạ/ĐGNL) và học bạ đạt ngưỡng khối Sức khỏe theo quy định Bộ GD&ĐT'],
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

  const isAptitudeMajor =
    scores.some((s) => s.method === 'aptitude-thpt') ||
    /Mầm non|Thể chất|Kiến trúc|Thiết kế nội thất/i.test(name);

  for (const combo of combinations) {
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo)) {
      throw new Error(`Invalid 3-char combination "${combo}" for ${id}`);
    }
    if (APTITUDE_COMBINATIONS.has(combo)) {
      if (!isAptitudeMajor) {
        throw new Error(`Aptitude combination "${combo}" attached to non-aptitude major ${id} (${name})`);
      }
    } else if (!knownCombinations[combo]) {
      throw new Error(`Unknown combination "${combo}" for ${id}`);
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
    checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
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
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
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
      checkedAt: CENTRAL_SOUTH_HIGHLANDS_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

// 1. QNU — Trường Đại học Quy Nhơn (21 ngành)
const QNU_FREE = makeFreeTuition('https://qnu.edu.vn/');
const QNU_TUITION_SOC = {
  value: 11_400_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://qnu.edu.vn/',
  note: 'Khối ngành Xã hội, Kinh tế, Ngoại ngữ, Luật tại QNU: ~45,5 triệu/4 năm (~11,4 triệu/năm, thu theo tín chỉ).',
};
const QNU_TUITION_TECH = {
  value: 13_575_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://qnu.edu.vn/',
  note: 'Khối ngành CNTT, KHTN, Du lịch tại QNU: ~54,3 triệu/4 năm (~13,58 triệu/năm, thu theo tín chỉ).',
};
const QNU_TUITION_ENG = {
  value: 13_950_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://qnu.edu.vn/',
  note: 'Khối ngành Kỹ thuật (4,5 năm) tại QNU: ~62,8 triệu/4,5 năm (~13,95 triệu/năm, thu theo tín chỉ).',
};

const qnuMajors = [
  ['QNU-2026-001', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'D07', 'X26'], 25.50, 'thpt', QNU_FREE, 4],
  ['QNU-2026-002', '7140212', 'Sư phạm Hóa học', 'education', ['A00', 'B00', 'C02', 'D07'], 25.50, 'thpt', QNU_FREE, 4],
  ['QNU-2026-003', '7140218', 'Sư phạm Lịch sử', 'education', ['C00', 'C03', 'D14', 'X70'], 25.35, 'thpt', QNU_FREE, 4],
  ['QNU-2026-004', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'C01', 'X06'], 25.30, 'thpt', QNU_FREE, 4],
  ['QNU-2026-005', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'D14', 'D15'], 25.15, 'thpt', QNU_FREE, 4],
  ['QNU-2026-006', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D14', 'D15', 'X78'], 25.10, 'thpt', QNU_FREE, 4],
  ['QNU-2026-007', '7140219', 'Sư phạm Địa lý', 'education', ['C00', 'C04', 'D10', 'D15'], 24.60, 'thpt', QNU_FREE, 4],
  ['QNU-2026-008', '7140213', 'Sư phạm Sinh học', 'education', ['A02', 'B00', 'B03', 'D08'], 23.30, 'thpt', QNU_FREE, 4],
  ['QNU-2026-009', '7140201', 'Giáo dục Mầm non', 'education', ['M00', 'M01', 'M02'], 22.30, 'aptitude-thpt', QNU_FREE, 4, 'Xét tuyển kết hợp điểm thi THPT và điểm thi môn Năng khiếu Mầm non.'],
  ['QNU-2026-010', '7140202', 'Giáo dục Tiểu học', 'education', ['D01', 'D11', 'D14', 'D15'], 20.55, 'thpt', QNU_FREE, 4],
  ['QNU-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'X78'], 21.75, 'thpt', QNU_TUITION_SOC, 4],
  ['QNU-2026-012', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'D01', 'D14'], 20.65, 'thpt', QNU_TUITION_TECH, 4],
  ['QNU-2026-013', '7380101', 'Luật', 'law', ['A00', 'C00', 'D01', 'X70'], 20.60, 'thpt', QNU_TUITION_SOC, 4],
  ['QNU-2026-014', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 20.50, 'thpt', QNU_TUITION_SOC, 4],
  ['QNU-2026-015', '7520201', 'Kỹ thuật điện', 'engineering', ['A00', 'A01', 'D07', 'X06'], 20.30, 'thpt', QNU_TUITION_ENG, 4.5],
  ['QNU-2026-016', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'D01', 'D07'], 20.20, 'thpt', QNU_TUITION_SOC, 4],
  ['QNU-2026-017', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'X25'], 19.25, 'thpt', QNU_TUITION_SOC, 4],
  ['QNU-2026-018', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 18.20, 'thpt', QNU_TUITION_TECH, 4],
  ['QNU-2026-019', '7480107', 'Trí tuệ nhân tạo', 'it', ['A00', 'A01', 'D01', 'X06'], 17.50, 'thpt', QNU_TUITION_TECH, 4],
  ['QNU-2026-020', '7480103', 'Kỹ thuật phần mềm', 'it', ['A00', 'A01', 'D01', 'X06'], 16.00, 'thpt', QNU_TUITION_TECH, 4],
  ['QNU-2026-021', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'D07', 'X06'], 15.70, 'thpt', QNU_TUITION_ENG, 4.5],
].map(([id, code, name, field, combinations, value, method, tuitionOverride, durationYears, extraNote]) =>
  buildMajor({
    id,
    universityId: 'QNU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    durationYears,
    extraNote,
    scores: [
      {
        method,
        value,
        scale: 30,
        methodLabel: method === 'aptitude-thpt' ? 'THPT kết hợp Năng khiếu · thang 30' : 'THPT · thang 30',
        note: `Điểm chuẩn trúng tuyển đợt 1 năm 2026 tại Trường ĐH Quy Nhơn (DQN), thang 30.`,
      },
    ],
  }),
);

// 2. NTU — Trường Đại học Nha Trang (20 ngành)
const NTU_COMBO_BIO = ['B03', 'C01', 'C02', 'D01', 'X03'];
const NTU_COMBO_ENG = ['C01', 'D01', 'X02', 'X03'];
const NTU_COMBO_BIZ = ['D01', 'X01', 'X02', 'X03'];
const NTU_COMBO_TOUR = ['C03', 'C04', 'D01', 'X02'];

const ntuExplicitMajors = [
  ['NTU-2026-001', '7340115', 'Marketing', 'business', NTU_COMBO_BIZ, 27.00, 4, 'Điểm chuẩn hệ số 1 đạt 27,00 điểm (tổ hợp quy đổi T2VTi đạt 27,66 điểm).'],
  ['NTU-2026-002', '7380101', 'Luật', 'law', ['C03', 'C04', 'D01', 'X01'], 26.06, 4, 'Điểm chuẩn THPT năm 2026 dao động từ 26,06 – 27,57 điểm tùy tổ hợp.'],
  ['NTU-2026-003', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', NTU_COMBO_TOUR, 25.00, 4, 'Chương trình chuẩn/đặc biệt/song ngữ dao động ~20,36 – 26,06 điểm.'],
  ['NTU-2026-004', '7220201', 'Ngôn ngữ Anh', 'language', NTU_COMBO_TOUR, 24.19, 4, 'Điểm chuẩn THPT năm 2026 dao động 24,19 – 25,67 điểm; yêu cầu điểm Tiếng Anh THPT ≥ 7,0.'],
  ['NTU-2026-005', '7520201', 'Kỹ thuật điện', 'engineering', NTU_COMBO_ENG, 22.93, 4.5, 'Bao gồm chuyên ngành Kỹ thuật điện, điện tử; điểm chuẩn năm 2026 từ 22,93 – 24,73 điểm.'],
  ['NTU-2026-006', '7480201', 'Công nghệ thông tin', 'it', NTU_COMBO_ENG, 22.00, 4, 'Đào tạo chuyên ngành Công nghệ phần mềm, Hệ thống thông tin, Mạng máy tính; điểm chuẩn 22,00 – 23,86 điểm.'],
  ['NTU-2026-007', '7520130', 'Kỹ thuật ô tô', 'engineering', NTU_COMBO_ENG, 21.94, 4.5, 'Điểm chuẩn THPT năm 2026 từ 21,94 – 23,86 điểm tùy tổ hợp.'],
  ['NTU-2026-008', '7520122', 'Kỹ thuật tàu thủy', 'engineering', NTU_COMBO_ENG, 20.96, 4.5, 'Ngành mũi nhọn truyền thống của NTU; điểm chuẩn năm 2026 từ 20,96 – 22,99 điểm.'],
  ['NTU-2026-009', '7520103', 'Kỹ thuật cơ khí', 'engineering', NTU_COMBO_ENG, 20.96, 4.5, 'Điểm chuẩn THPT năm 2026 từ 20,96 – 22,99 điểm tùy tổ hợp.'],
  ['NTU-2026-010', '7520115', 'Kỹ thuật nhiệt', 'engineering', NTU_COMBO_ENG, 20.96, 4.5, 'Gồm chuyên ngành Cơ điện lạnh; điểm chuẩn năm 2026 từ 20,96 – 22,99 điểm.'],
  ['NTU-2026-011', '7540101', 'Công nghệ thực phẩm', 'bio', NTU_COMBO_BIO, 20.50, 4, 'Điểm chuẩn THPT năm 2026 từ 20,50 – 22,56 điểm tùy tổ hợp.'],
  ['NTU-2026-012', '7810201', 'Quản trị khách sạn', 'tourism', NTU_COMBO_TOUR, 20.36, 4, 'Điểm chuẩn năm 2026 từ 20,36 – 26,06 điểm tùy tổ hợp; yêu cầu Tiếng Anh ≥ 5,0.'],
  ['NTU-2026-013', '7340101', 'Quản trị kinh doanh', 'business', NTU_COMBO_BIZ, 20.18, 4, 'Điểm chuẩn năm 2026 từ 20,18 – 24,88 điểm tùy tổ hợp.'],
  ['NTU-2026-014', '7340121', 'Kinh doanh thương mại', 'business', NTU_COMBO_BIZ, 20.18, 4, 'Điểm chuẩn năm 2026 từ 20,18 – 24,88 điểm; yêu cầu Tiếng Anh ≥ 5,0.'],
  ['NTU-2026-015', '7340201', 'Tài chính – Ngân hàng', 'business', NTU_COMBO_BIZ, 20.18, 4, 'Điểm chuẩn năm 2026 từ 20,18 – 24,88 điểm tùy tổ hợp.'],
  ['NTU-2026-016', '7620301', 'Nuôi trồng thủy sản', 'bio', NTU_COMBO_BIO, 20.00, 4, 'Điểm chuẩn năm 2026 từ 20,00 – 22,12 điểm tùy tổ hợp.'],
  ['NTU-2026-017', '7540105', 'Công nghệ chế biến thủy sản', 'bio', NTU_COMBO_BIO, 20.00, 4, 'Điểm chuẩn năm 2026 từ 20,00 – 22,12 điểm tùy tổ hợp.'],
  ['NTU-2026-018', '7620305', 'Quản lý thủy sản', 'bio', NTU_COMBO_BIO, 20.00, 4, 'Điểm chuẩn năm 2026 từ 20,00 – 22,12 điểm tùy tổ hợp.'],
  ['NTU-2026-019', '7420201', 'Công nghệ sinh học', 'bio', NTU_COMBO_BIO, 20.00, 4, 'Điểm chuẩn năm 2026 từ 20,00 – 22,12 điểm tùy tổ hợp.'],
  ['NTU-2026-020', '7340301', 'Kế toán', 'business', NTU_COMBO_BIZ, 19.99, 4, 'Điểm chuẩn năm 2026 từ 19,99 – 23,95 điểm tùy tổ hợp.'],
].map(([id, code, name, field, combinations, value, durationYears, extraNote]) =>
  buildMajor({
    id,
    universityId: 'NTU',
    code,
    name,
    field,
    combinations,
    durationYears,
    extraNote,
    scores: [{ method: 'thpt', value, scale: 30, note: extraNote }],
  }),
);

// 3. KHU — Trường Đại học Khánh Hòa (12 ngành)
const KHU_FREE = makeFreeTuition('https://ukh.edu.vn/');
const khuMajors = [
  ['KHU-2026-001', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'B00', 'D07', 'X06', 'X26'], 24.88, KHU_FREE],
  ['KHU-2026-002', '7140249', 'Sư phạm Lịch sử – Địa lý', 'education', ['A07', 'C00', 'C03', 'C04', 'D09', 'D10', 'D14', 'D15'], 24.73, KHU_FREE],
  ['KHU-2026-003', '7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'A01', 'B03', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01'], 24.61, KHU_FREE],
  ['KHU-2026-004', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D09', 'D10', 'D14', 'D15'], 24.38, KHU_FREE],
  ['KHU-2026-005', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'C04', 'D01', 'D14', 'D15'], 24.17, KHU_FREE],
  ['KHU-2026-006', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'A02', 'C01', 'C05', 'C06', 'X06'], 23.25, KHU_FREE],
  ['KHU-2026-007', '7320104', 'Truyền thông đa phương tiện', 'media', ['A01', 'C03', 'C04', 'D01', 'D09', 'D10', 'D14'], 19.02, undefined],
  ['KHU-2026-008', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D14', 'D15'], 18.25, undefined],
  ['KHU-2026-009', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D09', 'D10', 'D11', 'D14', 'D15'], 15.00, undefined],
  ['KHU-2026-010', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['D01', 'D11', 'D14', 'D15'], 15.00, undefined],
  ['KHU-2026-011', '7810201', 'Quản trị khách sạn', 'tourism', ['D01', 'D11', 'D14', 'D15'], 15.00, undefined],
  ['KHU-2026-012', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'D09', 'D10', 'X06', 'X10'], 15.00, undefined],
].map(([id, code, name, field, combinations, value, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'KHU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Khánh Hòa (UKH), thang 30.',
      },
    ],
  }),
);

// 4. TBD — Trường Đại học Thái Bình Dương (10 ngành)
const TBD_TUITION_LAW = {
  value: 25_900_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://tbd.edu.vn/',
  note: '740.000 đ/tín chỉ × 140 tín chỉ (103,6 triệu/4 năm, tương đương ~25,9 triệu/năm, cố định toàn khóa).',
};
const TBD_TUITION_ENG = {
  value: 29_600_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://tbd.edu.vn/',
  note: '740.000 đ/tín chỉ × 160 tín chỉ (118,4 triệu/4 năm, tương đương ~29,6 triệu/năm, cố định toàn khóa).',
};

const tbdMajors = [
  ['TBD-2026-001', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01', 'D14'], 20.00, 4, TBD_TUITION_LAW],
  ['TBD-2026-002', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, 4, TBD_TUITION_ENG],
  ['TBD-2026-003', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'X25'], 15.00, 3.5, undefined],
  ['TBD-2026-004', '7340115', 'Marketing', 'business', ['A00', 'A01', 'D01', 'X25'], 15.00, 3.5, undefined],
  ['TBD-2026-005', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 15.00, 3.5, undefined],
  ['TBD-2026-006', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A00', 'A01', 'D01', 'X26'], 15.00, 3.5, undefined],
  ['TBD-2026-007', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00, 3.5, undefined],
  ['TBD-2026-008', '7810201', 'Quản trị khách sạn', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.00, 3.5, undefined],
  ['TBD-2026-009', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'X78'], 15.00, 3.5, undefined],
  ['TBD-2026-010', '7310608', 'Đông phương học', 'language', ['C00', 'D01', 'D04', 'DD2', 'D14'], 15.00, 3.5, undefined],
].map(([id, code, name, field, combinations, value, durationYears, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'TBD',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Thái Bình Dương (TBD), thang 30.',
      },
    ],
  }),
);

// 5. PYU — Trường Đại học Phú Yên (11 ngành)
const PYU_FREE = makeFreeTuition('https://pyu.edu.vn/');
const pyuMajors = [
  ['PYU-2026-001', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'A04', 'X06'], 24.49, 'thpt', PYU_FREE],
  ['PYU-2026-002', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D14', 'D15', 'X78'], 24.40, 'thpt', PYU_FREE],
  ['PYU-2026-003', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'D14', 'X70'], 23.85, 'thpt', PYU_FREE],
  ['PYU-2026-004', '7140247', 'Sư phạm Khoa học tự nhiên', 'education', ['A00', 'B00', 'D07', 'X10'], 23.33, 'thpt', PYU_FREE],
  ['PYU-2026-005', '7140201', 'Giáo dục Mầm non', 'education', ['M01', 'M03', 'M09'], 22.88, 'aptitude-thpt', PYU_FREE, 'Xét kết hợp điểm thi THPT và điểm thi Năng khiếu Mầm non 2026.'],
  ['PYU-2026-006', '7140202', 'Giáo dục Tiểu học', 'education', ['C03', 'C04', 'D01', 'X02'], 21.25, 'thpt', PYU_FREE],
  ['PYU-2026-007', '7810101', 'Du lịch', 'tourism', ['C00', 'C03', 'D14', 'X70'], 16.35, 'thpt', undefined],
  ['PYU-2026-008', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'X78'], 15.85, 'thpt', undefined],
  ['PYU-2026-009', '7620101', 'Nông nghiệp', 'bio', ['B00', 'B03', 'D08', 'X12'], 15.80, 'thpt', undefined],
  ['PYU-2026-010', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'X06', 'X26'], 15.00, 'thpt', undefined],
  ['PYU-2026-011', '7340101', 'Quản trị kinh doanh', 'business', ['A01', 'D01', 'D09', 'X25'], 15.00, 'thpt', undefined],
].map(([id, code, name, field, combinations, value, method, tuitionOverride, extraNote]) =>
  buildMajor({
    id,
    universityId: 'PYU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    extraNote,
    scores: [
      {
        method,
        value,
        scale: 30,
        methodLabel: method === 'aptitude-thpt' ? 'THPT kết hợp Năng khiếu · thang 30' : 'THPT · thang 30',
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Phú Yên (DPY), thang 30.',
      },
    ],
  }),
);

// 6. PDU — Trường Đại học Phạm Văn Đồng (12 ngành đại học chính quy)
const PDU_FREE = makeFreeTuition('https://pdu.edu.vn/');
const PDU_TUITION_TECH = {
  value: 17_000_000,
  maxValue: 21_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://pdu.edu.vn/',
  note: 'Khối Công nghệ thông tin, Kỹ thuật cơ khí – cơ điện tử tại PDU: ~709.000 đ/tín chỉ (~17 – 21 triệu/năm).',
};

const pduMajors = [
  ['PDU-2026-001', '7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'A01', 'C00', 'D01', 'X01'], 22.30, PDU_FREE],
  ['PDU-2026-002', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'D14', 'X01', 'X70', 'X74'], 22.10, PDU_FREE],
  ['PDU-2026-003', '7140212', 'Sư phạm Hóa học', 'education', ['A00', 'B00', 'C02', 'D07'], 21.85, PDU_FREE],
  ['PDU-2026-004', '7140247', 'Sư phạm Khoa học tự nhiên', 'education', ['A00', 'B00', 'B03', 'C01', 'C02'], 21.80, PDU_FREE],
  ['PDU-2026-005', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'D01', 'D07', 'X05'], 21.60, PDU_FREE],
  ['PDU-2026-006', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'C01', 'X05'], 21.60, PDU_FREE],
  ['PDU-2026-007', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D14', 'D15', 'X25', 'X78'], 21.30, PDU_FREE],
  ['PDU-2026-008', '7140210', 'Sư phạm Tin học', 'education', ['A00', 'A01', 'X06', 'X26'], 20.00, PDU_FREE],
  ['PDU-2026-009', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, PDU_TUITION_TECH],
  ['PDU-2026-010', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', ['A00', 'A01', 'D01', 'X07'], 15.00, PDU_TUITION_TECH],
  ['PDU-2026-011', '7520114', 'Kỹ thuật cơ điện tử', 'engineering', ['A00', 'A01', 'D01', 'X07'], 15.00, PDU_TUITION_TECH],
  ['PDU-2026-012', '7340101', 'Quản trị kinh doanh', 'business', ['A01', 'C04', 'D01', 'D10'], 15.00, undefined],
].map(([id, code, name, field, combinations, value, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'PDU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Phạm Văn Đồng (DPQ), thang 30.',
      },
    ],
  }),
);

// 7. DLU — Trường Đại học Đà Lạt (20 ngành)
const DLU_FREE = makeFreeTuition('https://dlu.edu.vn/');
const dluMajors = [
  ['DLU-2026-001', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'A02', 'D07'], 24.80, DLU_FREE, 4],
  ['DLU-2026-002', '7140218', 'Sư phạm Lịch sử', 'education', ['C00', 'C03', 'D14', 'X70'], 24.70, DLU_FREE, 4],
  ['DLU-2026-003', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D14', 'D15', 'X78'], 24.50, DLU_FREE, 4],
  ['DLU-2026-004', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'A02', 'C01'], 24.20, DLU_FREE, 4],
  ['DLU-2026-005', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'D14', 'D15'], 24.00, DLU_FREE, 4],
  ['DLU-2026-006', '7520402', 'Kỹ thuật hạt nhân', 'engineering', ['A00', 'A01', 'A02', 'X06', 'X07'], 24.00, undefined, 4.5, 'Ngành đặc thù mũi nhọn tại DLU; xét học bạ đạt 26,00 điểm, yêu cầu môn Toán và Vật lý ≥ 6,5.'],
  ['DLU-2026-007', '7140212', 'Sư phạm Hóa học', 'education', ['A00', 'B00', 'C02', 'D07'], 23.80, DLU_FREE, 4],
  ['DLU-2026-008', '7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'C03', 'C04', 'D01'], 23.72, DLU_FREE, 4],
  ['DLU-2026-009', '7140213', 'Sư phạm Sinh học', 'education', ['A02', 'B00', 'B03', 'D08'], 22.80, DLU_FREE, 4],
  ['DLU-2026-010', '7310612', 'Trung Quốc học', 'language', ['C00', 'D01', 'D04', 'D14'], 20.50, undefined, 4],
  ['DLU-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D09', 'D10', 'X25', 'X26'], 20.00, undefined, 4, 'Xét điểm thi THPT yêu cầu môn Tiếng Anh ≥ 6,0.'],
  ['DLU-2026-012', '7380101', 'Luật', 'law', ['C00', 'C03', 'D01', 'X01', 'X70', 'X78'], 20.00, undefined, 4],
  ['DLU-2026-013', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A07', 'C00', 'C03', 'C04', 'D01', 'D09', 'D10', 'D14', 'D15'], 20.00, undefined, 4],
  ['DLU-2026-014', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C01', 'D01', 'X01', 'X02', 'X05', 'X25', 'X26'], 19.00, undefined, 4],
  ['DLU-2026-015', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 19.00, undefined, 4],
  ['DLU-2026-016', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'D01', 'D07'], 19.00, undefined, 4],
  ['DLU-2026-017', '7540104', 'Công nghệ sau thu hoạch', 'bio', ['A00', 'B00', 'B08', 'D07'], 17.50, undefined, 4],
  ['DLU-2026-018', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 17.00, undefined, 4],
  ['DLU-2026-019', '7420201', 'Công nghệ sinh học', 'bio', ['A00', 'B00', 'B08', 'D07'], 17.00, undefined, 4],
  ['DLU-2026-020', '7620109', 'Nông học', 'bio', ['A00', 'B00', 'B03', 'B08', 'D07', 'X10', 'X14', 'X28'], 17.00, undefined, 4],
  ['DLU-2026-021', '7310608', 'Đông phương học (Hàn Quốc học, Nhật Bản học)', 'language', ['C00', 'D01', 'D06', 'DD2', 'D14', 'D15'], 17.00, undefined, 4],
  ['DLU-2026-022', '7310601', 'Quốc tế học', 'language', ['C00', 'D01', 'D14', 'D15'], 16.50, undefined, 4],
].slice(0, 20).map(([id, code, name, field, combinations, value, tuitionOverride, durationYears, extraNote]) =>
  buildMajor({
    id,
    universityId: 'DLU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    durationYears,
    extraNote,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Đà Lạt (TDL), thang 30.',
      },
    ],
  }),
);

// 8. YERSIN — Trường Đại học Yersin Đà Lạt (14 ngành)
const YERSIN_HEALTH_TUITION = {
  value: 36_000_000,
  maxValue: 39_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://yersin.edu.vn/',
  note: 'Khối Sức khỏe tại ĐH Yersin Đà Lạt khoảng 12 – 13 triệu/học kỳ (~36 – 39 triệu/năm, 3 học kỳ/năm).',
};

const yersinMajors = [
  ['YERSIN-2026-001', '7720201', 'Dược học', 'health', ['A00', 'A02', 'B00', 'D07'], 20.00, 'thpt', 4.5, YERSIN_HEALTH_TUITION, 'Yêu cầu học lực lớp 12 xếp loại Giỏi hoặc điểm xét tốt nghiệp THPT ≥ 8,0.'],
  ['YERSIN-2026-002', '7380107', 'Luật kinh tế', 'law', ['C00', 'C03', 'C04', 'D01', 'D14', 'D15', 'X01'], 20.00, 'thpt', 3, undefined],
  ['YERSIN-2026-003', '7720301', 'Điều dưỡng', 'health', ['A00', 'A02', 'B00', 'B08', 'D07'], 18.00, 'thpt', 3.5, YERSIN_HEALTH_TUITION, 'Yêu cầu học lực lớp 12 xếp loại Khá trở lên hoặc điểm xét tốt nghiệp THPT ≥ 6,5.'],
  ['YERSIN-2026-004', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01', 'D07', 'X02', 'X06'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-005', '7580101', 'Kiến trúc', 'engineering', ['V00', 'V02', 'A01', 'C01', 'D01'], 15.00, 'aptitude-thpt', 4, undefined, 'Xét tổ hợp năng khiếu V00/V02 hoặc tổ hợp văn hóa (A01, C01, D01) theo đề án tuyển sinh của trường.'],
  ['YERSIN-2026-006', '7580108', 'Thiết kế nội thất', 'media', ['H01', 'A01', 'C01', 'C04', 'D01'], 15.00, 'aptitude-thpt', 3, undefined, 'Xét tổ hợp năng khiếu H01 hoặc tổ hợp văn hóa (A01, C01, C04, D01).'],
  ['YERSIN-2026-007', '7420201', 'Công nghệ sinh học', 'bio', ['A02', 'B00', 'B03', 'B08', 'C08', 'D01'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-008', '7540101', 'Công nghệ thực phẩm', 'bio', ['A02', 'B00', 'B03', 'B08', 'D01'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-009', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-010', '7340101', 'Quản trị kinh doanh (QTKD, Digital Marketing, Tài chính – Ngân hàng)', 'business', ['A00', 'A01', 'C01', 'C04', 'D01', 'D07', 'X02', 'X25'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-011', '7810103', 'Quản trị dịch vụ du lịch và lữ hành (NH–KS, Lữ hành)', 'tourism', ['C00', 'C04', 'D01', 'D14', 'D15'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-012', '7320108', 'Quan hệ công chúng', 'media', ['C00', 'D01', 'D14', 'D15'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-013', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 'thpt', 3, undefined],
  ['YERSIN-2026-014', '7310608', 'Đông phương học (Hàn Quốc học, Nhật Bản học, Trung Quốc học)', 'language', ['C00', 'D01', 'D04', 'D06', 'DD2', 'D14', 'D15'], 15.00, 'thpt', 3, undefined],
].map(([id, code, name, field, combinations, value, method, durationYears, tuitionOverride, extraNote]) =>
  buildMajor({
    id,
    universityId: 'YERSIN',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote,
    scores: [
      {
        method,
        value,
        scale: 30,
        methodLabel: method === 'aptitude-thpt' ? 'THPT / Năng khiếu · thang 30' : 'THPT · thang 30',
        note: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Yersin Đà Lạt (DYD), thang 30.',
      },
    ],
  }),
);

// 9. TTN — Trường Đại học Tây Nguyên (20 ngành)
const TTN_FREE = makeFreeTuition('https://ttn.edu.vn/');
const TTN_MED_Y = {
  value: 30_500_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://ttn.edu.vn/',
  note: 'Ngành Y khoa tại ĐH Tây Nguyên: ~870.000 đ/tín chỉ (~30 – 32 triệu/năm).',
};
const TTN_MED_NURS = {
  value: 23_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://ttn.edu.vn/',
  note: 'Ngành Điều dưỡng / Kỹ thuật xét nghiệm y học tại ĐH Tây Nguyên: ~660.000 đ/tín chỉ (~22 – 24 triệu/năm).',
};
const TTN_BIZ = {
  value: 15_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://ttn.edu.vn/',
  note: 'Khối Kinh tế/Xã hội tại ĐH Tây Nguyên: ~460.000 – 550.000 đ/tín chỉ (~14 – 16,5 triệu/năm).',
};

const ttnMajors = [
  ['TTN-2026-001', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'D14', 'X70'], 24.61, 'thpt', 4, TTN_FREE],
  ['TTN-2026-002', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'A02', 'C01'], 24.37, 'thpt', 4, TTN_FREE],
  ['TTN-2026-003', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'C01'], 24.18, 'thpt', 4, TTN_FREE],
  ['TTN-2026-004', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D14', 'D15'], 24.15, 'thpt', 4, TTN_FREE],
  ['TTN-2026-005', '7720301', 'Điều dưỡng', 'health', ['B00', 'B03', 'B08', 'D07'], 24.13, 'thpt', 4, TTN_MED_NURS],
  ['TTN-2026-006', '7720601', 'Kỹ thuật xét nghiệm y học', 'health', ['B00', 'B03', 'B08', 'D07'], 24.01, 'thpt', 4, TTN_MED_NURS],
  ['TTN-2026-007', '7140212', 'Sư phạm Hóa học', 'education', ['A00', 'B00', 'C02', 'D07'], 23.94, 'thpt', 4, TTN_FREE],
  ['TTN-2026-008', '7140201', 'Giáo dục Mầm non', 'education', ['M01', 'M09'], 22.51, 'aptitude-thpt', 4, TTN_FREE, 'Xét kết hợp điểm thi THPT và điểm thi môn Năng khiếu Mầm non.'],
  ['TTN-2026-009', '7140202', 'Giáo dục Tiểu học', 'education', ['A00', 'C00', 'C03', 'D01'], 22.26, 'thpt', 4, TTN_FREE],
  ['TTN-2026-010', '7720101', 'Y khoa', 'health', ['B00', 'B03', 'B08', 'D07'], 21.76, 'thpt', 6, TTN_MED_Y],
  ['TTN-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15'], 21.72, 'thpt', 4, TTN_BIZ],
  ['TTN-2026-012', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 20.33, 'thpt', 4, TTN_BIZ],
  ['TTN-2026-013', '7640101', 'Thú y', 'bio', ['B00', 'B03', 'B08', 'D07'], 20.11, 'thpt', 5, undefined],
  ['TTN-2026-014', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'D01', 'D07'], 19.49, 'thpt', 4, TTN_BIZ],
  ['TTN-2026-015', '7340101', 'Quản trị kinh doanh', 'business', ['A01', 'D01', 'D07', 'D09', 'X25'], 19.25, 'thpt', 4, TTN_BIZ],
  ['TTN-2026-016', '7310101', 'Kinh tế', 'business', ['A00', 'A01', 'D01', 'D07'], 19.09, 'thpt', 4, TTN_BIZ],
  ['TTN-2026-017', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'X06'], 18.57, 'thpt', 4, undefined],
  ['TTN-2026-018', '7620105', 'Chăn nuôi', 'bio', ['A02', 'B00', 'B03', 'B08'], 15.00, 'thpt', 4, undefined],
  ['TTN-2026-019', '7620112', 'Bảo vệ thực vật', 'bio', ['B00', 'B08', 'X12', 'X16'], 15.00, 'thpt', 4, undefined],
  ['TTN-2026-020', '7850103', 'Quản lý đất đai', 'environment', ['A00', 'A01', 'A02', 'B00'], 15.00, 'thpt', 4, undefined],
].map(([id, code, name, field, combinations, value, method, durationYears, tuitionOverride, extraNote]) =>
  buildMajor({
    id,
    universityId: 'TTN',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote,
    scores: [
      {
        method,
        value,
        scale: 30,
        methodLabel: method === 'aptitude-thpt' ? 'THPT kết hợp Năng khiếu · thang 30' : 'THPT · thang 30',
        note: 'Điểm chuẩn trúng tuyển THPT đợt 1 năm 2026 tại Trường ĐH Tây Nguyên (TTN), thang 30.',
      },
    ],
  }),
);

// 10. BMU — Trường Đại học Y Dược Buôn Ma Thuột (4 ngành cốt lõi)
const BMU_COMBO = ['A00', 'A02', 'B00', 'D07'];
const bmuMajors = [
  ['BMU-2026-001', '7720101', 'Y khoa', 'health', BMU_COMBO, 22.00, 6, 65_000_000, '32.500.000 đ/học kỳ (65.000.000 đ/năm), cố định toàn khóa 6 năm.'],
  ['BMU-2026-002', '7720201', 'Dược học', 'health', BMU_COMBO, 20.00, 5, 40_000_000, '20.000.000 đ/học kỳ (40.000.000 đ/năm), cố định toàn khóa 5 năm.'],
  ['BMU-2026-003', '7720301', 'Điều dưỡng', 'health', BMU_COMBO, 20.00, 4, 25_000_000, '12.500.000 đ/học kỳ (25.000.000 đ/năm), cố định toàn khóa 4 năm.'],
  ['BMU-2026-004', '7720701', 'Y tế công cộng', 'health', BMU_COMBO, 18.00, 4, 20_000_000, '10.000.000 đ/học kỳ (20.000.000 đ/năm), cố định toàn khóa 4 năm.'],
].map(([id, code, name, field, combinations, value, durationYears, annualFee, feeNote]) =>
  buildMajor({
    id,
    universityId: 'BMU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride: {
      value: annualFee,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://bmu.edu.vn/',
      note: feeNote,
    },
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Y Dược Buôn Ma Thuột (BMU), thang 30.',
      },
    ],
  }),
);

export const centralSouthHighlandsMajors = [
  ...qnuMajors,
  ...ntuExplicitMajors,
  ...khuMajors,
  ...tbdMajors,
  ...pyuMajors,
  ...pduMajors,
  ...dluMajors,
  ...yersinMajors,
  ...ttnMajors,
  ...bmuMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm và khóa trường ngay khi nạp module
for (const [uid, loc] of Object.entries(centralSouthHighlandsLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
