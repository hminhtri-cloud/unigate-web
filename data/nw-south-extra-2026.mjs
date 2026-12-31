// Dữ liệu mở rộng 2026 cho 10 trường đại học khu vực ĐBSCL & Đông Nam Bộ (NW-6):
// Kiên Giang (1): KGU (17).
// TP. Cần Thơ (3): DNC (20), TDU (15), FPT-CT (12).
// Vĩnh Long (1): UEH-VL (12).
// Long An (2): DLA (9), TTU (9).
// Đồng Nai (2): DNTU (15), MIT-DN (10).
// Hậu Giang (1): VTTU (8).
// Tổng cộng: 127 ngành/chương trình đào tạo chính quy.

import { fields } from '../shared/domain.mjs';

export const NW_SOUTH_EXTRA_CHECKED_AT = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'kiengiang',
  'cantho',
  'vinhlong',
  'longan',
  'dongnai',
  'haugiang',
]);

export const nwSouthExtraUniversities = [
  {
    id: 'KGU',
    name: 'Trường Đại học Kiên Giang',
    code: 'TKG',
    province: 'Kiên Giang',
    website: 'https://www.vnkgu.edu.vn/',
    description:
      'Trường đại học công lập đa ngành trực thuộc Bộ GD&ĐT tại Kiên Giang, đào tạo thế mạnh về sư phạm, nông nghiệp – thủy sản, công nghệ thực phẩm, CNTT, kỹ thuật và kinh tế – du lịch.',
    coverage:
      '17 ngành chính quy năm 2026 tại Kiên Giang (mã TKG); các ngành Sư phạm áp dụng miễn 100% học phí và hỗ trợ 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP.',
    source: {
      url: 'https://tuyensinh.vnkgu.edu.vn/',
      title: 'Trường Đại học Kiên Giang — Cổng thông tin tuyển sinh chính quy 2026 (TKG)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'public',
    region: 'Miền Nam',
  },
  {
    id: 'DNC',
    name: 'Trường Đại học Nam Cần Thơ',
    code: 'DNC',
    province: 'TP. Cần Thơ',
    website: 'https://nctu.edu.vn/',
    description:
      'Trường đại học tư thục đa ngành quy mô lớn tại TP. Cần Thơ với bệnh viện thực hành và hệ sinh thái doanh nghiệp, nổi bật ở khối Khoa học sức khỏe, CNTT, ô tô, kiến trúc, kinh tế – luật và du lịch.',
    coverage:
      '20 ngành chính quy năm 2026 tại TP. Cần Thơ (mã DNC), đối chiếu điểm chuẩn THPT năm 2025 và khung học phí năm học 2025–2026.',
    source: {
      url: 'https://tuyensinh.nctu.edu.vn/',
      title: 'Trường Đại học Nam Cần Thơ — Cổng thông tin tuyển sinh chính quy 2026 (DNC)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'TDU',
    name: 'Trường Đại học Tây Đô',
    code: 'DTD',
    province: 'TP. Cần Thơ',
    website: 'https://tdu.edu.vn/',
    description:
      'Trường đại học tư thục đầu tiên tại vùng ĐBSCL đặt tại TP. Cần Thơ, đào tạo đa lĩnh vực từ dược học, điều dưỡng, thú y, thủy sản, công nghệ thực phẩm đến CNTT, kinh tế, luật và truyền thông.',
    coverage:
      '15 ngành chính quy năm 2026 tại TP. Cần Thơ (mã DTD), cập nhật điểm chuẩn THPT năm 2025 và biểu phí học kỳ năm học 2025–2026.',
    source: {
      url: 'https://ts.tdu.edu.vn/',
      title: 'Trường Đại học Tây Đô — Cổng thông tin tuyển sinh 2026 (DTD)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'FPT-CT',
    name: 'Trường Đại học FPT – Phân hiệu Cần Thơ',
    code: 'FPT-CT',
    province: 'TP. Cần Thơ',
    website: 'https://cantho.fpt.edu.vn/',
    description:
      'Phân hiệu khu vực ĐBSCL của Trường Đại học FPT tại TP. Cần Thơ, đào tạo chuyên sâu về kỹ thuật phần mềm, trí tuệ nhân tạo, an toàn thông tin, thiết kế vi mạch, thiết kế mỹ thuật số, kinh doanh và ngôn ngữ.',
    coverage:
      '12 chuyên ngành chính quy tại Phân hiệu Cần Thơ năm 2026 (mã tuyển sinh chung FPT); áp dụng chính sách ưu đãi giảm 30% học phí vùng miền ĐBSCL.',
    source: {
      url: 'https://cantho.fpt.edu.vn/',
      title: 'Trường Đại học FPT – Phân hiệu Cần Thơ — Thông tin tuyển sinh 2026',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'UEH-VL',
    name: 'Đại học Kinh tế TP.HCM – Phân hiệu Vĩnh Long',
    code: 'KSV',
    province: 'Vĩnh Long',
    website: 'https://www.ueh.edu.vn/',
    description:
      'Phân hiệu UEH Mekong tại tỉnh Vĩnh Long thuộc Đại học Kinh tế TP.HCM, đào tạo nhân lực chất lượng cao về kinh doanh, tài chính, logistics, kinh doanh nông nghiệp, công nghệ đổi mới sáng tạo và robot – AI.',
    coverage:
      '12 ngành/chuyên ngành chính quy tại UEH Mekong (mã KSV) năm 2026; học phí ưu đãi ~60% cơ sở TP.HCM và có học kỳ luân chuyển campus năm cuối.',
    source: {
      url: 'https://tuyensinh.ueh.edu.vn/',
      title: 'Đại học Kinh tế TP.HCM – Phân hiệu Vĩnh Long (UEH Mekong) — Tuyển sinh 2026 (KSV)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'public',
    region: 'Miền Nam',
  },
  {
    id: 'DLA',
    name: 'Trường Đại học Kinh tế Công nghiệp Long An',
    code: 'DLA',
    province: 'Long An',
    website: 'https://www.daihoclongan.edu.vn/',
    description:
      'Trường đại học tư thục đặt tại TP. Tân An, tỉnh Long An, đào tạo nhân lực ứng dụng phục vụ vùng kinh tế trọng điểm phía Nam và ĐBSCL trong các ngành CNTT, xây dựng, kinh tế, logistics, luật và du lịch.',
    coverage:
      '9 ngành chính quy năm 2026 tại Long An (mã DLA), đối chiếu điểm chuẩn THPT 2025 và khung học phí ổn định toàn khóa 2025–2026.',
    source: {
      url: 'https://tuyensinh.daihoclongan.edu.vn/',
      title: 'Trường Đại học Kinh tế Công nghiệp Long An — Cổng tuyển sinh 2026 (DLA)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'TTU',
    name: 'Trường Đại học Tân Tạo',
    code: 'TTU',
    province: 'Long An',
    website: 'https://ttu.edu.vn/',
    description:
      'Trường đại học tư thục theo mô hình giáo dục khai phóng Hoa Kỳ tại huyện Đức Hòa, tỉnh Long An, nổi bật với Khoa Y đào tạo chuẩn USMLE, Điều dưỡng, Xét nghiệm, Khoa học máy tính, Công nghệ sinh học và Kinh tế.',
    coverage:
      '9 ngành chính quy năm 2026 tại Long An (mã TTU), cập nhật điểm chuẩn THPT năm 2025 và đơn giá tín chỉ năm học 2025–2026.',
    source: {
      url: 'https://ttu.edu.vn/',
      title: 'Trường Đại học Tân Tạo — Thông tin tuyển sinh đại học chính quy 2026 (TTU)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'DNTU',
    name: 'Trường Đại học Công nghệ Đồng Nai',
    code: 'DCD',
    province: 'Đồng Nai',
    website: 'https://dntu.edu.vn/',
    description:
      'Trường đại học tư thục định hướng ứng dụng tại TP. Biên Hòa, tỉnh Đồng Nai, đào tạo mạnh về CNTT, công nghệ kỹ thuật ô tô – cơ khí – điện điện tử, công nghệ thực phẩm, điều dưỡng, xét nghiệm, kinh tế và ngôn ngữ.',
    coverage:
      '15 ngành chính quy năm 2026 tại Đồng Nai (mã DCD), đối chiếu điểm chuẩn THPT năm 2025 và mức học phí tín chỉ năm học 2025–2026.',
    source: {
      url: 'https://xettuyen.dntu.edu.vn/',
      title: 'Trường Đại học Công nghệ Đồng Nai — Cổng xét tuyển chính quy 2026 (DCD)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'MIT-DN',
    name: 'Trường Đại học Công nghệ Miền Đông',
    code: 'MIT',
    province: 'Đồng Nai',
    website: 'https://mit.vn/',
    description:
      'Trường đại học tư thục tại Dầu Giây, huyện Thống Nhất, tỉnh Đồng Nai gắn với cụm công nghiệp và sân bay Long Thành, đào tạo CNTT, công nghệ kỹ thuật ô tô, dược học, thú y, logistics, kinh tế và luật kinh tế.',
    coverage:
      '10 ngành chính quy năm 2026 tại Đồng Nai (mã MIT / mã tuyển sinh bộ DMD), cập nhật điểm chuẩn THPT năm 2025 và học phí năm học 2025–2026.',
    source: {
      url: 'https://mit.vn/',
      title: 'Trường Đại học Công nghệ Miền Đông — Thông tin tuyển sinh chính quy 2026 (MIT)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
  {
    id: 'VTTU',
    name: 'Trường Đại học Võ Trường Toản',
    code: 'VTT',
    province: 'Hậu Giang',
    website: 'https://vttu.edu.vn/',
    description:
      'Trường đại học tư thục tọa lạc tại huyện Châu Thành A, tỉnh Hậu Giang (giáp ranh TP. Cần Thơ) với khu đô thị đại học và bệnh viện thực hành, nổi bật về Y khoa, Dược học, CNTT, kinh tế và thương mại điện tử.',
    coverage:
      '8 ngành chính quy năm 2026 tại Hậu Giang (mã VTT), đối chiếu điểm chuẩn THPT năm 2025 và khung học phí theo học kỳ năm học 2025–2026.',
    source: {
      url: 'https://vttu.edu.vn/',
      title: 'Trường Đại học Võ Trường Toản — Thông tin tuyển sinh chính quy 2026 (VTT)',
      kind: 'official',
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    },
    system: 'Trường miền Nam mở rộng',
    institutionType: 'private',
    region: 'Miền Nam',
  },
];

export const nwSouthExtraTuitionRanges = {
  KGU: {
    min: 0,
    max: 17.7,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 14,2 – 17,7 triệu/năm (ngoài SP)',
    source: 'https://tuyensinh.vnkgu.edu.vn/',
  },
  DNC: {
    min: 20,
    max: 100,
    label: '20 – 30 triệu/năm (Kinh tế/CNTT/Luật) · 32 – 56 triệu/năm (Ô tô/Dược/Điều dưỡng) · 96 – 100+ triệu/năm (Y khoa/RHM)',
    source: 'https://tuyensinh.nctu.edu.vn/',
  },
  TDU: {
    min: 15.68,
    max: 47.43,
    label: '15,7 – 22,9 triệu/năm (Kinh tế/CNTT/Thú y) · 30,7 triệu/năm (Điều dưỡng) · 47,4 triệu/năm (Dược học)',
    source: 'https://ts.tdu.edu.vn/',
  },
  'FPT-CT': {
    min: 46.44,
    max: 75.18,
    label: '46,4 – 52,6 triệu/năm (Ngôn ngữ/Khách sạn) · 66,4 – 75,2 triệu/năm (CNTT/Kinh doanh, ưu đãi 30% ĐBSCL, 3 kỳ/năm)',
    source: 'https://cantho.fpt.edu.vn/',
  },
  'UEH-VL': {
    min: 19.8,
    max: 24,
    label: '19,8 – 24 triệu/năm (ưu đãi ~60% so với cơ sở TP.HCM, chưa gồm học kỳ luân chuyển TP.HCM)',
    source: 'https://tuyensinh.ueh.edu.vn/',
  },
  DLA: {
    min: 29,
    max: 29.8,
    label: '29 – 29,8 triệu/năm (~14,5 – 14,9 triệu/học kỳ), cam kết ổn định toàn khóa học',
    source: 'https://tuyensinh.daihoclongan.edu.vn/',
  },
  TTU: {
    min: 23.1,
    max: 150,
    label: '23,1 – 30 triệu/năm (Kinh tế/CNTT/Ngôn ngữ) · 40,5 triệu/năm (Điều dưỡng/XN) · ~144 – 150 triệu/năm (Y khoa)',
    source: 'https://ttu.edu.vn/',
  },
  DNTU: {
    min: 19,
    max: 30,
    label: '19 – 25 triệu/năm (Kinh tế/Kỹ thuật/CNTT/Ngôn ngữ, ~630 nghìn/TC) · 26 – 30 triệu/năm (Sức khỏe, ~770 nghìn/TC)',
    source: 'https://xettuyen.dntu.edu.vn/',
  },
  'MIT-DN': {
    min: 24,
    max: 38,
    label: '24 – 30 triệu/năm (sau học bổng hỗ trợ khối Kinh tế/Kỹ thuật) · 34,8 – 38 triệu/năm (Dược học/Thú y)',
    source: 'https://mit.vn/',
  },
  VTTU: {
    min: 10.5,
    max: 61.5,
    label: '10,5 – 11,5 triệu/năm (Kinh tế/CNTT) · 42,5 triệu/năm (Dược học) · 61,5 triệu/năm (Y khoa)',
    source: 'https://vttu.edu.vn/',
  },
};

export const nwSouthExtraLocations = {
  KGU: {
    lat: 9.9167,
    lng: 105.1439,
    area: '320A Quốc lộ 61, thị trấn Minh Lương, huyện Châu Thành, tỉnh Kiên Giang',
    cluster: 'kiengiang',
  },
  DNC: {
    lat: 10.0079,
    lng: 105.7233,
    area: '168 Nguyễn Văn Cừ nối dài, phường An Bình, quận Ninh Kiều, TP. Cần Thơ',
    cluster: 'cantho',
  },
  TDU: {
    lat: 9.9997,
    lng: 105.7603,
    area: '68 Trần Chiên, khu vực Thạnh Mỹ, phường Lê Bình, quận Cái Răng, TP. Cần Thơ',
    cluster: 'cantho',
  },
  'FPT-CT': {
    lat: 10.0119,
    lng: 105.7316,
    area: '600 Nguyễn Văn Cừ nối dài, phường An Bình, quận Ninh Kiều, TP. Cần Thơ',
    cluster: 'cantho',
  },
  'UEH-VL': {
    lat: 10.253,
    lng: 105.972,
    area: '1B Nguyễn Trung Trực, phường 8, TP. Vĩnh Long, tỉnh Vĩnh Long',
    cluster: 'vinhlong',
  },
  DLA: {
    lat: 10.51,
    lng: 106.3813,
    area: '938 Quốc lộ 1, phường Khánh Hậu, TP. Tân An, tỉnh Long An',
    cluster: 'longan',
  },
  TTU: {
    lat: 10.8585,
    lng: 106.488,
    area: 'Đại lộ Đại học Tân Tạo, Khu đô thị ECity Tân Đức, huyện Đức Hòa, tỉnh Long An',
    cluster: 'longan',
  },
  DNTU: {
    lat: 10.9845,
    lng: 106.8697,
    area: 'Đường Nguyễn Khuyến, khu phố 5, phường Trảng Dài, TP. Biên Hòa, tỉnh Đồng Nai',
    cluster: 'dongnai',
  },
  'MIT-DN': {
    lat: 10.9443,
    lng: 107.1612,
    area: 'Quốc lộ 1A, khu phố Trần Hưng Đạo, thị trấn Dầu Giây, huyện Thống Nhất, tỉnh Đồng Nai',
    cluster: 'dongnai',
  },
  VTTU: {
    lat: 9.959,
    lng: 105.7371,
    area: 'Quốc lộ 1A, xã Tân Phú Thạnh, huyện Châu Thành A, tỉnh Hậu Giang',
    cluster: 'haugiang',
  },
};

const PEDAGOGY_FREE_NOTE =
  'Miễn 100% học phí và hỗ trợ chi phí sinh hoạt 3,63 triệu đồng/tháng theo Nghị định 116/2020/NĐ-CP (kèm cam kết công tác trong ngành giáo dục sau tốt nghiệp).';

const KGU_PEDAGOGY_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://tuyensinh.vnkgu.edu.vn/',
  note: PEDAGOGY_FREE_NOTE,
};

const SCHOOL_CONFIG = {
  KGU: {
    program: 'Chương trình đại học chính quy tại Kiên Giang (TKG)',
    source: nwSouthExtraUniversities[0].source,
    scoreSource: 'https://tuyensinh.vnkgu.edu.vn/',
    combinationSource: 'https://tuyensinh.vnkgu.edu.vn/',
    tuition: {
      value: 14_200_000,
      maxValue: 17_700_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.vnkgu.edu.vn/',
      note: 'Học phí công lập hệ đại học chính quy tại ĐH Kiên Giang khoảng 7,5 – 8,5 triệu/học kỳ (~14,2 – 17,7 triệu/năm); riêng khối Sư phạm miễn 100% học phí theo NĐ 116.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.vnkgu.edu.vn/',
      note: 'Chương trình đào tạo cử nhân/kỹ sư chuẩn 4 năm tại Trường Đại học Kiên Giang.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM (V-ACT), kết quả thi V-SAT và xét tuyển thẳng theo quy chế Bộ GD&ĐT.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên khu vực/đối tượng (nếu có).',
      requirements: [
        'Khối ngành Sư phạm áp dụng ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT và chính sách hỗ trợ theo Nghị định 116/2020/NĐ-CP.',
        'Các ngành ngoài sư phạm có điểm chuẩn THPT 2025 từ 15,00 đến 19,20 điểm; thí sinh có thể sử dụng điểm V-ACT hoặc V-SAT.',
      ],
      needs: ['Điểm thi THPT 2025/2026 theo tổ hợp hoặc học bạ THPT / V-ACT / V-SAT'],
    },
  },
  DNC: {
    program: 'Chương trình đại học chính quy tại TP. Cần Thơ (DNC)',
    source: nwSouthExtraUniversities[1].source,
    scoreSource: 'https://tuyensinh.nctu.edu.vn/',
    combinationSource: 'https://tuyensinh.nctu.edu.vn/',
    tuition: {
      value: 20_000_000,
      maxValue: 26_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.nctu.edu.vn/',
      note: 'Học phí thu theo tín chỉ: khối Kinh tế/Luật/Ngôn ngữ/Du lịch ~10–13 triệu/học kỳ; CNTT/Xây dựng/Kiến trúc ~13–15 triệu/học kỳ; Ô tô ~16–22 triệu/học kỳ; Y khoa/RHM ~48–50+ triệu/học kỳ.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.nctu.edu.vn/',
      note: 'Cử nhân chuẩn 4 năm; Kỹ sư/Kiến trúc 4,5–5 năm; Dược học 5 năm; Y khoa và Răng – Hàm – Mặt 6 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM, V-SAT và xét tuyển thẳng tại ĐH Nam Cần Thơ.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Nhóm ngành Sức khỏe (Y khoa, Răng – Hàm – Mặt, Dược, Điều dưỡng, Xét nghiệm, Hình ảnh y học) áp dụng ngưỡng sàn của Bộ GD&ĐT.',
        'Xét học bạ khối Y khoa, RHM, Dược yêu cầu học lực lớp 12 xếp loại Tốt/Giỏi; Điều dưỡng, Xét nghiệm, Hình ảnh yêu cầu từ Khá trở lên.',
      ],
      needs: ['Điểm thi THPT, học bạ 3 năm THPT hoặc điểm ĐGNL / V-SAT'],
    },
  },
  TDU: {
    program: 'Chương trình đại học chính quy tại TP. Cần Thơ (DTD)',
    source: nwSouthExtraUniversities[2].source,
    scoreSource: 'https://ts.tdu.edu.vn/',
    combinationSource: 'https://ts.tdu.edu.vn/',
    tuition: {
      value: 17_600_000,
      maxValue: 22_540_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ts.tdu.edu.vn/',
      note: 'Học phí ĐH Tây Đô tính theo kỳ: khối Kinh tế/CNTT/Luật/Du lịch ~7,84 – 11,44 triệu/học kỳ (~15,7 – 22,9 triệu/năm); Điều dưỡng ~15,33 triệu/học kỳ; Dược học ~23,72 triệu/học kỳ.',
    },
    duration: {
      years: 4,
      source: 'https://ts.tdu.edu.vn/',
      note: 'Cử nhân chuẩn 4 năm; Kỹ sư Công nghệ thực phẩm và Bác sĩ Thú y 4,5 năm; Dược học 5 năm.',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và V-SAT theo đề án của Trường Đại học Tây Đô.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Khối ngành Sức khỏe (Dược học, Điều dưỡng) tuân thủ ngưỡng đảm bảo chất lượng đầu vào và yêu cầu học lực học bạ theo quy định của Bộ GD&ĐT.',
        'Điểm chuẩn THPT 2025 nhóm ngành Kinh tế, CNTT, Nông – Thủy sản, Du lịch, Ngôn ngữ phổ biến ở mức 15,00 điểm.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT hoặc kết quả ĐGNL / V-SAT'],
    },
  },
  'FPT-CT': {
    program: 'Chương trình đào tạo chính quy tại Phân hiệu Cần Thơ (FPT-CT)',
    source: nwSouthExtraUniversities[3].source,
    scoreSource: 'https://cantho.fpt.edu.vn/',
    combinationSource: 'https://cantho.fpt.edu.vn/',
    tuition: {
      value: 66_360_000,
      maxValue: 75_180_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://cantho.fpt.edu.vn/',
      note: 'Phân hiệu ĐH FPT Cần Thơ áp dụng ưu đãi học phí ĐBSCL (giảm ~30% so với Hà Nội/TP.HCM): 22,12–25,06 triệu/kỳ × 3 kỳ/năm với CNTT/Kinh doanh; 15,48–17,54 triệu/kỳ × 3 kỳ/năm với Ngôn ngữ/Khách sạn.',
    },
    duration: {
      years: 4,
      source: 'https://cantho.fpt.edu.vn/',
      note: 'Chương trình 9 học kỳ chuyên ngành (khoảng 3–4 năm gồm học kỳ doanh nghiệp OJT và giai đoạn tiếng Anh chuẩn bị nếu chưa đạt IELTS 6.0).',
    },
    criteria: {
      summary:
        'Xét ngưỡng điểm thi tốt nghiệp THPT (18,5 điểm năm 2025; diện Thế hệ 1: 17,0 điểm), xếp hạng học bạ SchoolRank Top 50 và ĐGNL ĐHQG.',
      formula: 'ĐXT /30 = Tổng điểm Toán + 2 môn bất kỳ (hoặc theo tổ hợp quy định) + Điểm ưu tiên.',
      requirements: [
        'Trên cổng Bộ GD&ĐT thí sinh đăng ký mã trường chung FPT (chọn Phân hiệu Cần Thơ và chuyên ngành mong muốn).',
        'Thí sinh xét học bạ cần đạt chứng nhận Top 50 SchoolRank và tổng điểm HK2 lớp 12 của 3 môn đạt từ 21,0 điểm trở lên.',
      ],
      needs: ['Điểm thi THPT (từ 18,5 điểm hoặc 17,0 điểm Thế hệ 1), SchoolRank Top 50 hoặc ĐGNL ĐHQG'],
    },
  },
  'UEH-VL': {
    program: 'Chương trình đào tạo chính quy tại UEH Mekong – Vĩnh Long (KSV)',
    source: nwSouthExtraUniversities[4].source,
    scoreSource: 'https://tuyensinh.ueh.edu.vn/',
    combinationSource: 'https://tuyensinh.ueh.edu.vn/',
    tuition: {
      value: 19_800_000,
      maxValue: 24_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.ueh.edu.vn/',
      note: 'Học phí tại UEH Mekong ưu đãi bằng ~60% cơ sở TP.HCM (~660.000 – 780.000 đ/tín chỉ, tương đương 19,8 – 24 triệu/năm); có nhiều học bổng cho thí sinh ĐBSCL.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.ueh.edu.vn/',
      note: 'Chương trình Cử nhân UEH 4 năm (riêng Robot và Trí tuệ nhân tạo hệ Kỹ sư 4,5 năm); sinh viên học năm cuối luân chuyển tại cơ sở TP.HCM.',
    },
    criteria: {
      summary:
        'Xét tuyển thẳng, học sinh giỏi, điểm thi ĐGNL ĐHQG TP.HCM, V-SAT, điểm thi THPT và phương thức xét tuyển tích hợp của UEH.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00, A01, D01, D07, D09) + Điểm ưu tiên (nếu có).',
      requirements: [
        'Bằng tốt nghiệp Cử nhân/Kỹ sư do Đại học Kinh tế TP.HCM (UEH) cấp không phân biệt nơi đào tạo; năm cuối có học kỳ luân chuyển tại TP.HCM.',
        'Điểm chuẩn THPT 2025 tại mã KSV dao động 17,00 – 22,00 điểm tùy ngành (sang 2026 UEH áp dụng thêm thang xét tuyển tích hợp /100).',
      ],
      needs: ['Điểm thi THPT 2025/2026, ĐGNL ĐHQG TP.HCM, V-SAT hoặc hồ sơ học sinh giỏi theo đề án UEH'],
    },
  },
  DLA: {
    program: 'Chương trình đại học chính quy tại Long An (DLA)',
    source: nwSouthExtraUniversities[5].source,
    scoreSource: 'https://tuyensinh.daihoclongan.edu.vn/',
    combinationSource: 'https://tuyensinh.daihoclongan.edu.vn/',
    tuition: {
      value: 29_000_000,
      maxValue: 29_800_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.daihoclongan.edu.vn/',
      note: 'Học phí hệ đại học chính quy tại ĐH Kinh tế Công nghiệp Long An khoảng 14,5 – 14,9 triệu/học kỳ (~29 – 29,8 triệu/năm), cam kết giữ ổn định suốt toàn khóa học.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.daihoclongan.edu.vn/',
      note: 'Cử nhân chuẩn 4 năm; Kỹ thuật xây dựng đào tạo 4,5 năm tại ĐH Kinh tế Công nghiệp Long An.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển thẳng theo đề án của ĐH Kinh tế Công nghiệp Long An.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT 2025 phổ biến ở mức 15,00 điểm cho các ngành Kinh tế, Xây dựng, Du lịch, Ngôn ngữ Anh và Logistics.',
        'Xét học bạ THPT yêu cầu tổng điểm 3 môn tổ hợp đạt từ 18,00 điểm trở lên.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT hoặc kết quả ĐGNL ĐHQG TP.HCM'],
    },
  },
  TTU: {
    program: 'Chương trình đại học chính quy theo chuẩn khai phóng tại Long An (TTU)',
    source: nwSouthExtraUniversities[6].source,
    scoreSource: 'https://ttu.edu.vn/',
    combinationSource: 'https://ttu.edu.vn/',
    tuition: {
      value: 23_100_000,
      maxValue: 30_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ttu.edu.vn/',
      note: 'Học phí tín chỉ 2025–2026: các ngành Kinh tế/KHMT/CNSH/Ngôn ngữ ~770.000 đ/tín chỉ (~23,1 – 30 triệu/năm, ESL 1,5 triệu/TC); Điều dưỡng/XN ~1,35 triệu/TC (~40,5 triệu/năm); Y khoa ~4,8 triệu/TC (~144–150 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://ttu.edu.vn/',
      note: 'Chương trình cử nhân chuẩn 4 năm; riêng ngành Y khoa đào tạo 6 năm theo chuẩn USMLE.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển kết hợp/phỏng vấn học bổng tại Đại học Tân Tạo.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Khối ngành Sức khỏe (Y khoa 20,5 điểm; Điều dưỡng và Kỹ thuật xét nghiệm y học 17,0 điểm năm 2025) áp dụng ngưỡng đảm bảo chất lượng của Bộ GD&ĐT.',
        'Nhà trường cấp nhiều mức học bổng toàn phần/bán phần cho thí sinh đạt điểm thi cao hoặc có năng lực tiếng Anh tốt.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT (đáp ứng học lực khối Sức khỏe nếu xét Y/Điều dưỡng/XN) hoặc ĐGNL'],
    },
  },
  DNTU: {
    program: 'Chương trình đại học chính quy tại Đồng Nai (DCD)',
    source: nwSouthExtraUniversities[7].source,
    scoreSource: 'https://xettuyen.dntu.edu.vn/',
    combinationSource: 'https://xettuyen.dntu.edu.vn/',
    tuition: {
      value: 19_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://xettuyen.dntu.edu.vn/',
      note: 'Học phí năm học 2025–2026 tại ĐH Công nghệ Đồng Nai: khối Kinh tế/Kỹ thuật/CNTT/Ngôn ngữ ~630.000 đ/TC (~19–25 triệu/năm); khối Sức khỏe ~770.000 đ/TC (~26–30 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://xettuyen.dntu.edu.vn/',
      note: 'Chương trình cử nhân chuẩn 4 năm (một số ngành kỹ thuật/công nghệ đào tạo 4–4,5 năm) tại ĐH Công nghệ Đồng Nai.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển thẳng theo quy chế ĐH Công nghệ Đồng Nai.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT 2025 khối Sức khỏe (Điều dưỡng, Kỹ thuật xét nghiệm y học) đạt 22,80 điểm; các ngành Kỹ thuật/CNTT/Kinh tế/Ngôn ngữ đạt 17,33 – 17,67 điểm.',
        'Xét tuyển theo ĐGNL ĐHQG TP.HCM dao động 504 – 629 điểm tùy nhóm ngành.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT hoặc điểm thi ĐGNL ĐHQG TP.HCM'],
    },
  },
  'MIT-DN': {
    program: 'Chương trình đại học chính quy tại Đồng Nai (MIT)',
    source: nwSouthExtraUniversities[8].source,
    scoreSource: 'https://mit.vn/',
    combinationSource: 'https://mit.vn/',
    tuition: {
      value: 24_000_000,
      maxValue: 30_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://mit.vn/',
      note: 'Đơn giá tín chỉ 2025–2026 tại MIT Uni.: khối Kinh tế/Luật/Ngôn ngữ ~1,0 triệu/TC (sau học bổng ~800 nghìn/TC); khối Công nghệ – Kỹ thuật ~1,16 triệu/TC (sau học bổng ~870 nghìn/TC); Dược/Thú y mức riêng cao hơn.',
    },
    duration: {
      years: 4,
      source: 'https://mit.vn/',
      note: 'Cử nhân chuẩn 4 năm; Kỹ sư và Bác sĩ Thú y 4,5 năm; Dược học 5 năm tại ĐH Công nghệ Miền Đông.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT (6 học kỳ hoặc lớp 12), ĐGNL ĐHQG TP.HCM và xét tuyển thẳng tại MIT Uni.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Ngành Dược học (19,00 điểm) và Luật kinh tế (18,00 điểm) áp dụng ngưỡng đảm bảo chất lượng đầu vào theo quy định của Bộ GD&ĐT.',
        'Các ngành Kinh tế, CNTT, Ô tô, Logistics, Thú y, Ngôn ngữ Anh lấy điểm chuẩn THPT 2025 ở mức 15,00 điểm.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT hoặc điểm thi ĐGNL ĐHQG TP.HCM'],
    },
  },
  VTTU: {
    program: 'Chương trình đại học chính quy tại Hậu Giang (VTT)',
    source: nwSouthExtraUniversities[9].source,
    scoreSource: 'https://vttu.edu.vn/',
    combinationSource: 'https://vttu.edu.vn/',
    tuition: {
      value: 10_500_000,
      maxValue: 11_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://vttu.edu.vn/',
      note: 'Học phí 2025–2026 tại ĐH Võ Trường Toản (2 kỳ/năm): Kinh tế/TMĐT/CNTT ~5,25–5,75 triệu/kỳ (10,5–11,5 triệu/năm); Dược học ~21,25 triệu/kỳ (42,5 triệu/năm); Y khoa ~30,75 triệu/kỳ (61,5 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://vttu.edu.vn/',
      note: 'Cử nhân Kinh tế/CNTT/Ngôn ngữ 4 năm; Dược học 5 năm; Y khoa 6 năm tại ĐH Võ Trường Toản.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét học bạ THPT và xét tuyển theo ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT (với khối Sức khỏe).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Khối ngành Sức khỏe (Y khoa 20,50 điểm; Dược học 19,00 điểm năm 2025) bắt buộc đạt ngưỡng chất lượng đầu vào và học lực THPT theo quy định Bộ GD&ĐT.',
        'Khối ngành Kinh tế, Thương mại điện tử, CNTT có mức học phí thấp nhất khu vực ĐBSCL và điểm chuẩn THPT 2025 phổ biến 15,00 điểm.',
      ],
      needs: ['Điểm thi THPT hoặc học bạ THPT đủ điều kiện theo nhóm ngành đăng ký'],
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
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo)) {
      throw new Error(`Invalid 3-character combination "${combo}" for ${id}`);
    }
  }

  const years = durationYears ?? cfg.duration.years;
  const label = `${years.toLocaleString('vi-VN')} năm`;

  const requirements = [...cfg.criteria.requirements];
  if (field === 'law') {
    requirements.push(
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn và điểm môn Toán hoặc Ngữ văn đạt theo điều kiện tuyển sinh.',
    );
  }
  if (extraNote) {
    requirements.push(extraNote);
  }

  const admissionScores = scores.map((s) => ({
    year: s.year ?? 2025,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale ?? 30,
    source: cfg.scoreSource,
    combinations: s.combinations ?? combinations,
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
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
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
      checkedAt: NW_SOUTH_EXTRA_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

// ---------------------------------------------------------------------------
// 1. KGU — Trường Đại học Kiên Giang (TKG · 17 ngành)
// ---------------------------------------------------------------------------
const kguRows = [
  ['KGU-2026-001', '7140202', 'Giáo dục Tiểu học', 'education', ['C01', 'C02', 'C03', 'C04', 'D01'], 24.40, 2025, 4, KGU_PEDAGOGY_TUITION, 'Điểm chuẩn THPT 2025 đạt 24,40 điểm; miễn 100% học phí và hỗ trợ 3,63 triệu/tháng theo NĐ 116.'],
  ['KGU-2026-002', '7140201', 'Giáo dục Mầm non', 'education', ['B03', 'C01', 'C02', 'C03', 'C04', 'D01'], 22.45, 2025, 4, KGU_PEDAGOGY_TUITION, 'Điểm chuẩn THPT 2025 đạt 22,45 điểm; xét tổ hợp văn hóa tại TKG và hưởng chính sách NĐ 116.'],
  ['KGU-2026-003', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'A02', 'B00', 'C01', 'D07'], 24.85, 2025, 4, KGU_PEDAGOGY_TUITION, 'Ngành có điểm chuẩn THPT 2025 cao nhất tại ĐH Kiên Giang (24,85 điểm); miễn 100% học phí theo NĐ 116.'],
  ['KGU-2026-004', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D09'], 17.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 17,00 điểm tại Trường Đại học Kiên Giang.'],
  ['KGU-2026-005', '7480103', 'Kỹ thuật phần mềm', 'it', ['A00', 'A01', 'D01', 'D09'], 15.00, 2025, 4, undefined, 'Ngành Kỹ thuật phần mềm (7480103) tại ĐH Kiên Giang áp dụng mức điểm chuẩn THPT 2025 từ 15,00 điểm.'],
  ['KGU-2026-006', '7510103', 'Công nghệ kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'D01', 'D09'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 15,00 điểm (khối Công nghệ – Kỹ thuật).'],
  ['KGU-2026-007', '7510406', 'Công nghệ kỹ thuật môi trường', 'environment', ['C00', 'C04', 'D01', 'D15'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 15,00 điểm; đào tạo kỹ thuật xử lý môi trường vùng ĐBSCL.'],
  ['KGU-2026-008', '7420201', 'Công nghệ sinh học', 'bio', ['A02', 'B00', 'B03', 'C08'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 15,00 điểm tại ĐH Kiên Giang.'],
  ['KGU-2026-009', '7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A02', 'B00', 'D07'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 15,00 điểm; gắn với chế biến nông thủy sản Kiên Giang.'],
  ['KGU-2026-010', '7620301', 'Nuôi trồng thủy sản', 'bio', ['A02', 'B00', 'B03', 'C08'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 đạt 15,00 điểm; ngành thế mạnh kinh tế biển vùng Kiên Giang.'],
  ['KGU-2026-011', '7620109', 'Nông học', 'bio', ['A02', 'B00', 'B03', 'C08'], 15.00, 2025, 4, undefined, 'Nhóm ngành Nông học / Khoa học cây trồng tại ĐH Kiên Giang có điểm chuẩn THPT 2025 đạt 15,00 điểm.'],
  ['KGU-2026-012', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'D09'], 15.50, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 ngành Quản trị kinh doanh đạt 15,50 điểm.'],
  ['KGU-2026-013', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'D01', 'D09'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 ngành Kế toán đạt 15,00 điểm.'],
  ['KGU-2026-014', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D09'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 ngành Tài chính – Ngân hàng đạt 15,00 điểm.'],
  ['KGU-2026-015', '7380101', 'Luật', 'law', ['C00', 'C03', 'C04', 'D01'], 19.20, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 ngành Luật đạt 19,20 điểm (cao nhất nhóm ngoài sư phạm).'],
  ['KGU-2026-016', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A01', 'C00', 'C03', 'D01', 'D10', 'D15'], 15.00, 2025, 4, undefined, 'Nhóm ngành Du lịch – Lữ hành (gắn với du lịch Phú Quốc/Kiên Giang), điểm chuẩn THPT 2025 đạt 15,00 điểm.'],
  ['KGU-2026-017', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D09', 'D11', 'D14', 'D15'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT năm 2025 ngành Ngôn ngữ Anh đạt 15,00 điểm tại ĐH Kiên Giang.'],
];

const kguMajors = kguRows.map(([id, code, name, field, combinations, value, year, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'KGU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 2. DNC — Trường Đại học Nam Cần Thơ (DNC · 20 ngành)
// ---------------------------------------------------------------------------
const DNC_URL = 'https://tuyensinh.nctu.edu.vn/';
const DNC_TUITION_MED = {
  value: 96_000_000,
  maxValue: 102_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNC_URL,
  note: 'Học phí Y khoa và Răng – Hàm – Mặt tại ĐH Nam Cần Thơ khoảng 48 – 50+ triệu đồng/học kỳ (~96 – 102 triệu/năm).',
};
const DNC_TUITION_PHARM = {
  value: 54_000_000,
  maxValue: 56_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNC_URL,
  note: 'Học phí ngành Dược học tại ĐH Nam Cần Thơ khoảng 27 – 28 triệu đồng/học kỳ (~54 – 56 triệu/năm).',
};
const DNC_TUITION_HEALTH = {
  value: 32_000_000,
  maxValue: 40_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNC_URL,
  note: 'Học phí khối Kỹ thuật xét nghiệm y học, Kỹ thuật hình ảnh y học và Điều dưỡng khoảng 16 – 20+ triệu/học kỳ (~32 – 40 triệu/năm).',
};
const DNC_TUITION_TECH = {
  value: 26_000_000,
  maxValue: 30_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNC_URL,
  note: 'Học phí khối CNTT, Khoa học máy tính, Kiến trúc, Kỹ thuật xây dựng khoảng 13 – 15 triệu đồng/học kỳ (~26 – 30 triệu/năm).',
};
const DNC_TUITION_AUTO = {
  value: 32_000_000,
  maxValue: 44_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNC_URL,
  note: 'Học phí Công nghệ kỹ thuật ô tô tại ĐH Nam Cần Thơ khoảng 16 – 22 triệu đồng/học kỳ (~32 – 44 triệu/năm).',
};

const dncRows = [
  ['DNC-2026-001', '7720101', 'Y khoa', 'health', ['B00', 'B08', 'A00', 'D07'], 20.50, 2025, 6, DNC_TUITION_MED, 'Điểm chuẩn THPT 2025 đạt 20,50 điểm (học bạ 24,00 điểm, yêu cầu học lực lớp 12 loại Giỏi/Tốt); đào tạo 6 năm.'],
  ['DNC-2026-002', '7720501', 'Răng – Hàm – Mặt', 'health', ['B00', 'B08', 'A00', 'D07'], 20.50, 2025, 6, DNC_TUITION_MED, 'Điểm chuẩn THPT 2025 đạt 20,50 điểm (học bạ 24,00 điểm); đào tạo 6 năm gắn với bệnh viện ĐH Nam Cần Thơ.'],
  ['DNC-2026-003', '7720201', 'Dược học', 'health', ['A00', 'B00', 'D07', 'C08'], 19.00, 2025, 5, DNC_TUITION_PHARM, 'Điểm chuẩn THPT 2025 đạt 19,00 điểm (học bạ 22,50 điểm); đào tạo Dược sĩ đại học 5 năm.'],
  ['DNC-2026-004', '7720601', 'Kỹ thuật xét nghiệm y học', 'health', ['B00', 'B08', 'A00', 'D07'], 17.00, 2025, 4, DNC_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 17,00 điểm (học bạ 20,50 điểm) theo ngưỡng sàn khối Sức khỏe Bộ GD&ĐT.'],
  ['DNC-2026-005', '7720602', 'Kỹ thuật hình ảnh y học', 'health', ['B00', 'B08', 'A00', 'D07'], 17.00, 2025, 4, DNC_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 17,00 điểm (học bạ 20,50 điểm).'],
  ['DNC-2026-006', '7720301', 'Điều dưỡng', 'health', ['B00', 'B08', 'A00', 'D07'], 17.00, 2025, 4, DNC_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 17,00 điểm (học bạ 20,50 điểm); thực hành tại Bệnh viện ĐH Nam Cần Thơ.'],
  ['DNC-2026-007', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 15.00, 2025, 4, DNC_TUITION_TECH, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-008', '7480101', 'Khoa học máy tính', 'it', ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 15.00, 2025, 4, DNC_TUITION_TECH, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; xét tổ hợp Toán – Lý – Tin (X06), Toán – Tin – Anh (X26) và khối A/D.'],
  ['DNC-2026-009', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4.5, DNC_TUITION_AUTO, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; thực hành tại xưởng ô tô DNC (gồm định hướng xe điện).'],
  ['DNC-2026-010', '7580101', 'Kiến trúc', 'media', ['A00', 'A01', 'C01', 'D01', 'V00', 'V01'], 15.00, 2025, 5, DNC_TUITION_TECH, 'Ngành Kiến trúc (5 năm) cho phép xét tổ hợp văn hóa hoặc tổ hợp năng khiếu Vẽ (V00, V01); điểm chuẩn THPT 2025: 15,00 điểm.'],
  ['DNC-2026-011', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4.5, DNC_TUITION_TECH, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm); đào tạo Kỹ sư Xây dựng 4,5 năm.'],
  ['DNC-2026-012', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-013', '7340115', 'Marketing', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-014', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-015', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-016', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm); áp dụng ngưỡng sàn khối Luật.'],
  ['DNC-2026-017', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-018', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-019', '7810201', 'Quản trị khách sạn', 'tourism', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
  ['DNC-2026-020', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ 18,00 điểm).'],
];

const dncMajors = dncRows.map(([id, code, name, field, combinations, value, year, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'DNC',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 3. TDU — Trường Đại học Tây Đô (DTD · 15 ngành)
// ---------------------------------------------------------------------------
const TDU_URL = 'https://ts.tdu.edu.vn/';
const TDU_TUITION_PHARM = {
  value: 47_430_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: TDU_URL,
  note: 'Học phí ngành Dược học tại ĐH Tây Đô khoảng 23.715.000 đồng/học kỳ (~47,43 triệu/năm).',
};
const TDU_TUITION_NURSE = {
  value: 30_660_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: TDU_URL,
  note: 'Học phí ngành Điều dưỡng tại ĐH Tây Đô khoảng 15.330.000 đồng/học kỳ (~30,66 triệu/năm).',
};
const TDU_TUITION_MKT = {
  value: 15_680_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: TDU_URL,
  note: 'Học phí ưu đãi ngành Marketing và Nuôi trồng thủy sản tại ĐH Tây Đô khoảng 7.840.000 đồng/học kỳ (~15,68 triệu/năm).',
};

const tduRows = [
  ['TDU-2026-001', '7720201', 'Dược học', 'health', ['A00', 'B00', 'C08', 'D07'], 21.00, 2025, 5, TDU_TUITION_PHARM, 'Điểm chuẩn THPT 2025 đạt 21,00 điểm (mức cao nhất trường); đào tạo Dược sĩ đại học 5 năm.'],
  ['TDU-2026-002', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'B08', 'D01'], 19.00, 2025, 4, TDU_TUITION_NURSE, 'Điểm chuẩn THPT 2025 đạt 19,00 điểm theo ngưỡng sàn Bộ GD&ĐT.'],
  ['TDU-2026-003', '7640101', 'Thú y', 'bio', ['B00', 'A00', 'A02', 'D01'], 15.00, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~11,44 triệu/học kỳ (~22,88 triệu/năm); đào tạo Bác sĩ Thú y 4,5 năm.'],
  ['TDU-2026-004', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~9,80 triệu/học kỳ (~19,60 triệu/năm).'],
  ['TDU-2026-005', '7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A01', 'A02', 'C01'], 15.00, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; đào tạo Kỹ sư Công nghệ thực phẩm 4,5 năm; học phí ~10,60 triệu/học kỳ.'],
  ['TDU-2026-006', '7620301', 'Nuôi trồng thủy sản', 'bio', ['A00', 'A02', 'B00', 'D01'], 15.00, 2025, 4, TDU_TUITION_MKT, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ưu đãi ~7,84 triệu/học kỳ.'],
  ['TDU-2026-007', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~9,80 triệu/học kỳ.'],
  ['TDU-2026-008', '7340115', 'Marketing', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, TDU_TUITION_MKT, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~7,84 triệu/học kỳ (~15,68 triệu/năm).'],
  ['TDU-2026-009', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~11,27 triệu/học kỳ (~22,54 triệu/năm).'],
  ['TDU-2026-010', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C01', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~10,78 triệu/học kỳ (~21,56 triệu/năm).'],
  ['TDU-2026-011', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~9,31 triệu/học kỳ (~18,62 triệu/năm).'],
  ['TDU-2026-012', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~9,31 triệu/học kỳ.'],
  ['TDU-2026-013', '7810201', 'Quản trị khách sạn', 'tourism', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại Trường Đại học Tây Đô.'],
  ['TDU-2026-014', '7320104', 'Truyền thông đa phương tiện', 'media', ['A00', 'A01', 'C00', 'D01'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Tây Đô.'],
  ['TDU-2026-015', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~10,29 triệu/học kỳ (~20,58 triệu/năm).'],
];

const tduMajors = tduRows.map(([id, code, name, field, combinations, value, year, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'TDU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 4. FPT-CT — Trường Đại học FPT – Phân hiệu Cần Thơ (12 ngành)
// ---------------------------------------------------------------------------
const FPT_CT_URL = 'https://cantho.fpt.edu.vn/';
const FPT_CT_TUITION_LANG = {
  value: 46_440_000,
  maxValue: 52_620_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: FPT_CT_URL,
  note: 'Ưu đãi học phí khu vực ĐBSCL tại ĐH FPT Cần Thơ (khối Ngôn ngữ & Quản trị khách sạn): 15,48 – 17,54 triệu/kỳ × 3 kỳ/năm.',
};
const FPT_COMBO_TECH = ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'];
const FPT_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01', 'D07'];
const FPT_COMBO_MEDIA = ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'];

const fptCtRows = [
  ['FPT-CT-2026-001', '7480103', 'Kỹ thuật phần mềm', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm CNTT (mã Bộ GD&ĐT 7480201); ngưỡng điểm THPT 2025 chung ĐH FPT Cần Thơ: 18,50 điểm (Thế hệ 1: 17,00).'],
  ['FPT-CT-2026-002', '7480107', 'Trí tuệ nhân tạo', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm CNTT (7480201) / KHMT (7480101); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-003', '7480202', 'An toàn thông tin', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm CNTT (7480201) tại ĐH FPT Cần Thơ; ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-004', '7520207', 'Thiết kế vi mạch bán dẫn', 'engineering', FPT_COMBO_TECH, undefined, 'Chuyên ngành Thiết kế vi mạch bán dẫn thuộc nhóm CNTT (7480201); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-005', '7210403', 'Thiết kế mỹ thuật số', 'media', FPT_COMBO_TECH, undefined, 'Chuyên ngành Thiết kế mỹ thuật số thuộc nhóm CNTT (7480201), xét tổ hợp văn hóa (không thi Vẽ); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-006', '7320104', 'Truyền thông đa phương tiện', 'media', FPT_COMBO_MEDIA, undefined, 'Chuyên ngành thuộc nhóm Công nghệ truyền thông (7320101); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-007', '7340115', 'Digital Marketing', 'business', FPT_COMBO_BIZ, undefined, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-008', '7340120', 'Kinh doanh quốc tế', 'business', FPT_COMBO_BIZ, undefined, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-009', '7810201', 'Quản trị khách sạn', 'tourism', FPT_COMBO_BIZ, FPT_CT_TUITION_LANG, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); ngưỡng THPT 2025: 18,50 điểm; hưởng khung học phí ưu đãi nhóm Du lịch/Ngôn ngữ.'],
  ['FPT-CT-2026-010', '7220201', 'Ngôn ngữ Anh', 'language', FPT_COMBO_MEDIA, FPT_CT_TUITION_LANG, 'Mã ngành độc lập 7220201 tại ĐH FPT Cần Thơ; ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-011', '7220209', 'Ngôn ngữ Nhật', 'language', ['A00', 'A01', 'C00', 'D01', 'D06', 'D14'], FPT_CT_TUITION_LANG, 'Chương trình Song ngữ Nhật – Anh tại ĐH FPT Cần Thơ; ngưỡng THPT 2025: 18,50 điểm.'],
  ['FPT-CT-2026-012', '7220210', 'Ngôn ngữ Hàn Quốc', 'language', FPT_COMBO_MEDIA, FPT_CT_TUITION_LANG, 'Chương trình Song ngữ Hàn – Anh tại ĐH FPT Cần Thơ; ngưỡng THPT 2025: 18,50 điểm.'],
];

const fptCtMajors = fptCtRows.map(([id, code, name, field, combinations, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'FPT-CT',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value: 18.5, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 5. UEH-VL — Đại học Kinh tế TP.HCM – Phân hiệu Vĩnh Long (KSV · 12 ngành)
// ---------------------------------------------------------------------------
const UEH_COMBO_BIZ = ['A00', 'A01', 'D01', 'D07', 'D09'];
const UEH_COMBO_TECH = ['A00', 'A01', 'D01', 'D07'];

const uehVlRows = [
  ['UEH-VL-2026-001', '7340120', 'Kinh doanh quốc tế', 'business', UEH_COMBO_BIZ, 19.50, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 19,50 điểm; có chương trình tiếng Anh bán phần.'],
  ['UEH-VL-2026-002', '7340115', 'Marketing', 'business', UEH_COMBO_BIZ, 22.00, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 22,00 điểm (nhóm cao nhất phân hiệu).'],
  ['UEH-VL-2026-003', '7340101', 'Quản trị kinh doanh', 'business', UEH_COMBO_BIZ, 18.50, 4, 'Chương trình Quản trị (7340101) tại UEH Mekong; điểm chuẩn THPT 2025 đạt 18,50 điểm.'],
  ['UEH-VL-2026-004', '7340201', 'Tài chính – Ngân hàng', 'business', UEH_COMBO_BIZ, 18.00, 4, 'Nhóm ngành Tài chính – Ngân hàng (Tài chính 7340201_02, Ngân hàng 7340201_01) tại KSV; điểm chuẩn THPT 2025 đạt 18,00 điểm.'],
  ['UEH-VL-2026-005', '7340301', 'Kế toán', 'business', UEH_COMBO_BIZ, 17.50, 4, 'Chương trình Kế toán doanh nghiệp tại UEH Mekong (KSV); điểm chuẩn THPT 2025 đạt 17,50 điểm.'],
  ['UEH-VL-2026-006', '7340122', 'Thương mại điện tử', 'business', UEH_COMBO_BIZ, 20.50, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 20,50 điểm; có chương trình tiếng Anh bán phần.'],
  ['UEH-VL-2026-007', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', UEH_COMBO_BIZ, 22.00, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 22,00 điểm (ngang Marketing, dẫn đầu phân hiệu).'],
  ['UEH-VL-2026-008', '7620114', 'Kinh doanh nông nghiệp', 'bio', UEH_COMBO_BIZ, 17.00, 4, 'Ngành đặc thù vùng ĐBSCL tại UEH Mekong (KSV); điểm chuẩn THPT 2025 đạt 17,00 điểm.'],
  ['UEH-VL-2026-009', '7380107', 'Luật kinh tế', 'law', UEH_COMBO_BIZ, 18.50, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 18,50 điểm.'],
  ['UEH-VL-2026-010', '7480201', 'Công nghệ và đổi mới sáng tạo', 'it', UEH_COMBO_TECH, 17.50, 4, 'Ngành công nghệ liên ngành tại UEH Mekong (KSV); điểm chuẩn THPT 2025 ở ngưỡng 17,50 điểm (phổ điểm KSV 17–22 điểm).'],
  ['UEH-VL-2026-011', '7480107', 'Robot và Trí tuệ nhân tạo', 'engineering', UEH_COMBO_TECH, 18.00, 4.5, 'Hệ Kỹ sư Robot và Trí tuệ nhân tạo tại UEH Mekong (KSV) đào tạo 4,5 năm, có tiếng Anh bán phần; phổ điểm 2025 quanh mức 18,00 điểm.'],
  ['UEH-VL-2026-012', '7810201', 'Quản trị khách sạn', 'tourism', UEH_COMBO_BIZ, 18.00, 4, 'Điểm chuẩn THPT 2025 tại UEH Mekong (KSV) đạt 18,00 điểm.'],
];

const uehVlMajors = uehVlRows.map(([id, code, name, field, combinations, value, durationYears, note]) =>
  buildMajor({
    id,
    universityId: 'UEH-VL',
    code,
    name,
    field,
    combinations,
    durationYears,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 6. DLA — Trường Đại học Kinh tế Công nghiệp Long An (9 ngành)
// ---------------------------------------------------------------------------
const DLA_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01'];
const DLA_COMBO_TECH = ['A00', 'A01', 'D01'];

const dlaRows = [
  ['DLA-2026-001', '7480201', 'Công nghệ thông tin', 'it', DLA_COMBO_TECH, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt từ 15,00 điểm (một số đợt xét tiêu chí phụ/học bạ 18,00–19,75).'],
  ['DLA-2026-002', '7510103', 'Công nghệ kỹ thuật xây dựng', 'engineering', DLA_COMBO_TECH, 15.00, 4.5, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; đào tạo 4,5 năm tại TP. Tân An, Long An.'],
  ['DLA-2026-003', '7340101', 'Quản trị kinh doanh', 'business', DLA_COMBO_BIZ, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ổn định toàn khóa học.'],
  ['DLA-2026-004', '7340301', 'Kế toán', 'business', DLA_COMBO_BIZ, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Kinh tế Công nghiệp Long An.'],
  ['DLA-2026-005', '7340201', 'Tài chính – Ngân hàng', 'business', DLA_COMBO_BIZ, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Kinh tế Công nghiệp Long An.'],
  ['DLA-2026-006', '7380107', 'Luật kinh tế', 'law', DLA_COMBO_BIZ, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (học bạ từ 18,00 điểm).'],
  ['DLA-2026-007', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', DLA_COMBO_BIZ, 15.00, 4, 'Mã ngành 7510605 phục vụ hành lang công nghiệp – cảng biển Long An; điểm chuẩn THPT 2025: 15,00 điểm.'],
  ['DLA-2026-008', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', DLA_COMBO_BIZ, 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Kinh tế Công nghiệp Long An.'],
  ['DLA-2026-009', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 4, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Kinh tế Công nghiệp Long An.'],
];

const dlaMajors = dlaRows.map(([id, code, name, field, combinations, value, durationYears, note]) =>
  buildMajor({
    id,
    universityId: 'DLA',
    code,
    name,
    field,
    combinations,
    durationYears,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 7. TTU — Trường Đại học Tân Tạo (9 ngành)
// ---------------------------------------------------------------------------
const TTU_URL = 'https://ttu.edu.vn/';
const TTU_TUITION_MED = {
  value: 144_000_000,
  maxValue: 150_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: TTU_URL,
  note: 'Học phí ngành Y khoa tại ĐH Tân Tạo tính theo đơn giá 4.800.000 đ/tín chỉ (~144 – 150 triệu/năm, khóa cũ ~75 triệu/kỳ); nhiều học bổng đầu vào.',
};
const TTU_TUITION_HEALTH = {
  value: 40_500_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: TTU_URL,
  note: 'Học phí ngành Điều dưỡng và Kỹ thuật xét nghiệm y học tại ĐH Tân Tạo tính theo đơn giá 1.350.000 đ/tín chỉ (~40,5 triệu/năm).',
};
const TTU_COMBO_BIZ = ['A00', 'A01', 'C01', 'D01', 'D07'];

const ttuRows = [
  ['TTU-2026-001', '7720101', 'Y khoa', 'health', ['A02', 'B00', 'B08'], 20.50, 6, TTU_TUITION_MED, 'Điểm chuẩn THPT 2025 đạt 20,50 điểm; đào tạo Bác sĩ đa khoa 6 năm theo chuẩn chương trình Hoa Kỳ (USMLE).'],
  ['TTU-2026-002', '7720301', 'Điều dưỡng', 'health', ['A00', 'A02', 'B00', 'B08', 'D07'], 17.00, 4, TTU_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 17,00 điểm theo ngưỡng sàn Bộ GD&ĐT.'],
  ['TTU-2026-003', '7720601', 'Kỹ thuật xét nghiệm y học', 'health', ['A00', 'A02', 'B00', 'B08', 'D07'], 17.00, 4, TTU_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 17,00 điểm theo ngưỡng sàn Bộ GD&ĐT.'],
  ['TTU-2026-004', '7480101', 'Khoa học máy tính', 'it', TTU_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm (mã 7480101 tại ĐH Tân Tạo).'],
  ['TTU-2026-005', '7420201', 'Công nghệ sinh học', 'bio', ['A02', 'B00', 'B03', 'B08'], 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; thực hành tại phòng lab y sinh TTU.'],
  ['TTU-2026-006', '7340101', 'Quản trị kinh doanh', 'business', TTU_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Tân Tạo.'],
  ['TTU-2026-007', '7340120', 'Kinh doanh quốc tế', 'business', TTU_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Tân Tạo.'],
  ['TTU-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', TTU_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Tân Tạo.'],
  ['TTU-2026-009', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D07', 'D08'], 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Tân Tạo.'],
];

const ttuMajors = ttuRows.map(([id, code, name, field, combinations, value, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'TTU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 8. DNTU — Trường Đại học Công nghệ Đồng Nai (DCD · 15 ngành)
// ---------------------------------------------------------------------------
const DNTU_URL = 'https://xettuyen.dntu.edu.vn/';
const DNTU_TUITION_HEALTH = {
  value: 26_000_000,
  maxValue: 30_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DNTU_URL,
  note: 'Học phí khối Khoa học sức khỏe (Điều dưỡng, Xét nghiệm y học) tại ĐH Công nghệ Đồng Nai khoảng 770.000 đ/tín chỉ (~26 – 30 triệu/năm).',
};
const DNTU_COMBO_TECH = ['A00', 'A01', 'C01', 'D01'];
const DNTU_COMBO_HEALTH = ['A00', 'A01', 'A02', 'B00', 'B08', 'D01', 'D07'];
const DNTU_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01'];

const dntuRows = [
  ['DNTU-2026-001', '7480201', 'Công nghệ thông tin', 'it', DNTU_COMBO_TECH, 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 tại DNTU nhóm ngành công nghệ đạt từ 17,33 – 17,67 điểm (ĐGNL ~504+).'],
  ['DNTU-2026-002', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', DNTU_COMBO_TECH, 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 nhóm Kỹ thuật đạt 17,33 – 17,67 điểm; đào tạo thực hành tại xưởng ô tô Biên Hòa.'],
  ['DNTU-2026-003', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', DNTU_COMBO_TECH, 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 điểm (gồm định hướng Công nghệ chế tạo máy 7510202).'],
  ['DNTU-2026-004', '7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', DNTU_COMBO_TECH, 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-005', '7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A07', 'B00', 'B08', 'D01', 'D09', 'D10'], 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 điểm; xét đa dạng tổ hợp gồm KHTN và tiếng Anh.'],
  ['DNTU-2026-006', '7720301', 'Điều dưỡng', 'health', DNTU_COMBO_HEALTH, 22.80, 4, DNTU_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 22,80 điểm (học bạ 29,61 điểm; ĐGNL 629 điểm) — thuộc nhóm cao nhất DNTU.'],
  ['DNTU-2026-007', '7720601', 'Kỹ thuật xét nghiệm y học', 'health', DNTU_COMBO_HEALTH, 22.80, 4, DNTU_TUITION_HEALTH, 'Điểm chuẩn THPT 2025 đạt 22,80 điểm (học bạ 29,61 điểm; ĐGNL 629 điểm).'],
  ['DNTU-2026-008', '7340101', 'Quản trị kinh doanh', 'business', DNTU_COMBO_BIZ, 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-009', '7340115', 'Marketing', 'business', DNTU_COMBO_BIZ, 17.50, 4, undefined, 'Chuyên ngành định hướng Marketing (thuộc nhóm Quản trị kinh doanh 7340101 / 7340115); điểm chuẩn THPT 2025 ~17,50 điểm.'],
  ['DNTU-2026-010', '7340301', 'Kế toán', 'business', DNTU_COMBO_BIZ, 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-011', '7340201', 'Tài chính – Ngân hàng', 'business', DNTU_COMBO_BIZ, 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-012', '7320104', 'Truyền thông đa phương tiện', 'media', DNTU_COMBO_BIZ, 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-013', '7810201', 'Quản trị khách sạn', 'tourism', DNTU_COMBO_BIZ, 17.33, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-014', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
  ['DNTU-2026-015', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['A01', 'D01', 'D04', 'D15'], 17.50, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 17,33 – 17,67 điểm tại ĐH Công nghệ Đồng Nai.'],
];

const dntuMajors = dntuRows.map(([id, code, name, field, combinations, value, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'DNTU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 9. MIT-DN — Trường Đại học Công nghệ Miền Đông (MIT · 10 ngành)
// ---------------------------------------------------------------------------
const MIT_URL = 'https://mit.vn/';
const MIT_TUITION_TECH = {
  value: 26_100_000,
  maxValue: 34_800_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: MIT_URL,
  note: 'Học phí khối Công nghệ – Kỹ thuật tại MIT Uni. ~1,16 triệu/tín chỉ (sau học bổng hỗ trợ còn ~870.000 đ/tín chỉ, tương đương ~26,1 – 34,8 triệu/năm).',
};
const MIT_TUITION_PHARM = {
  value: 34_800_000,
  maxValue: 38_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: MIT_URL,
  note: 'Học phí khối Dược học và Thú y tại ĐH Công nghệ Miền Đông khoảng 34,8 – 38 triệu/năm tùy số tín chỉ thực hành.',
};
const MIT_COMBO_TECH = ['A00', 'A01', 'C01', 'D01'];
const MIT_COMBO_BIZ = ['A00', 'A01', 'C00', 'C01', 'C03', 'C14', 'C19', 'D01'];

const mitDnRows = [
  ['MIT-DN-2026-001', '7480201', 'Công nghệ thông tin', 'it', MIT_COMBO_TECH, 15.00, 4, MIT_TUITION_TECH, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại MIT Uni.'],
  ['MIT-DN-2026-002', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', MIT_COMBO_TECH, 15.00, 4.5, MIT_TUITION_TECH, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; đào tạo Kỹ sư Ô tô 4,5 năm.'],
  ['MIT-DN-2026-003', '7720201', 'Dược học', 'health', ['A00', 'A01', 'B00', 'C08', 'D01', 'D07', 'D08'], 19.00, 5, MIT_TUITION_PHARM, 'Điểm chuẩn THPT 2025 đạt 19,00 điểm theo ngưỡng sàn Bộ GD&ĐT; đào tạo Dược sĩ 5 năm.'],
  ['MIT-DN-2026-004', '7640101', 'Thú y', 'bio', ['A00', 'B00', 'C08', 'D07'], 15.00, 4.5, MIT_TUITION_PHARM, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; đào tạo Bác sĩ Thú y 4,5 năm.'],
  ['MIT-DN-2026-005', '7340101', 'Quản trị kinh doanh', 'business', MIT_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại MIT Uni.'],
  ['MIT-DN-2026-006', '7340115', 'Marketing', 'business', ['A00', 'A01', 'C00', 'C01', 'C03', 'C14', 'D01'], 15.00, 4, undefined, 'Chương trình Digital Marketing / Marketing tại MIT Uni.; điểm chuẩn THPT 2025 đạt 15,00 điểm.'],
  ['MIT-DN-2026-007', '7340301', 'Kế toán', 'business', MIT_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại MIT Uni.'],
  ['MIT-DN-2026-008', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A00', 'A01', 'C00', 'C01', 'C03', 'C14', 'D01'], 15.00, 4, undefined, 'Ngành mũi nhọn gắn với sân bay quốc tế Long Thành; điểm chuẩn THPT 2025 đạt 15,00 điểm.'],
  ['MIT-DN-2026-009', '7380107', 'Luật kinh tế', 'law', MIT_COMBO_BIZ, 18.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 18,00 điểm theo ngưỡng đảm bảo chất lượng khối Pháp luật.'],
  ['MIT-DN-2026-010', '7220201', 'Ngôn ngữ Anh', 'language', MIT_COMBO_BIZ, 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại MIT Uni.'],
];

const mitDnMajors = mitDnRows.map(([id, code, name, field, combinations, value, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'MIT-DN',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

// ---------------------------------------------------------------------------
// 10. VTTU — Trường Đại học Võ Trường Toản (VTT · 8 ngành)
// ---------------------------------------------------------------------------
const VTTU_URL = 'https://vttu.edu.vn/';
const VTTU_TUITION_MED = {
  value: 61_500_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VTTU_URL,
  note: 'Học phí ngành Y khoa tại ĐH Võ Trường Toản năm học 2025–2026 là 30.750.000 đ/học kỳ (~61,5 triệu/năm).',
};
const VTTU_TUITION_PHARM = {
  value: 42_500_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VTTU_URL,
  note: 'Học phí ngành Dược học tại ĐH Võ Trường Toản năm học 2025–2026 là 21.250.000 đ/học kỳ (~42,5 triệu/năm).',
};
const VTTU_TUITION_IT = {
  value: 11_500_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VTTU_URL,
  note: 'Học phí ngành CNTT tại ĐH Võ Trường Toản là 5.750.000 đ/học kỳ (~11,5 triệu/năm).',
};
const VTTU_TUITION_ECOM = {
  value: 11_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VTTU_URL,
  note: 'Học phí ngành Thương mại điện tử tại ĐH Võ Trường Toản là 5.500.000 đ/học kỳ (~11,0 triệu/năm).',
};

const vttuRows = [
  ['VTTU-2026-001', '7720101', 'Y khoa', 'health', ['B00', 'A02', 'B03', 'D08'], 20.50, 6, VTTU_TUITION_MED, 'Điểm chuẩn THPT 2025 đạt 20,50 điểm; đào tạo Bác sĩ đa khoa 6 năm gắn với Bệnh viện ĐH Võ Trường Toản.'],
  ['VTTU-2026-002', '7720201', 'Dược học', 'health', ['B00', 'A00', 'C02', 'D07'], 19.00, 5, VTTU_TUITION_PHARM, 'Điểm chuẩn THPT 2025 đạt 19,00 điểm; đào tạo Dược sĩ đại học 5 năm.'],
  ['VTTU-2026-003', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A02', 'D01'], 15.00, 4, VTTU_TUITION_IT, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm tại ĐH Võ Trường Toản.'],
  ['VTTU-2026-004', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A02', 'D01'], 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~5,25 triệu/học kỳ (~10,5 triệu/năm).'],
  ['VTTU-2026-005', '7340301', 'Kế toán', 'business', ['A00', 'A02', 'D01'], 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~5,25 triệu/học kỳ (~10,5 triệu/năm).'],
  ['VTTU-2026-006', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A02', 'D01'], 15.00, 4, undefined, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~5,25 triệu/học kỳ (~10,5 triệu/năm).'],
  ['VTTU-2026-007', '7340122', 'Thương mại điện tử', 'business', ['A00', 'A01', 'D01'], 15.00, 4, VTTU_TUITION_ECOM, 'Điểm chuẩn THPT 2025 đạt 15,00 điểm; học phí ~5,50 triệu/học kỳ (~11,0 triệu/năm).'],
  ['VTTU-2026-008', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15'], 15.00, 4, undefined, 'Mã ngành chuẩn 7220201 thuộc danh mục ngành đào tạo chính quy của VTTU (kiểm tra chỉ tiêu mở lớp từng năm tại vttu.edu.vn).'],
];

const vttuMajors = vttuRows.map(([id, code, name, field, combinations, value, durationYears, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'VTTU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    extraNote: note,
    scores: [{ year: 2025, method: 'thpt', value, scale: 30, note }],
  }),
);

export const nwSouthExtraMajors = [
  ...kguMajors,
  ...dncMajors,
  ...tduMajors,
  ...fptCtMajors,
  ...uehVlMajors,
  ...dlaMajors,
  ...ttuMajors,
  ...dntuMajors,
  ...mitDnMajors,
  ...vttuMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm ngay khi nạp module
for (const [uid, loc] of Object.entries(nwSouthExtraLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
