// Dữ liệu mở rộng 2026 cho 10 trường đại học trọng điểm tại TP. Đà Nẵng:
// Hệ thống Đại học Đà Nẵng (7 trường công lập): DUT (22), DUE (18), UED-DN (21), UFL-DN (13), UTE-DN (13), VKU (10), SMP-DN (5).
// Các trường tư thục nổi bật tại Đà Nẵng (3 trường): DTU (20), DAU (12), FPT-DN (12).
// Tổng cộng: 146 ngành/chương trình đào tạo chính quy tại TP. Đà Nẵng.

import { fields } from '../shared/domain.mjs';

export const CENTRAL_DANANG_CHECKED_AT = '2026-12-27';

const ALLOWED_CLUSTERS = new Set(['danang']);

export const centralDanangUniversities = [
  {
    id: 'DUT',
    name: 'Trường Đại học Bách khoa – Đại học Đà Nẵng',
    code: 'DDK',
    province: 'TP. Đà Nẵng',
    website: 'https://dut.udn.vn/',
    description:
      'Trường đại học kỹ thuật trọng điểm quốc gia khu vực miền Trung – Tây Nguyên, trực thuộc Đại học Đà Nẵng, nổi bật về CNTT, vi mạch bán dẫn, tự động hóa, cơ khí và xây dựng.',
    coverage:
      '22 ngành chủ lực chính quy năm 2026 tại TP. Đà Nẵng (mã DDK), cập nhật điểm chuẩn THPT /30 năm 2026 và 2025.',
    source: {
      url: 'https://tuyensinh.dut.udn.vn/',
      title: 'Trường Đại học Bách khoa – ĐH Đà Nẵng — Cổng thông tin tuyển sinh 2026 (DDK)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'DUE',
    name: 'Trường Đại học Kinh tế – Đại học Đà Nẵng',
    code: 'DDQ',
    province: 'TP. Đà Nẵng',
    website: 'https://due.udn.vn/',
    description:
      'Trường đại học công lập đầu ngành về kinh tế, quản trị kinh doanh, tài chính – ngân hàng, luật kinh tế, du lịch và phân tích dữ liệu kinh doanh tại miền Trung.',
    coverage:
      '18 ngành chính quy chương trình tiêu chuẩn (ST) và định hướng tiếng Anh năm 2026 tại TP. Đà Nẵng (mã DDQ).',
    source: {
      url: 'https://due.udn.vn/',
      title: 'Trường Đại học Kinh tế – ĐH Đà Nẵng — Thông tin tuyển sinh đại học chính quy 2026 (DDQ)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'UED-DN',
    name: 'Trường Đại học Sư phạm – Đại học Đà Nẵng',
    code: 'DDS',
    province: 'TP. Đà Nẵng',
    website: 'https://ued.udn.vn/',
    description:
      'Trường đại học sư phạm trọng điểm khu vực miền Trung, đào tạo giáo viên các môn cơ bản cùng tâm lý học, báo chí, CNTT và khoa học xã hội.',
    coverage:
      '21 ngành chính quy năm 2026 tại TP. Đà Nẵng (mã DDS); các ngành Sư phạm/Giáo dục áp dụng chính sách miễn 100% học phí và hỗ trợ 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP.',
    source: {
      url: 'https://tuyensinh.ued.udn.vn/',
      title: 'Trường Đại học Sư phạm – ĐH Đà Nẵng — Cổng thông tin tuyển sinh 2026 (DDS)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'UFL-DN',
    name: 'Trường Đại học Ngoại ngữ – Đại học Đà Nẵng',
    code: 'DDF',
    province: 'TP. Đà Nẵng',
    website: 'https://ufl.udn.vn/',
    description:
      'Trường đại học chuyên ngữ công lập trọng điểm khu vực miền Trung – Tây Nguyên, đào tạo sư phạm ngoại ngữ, ngôn ngữ học và quốc tế học.',
    coverage:
      '13 ngành chính quy năm 2026 tại TP. Đà Nẵng (mã DDF); nhóm ngành Sư phạm ngoại ngữ hưởng chính sách miễn học phí và sinh hoạt phí theo Nghị định 116/2020/NĐ-CP.',
    source: {
      url: 'https://ufl.udn.vn/',
      title: 'Trường Đại học Ngoại ngữ – ĐH Đà Nẵng — Thông tin tuyển sinh 2026 (DDF)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'UTE-DN',
    name: 'Trường Đại học Sư phạm Kỹ thuật – Đại học Đà Nẵng',
    code: 'DSK',
    province: 'TP. Đà Nẵng',
    website: 'https://ute.udn.vn/',
    description:
      'Trường đại học công lập định hướng ứng dụng trực thuộc Đại học Đà Nẵng, đào tạo kỹ sư công nghệ kỹ thuật, CNTT, tự động hóa, ô tô và sư phạm kỹ thuật.',
    coverage:
      '13 ngành chính quy năm 2026 tại TP. Đà Nẵng (mã DSK), ghi nhận điểm chuẩn kết hợp 2026 và điểm chuẩn THPT 2025.',
    source: {
      url: 'https://tuyensinh.ute.udn.vn/',
      title: 'Trường Đại học Sư phạm Kỹ thuật – ĐH Đà Nẵng — Cổng tuyển sinh 2026 (DSK)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'VKU',
    name: 'Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn – Đại học Đà Nẵng',
    code: 'VKU',
    province: 'TP. Đà Nẵng',
    website: 'https://vku.udn.vn/',
    description:
      'Trường đại học công lập chuyên sâu về công nghệ thông tin, trí tuệ nhân tạo, thiết kế vi mạch bán dẫn, truyền thông số và kinh tế số tại khu đô thị ĐH Đà Nẵng.',
    coverage:
      '10 ngành/chuyên ngành trọng điểm năm 2026 tại TP. Đà Nẵng (mã VKU), ghi nhận điểm chuẩn THPT 2025 và kết hợp MPT 407 năm 2026.',
    source: {
      url: 'https://tuyensinh.vku.udn.vn/',
      title: 'Trường ĐH CNTT và Truyền thông Việt – Hàn — Cổng tuyển sinh 2026 (VKU)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'SMP-DN',
    name: 'Trường Y Dược – Đại học Đà Nẵng',
    code: 'DDY',
    province: 'TP. Đà Nẵng',
    website: 'https://smp.udn.vn/',
    description:
      'Đơn vị đào tạo khối khoa học sức khỏe công lập thuộc Đại học Đà Nẵng, đào tạo bác sĩ y khoa, răng – hàm – mặt, dược sĩ và nhân lực y tế chất lượng cao.',
    coverage:
      '5 ngành khối khoa học sức khỏe chủ lực năm 2026 tại TP. Đà Nẵng (mã DDY).',
    source: {
      url: 'https://smp.udn.vn/',
      title: 'Trường Y Dược – ĐH Đà Nẵng — Thông tin tuyển sinh đại học chính quy 2026 (DDY)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Đại học Đà Nẵng',
    institutionType: 'public',
    region: 'Miền Trung',
  },
  {
    id: 'DTU',
    name: 'Đại học Duy Tân',
    code: 'DDT',
    province: 'TP. Đà Nẵng',
    website: 'https://duytan.edu.vn/',
    description:
      'Đại học tư thục lớn tại miền Trung với thế mạnh đa ngành từ công nghệ phần mềm, AI, kiến trúc, kinh tế – du lịch đến y khoa, răng – hàm – mặt và dược học.',
    coverage:
      '20 ngành chủ lực hệ chính quy năm 2026 tại TP. Đà Nẵng (mã DDT).',
    source: {
      url: 'https://tuyensinh.duytan.edu.vn/',
      title: 'Đại học Duy Tân — Cổng thông tin tuyển sinh đại học chính quy 2026 (DDT)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'DAU',
    name: 'Trường Đại học Kiến trúc Đà Nẵng',
    code: 'KTD',
    province: 'TP. Đà Nẵng',
    website: 'https://dau.edu.vn/',
    description:
      'Trường đại học tư thục chuyên sâu về kiến trúc, quy hoạch đô thị, thiết kế nội thất – đồ họa, kỹ thuật xây dựng, CNTT, kinh tế và ngôn ngữ tại Đà Nẵng.',
    coverage:
      '12 ngành đại học chính quy năm 2026 tại TP. Đà Nẵng (mã KTD).',
    source: {
      url: 'https://tuyensinh.dau.edu.vn/',
      title: 'Trường Đại học Kiến trúc Đà Nẵng — Cổng thông tin tuyển sinh 2026 (KTD)',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
  {
    id: 'FPT-DN',
    name: 'Trường Đại học FPT – Phân hiệu Đà Nẵng',
    code: 'FPT-DN',
    province: 'TP. Đà Nẵng',
    website: 'https://daihoc.fpt.edu.vn/',
    description:
      'Phân hiệu miền Trung của Trường Đại học FPT tại Khu đô thị FPT City Đà Nẵng, đào tạo kỹ thuật phần mềm, AI, vi mạch bán dẫn, thiết kế số, kinh doanh và ngôn ngữ.',
    coverage:
      '12 chuyên ngành trọng điểm tại Phân hiệu Đà Nẵng năm 2026 (mã tuyển sinh chung FPT); áp dụng chính sách ưu đãi học phí khu vực miền Trung.',
    source: {
      url: 'https://daihoc.fpt.edu.vn/',
      title: 'Trường Đại học FPT – Phân hiệu Đà Nẵng — Thông tin tuyển sinh 2026',
      kind: 'official',
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
    },
    system: 'Trường miền Trung khác',
    institutionType: 'private',
    region: 'Miền Trung',
  },
];

export const centralDanangTuitionRanges = {
  DUT: {
    min: 25.9,
    max: 42,
    label: '25,9 – 30,9 triệu/năm (đại trà) · 36 – 42 triệu/năm (tiên tiến/CLC)',
    source: 'https://tuyensinh.dut.udn.vn/',
  },
  DUE: {
    min: 20,
    max: 55,
    label: '20 – 26 triệu/năm (tiêu chuẩn ST) · 40 – 55 triệu/năm (bán phần/toàn phần tiếng Anh)',
    source: 'https://due.udn.vn/',
  },
  'UED-DN': {
    min: 0,
    max: 21.73,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 17,78 – 21,73 triệu/năm (ngoài SP)',
    source: 'https://tuyensinh.ued.udn.vn/',
  },
  'UFL-DN': {
    min: 0,
    max: 35,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · 16,9 – 35 triệu/năm (Ngôn ngữ/CLC)',
    source: 'https://ufl.udn.vn/',
  },
  'UTE-DN': {
    min: 0,
    max: 24,
    label: 'Miễn 100% HP + 3,63 tr/tháng (Sư phạm NĐ 116) · ~18 – 24 triệu/năm (Kỹ thuật)',
    source: 'https://tuyensinh.ute.udn.vn/',
  },
  VKU: {
    min: 17.9,
    max: 22,
    label: '17,9 – 21 triệu/năm (Kinh tế số/Truyền thông) · 20,9 – 22 triệu/năm (CNTT/AI/Vi mạch)',
    source: 'https://tuyensinh.vku.udn.vn/',
  },
  'SMP-DN': {
    min: 20.9,
    max: 27.6,
    label: '20,9 triệu/năm (Điều dưỡng/Xét nghiệm) · 27,6 triệu/năm (Y khoa/RHM/Dược)',
    source: 'https://smp.udn.vn/',
  },
  DTU: {
    min: 16,
    max: 99,
    label: '16 – 38 triệu/năm (Kinh tế/CNTT/Kiến trúc) · 38 – 99 triệu/năm (Dược/RHM/Y khoa)',
    source: 'https://tuyensinh.duytan.edu.vn/',
  },
  DAU: {
    min: 26,
    max: 38,
    label: '893 nghìn – 1,103 triệu/tín chỉ (~26 – 38 triệu/năm tùy nhóm ngành)',
    source: 'https://tuyensinh.dau.edu.vn/',
  },
  'FPT-DN': {
    min: 46.44,
    max: 75.18,
    label: '46,4 – 52,6 triệu/năm (Ngôn ngữ/Khách sạn) · 66,4 – 75,2 triệu/năm (CNTT/Kinh doanh, 3 kỳ/năm)',
    source: 'https://daihoc.fpt.edu.vn/',
  },
};

export const centralDanangLocations = {
  DUT: {
    lat: 16.0749,
    lng: 108.1532,
    area: '54 Nguyễn Lương Bằng, Hòa Khánh Bắc, Liên Chiểu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  DUE: {
    lat: 16.0475,
    lng: 108.2399,
    area: '71 Ngũ Hành Sơn, Mỹ An, Ngũ Hành Sơn, TP. Đà Nẵng',
    cluster: 'danang',
  },
  'UED-DN': {
    lat: 16.0617,
    lng: 108.1591,
    area: '459 Tôn Đức Thắng, Hòa Khánh Nam, Liên Chiểu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  'UFL-DN': {
    lat: 16.0354,
    lng: 108.2045,
    area: '131 Lương Nhữ Hộc, Khuê Trung, Cẩm Lệ, TP. Đà Nẵng',
    cluster: 'danang',
    campuses: [
      {
        name: 'Cơ sở 1 · Lương Nhữ Hộc (Cẩm Lệ)',
        lat: 16.0354,
        lng: 108.2045,
        area: '131 Lương Nhữ Hộc, Khuê Trung, Cẩm Lệ, TP. Đà Nẵng',
        cluster: 'danang',
      },
      {
        name: 'Cơ sở 2 · Lê Duẩn (Hải Châu)',
        lat: 16.0715,
        lng: 108.2195,
        area: '41 Lê Duẩn, Hải Châu 1, Hải Châu, TP. Đà Nẵng',
        cluster: 'danang',
      },
    ],
  },
  'UTE-DN': {
    lat: 16.0754,
    lng: 108.2150,
    area: '48 Cao Thắng, Thanh Bình, Hải Châu, TP. Đà Nẵng',
    cluster: 'danang',
    campuses: [
      {
        name: 'Cơ sở 1 · Cao Thắng (Hải Châu)',
        lat: 16.0754,
        lng: 108.2150,
        area: '48 Cao Thắng, Thanh Bình, Hải Châu, TP. Đà Nẵng',
        cluster: 'danang',
      },
      {
        name: 'Cơ sở 2 · Khu đô thị ĐH Đà Nẵng (Ngũ Hành Sơn)',
        lat: 15.9752,
        lng: 108.2512,
        area: 'Khu đô thị Đại học Đà Nẵng, Hòa Quý, Ngũ Hành Sơn, TP. Đà Nẵng',
        cluster: 'danang',
      },
    ],
  },
  VKU: {
    lat: 15.9722,
    lng: 108.2497,
    area: '470 Trần Đại Nghĩa, Hòa Quý, Ngũ Hành Sơn, TP. Đà Nẵng',
    cluster: 'danang',
  },
  'SMP-DN': {
    lat: 15.9740,
    lng: 108.2505,
    area: 'Khu đô thị Đại học Đà Nẵng, Hòa Quý, Ngũ Hành Sơn, TP. Đà Nẵng',
    cluster: 'danang',
    campuses: [
      {
        name: 'Cơ sở Hòa Quý · Khu đô thị ĐH Đà Nẵng',
        lat: 15.9740,
        lng: 108.2505,
        area: 'Khu đô thị Đại học Đà Nẵng, Hòa Quý, Ngũ Hành Sơn, TP. Đà Nẵng',
        cluster: 'danang',
      },
      {
        name: 'Cơ sở trung tâm · Cao Thắng (Hải Châu)',
        lat: 16.0754,
        lng: 108.2150,
        area: '48 Cao Thắng, Thanh Bình, Hải Châu, TP. Đà Nẵng',
        cluster: 'danang',
      },
    ],
  },
  DTU: {
    lat: 16.0544,
    lng: 108.2022,
    area: '254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, TP. Đà Nẵng',
    cluster: 'danang',
    campuses: [
      {
        name: 'Trụ sở chính · Nguyễn Văn Linh (Thanh Khê)',
        lat: 16.0544,
        lng: 108.2022,
        area: '254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, TP. Đà Nẵng',
        cluster: 'danang',
      },
      {
        name: 'Cơ sở Quang Trung (Hải Châu)',
        lat: 16.0762,
        lng: 108.2163,
        area: '03 Quang Trung, Thạch Thang, Hải Châu, TP. Đà Nẵng',
        cluster: 'danang',
      },
      {
        name: 'Cơ sở Hòa Khánh Nam (Liên Chiểu)',
        lat: 16.0489,
        lng: 108.1585,
        area: '120 Hoàng Minh Thảo, Hòa Khánh Nam, Liên Chiểu, TP. Đà Nẵng',
        cluster: 'danang',
      },
    ],
  },
  DAU: {
    lat: 16.0322,
    lng: 108.2221,
    area: '566 Núi Thành, Hòa Cường Nam, Hải Châu, TP. Đà Nẵng',
    cluster: 'danang',
  },
  'FPT-DN': {
    lat: 15.9642,
    lng: 108.2610,
    area: 'Khu đô thị công nghệ FPT Đà Nẵng, Hòa Hải, Ngũ Hành Sơn, TP. Đà Nẵng',
    cluster: 'danang',
  },
};

const PEDAGOGY_FREE_NOTE =
  'Miễn 100% học phí và hỗ trợ chi phí sinh hoạt 3,63 triệu đồng/tháng theo Nghị định 116/2020/NĐ-CP (kèm cam kết công tác trong ngành giáo dục sau tốt nghiệp).';

const SCHOOL_CONFIG = {
  DUT: {
    program: 'Chương trình đại học chính quy tại TP. Đà Nẵng (DDK)',
    source: centralDanangUniversities[0].source,
    scoreSource: 'https://tuyensinh.dut.udn.vn/',
    combinationSource: 'https://tuyensinh.dut.udn.vn/',
    tuition: {
      value: 25_900_000,
      maxValue: 30_900_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.dut.udn.vn/',
      note: 'Học phí chương trình đại trà tại ĐH Bách khoa – ĐH Đà Nẵng khoảng 25,9 – 30,9 triệu/năm tùy nhóm ngành; chương trình tiên tiến/CLC từ 36 – 42 triệu/năm.',
    },
    duration: {
      years: 4.5,
      source: 'https://tuyensinh.dut.udn.vn/',
      note: 'Chương trình đào tạo Kỹ sư/Kiến trúc sư chuẩn tại ĐH Bách khoa – ĐH Đà Nẵng (4,5–5 năm; một số định hướng cử nhân 4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM, ĐGTD (TSA) và xét tuyển riêng theo đề án của ĐH Bách khoa – ĐH Đà Nẵng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên/khuyến khích (nếu có).',
      requirements: [
        'Các ngành kỹ thuật mũi nhọn (Vi mạch bán dẫn, Khoa học dữ liệu & AI, Tự động hóa) có điểm chuẩn THPT 2025–2026 ở nhóm đầu toàn trường (26–27+ điểm).',
        'Ngành Kiến trúc (7580101) bắt buộc dự thi môn Năng khiếu Vẽ mỹ thuật (tổ hợp V00, V01, V02).',
      ],
      needs: ['Điểm thi THPT 2026 theo tổ hợp hoặc kết quả ĐGNL/TSA/xét tuyển tài năng'],
    },
  },
  DUE: {
    program: 'Chương trình tiêu chuẩn (ST) · Đại học chính quy tại TP. Đà Nẵng (DDQ)',
    source: centralDanangUniversities[1].source,
    scoreSource: 'https://due.udn.vn/',
    combinationSource: 'https://due.udn.vn/',
    tuition: {
      value: 20_000_000,
      maxValue: 26_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://due.udn.vn/',
      note: 'Học phí chương trình tiêu chuẩn (ST) tại ĐH Kinh tế – ĐH Đà Nẵng khoảng 20 – 26 triệu/năm; chương trình bán phần/toàn phần tiếng Anh (PR/GB) từ 40 – 55 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://due.udn.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Kinh tế – ĐH Đà Nẵng.',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM, xét tuyển thẳng và xét tuyển riêng (chứng chỉ tiếng Anh quốc tế/học sinh giỏi).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Các ngành phân tách mã tuyển sinh theo chương trình: ST (tiêu chuẩn), PR (bán phần tiếng Anh), GB/EL (toàn phần tiếng Anh).',
        'Ngành Luật và Luật kinh tế áp dụng ngưỡng chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT.',
      ],
      needs: ['Điểm thi THPT hoặc điểm ĐGNL ĐHQG TP.HCM / chứng chỉ tiếng Anh quốc tế (nếu xét kết hợp)'],
    },
  },
  'UED-DN': {
    program: 'Chương trình đào tạo chính quy tại TP. Đà Nẵng (DDS)',
    source: centralDanangUniversities[2].source,
    scoreSource: 'https://tuyensinh.ued.udn.vn/',
    combinationSource: 'https://tuyensinh.ued.udn.vn/',
    tuition: {
      value: 17_780_000,
      maxValue: 21_730_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.ued.udn.vn/',
      note: 'Học phí các ngành ngoài sư phạm tại ĐH Sư phạm – ĐH Đà Nẵng từ 17,78 – 21,73 triệu/năm tùy khối ngành; riêng nhóm ngành Sư phạm/Giáo dục được miễn 100% học phí theo NĐ 116.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.ued.udn.vn/',
      note: 'Chương trình đào tạo cử nhân chính quy 4 năm tại Trường Đại học Sư phạm – ĐH Đà Nẵng.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét kết hợp điểm thi THPT + học bạ, ĐGNL ĐHSP Hà Nội/TP.HCM và thi năng khiếu (Giáo dục Mầm non, Sư phạm Âm nhạc).',
      formula: 'ĐXT /30 = Điểm quy đổi theo phương thức THPT hoặc THPT + Học bạ trên thang 30 + Điểm ưu tiên.',
      requirements: [
        'Khối ngành đào tạo giáo viên áp dụng ngưỡng đảm bảo chất lượng đầu vào của Bộ GD&ĐT.',
        'Các ngành năng khiếu (Giáo dục Mầm non, Sư phạm Âm nhạc) yêu cầu thi môn Năng khiếu theo lịch của trường.',
      ],
      needs: ['Điểm thi THPT, học bạ 3 năm THPT và điểm thi năng khiếu (nếu chọn ngành có tổ hợp M/N)'],
    },
  },
  'UFL-DN': {
    program: 'Chương trình đào tạo chính quy tại TP. Đà Nẵng (DDF)',
    source: centralDanangUniversities[3].source,
    scoreSource: 'https://ufl.udn.vn/',
    combinationSource: 'https://ufl.udn.vn/',
    tuition: {
      value: 16_900_000,
      maxValue: 24_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ufl.udn.vn/',
      note: 'Học phí chương trình truyền thống khối Ngôn ngữ/Quốc tế học khoảng 16,9 – 24 triệu/năm (431.600 đ/tín chỉ); CLC ~26–35 triệu/năm; khối Sư phạm miễn 100% HP theo NĐ 116.',
    },
    duration: {
      years: 4,
      source: 'https://ufl.udn.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm tại Trường Đại học Ngoại ngữ – ĐH Đà Nẵng.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM và xét tuyển riêng (chứng chỉ ngoại ngữ quốc tế) trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển (có môn Ngoại ngữ) + Điểm ưu tiên.',
      requirements: [
        'Nhóm ngành Sư phạm ngoại ngữ đạt ngưỡng đầu vào khối đào tạo giáo viên theo quy định của Bộ GD&ĐT.',
        'Hỗ trợ quy đổi chứng chỉ ngoại ngữ quốc tế (IELTS, HSK, JLPT, TOPIK, DELF...) theo đề án của trường.',
      ],
      needs: ['Điểm thi THPT theo tổ hợp ngoại ngữ hoặc chứng chỉ ngoại ngữ quốc tế hợp lệ'],
    },
  },
  'UTE-DN': {
    program: 'Chương trình đào tạo chính quy tại TP. Đà Nẵng (DSK)',
    source: centralDanangUniversities[4].source,
    scoreSource: 'https://tuyensinh.ute.udn.vn/',
    combinationSource: 'https://tuyensinh.ute.udn.vn/',
    tuition: {
      value: 18_000_000,
      maxValue: 24_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.ute.udn.vn/',
      note: 'Học phí tính theo tín chỉ (~567.000 – 753.000 đ/tín chỉ, ước tính 18 – 24 triệu/năm tùy ngành); ngành Sư phạm Kỹ thuật công nghiệp miễn 100% HP theo NĐ 116.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.ute.udn.vn/',
      note: 'Chương trình cử nhân/kỹ sư ứng dụng 4 năm (hoặc 4,5 năm đối với hệ Kỹ sư) tại ĐH Sư phạm Kỹ thuật – ĐH Đà Nẵng.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, xét kết hợp THPT + học bạ (2026) và ĐGNL ĐHQG TP.HCM.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm kết hợp THPT + học bạ quy về /30) + Điểm ưu tiên.',
      requirements: [
        'Năm 2026 trường công bố điểm chuẩn theo phương thức kết hợp THPT + học bạ; năm 2025 công bố điểm chuẩn THPT thuần túy.',
        'Các ngành Công nghệ kỹ thuật nhấn mạnh tổ hợp A00, A01, D01, D07, X06, X26.',
      ],
      needs: ['Điểm thi THPT và học bạ THPT 3 năm'],
    },
  },
  VKU: {
    program: 'Chương trình đào tạo chính quy tại TP. Đà Nẵng (VKU)',
    source: centralDanangUniversities[5].source,
    scoreSource: 'https://tuyensinh.vku.udn.vn/',
    combinationSource: 'https://tuyensinh.vku.udn.vn/',
    tuition: {
      value: 17_900_000,
      maxValue: 22_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.vku.udn.vn/',
      note: 'Học phí công lập tại VKU khoảng 17,9 – 21 triệu/năm (Kinh tế số/Truyền thông) và 20,9 – 22 triệu/năm (CNTT/AI/Vi mạch bán dẫn).',
    },
    duration: {
      years: 4.5,
      source: 'https://tuyensinh.vku.udn.vn/',
      note: 'Chương trình Kỹ sư tại VKU đào tạo 4,5 năm; chương trình Cử nhân đào tạo 4 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét tuyển kết hợp (MPT 407), học bạ THPT và ĐGNL ĐHQG TP.HCM (V-ACT).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (THPT) hoặc điểm xét kết hợp MPT 407 + Điểm ưu tiên.',
      requirements: [
        'Các chuyên ngành Thiết kế vi mạch bán dẫn và Đóng gói – kiểm thử vi mạch bán dẫn là mũi nhọn có điểm chuẩn cao nhất trường (24,0–24,5 điểm).',
        'Nhiều chương trình tăng cường tiếng Anh/tiếng Nhật/tiếng Hàn hợp tác doanh nghiệp.',
      ],
      needs: ['Điểm thi THPT, học bạ THPT hoặc điểm thi V-ACT / chứng chỉ ngoại ngữ (nếu xét kết hợp)'],
    },
  },
  'SMP-DN': {
    program: 'Chương trình đào tạo khối Sức khỏe chính quy tại TP. Đà Nẵng (DDY)',
    source: centralDanangUniversities[6].source,
    scoreSource: 'https://smp.udn.vn/',
    combinationSource: 'https://smp.udn.vn/',
    tuition: {
      value: 27_600_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://smp.udn.vn/',
      note: 'Học phí năm học 2025–2026 tại Trường Y Dược – ĐH Đà Nẵng: 27,6 triệu/năm (Y khoa, Răng – Hàm – Mặt, Dược học); 20,9 triệu/năm (Điều dưỡng, Kỹ thuật xét nghiệm y học).',
    },
    duration: {
      years: 6,
      source: 'https://smp.udn.vn/',
      note: 'Y khoa và Răng – Hàm – Mặt đào tạo 6 năm; Dược học 5 năm; Điều dưỡng và Kỹ thuật xét nghiệm y học 4 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, xét tuyển thẳng và xét học bạ (đối với một số ngành theo ngưỡng chất lượng Bộ GD&ĐT).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (B00, B08, A00, D07) + Điểm ưu tiên.',
      requirements: [
        'Áp dụng nghiêm ngặt ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe của Bộ GD&ĐT.',
        'Khối Bác sĩ (Y khoa, Răng – Hàm – Mặt) chủ yếu xét các tổ hợp có môn Sinh học (B00, B08).',
      ],
      needs: ['Điểm thi THPT theo tổ hợp B00/B08/A00/D07 và đáp ứng ngưỡng sàn khối Sức khỏe Bộ GD&ĐT'],
    },
  },
  DTU: {
    program: 'Chương trình đại học chính quy tại TP. Đà Nẵng (DDT)',
    source: centralDanangUniversities[7].source,
    scoreSource: 'https://tuyensinh.duytan.edu.vn/',
    combinationSource: 'https://tuyensinh.duytan.edu.vn/',
    tuition: {
      value: 24_000_000,
      maxValue: 34_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.duytan.edu.vn/',
      note: 'Học phí thu theo tín chỉ: khối Kinh tế/Ngôn ngữ/Luật ~16–30 triệu/năm; CNTT/Kỹ thuật ~27–34 triệu/năm; Kiến trúc ưu đãi ~15–17 triệu/năm; Y khoa/RHM ~88–99 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.duytan.edu.vn/',
      note: 'Chương trình cử nhân chuẩn 4 năm; Kỹ sư/Kiến trúc 4,5–5 năm; Dược học 5 năm; Y khoa và Răng – Hàm – Mặt 6 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG TP.HCM, V-SAT và xét tuyển thẳng theo quy định của Đại học Duy Tân.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Khối Sức khỏe (Y khoa, Răng – Hàm – Mặt, Dược, Điều dưỡng) và Pháp luật áp dụng ngưỡng sàn riêng theo quy định của Bộ GD&ĐT.',
        'Ngành Kiến trúc và Thiết kế đồ họa có tổ hợp kết hợp môn Năng khiếu Vẽ mỹ thuật.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / ĐGNL / V-SAT'],
    },
  },
  DAU: {
    program: 'Chương trình đại học chính quy tại TP. Đà Nẵng (KTD)',
    source: centralDanangUniversities[8].source,
    scoreSource: 'https://tuyensinh.dau.edu.vn/',
    combinationSource: 'https://tuyensinh.dau.edu.vn/',
    tuition: {
      value: 30_000_000,
      maxValue: 36_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.dau.edu.vn/',
      note: 'Đơn giá tín chỉ khóa tuyển sinh 2025–2026 ổn định toàn khóa: 1.103.000 đ/TC (Kiến trúc/Thiết kế), 1.050.000 đ/TC (CNTT/Logistics), 998.000 đ/TC (Xây dựng), 893.000 đ/TC (Kinh tế/Ngôn ngữ).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.dau.edu.vn/',
      note: 'Kiến trúc, Quy hoạch vùng và đô thị và Thiết kế nội thất đào tạo 5 năm; Thiết kế đồ họa và Xây dựng 4,5 năm; các ngành cử nhân 4 năm.',
    },
    criteria: {
      summary:
        'Xét điểm thi tốt nghiệp THPT, học bạ THPT và kết hợp điểm thi năng khiếu Vẽ mỹ thuật (với nhóm ngành Kiến trúc – Thiết kế).',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Các ngành Kiến trúc, Quy hoạch vùng và đô thị, Thiết kế nội thất, Thiết kế đồ họa cho phép xét tổ hợp văn hóa hoặc tổ hợp có môn Vẽ (V00, V01, V02, H00).',
        'Đơn giá tín chỉ được cam kết giữ ổn định xuyên suốt toàn khóa học đối với khóa nhập học.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT; thêm điểm thi Năng khiếu Vẽ nếu đăng ký tổ hợp V/H'],
    },
  },
  'FPT-DN': {
    program: 'Chương trình đào tạo chính quy tại Phân hiệu Đà Nẵng (FPT-DN)',
    source: centralDanangUniversities[9].source,
    scoreSource: 'https://daihoc.fpt.edu.vn/',
    combinationSource: 'https://daihoc.fpt.edu.vn/',
    tuition: {
      value: 66_360_000,
      maxValue: 75_180_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://daihoc.fpt.edu.vn/',
      note: 'Phân hiệu Đà Nẵng áp dụng ưu đãi học phí khu vực miền Trung (giảm ~30% so với Hà Nội/TP.HCM): 22,12–25,06 triệu/học kỳ × 3 kỳ/năm với khối CNTT/Kinh doanh; 15,48–17,54 triệu/học kỳ × 3 kỳ/năm với khối Ngôn ngữ/Du lịch.',
    },
    duration: {
      years: 4,
      source: 'https://daihoc.fpt.edu.vn/',
      note: 'Chương trình chuẩn 9 học kỳ chuyên ngành (khoảng 3–4 năm tùy tiến độ tiếng Anh dự bị và học kỳ doanh nghiệp OJT).',
    },
    criteria: {
      summary:
        'Xét tuyển theo ngưỡng điểm thi tốt nghiệp THPT (18,0 điểm năm 2026 với tổ hợp gồm Toán/Ngữ văn + 2 môn), xếp hạng học bạ SchoolRank và tuyển thẳng theo quy chế ĐH FPT.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp theo quy định (Toán + 2 môn hoặc Ngữ văn + 2 môn) + Điểm ưu tiên.',
      requirements: [
        'Trên cổng Bộ GD&ĐT thí sinh đăng ký mã trường chung FPT (chọn phân hiệu Đà Nẵng và chuyên ngành tương ứng).',
        'Sinh viên chưa có chứng chỉ tiếng Anh tương đương IELTS 6.0 học thêm chương trình tiếng Anh dự bị trước khi vào chuyên ngành.',
      ],
      needs: ['Điểm thi THPT 2026 (từ 18,0 điểm) hoặc chứng nhận xếp hạng học bạ SchoolRank'],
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
    checkedAt: CENTRAL_DANANG_CHECKED_AT,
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
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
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
      checkedAt: CENTRAL_DANANG_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

// ---------------------------------------------------------------------------
// 1. DUT — Trường Đại học Bách khoa – Đại học Đà Nẵng (22 ngành)
// ---------------------------------------------------------------------------
const DUT_URL = 'https://tuyensinh.dut.udn.vn/';
const DUT_TUITION_CLC = {
  value: 36_000_000,
  maxValue: 42_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DUT_URL,
  note: 'Chương trình tiên tiến / tài năng / định hướng hợp tác doanh nghiệp đặc thù tại ĐH Bách khoa – ĐH Đà Nẵng (36–42 triệu/năm).',
};
const DUT_COMBO_TECH = ['A00', 'A01', 'X06', 'X26'];
const DUT_COMBO_CHEM = ['A00', 'B00', 'D07'];

const dutRows = [
  ['DUT-2026-001', '7480201', 'Công nghệ thông tin', 'it', DUT_COMBO_TECH, 23.00, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 (chương trình đại trà 7480201): 23,00; năm 2025 (đặc thù hợp tác DN): 25,57.'],
  ['DUT-2026-002', '7480201', 'Khoa học dữ liệu và Trí tuệ nhân tạo (CNTT)', 'it', DUT_COMBO_TECH, 26.38, 2026, 4.5, DUT_TUITION_CLC, 'Mã xét tuyển 7480201B; điểm chuẩn THPT 2026 đạt 26,38 (Kỹ sư tài năng 27,00; năm 2025 đạt 27,20).'],
  ['DUT-2026-003', '7480106', 'Kỹ thuật máy tính', 'it', DUT_COMBO_TECH, 25.25, 2025, 4.5, undefined, 'Điểm chuẩn THPT năm 2025 tại ĐH Bách khoa – ĐH Đà Nẵng: 25,25 điểm.'],
  ['DUT-2026-004', '7520207', 'Kỹ thuật điện tử – viễn thông', 'engineering', ['A00', 'A01', 'X06'], 24.68, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 (đại trà): 24,68 điểm (năm 2025: 24,65 điểm).'],
  ['DUT-2026-005', '7520207', 'Kỹ thuật điện tử – viễn thông (Vi điện tử – Thiết kế vi mạch)', 'engineering', ['A00', 'A01', 'X06'], 26.62, 2026, 4.5, DUT_TUITION_CLC, 'Mã xét tuyển 7520207A; điểm chuẩn THPT 2026 đạt 26,62 điểm (năm 2025 đạt 27,00 điểm).'],
  ['DUT-2026-006', '7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', ['A00', 'A01', 'X06'], 26.40, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 (đại trà): 26,40 điểm; chương trình Kỹ sư tài năng đạt 27,10 điểm (cao nhất trường 2026).'],
  ['DUT-2026-007', '7520201', 'Kỹ thuật điện', 'engineering', ['A00', 'A01'], 23.55, 2025, 4.5, undefined, 'Điểm chuẩn THPT năm 2025 đạt 23,55 điểm.'],
  ['DUT-2026-008', '7520103', 'Kỹ thuật cơ khí', 'engineering', ['A00', 'A01'], 23.96, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 chuyên ngành Cơ khí động lực (7520103A): 23,96 điểm (Cơ khí hàng không: 23,50).'],
  ['DUT-2026-009', '7520114', 'Kỹ thuật cơ điện tử', 'engineering', ['A00', 'A01'], 25.57, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 đạt 25,57 điểm (Kỹ sư tài năng: 25,80; năm 2025: 24,93).'],
  ['DUT-2026-010', '7520130', 'Kỹ thuật ô tô', 'engineering', ['A00', 'A01'], 23.96, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 (đại trà): 23,96 điểm (Kỹ sư tài năng: 24,44; năm 2025: 23,56).'],
  ['DUT-2026-011', '7520115', 'Kỹ thuật nhiệt', 'engineering', ['A00', 'A01'], 22.00, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Kỹ thuật nhiệt: 22,00 điểm (Quản lý năng lượng: 21,00).'],
  ['DUT-2026-012', '7520301', 'Kỹ thuật hóa học', 'engineering', DUT_COMBO_CHEM, 23.05, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Kỹ thuật hóa học đạt 23,05 điểm.'],
  ['DUT-2026-013', '7420201', 'Công nghệ sinh học', 'bio', ['B00', 'A00', 'D07'], 21.50, 2025, 4, undefined, 'Điểm chuẩn THPT 2025: 21,50 điểm (chuyên ngành Công nghệ sinh học Y Dược: 23,48).'],
  ['DUT-2026-014', '7540101', 'Công nghệ thực phẩm', 'bio', DUT_COMBO_CHEM, 22.40, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Công nghệ thực phẩm đạt 22,40 điểm.'],
  ['DUT-2026-015', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01'], 20.35, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 chuyên ngành Xây dựng dân dụng & công nghiệp: 20,35 điểm (Đô thị thông minh: 21,10).'],
  ['DUT-2026-016', '7580205', 'Kỹ thuật xây dựng công trình giao thông', 'engineering', ['A00', 'A01'], 18.85, 2026, 4.5, undefined, 'Điểm chuẩn THPT 2026 đạt 18,85 điểm (năm 2025: 18,00 điểm).'],
  ['DUT-2026-017', '7580101', 'Kiến trúc', 'media', ['V00', 'V01', 'V02'], 19.85, 2026, 5, undefined, 'Ngành Kiến trúc (5 năm) bắt buộc thi Năng khiếu Vẽ mỹ thuật; điểm chuẩn THPT 2026: 19,85 điểm (năm 2025: 22,10).'],
  ['DUT-2026-018', '7580301', 'Kinh tế xây dựng', 'business', ['A00', 'A01', 'D01'], 20.39, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 ngành Kinh tế xây dựng đạt 20,39 điểm.'],
  ['DUT-2026-019', '7510601', 'Quản lý công nghiệp', 'business', ['A00', 'A01', 'D01'], 22.93, 2025, 4, undefined, 'Điểm chuẩn THPT 2025 ngành Quản lý công nghiệp đạt 22,93 điểm.'],
  ['DUT-2026-020', '7520320', 'Kỹ thuật môi trường', 'environment', ['A00', 'B00', 'D07'], 18.10, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Kỹ thuật môi trường đạt 18,10 điểm.'],
  ['DUT-2026-021', '7520122', 'Kỹ thuật tàu thủy', 'engineering', ['A00', 'A01'], 19.30, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Kỹ thuật tàu thủy đạt 19,30 điểm.'],
  ['DUT-2026-022', '7510701', 'Công nghệ dầu khí và khai thác dầu (Kỹ thuật dầu khí)', 'engineering', ['A00', 'A01', 'D07'], 21.35, 2025, 4.5, undefined, 'Điểm chuẩn THPT 2025 ngành Công nghệ dầu khí và khai thác dầu đạt 21,35 điểm.'],
];

const dutMajors = dutRows.map(([id, code, name, field, combinations, value, year, durationYears, tuitionOverride, scoreNote]) =>
  buildMajor({
    id,
    universityId: 'DUT',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        year,
        method: 'thpt',
        value,
        scale: 30,
        note: scoreNote,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 2. DUE — Trường Đại học Kinh tế – Đại học Đà Nẵng (18 ngành)
// ---------------------------------------------------------------------------
const DUE_COMBO_BIZ = ['A00', 'A01', 'D01', 'D07'];
const dueRows = [
  ['DUE-2026-001', '7340120', 'Kinh doanh quốc tế', 'business', DUE_COMBO_BIZ, 25.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340120ST): 25,00; bản PR 25,50; bản GB/EL 26,00 (ĐGNL: 990).'],
  ['DUE-2026-002', '7340115', 'Marketing', 'business', DUE_COMBO_BIZ, 22.25, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340115ST): 22,25; bản PR 23,00; bản GB 25,00 (ĐGNL: 872).'],
  ['DUE-2026-003', '7340122', 'Thương mại điện tử', 'business', DUE_COMBO_BIZ, 23.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340122ST): 23,00; bản GB 25,00 (ĐGNL: 904).'],
  ['DUE-2026-004', '7340101', 'Quản trị kinh doanh', 'business', DUE_COMBO_BIZ, 22.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340101ST): 22,00; bản PR 23,00 (ĐGNL: 861).'],
  ['DUE-2026-005', '7340201', 'Tài chính – Ngân hàng', 'business', DUE_COMBO_BIZ, 20.50, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340201ST): 20,50; bản PR 22,50.'],
  ['DUE-2026-006', '7340205', 'Công nghệ tài chính', 'business', DUE_COMBO_BIZ, 21.50, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340205ST): 21,50; bản PR 22,50.'],
  ['DUE-2026-007', '7340301', 'Kế toán', 'business', DUE_COMBO_BIZ, 20.75, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340301ST): 20,75; bản PR (tích hợp ICAEW) 23,00 (ĐGNL: 803).'],
  ['DUE-2026-008', '7340302', 'Kiểm toán', 'business', DUE_COMBO_BIZ, 21.50, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340302ST): 21,50; bản PR 23,00 (ĐGNL: 835).'],
  ['DUE-2026-009', '7310101', 'Kinh tế', 'business', DUE_COMBO_BIZ, 20.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7310101ST): 20,00 điểm.'],
  ['DUE-2026-010', '7310106', 'Kinh tế quốc tế', 'business', DUE_COMBO_BIZ, 20.00, 2026, 'Điểm chuẩn THPT 2026 khối Kinh tế (Kinh tế quốc tế/Đầu tư/Phát triển): 20,00 điểm.'],
  ['DUE-2026-011', '7340404', 'Quản trị nhân lực', 'business', DUE_COMBO_BIZ, 21.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7340404ST): 21,00; bản PR 23,00 (ĐGNL: 812).'],
  ['DUE-2026-012', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'D01', 'D14', 'D15'], 20.00, 2025, 'Điểm chuẩn THPT 2025 chương trình chuẩn (7810103S): 20,00 điểm.'],
  ['DUE-2026-013', '7810201', 'Quản trị khách sạn', 'tourism', ['A00', 'A01', 'D01', 'D14', 'D15'], 20.00, 2025, 'Điểm chuẩn THPT 2025 chương trình chuẩn (7810201S): 20,00 điểm.'],
  ['DUE-2026-014', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7380101ST): 20,00 điểm (ĐGNL: 765).'],
  ['DUE-2026-015', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, 2026, 'Điểm chuẩn THPT 2026 chương trình chuẩn (7380107ST): 20,00; bản PR 23,00 (ĐGNL: 765).'],
  ['DUE-2026-016', '7340405', 'Hệ thống thông tin quản lý', 'it', DUE_COMBO_BIZ, 20.00, 2025, 'Điểm chuẩn THPT 2025 chương trình chuẩn (7340405S): 20,00 điểm.'],
  ['DUE-2026-017', '7460108', 'Khoa học dữ liệu và Phân tích kinh doanh', 'it', DUE_COMBO_BIZ, 21.00, 2025, 'Điểm chuẩn THPT 2025 mã 7460108S tại ĐH Kinh tế – ĐH Đà Nẵng: 21,00 điểm.'],
  ['DUE-2026-018', '7310107', 'Thống kê kinh tế', 'science', DUE_COMBO_BIZ, 19.25, 2026, 'Điểm chuẩn THPT 2026 ngành Thống kê kinh tế: 19,25 điểm (năm 2025: 20,00 điểm).'],
];

const dueMajors = dueRows.map(([id, code, name, field, combinations, value, year, scoreNote]) =>
  buildMajor({
    id,
    universityId: 'DUE',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        year,
        method: 'thpt',
        value,
        scale: 30,
        note: scoreNote,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 3. UED-DN — Trường Đại học Sư phạm – Đại học Đà Nẵng (21 ngành)
// ---------------------------------------------------------------------------
const UED_URL = 'https://tuyensinh.ued.udn.vn/';
const UED_FREE_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: UED_URL,
  note: PEDAGOGY_FREE_NOTE,
};
const UED_TUITION_IT = {
  value: 19_460_000,
  maxValue: 21_730_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: UED_URL,
  note: 'Khối ngành V (CNTT, Khoa học dữ liệu) tại ĐH Sư phạm – ĐH Đà Nẵng: 19,46 – 21,73 triệu/năm.',
};
const UED_TUITION_BIO = {
  value: 17_980_000,
  maxValue: 20_070_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: UED_URL,
  note: 'Khối ngành IV (Khoa học tự nhiên/Môi trường) tại ĐH Sư phạm – ĐH Đà Nẵng: 17,98 – 20,07 triệu/năm.',
};

const uedRows = [
  // 14 ngành Sư phạm / Giáo dục (miễn 100% HP + 3,63tr/tháng theo NĐ 116)
  ['UED-DN-2026-001', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'C01', 'D01'], true, 26.93, 'combined', 2026, 28.07, 'Điểm chuẩn kết hợp (THPT + học bạ) 2026: 26,93 (cao nhất trường 2026); THPT 2025: 28,07.'],
  ['UED-DN-2026-002', '7140210', 'Sư phạm Tin học', 'education', ['A00', 'A01', 'X06', 'X26'], true, null, null, 2025, 25.99, 'Điểm chuẩn THPT 2025 ngành Sư phạm Tin học: 25,99 điểm.'],
  ['UED-DN-2026-003', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'C01'], true, 26.48, 'combined', 2026, 28.06, 'Điểm chuẩn kết hợp THPT + học bạ 2026: 26,48; THPT 2025: 28,06.'],
  ['UED-DN-2026-004', '7140212', 'Sư phạm Hóa học', 'education', ['A00', 'B00', 'C02', 'D07'], true, 26.47, 'combined', 2026, 27.53, 'Điểm chuẩn kết hợp THPT + học bạ 2026: 26,47; THPT 2025: 27,53.'],
  ['UED-DN-2026-005', '7140213', 'Sư phạm Sinh học', 'education', ['B00', 'B03', 'B08', 'C08'], true, null, null, 2025, 24.87, 'Điểm chuẩn THPT 2025 ngành Sư phạm Sinh học: 24,87 điểm.'],
  ['UED-DN-2026-006', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'C04', 'D01'], true, 26.34, 'combined', 2026, 28.84, 'Điểm chuẩn kết hợp THPT + học bạ 2026: 26,34; THPT 2025: 28,84 (cao nhất trường 2025).'],
  ['UED-DN-2026-007', '7140218', 'Sư phạm Lịch sử', 'education', ['C00', 'C03', 'D14'], true, 26.08, 'combined', 2026, 28.76, 'Điểm chuẩn kết hợp THPT + học bạ 2026: 26,08; THPT 2025: 28,76.'],
  ['UED-DN-2026-008', '7140219', 'Sư phạm Địa lý', 'education', ['C00', 'C04', 'D10', 'D15'], true, null, null, 2025, 28.61, 'Điểm chuẩn THPT 2025 ngành Sư phạm Địa lý: 28,61 điểm.'],
  ['UED-DN-2026-009', '7140247', 'Sư phạm Khoa học tự nhiên', 'education', ['A00', 'B00', 'C02'], true, null, null, 2025, 26.81, 'Điểm chuẩn THPT 2025 ngành Sư phạm Khoa học tự nhiên: 26,81 điểm.'],
  ['UED-DN-2026-010', '7140249', 'Sư phạm Lịch sử – Địa lý', 'education', ['C00', 'C03', 'C04', 'D14'], true, null, null, 2025, 28.20, 'Điểm chuẩn THPT 2025 ngành Sư phạm Lịch sử – Địa lý: 28,20 điểm.'],
  ['UED-DN-2026-011', '7140202', 'Giáo dục Tiểu học', 'education', ['C00', 'C01', 'D01'], true, 25.72, 'combined', 2026, 24.88, 'Điểm chuẩn kết hợp THPT + học bạ 2026: 25,72; THPT 2025: 24,88.'],
  ['UED-DN-2026-012', '7140201', 'Giáo dục Mầm non', 'education', ['M00', 'M01', 'C00', 'D01'], true, null, null, 2025, 25.88, 'Điểm chuẩn THPT kết hợp thi Năng khiếu (M00/M01) năm 2025: 25,88 điểm.'],
  ['UED-DN-2026-013', '7140205', 'Giáo dục Chính trị', 'education', ['C00', 'C03', 'C04', 'D14'], true, null, null, 2025, 28.33, 'Điểm chuẩn THPT 2025 ngành Giáo dục Chính trị: 28,33 điểm.'],
  ['UED-DN-2026-014', '7140221', 'Sư phạm Âm nhạc', 'education', ['N00'], true, null, null, 2025, 22.75, 'Xét kết hợp môn Ngữ văn và thi tuyển các môn Năng khiếu âm nhạc (tổ hợp N00); điểm chuẩn 2025: 22,75.'],
  // 7 ngành ngoài Sư phạm
  ['UED-DN-2026-015', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], false, null, null, 2025, 17.50, 'Điểm chuẩn THPT 2025 ngành Công nghệ thông tin tại UED-DN: 17,50 điểm.', UED_TUITION_IT],
  ['UED-DN-2026-016', '7310401', 'Tâm lý học', 'social', ['B00', 'C00', 'D01', 'D14'], false, null, null, 2025, 22.70, 'Điểm chuẩn THPT 2025 ngành Tâm lý học (định hướng lâm sàng/trường học): 22,70 điểm.'],
  ['UED-DN-2026-017', '7320101', 'Báo chí', 'media', ['C00', 'C03', 'D01', 'D14'], false, 22.42, 'combined', 2026, 27.16, 'Điểm chuẩn kết hợp 2026: 22,42 điểm; điểm chuẩn THPT 2025: 27,16 điểm.'],
  ['UED-DN-2026-018', '7229040', 'Văn hóa học', 'social', ['C00', 'C03', 'D01', 'D14'], false, null, null, 2025, 26.52, 'Điểm chuẩn THPT 2025 ngành Văn hóa học: 26,52 điểm.'],
  ['UED-DN-2026-019', '7310630', 'Việt Nam học', 'social', ['C00', 'C04', 'D01', 'D14'], false, null, null, 2025, 26.87, 'Điểm chuẩn THPT 2025 ngành Việt Nam học (Văn hóa du lịch): 26,87 điểm.'],
  ['UED-DN-2026-020', '7850101', 'Quản lý tài nguyên và môi trường', 'environment', ['A00', 'B00', 'C00', 'D01'], false, null, null, 2025, 20.00, 'Điểm chuẩn THPT 2025 ngành Quản lý tài nguyên và môi trường: 20,00 điểm.', UED_TUITION_BIO],
  ['UED-DN-2026-021', '7760101', 'Công tác xã hội', 'social', ['C00', 'C03', 'D01', 'D14'], false, null, null, 2025, 21.35, 'Điểm chuẩn THPT 2025 ngành Công tác xã hội: 21,35 điểm.'],
];

const uedMajors = uedRows.map(([id, code, name, field, combinations, isFree, val2026, method2026, refYear, val2025, note, tuitionOverride]) => {
  const scores = [];
  if (val2026 !== null) {
    scores.push({
      year: 2026,
      method: method2026,
      value: val2026,
      scale: 30,
      methodLabel: 'THPT + Học bạ · thang 30',
      note,
    });
  }
  scores.push({
    year: 2025,
    method: 'thpt',
    value: val2025,
    scale: 30,
    note: `Điểm chuẩn THPT năm 2025 tại ĐH Sư phạm – ĐH Đà Nẵng (DDS): ${val2025.toFixed(2).replace('.', ',')} điểm.`,
  });
  return buildMajor({
    id,
    universityId: 'UED-DN',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isFree ? UED_FREE_TUITION : tuitionOverride,
    extraNote: isFree ? PEDAGOGY_FREE_NOTE : undefined,
    scores,
  });
});

// ---------------------------------------------------------------------------
// 4. UFL-DN — Trường Đại học Ngoại ngữ – Đại học Đà Nẵng (13 ngành)
// ---------------------------------------------------------------------------
const UFL_URL = 'https://ufl.udn.vn/';
const UFL_FREE_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: UFL_URL,
  note: PEDAGOGY_FREE_NOTE,
};

const uflRows = [
  // 4 ngành Sư phạm ngoại ngữ (miễn 100% HP + 3,63tr/tháng NĐ 116)
  ['UFL-DN-2026-001', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D09', 'D10', 'D14', 'D15'], true, 27.10, 2026, 'Điểm chuẩn THPT 2026 và 2025 ngành Sư phạm Tiếng Anh đạt 27,10 điểm.'],
  ['UFL-DN-2026-002', '7140234', 'Sư phạm Tiếng Trung Quốc', 'education', ['D01', 'D04', 'D09', 'D10', 'D14', 'D15'], true, 27.25, 2026, 'Điểm chuẩn THPT 2026 và 2025 ngành Sư phạm Tiếng Trung Quốc đạt 27,25 điểm.'],
  ['UFL-DN-2026-003', '7140237', 'Sư phạm Tiếng Hàn Quốc', 'education', ['D01', 'DD2', 'D09', 'D10', 'D14'], true, 23.24, 2026, 'Điểm chuẩn THPT 2026 ngành Sư phạm Tiếng Hàn Quốc đạt 23,24 điểm.'],
  ['UFL-DN-2026-004', '7140233', 'Sư phạm Tiếng Pháp', 'education', ['D01', 'D03', 'D09', 'D10'], true, 22.37, 2026, 'Điểm chuẩn THPT 2026 ngành Sư phạm Tiếng Pháp đạt 22,37 điểm (năm 2025: 21,45).'],
  // 9 ngành Ngôn ngữ & Quốc tế học
  ['UFL-DN-2026-005', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D09', 'D10', 'D14'], false, 20.35, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Anh đạt 20,35 điểm.'],
  ['UFL-DN-2026-006', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D14', 'D15'], false, 23.65, 2026, 'Điểm chuẩn THPT 2026 và 2025 ngành Ngôn ngữ Trung Quốc đạt 23,65 điểm.'],
  ['UFL-DN-2026-007', '7220209', 'Ngôn ngữ Nhật', 'language', ['D01', 'D06', 'D09', 'D10'], false, 20.35, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Nhật đạt 20,35 điểm.'],
  ['UFL-DN-2026-008', '7220210', 'Ngôn ngữ Hàn Quốc', 'language', ['D01', 'DD2', 'D09', 'D10'], false, 21.65, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Hàn Quốc đạt 21,65 điểm.'],
  ['UFL-DN-2026-009', '7220203', 'Ngôn ngữ Pháp', 'language', ['D01', 'D03', 'D09', 'D10'], false, 18.30, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Pháp đạt 18,30 điểm.'],
  ['UFL-DN-2026-010', '7220202', 'Ngôn ngữ Nga', 'language', ['D01', 'D02', 'D09', 'D10'], false, 17.25, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Nga đạt 17,25 điểm.'],
  ['UFL-DN-2026-011', '7220214', 'Ngôn ngữ Thái Lan', 'language', ['D01', 'D09', 'D14', 'D15'], false, 19.30, 2025, 'Điểm chuẩn THPT 2025 ngành Ngôn ngữ Thái Lan đạt 19,30 điểm.'],
  ['UFL-DN-2026-012', '7310608', 'Đông phương học', 'language', ['D01', 'D06', 'D14', 'D15'], false, 18.25, 2025, 'Điểm chuẩn THPT 2025 ngành Đông phương học đạt 18,25 điểm.'],
  ['UFL-DN-2026-013', '7310601', 'Quốc tế học', 'language', ['D01', 'D09', 'D14', 'D15'], false, 18.75, 2025, 'Điểm chuẩn THPT 2025 ngành Quốc tế học đạt 18,75 điểm.'],
];

const uflMajors = uflRows.map(([id, code, name, field, combinations, isFree, value, year, note]) =>
  buildMajor({
    id,
    universityId: 'UFL-DN',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isFree ? UFL_FREE_TUITION : undefined,
    extraNote: isFree ? PEDAGOGY_FREE_NOTE : undefined,
    scores: [
      {
        year,
        method: 'thpt',
        value,
        scale: 30,
        note,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 5. UTE-DN — Trường Đại học Sư phạm Kỹ thuật – Đại học Đà Nẵng (13 ngành)
// ---------------------------------------------------------------------------
const UTE_URL = 'https://tuyensinh.ute.udn.vn/';
const UTE_FREE_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: UTE_URL,
  note: PEDAGOGY_FREE_NOTE,
};

const uteRows = [
  ['UTE-DN-2026-001', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06', 'X26'], false, 19.25, 20.75, 'Kết hợp THPT + học bạ 2026: 19,25; điểm chuẩn THPT 2025: 20,75.'],
  ['UTE-DN-2026-002', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'D01'], false, 23.27, 22.01, 'Kết hợp THPT + học bạ 2026 (chuyên ngành Ô tô điện): 23,27; THPT 2025: 22,01 (Ô tô điện: 22,35).'],
  ['UTE-DN-2026-003', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', ['A00', 'A01', 'D01'], false, 22.11, 21.10, 'Kết hợp THPT + học bạ 2026: 22,11; điểm chuẩn THPT 2025: 21,10.'],
  ['UTE-DN-2026-004', '7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', ['A00', 'A01', 'D01'], false, 22.78, 21.31, 'Kết hợp THPT + học bạ 2026: 22,78; điểm chuẩn THPT 2025: 21,31.'],
  ['UTE-DN-2026-005', '7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', ['A00', 'A01', 'D01'], false, 22.55, 21.27, 'Kết hợp THPT + học bạ 2026: 22,55–22,59; điểm chuẩn THPT 2025: 21,07–21,27.'],
  ['UTE-DN-2026-006', '7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', ['A00', 'A01', 'D01'], false, 23.91, 22.58, 'Cao nhất trường cả 2 năm: kết hợp 2026 đạt 23,91; THPT 2025 đạt 22,58.'],
  ['UTE-DN-2026-007', '7510302', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', ['A00', 'A01', 'D01', 'X06'], false, 22.75, 21.85, 'Chuyên ngành Thiết kế vi mạch bán dẫn: kết hợp 2026 đạt 22,75; THPT 2025 đạt 21,85.'],
  ['UTE-DN-2026-008', '7510206', 'Công nghệ kỹ thuật nhiệt', 'engineering', ['A00', 'A01', 'D01'], false, null, 20.20, 'Điểm chuẩn THPT 2025 ngành Công nghệ kỹ thuật nhiệt: 20,20 điểm.'],
  ['UTE-DN-2026-009', '7510103', 'Công nghệ kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'D01'], false, 20.06, 17.91, 'Kết hợp THPT + học bạ 2026: 20,06; điểm chuẩn THPT 2025: 17,91.'],
  ['UTE-DN-2026-010', '7510104', 'Công nghệ kỹ thuật giao thông', 'engineering', ['A00', 'A01', 'D01'], false, 19.78, 17.89, 'Kết hợp THPT + học bạ 2026: 19,78; điểm chuẩn THPT 2025: 17,89.'],
  ['UTE-DN-2026-011', '7540102', 'Kỹ thuật thực phẩm (Công nghệ thực phẩm)', 'bio', ['A00', 'A01', 'B00', 'C02', 'D01', 'D07'], false, null, 18.53, 'Điểm chuẩn THPT 2025 ngành Kỹ thuật thực phẩm: 18,53 (Kỹ thuật sinh học thực phẩm: 17,00).'],
  ['UTE-DN-2026-012', '7510406', 'Công nghệ kỹ thuật môi trường', 'environment', ['A00', 'A01', 'B00', 'C02', 'D01', 'D07'], false, null, 17.07, 'Điểm chuẩn THPT 2025 ngành Công nghệ kỹ thuật môi trường: 17,07 điểm.'],
  ['UTE-DN-2026-013', '7140214', 'Sư phạm Kỹ thuật công nghiệp', 'education', ['A00', 'A01', 'C01', 'X06', 'X10', 'X26'], true, 22.68, 21.44, 'Sư phạm Kỹ thuật công nghiệp (định hướng CNTT): kết hợp 2026 đạt 22,68; THPT 2025 đạt 21,44; miễn 100% HP theo NĐ 116.'],
];

const uteMajors = uteRows.map(([id, code, name, field, combinations, isFree, val2026, val2025, note]) => {
  const scores = [];
  if (val2026 !== null) {
    scores.push({
      year: 2026,
      method: 'combined',
      value: val2026,
      scale: 30,
      methodLabel: 'THPT + Học bạ · thang 30',
      note,
    });
  }
  scores.push({
    year: 2025,
    method: 'thpt',
    value: val2025,
    scale: 30,
    note: `Điểm chuẩn THPT năm 2025 tại ĐH Sư phạm Kỹ thuật – ĐH Đà Nẵng (DSK): ${val2025.toFixed(2).replace('.', ',')} điểm.`,
  });
  return buildMajor({
    id,
    universityId: 'UTE-DN',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isFree ? UTE_FREE_TUITION : undefined,
    extraNote: isFree ? PEDAGOGY_FREE_NOTE : undefined,
    scores,
  });
});

// ---------------------------------------------------------------------------
// 6. VKU — Trường ĐH CNTT và Truyền thông Việt – Hàn – ĐH Đà Nẵng (10 ngành)
// ---------------------------------------------------------------------------
const VKU_URL = 'https://tuyensinh.vku.udn.vn/';
const VKU_TUITION_TECH = {
  value: 20_900_000,
  maxValue: 22_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VKU_URL,
  note: 'Học phí khối Kỹ thuật – CNTT – Vi mạch tại VKU khoảng 20,9 – 22 triệu/năm.',
};
const VKU_TUITION_MEDIA = {
  value: 19_100_000,
  maxValue: 21_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VKU_URL,
  note: 'Học phí khối Công nghệ truyền thông tại VKU khoảng 19,1 – 21 triệu/năm.',
};
const VKU_TUITION_BIZ = {
  value: 17_900_000,
  maxValue: 21_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: VKU_URL,
  note: 'Học phí khối Kinh tế số / Quản trị / Fintech / Logistics tại VKU khoảng 17,9 – 21 triệu/năm.',
};

const vkuRows = [
  ['VKU-2026-001', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01'], 4.5, VKU_TUITION_TECH, 21.0, 20.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 21,00; THPT 2025 (Kỹ sư): 20,00 (Cử nhân: 18,50).'],
  ['VKU-2026-002', '7480107', 'Trí tuệ nhân tạo', 'it', ['A00', 'A01', 'D01'], 4.5, VKU_TUITION_TECH, 21.0, 21.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 21,00; THPT 2025 (Kỹ sư AI & Phân tích dữ liệu): 21,00.'],
  ['VKU-2026-003', '7480202', 'An toàn thông tin', 'it', ['A00', 'A01', 'D01'], 4.5, VKU_TUITION_TECH, 20.5, 19.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 20,50; THPT 2025 (Kỹ sư): 19,00.'],
  ['VKU-2026-004', '7480108', 'Công nghệ kỹ thuật máy tính', 'engineering', ['A00', 'A01', 'D01'], 4.5, VKU_TUITION_TECH, 21.5, 20.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026 (Kỹ sư phần mềm ô tô/máy tính): 21,50; THPT 2025 (Kỹ sư): 20,00 (Cử nhân: 18,00).'],
  ['VKU-2026-005', '7480108', 'Công nghệ kỹ thuật máy tính (Thiết kế vi mạch bán dẫn)', 'engineering', ['A00', 'A01', 'D01'], 4.5, VKU_TUITION_TECH, 24.0, 24.00, 'Mũi nhọn Vi mạch bán dẫn tại VKU: Thiết kế vi mạch 24,00 (MPT 407 2026 & THPT 2025); Đóng gói & kiểm thử vi mạch đạt 24,50 (MPT 407 2026).'],
  ['VKU-2026-006', '7320104', 'Công nghệ truyền thông (Truyền thông đa phương tiện)', 'media', ['A00', 'A01', 'D01'], 4, VKU_TUITION_MEDIA, 21.5, 21.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 21,50; THPT 2025: 21,00.'],
  ['VKU-2026-007', '7210403', 'Thiết kế mỹ thuật số', 'media', ['A00', 'A01', 'D01'], 4, VKU_TUITION_MEDIA, 21.5, 21.00, 'Chuyên ngành Thiết kế Mỹ thuật số tại VKU xét tổ hợp văn hóa (không thi Vẽ); MPT 407 2026: 21,50; THPT 2025: 21,00.'],
  ['VKU-2026-008', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01'], 4, VKU_TUITION_BIZ, 21.0, 22.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 21,00; THPT 2025: 22,00.'],
  ['VKU-2026-009', '7340205', 'Công nghệ tài chính', 'business', ['A00', 'A01', 'D01'], 4, VKU_TUITION_BIZ, 20.5, 21.00, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 20,00–20,50; THPT 2025 ngành Fintech: 21,00.'],
  ['VKU-2026-010', '7510605', 'Logistics và quản lý chuỗi cung ứng số', 'business', ['A00', 'A01', 'D01'], 4, VKU_TUITION_BIZ, 22.5, 23.50, 'Điểm chuẩn kết hợp MPT 407 năm 2026: 22,50; THPT 2025 chuyên ngành Quản trị Logistics & chuỗi cung ứng số: 23,50.'],
];

const vkuMajors = vkuRows.map(([id, code, name, field, combinations, durationYears, tuitionOverride, val2026, val2025, note]) =>
  buildMajor({
    id,
    universityId: 'VKU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        year: 2026,
        method: 'combined',
        value: val2026,
        scale: 30,
        methodLabel: 'Xét kết hợp (MPT 407) · thang 30',
        note,
      },
      {
        year: 2025,
        method: 'thpt',
        value: val2025,
        scale: 30,
        note: `Điểm chuẩn THPT năm 2025 tại VKU: ${val2025.toFixed(2).replace('.', ',')} điểm.`,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 7. SMP-DN — Trường Y Dược – Đại học Đà Nẵng (5 ngành)
// ---------------------------------------------------------------------------
const SMP_URL = 'https://smp.udn.vn/';
const SMP_TUITION_ALLIED = {
  value: 20_900_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: SMP_URL,
  note: 'Học phí năm học 2025–2026 tại Trường Y Dược – ĐH Đà Nẵng cho nhóm Điều dưỡng và Kỹ thuật xét nghiệm y học: 20,9 triệu đồng/năm.',
};

const smpRows = [
  ['SMP-DN-2026-001', '7720101', 'Y khoa', 'health', ['B00', 'B08'], 6, 24.24, 23.00, undefined, 'Điểm chuẩn THPT 2026 đạt 24,24 điểm (năm 2025: 23,00 điểm).'],
  ['SMP-DN-2026-002', '7720501', 'Răng – Hàm – Mặt', 'health', ['B00', 'B08'], 6, 24.44, 23.23, undefined, 'Điểm chuẩn THPT 2026 đạt 24,44 điểm (cao nhất trường, năm 2025: 23,23 điểm).'],
  ['SMP-DN-2026-003', '7720201', 'Dược học', 'health', ['A00', 'B00', 'B08', 'D07'], 5, 21.00, 19.50, undefined, 'Điểm chuẩn THPT 2026 đạt 21,00 điểm (năm 2025: 19,50 điểm).'],
  ['SMP-DN-2026-004', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'B08', 'D07'], 4, 23.79, 18.80, SMP_TUITION_ALLIED, 'Điểm chuẩn THPT 2026 đạt 23,79 điểm (năm 2025: 18,80 điểm).'],
  ['SMP-DN-2026-005', '7720601', 'Kỹ thuật xét nghiệm y học', 'health', ['A00', 'B00', 'B08', 'D07'], 4, 23.96, 19.85, SMP_TUITION_ALLIED, 'Điểm chuẩn THPT 2026 đạt 23,96 điểm (năm 2025: 19,85 điểm).'],
];

const smpMajors = smpRows.map(([id, code, name, field, combinations, durationYears, val2026, val2025, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'SMP-DN',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: val2026,
        scale: 30,
        note,
      },
      {
        year: 2025,
        method: 'thpt',
        value: val2025,
        scale: 30,
        note: `Điểm chuẩn THPT năm 2025 tại Trường Y Dược – ĐH Đà Nẵng (DDY): ${val2025.toFixed(2).replace('.', ',')} điểm.`,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 8. DTU — Đại học Duy Tân (20 ngành)
// ---------------------------------------------------------------------------
const DTU_URL = 'https://tuyensinh.duytan.edu.vn/';
const DTU_TUITION_TECH = {
  value: 27_000_000,
  maxValue: 34_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Học phí khối CNTT, Kỹ thuật và Thiết kế đồ họa tại ĐH Duy Tân khoảng 27 – 34 triệu/năm (tính theo tín chỉ).',
};
const DTU_TUITION_BIZ = {
  value: 16_000_000,
  maxValue: 30_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Học phí khối Kinh tế, Du lịch, Ngôn ngữ và Luật tại ĐH Duy Tân khoảng 16 – 30 triệu/năm (chương trình quốc tế CMU/PSU cao hơn).',
};
const DTU_TUITION_ARCH = {
  value: 15_000_000,
  maxValue: 18_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Ngành Kiến trúc được ĐH Duy Tân áp dụng chính sách ưu đãi giảm 30% học phí (~15–18 triệu/năm).',
};
const DTU_TUITION_MED = {
  value: 88_000_000,
  maxValue: 99_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Học phí khối Y khoa và Răng – Hàm – Mặt tại ĐH Duy Tân khoảng 88 – 99 triệu/năm.',
};
const DTU_TUITION_PHARM = {
  value: 38_000_000,
  maxValue: 48_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Học phí ngành Dược học tại ĐH Duy Tân khoảng 38 – 48 triệu/năm.',
};
const DTU_TUITION_NURSING = {
  value: 28_000_000,
  maxValue: 34_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DTU_URL,
  note: 'Học phí ngành Điều dưỡng tại ĐH Duy Tân khoảng 28 – 34 triệu/năm.',
};

const DTU_COMBO_TECH = ['A00', 'A01', 'C01', 'D01'];
const DTU_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01'];

const dtuRows = [
  ['DTU-2026-001', '7480201', 'Công nghệ thông tin', 'it', DTU_COMBO_TECH, 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00; ĐGNL: 600).'],
  ['DTU-2026-002', '7480103', 'Kỹ thuật phần mềm', 'it', DTU_COMBO_TECH, 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (gồm các định hướng chuẩn CMU/ABET).'],
  ['DTU-2026-003', '7480202', 'An toàn thông tin', 'it', DTU_COMBO_TECH, 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-004', '7480101', 'Khoa học máy tính', 'it', DTU_COMBO_TECH, 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-005', '7480107', 'Trí tuệ nhân tạo', 'it', DTU_COMBO_TECH, 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-006', '7520201', 'Kỹ thuật điện – điện tử', 'engineering', ['A00', 'A01', 'C01', 'D01'], 4.5, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-007', '7580101', 'Kiến trúc', 'media', ['V00', 'V01', 'V02'], 5, DTU_TUITION_ARCH, 20.0, 'Điểm chuẩn THPT kết hợp môn Vẽ (Vẽ ×2 theo đề án DTU): 20,00 điểm (học bạ: 22,00).'],
  ['DTU-2026-008', '7210403', 'Thiết kế đồ họa', 'media', ['H00', 'H01', 'V00', 'D01'], 4, DTU_TUITION_TECH, 15.0, 'Điểm chuẩn THPT 2026: 15,00 điểm (xét kết hợp văn hóa hoặc môn Vẽ năng khiếu).'],
  ['DTU-2026-009', '7340101', 'Quản trị kinh doanh', 'business', DTU_COMBO_BIZ, 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-010', '7340115', 'Marketing', 'business', DTU_COMBO_BIZ, 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-011', '7340122', 'Thương mại điện tử', 'business', DTU_COMBO_BIZ, 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-012', '7340301', 'Kế toán', 'business', DTU_COMBO_BIZ, 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-013', '7340201', 'Tài chính – Ngân hàng', 'business', DTU_COMBO_BIZ, 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-014', '7810201', 'Quản trị khách sạn', 'tourism', ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'], 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-015', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'], 4, DTU_TUITION_BIZ, 15.0, 'Điểm chuẩn THPT 2026 và 2025: 15,00 điểm (học bạ: 18,00).'],
  ['DTU-2026-016', '7720101', 'Y khoa', 'health', ['B00', 'A00', 'B08', 'D07'], 6, DTU_TUITION_MED, 22.0, 'Điểm chuẩn THPT 2026: 22,00 điểm (năm 2025: 20,50; học bạ: 24,00 kèm học lực lớp 12 Giỏi).'],
  ['DTU-2026-017', '7720501', 'Răng – Hàm – Mặt', 'health', ['B00', 'A00', 'B08', 'D07'], 6, DTU_TUITION_MED, 22.0, 'Điểm chuẩn THPT 2026: 22,00 điểm (năm 2025: 20,50; học bạ: 24,00 kèm học lực lớp 12 Giỏi).'],
  ['DTU-2026-018', '7720201', 'Dược học', 'health', ['A00', 'B00', 'D07', 'B08'], 5, DTU_TUITION_PHARM, 20.0, 'Điểm chuẩn THPT 2026: 20,00 điểm (năm 2025: 19,00; học bạ: 24,00 kèm học lực lớp 12 Giỏi).'],
  ['DTU-2026-019', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'B08', 'D07'], 4, DTU_TUITION_NURSING, 18.0, 'Điểm chuẩn THPT 2026: 18,00 điểm (năm 2025: 17,00; học bạ: 19,50 kèm học lực lớp 12 Khá).'],
  ['DTU-2026-020', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 4, DTU_TUITION_BIZ, 20.0, 'Điểm chuẩn THPT 2026 ngành Luật kinh tế tại ĐH Duy Tân: 20,00 điểm (đạt ngưỡng khối Pháp luật).'],
];

const dtuMajors = dtuRows.map(([id, code, name, field, combinations, durationYears, tuitionOverride, value, note]) =>
  buildMajor({
    id,
    universityId: 'DTU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value,
        scale: 30,
        note,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 9. DAU — Trường Đại học Kiến trúc Đà Nẵng (12 ngành)
// ---------------------------------------------------------------------------
const DAU_URL = 'https://tuyensinh.dau.edu.vn/';
const DAU_TUITION_ARCH = {
  value: 35_000_000,
  maxValue: 38_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DAU_URL,
  note: 'Đơn giá 1.103.000 đ/tín chỉ (khối Kiến trúc, Thiết kế nội thất, Thiết kế đồ họa, Quy hoạch), ước tính 35 – 38 triệu/năm (32–34 TC/năm).',
};
const DAU_TUITION_ENG = {
  value: 31_000_000,
  maxValue: 34_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DAU_URL,
  note: 'Đơn giá 998.000 đ/tín chỉ (Kỹ thuật xây dựng, Quản lý xây dựng), ước tính 31 – 34 triệu/năm.',
};
const DAU_TUITION_IT = {
  value: 32_000_000,
  maxValue: 36_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DAU_URL,
  note: 'Đơn giá 1.050.000 đ/tín chỉ (Công nghệ thông tin, Logistics), ước tính 32 – 36 triệu/năm.',
};
const DAU_TUITION_TOUR = {
  value: 30_000_000,
  maxValue: 34_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DAU_URL,
  note: 'Đơn giá 1.000.000 đ/tín chỉ (Quản trị dịch vụ du lịch và lữ hành), ước tính 30 – 34 triệu/năm.',
};
const DAU_TUITION_BIZ = {
  value: 26_000_000,
  maxValue: 30_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: DAU_URL,
  note: 'Đơn giá 893.000 đ/tín chỉ (Quản trị kinh doanh, Ngôn ngữ Anh, Ngôn ngữ Trung Quốc), ước tính 26 – 30 triệu/năm.',
};

const dauRows = [
  ['DAU-2026-001', '7580101', 'Kiến trúc', 'media', ['V00', 'V01', 'V02', 'A00', 'D01'], 5, DAU_TUITION_ARCH, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00–19,50); xét tổ hợp văn hóa hoặc kết hợp Năng khiếu Vẽ.'],
  ['DAU-2026-002', '7580105', 'Quy hoạch vùng và đô thị', 'engineering', ['V00', 'V01', 'V02', 'A00', 'D01'], 5, DAU_TUITION_ARCH, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00–19,50).'],
  ['DAU-2026-003', '7580108', 'Thiết kế nội thất', 'media', ['H00', 'H01', 'V00', 'A00', 'D01'], 5, DAU_TUITION_ARCH, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (học bạ: 19,00–19,50); chương trình 5 năm (162 tín chỉ).'],
  ['DAU-2026-004', '7210403', 'Thiết kế đồ họa', 'media', ['H00', 'H01', 'V00', 'A01', 'D01'], 4.5, DAU_TUITION_ARCH, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 18,00; học bạ: 19,50–20,00).'],
  ['DAU-2026-005', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'D01'], 4.5, DAU_TUITION_ENG, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00).'],
  ['DAU-2026-006', '7580302', 'Quản lý xây dựng', 'engineering', ['A00', 'A01', 'B00', 'D01'], 4.5, DAU_TUITION_ENG, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00).'],
  ['DAU-2026-007', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01'], 4, DAU_TUITION_IT, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00).'],
  ['DAU-2026-008', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01'], 4, DAU_TUITION_BIZ, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00).'],
  ['DAU-2026-009', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A00', 'A01', 'D01'], 4, DAU_TUITION_IT, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (năm 2025: 16,00; học bạ: 19,00).'],
  ['DAU-2026-010', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'D01', 'X01', 'X25'], 4, DAU_TUITION_TOUR, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (học bạ: 19,00).'],
  ['DAU-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15', 'X26'], 4, DAU_TUITION_BIZ, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm (học bạ: 19,50).'],
  ['DAU-2026-012', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D14', 'D15'], 4, DAU_TUITION_BIZ, 16.5, 'Điểm chuẩn THPT 2026: 16,50 điểm; chương trình 4 năm (134 tín chỉ).'],
];

const dauMajors = dauRows.map(([id, code, name, field, combinations, durationYears, tuitionOverride, value, note]) =>
  buildMajor({
    id,
    universityId: 'DAU',
    code,
    name,
    field,
    combinations,
    durationYears,
    tuitionOverride,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value,
        scale: 30,
        note,
      },
    ],
  }),
);

// ---------------------------------------------------------------------------
// 10. FPT-DN — Trường Đại học FPT – Phân hiệu Đà Nẵng (12 ngành)
// ---------------------------------------------------------------------------
const FPT_URL = 'https://daihoc.fpt.edu.vn/';
const FPT_TUITION_LANG = {
  value: 46_440_000,
  maxValue: 52_620_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: FPT_URL,
  note: 'Ưu đãi học phí khu vực miền Trung tại Phân hiệu ĐH FPT Đà Nẵng (khối Ngôn ngữ & Quản trị khách sạn): 15,48 – 17,54 triệu/học kỳ × 3 kỳ/năm.',
};
const FPT_COMBO_TECH = ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'];
const FPT_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01', 'D07'];
const FPT_COMBO_MEDIA = ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'];

const fptRows = [
  ['FPT-DN-2026-001', '7480103', 'Kỹ thuật phần mềm', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm Công nghệ thông tin (mã Bộ GD&ĐT 7480201); điểm chuẩn THPT 2026: 18,00 điểm (môn Toán + 2 môn).'],
  ['FPT-DN-2026-002', '7480107', 'Trí tuệ nhân tạo', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm Công nghệ thông tin (7480201) hoặc Khoa học máy tính (7480101); điểm chuẩn THPT 2026: 18,00 (hệ tài năng KHMT: 21,00).'],
  ['FPT-DN-2026-003', '7480202', 'An toàn thông tin', 'it', FPT_COMBO_TECH, undefined, 'Chuyên ngành thuộc nhóm Công nghệ thông tin (7480201); điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-004', '7520207', 'Thiết kế vi mạch bán dẫn', 'engineering', FPT_COMBO_TECH, undefined, 'Chuyên ngành Thiết kế Vi mạch bán dẫn thuộc nhóm CNTT (7480201) tại ĐH FPT; điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-005', '7210403', 'Thiết kế mỹ thuật số', 'media', FPT_COMBO_TECH, undefined, 'Chuyên ngành Thiết kế mỹ thuật số thuộc nhóm CNTT (7480201), xét tổ hợp văn hóa (không thi Vẽ); điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-006', '7320104', 'Truyền thông đa phương tiện', 'media', FPT_COMBO_MEDIA, undefined, 'Chuyên ngành thuộc nhóm Công nghệ truyền thông (7320101); điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-007', '7340115', 'Digital Marketing', 'business', FPT_COMBO_BIZ, undefined, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-008', '7340120', 'Kinh doanh quốc tế', 'business', FPT_COMBO_BIZ, undefined, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-009', '7810201', 'Quản trị khách sạn', 'tourism', FPT_COMBO_BIZ, FPT_TUITION_LANG, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh (7340101); điểm chuẩn THPT 2026: 18,00 điểm; áp dụng khung học phí ưu đãi nhóm Du lịch/Ngôn ngữ.'],
  ['FPT-DN-2026-010', '7220201', 'Ngôn ngữ Anh', 'language', FPT_COMBO_MEDIA, FPT_TUITION_LANG, 'Mã ngành độc lập 7220201 tại ĐH FPT Đà Nẵng; điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-011', '7220209', 'Ngôn ngữ Nhật', 'language', ['A00', 'A01', 'C00', 'D01', 'D06', 'D14'], FPT_TUITION_LANG, 'Chương trình Song ngữ Nhật – Anh tại ĐH FPT Đà Nẵng; điểm chuẩn THPT 2026: 18,00 điểm.'],
  ['FPT-DN-2026-012', '7220210', 'Ngôn ngữ Hàn Quốc', 'language', FPT_COMBO_MEDIA, FPT_TUITION_LANG, 'Chương trình Song ngữ Hàn – Anh tại ĐH FPT Đà Nẵng; điểm chuẩn THPT 2026: 18,00 điểm.'],
];

const fptMajors = fptRows.map(([id, code, name, field, combinations, tuitionOverride, note]) =>
  buildMajor({
    id,
    universityId: 'FPT-DN',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    extraNote: note,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: 18.0,
        scale: 30,
        note,
      },
    ],
  }),
);

export const centralDanangMajors = [
  ...dutMajors,
  ...dueMajors,
  ...uedMajors,
  ...uflMajors,
  ...uteMajors,
  ...vkuMajors,
  ...smpMajors,
  ...dtuMajors,
  ...dauMajors,
  ...fptMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm ngay khi nạp module
for (const [uid, loc] of Object.entries(centralDanangLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
