// Dữ liệu mở rộng 2026 cho 14 trường đại học / học viện công lập tại Hà Nội:
// - 3 đơn vị còn lại của ĐHQG Hà Nội (hoàn thiện 11/11 đơn vị ĐHQG-HN):
//   IS-VNU (14), VJU (9), SIS-VNU (10).
// - 11 trường / học viện chuyên ngành trọng điểm tại Hà Nội:
//   VNUF (25), KMA (3), VATM (3), HUNRE (19), ULSA (14), APD (13),
//   VCA (1), HVKS (2), HNMU (19), VWA (12), VYA (9).
// Tổng cộng: 153 ngành / chương trình đào tạo chính quy.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';
import {
  APTITUDE_COMBINATIONS,
  EXTENDED_ACADEMIC_COMBINATIONS,
} from '../shared/aptitude-exams.mjs';

export const NW_NORTH_VNU_SPEC_CHECKED_AT = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'hanoi-caugiay',
  'hanoi-dongda',
  'hanoi-hadong',
  'hanoi-bachkhoa',
  'hanoi-longbien',
  'hanoi-hoalac',
]);

const VALID_COMBINATIONS = new Set([
  ...Object.keys(knownCombinations),
  ...Object.keys(EXTENDED_ACADEMIC_COMBINATIONS),
  ...Object.keys(APTITUDE_COMBINATIONS),
]);

const makeSource = (url, title, kind = 'official') => ({
  url,
  title,
  kind,
  checkedAt: NW_NORTH_VNU_SPEC_CHECKED_AT,
});

export const nwNorthVnuSpecUniversities = [
  {
    id: 'IS-VNU',
    name: 'Trường Quốc tế – ĐHQG Hà Nội',
    code: 'QHQ',
    province: 'Hà Nội',
    website: 'https://vnuis.edu.vn/',
    description:
      'Đơn vị thành viên ĐHQG Hà Nội đào tạo đại học bằng tiếng Anh và liên kết đồng cấp bằng quốc tế về kinh doanh, công nghệ thông tin, dữ liệu và kỹ thuật.',
    coverage:
      '14 ngành chính quy năm 2026 (mã QHQ01–QHQ14); điểm chuẩn THPT thang 30, bao gồm các chương trình do ĐHQGHN cấp bằng và chương trình song bằng quốc tế.',
    source: makeSource(
      'https://vnuis.edu.vn/',
      'Trường Quốc tế – ĐHQG Hà Nội — Cổng thông tin tuyển sinh đại học chính quy 2026 (QHQ)',
    ),
    system: 'ĐHQG Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VJU',
    name: 'Trường Đại học Việt Nhật – ĐHQG Hà Nội',
    code: 'VJU',
    province: 'Hà Nội',
    website: 'https://vju.ac.vn/',
    description:
      'Trường đại học thành viên ĐHQG Hà Nội hợp tác với Nhật Bản đào tạo Nhật Bản học, kỹ thuật máy tính, chip bán dẫn, cơ điện tử, nông nghiệp thông minh và xây dựng.',
    coverage:
      '9 ngành đại học chính quy (VJU1–VJU9) với điểm chuẩn THPT 2025 và 2026 trên thang 30 cùng khung học phí chuẩn Nhật Bản.',
    source: makeSource(
      'https://vju.ac.vn/',
      'Trường Đại học Việt Nhật – ĐHQG Hà Nội — Thông tin tuyển sinh đại học chính quy 2026',
    ),
    system: 'ĐHQG Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'SIS-VNU',
    name: 'Trường Khoa học Liên ngành và Nghệ thuật – ĐHQG Hà Nội',
    code: 'QHK',
    province: 'Hà Nội',
    website: 'https://sis.vnu.edu.vn/',
    description:
      'Trường thành viên ĐHQG Hà Nội đào tạo liên ngành về quản trị thương hiệu, công nghiệp văn hóa – sáng tạo, đô thị thông minh, thiết kế, kiến trúc và nghệ thuật thị giác.',
    coverage:
      '10 ngành/chương trình trọng điểm năm 2026 tại Hà Nội (QHK); tách rõ nhóm xét điểm THPT/HSA và nhóm xét kết hợp năng khiếu (H00/H02, V00/V01/V02/V10).',
    source: makeSource(
      'https://sis.vnu.edu.vn/',
      'Trường Khoa học Liên ngành và Nghệ thuật – ĐHQG Hà Nội — Tuyển sinh đại học 2026 (QHK)',
    ),
    system: 'ĐHQG Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VNUF',
    name: 'Trường Đại học Lâm nghiệp',
    code: 'LNH',
    province: 'Hà Nội',
    website: 'https://vnuf.edu.vn/',
    description:
      'Trường đại học công lập đầu ngành về lâm nghiệp, quản lý tài nguyên rừng, công nghệ chế biến lâm sản, thiết kế nội thất, kiến trúc cảnh quan, thú y và kỹ thuật tại Xuân Mai, Hà Nội.',
    coverage:
      '25 ngành đại học chính quy tại cơ sở chính Xuân Mai, Hà Nội (LNH); ghi nhận đầy đủ điểm chuẩn THPT năm 2025 và 2026.',
    source: makeSource(
      'https://tuyensinh.vnuf.edu.vn/',
      'Trường Đại học Lâm nghiệp — Cổng thông tin tuyển sinh đại học chính quy (LNH)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'KMA',
    name: 'Học viện Kỹ thuật Mật mã',
    code: 'KMA',
    province: 'Hà Nội',
    website: 'https://actvn.edu.vn/',
    description:
      'Cơ sở đào tạo công lập trọng điểm trực thuộc Ban Cơ yếu Chính phủ, mũi nhọn về an toàn thông tin, công nghệ thông tin và kỹ thuật điện tử – viễn thông tại Hà Nội.',
    coverage:
      'Đủ 3/3 ngành đại học chính quy hệ đóng học phí tại cơ sở Hà Nội (KMA) với điểm chuẩn THPT năm 2025 và 2026.',
    source: makeSource(
      'https://actvn.edu.vn/',
      'Học viện Kỹ thuật Mật mã — Thông tin tuyển sinh đại học chính quy tại Hà Nội (KMA)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VATM',
    name: 'Học viện Y – Dược học cổ truyền Việt Nam',
    code: 'HYD',
    province: 'Hà Nội',
    website: 'https://vutm.edu.vn/',
    description:
      'Học viện chuyên ngành đầu ngành trực thuộc Bộ Y tế đào tạo bác sĩ Y khoa, Y học cổ truyền và Dược sĩ đại học tại Hà Nội.',
    coverage:
      'Đủ 3/3 ngành đại học chính quy (Y khoa, Y học cổ truyền, Dược học) với điểm chuẩn THPT 2025 và 2026, thời lượng chuẩn 5–6 năm.',
    source: makeSource(
      'https://vutm.edu.vn/',
      'Học viện Y – Dược học cổ truyền Việt Nam — Thông tin tuyển sinh chính quy (HYD)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HUNRE',
    name: 'Trường Đại học Tài nguyên và Môi trường Hà Nội',
    code: 'DMT',
    province: 'Hà Nội',
    website: 'https://hunre.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Nông nghiệp và Môi trường đào tạo quản lý đất đai, tài nguyên – môi trường, khí tượng thủy văn, trắc địa – bản đồ, CNTT và kinh tế.',
    coverage:
      '19 ngành đại học chính quy tại trụ sở Hà Nội (DMT) năm 2026 với điểm chuẩn THPT thang 30.',
    source: makeSource(
      'https://hunre.edu.vn/',
      'Trường Đại học Tài nguyên và Môi trường Hà Nội — Cổng thông tin tuyển sinh (DMT)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'ULSA',
    name: 'Trường Đại học Lao động – Xã hội',
    code: 'DLX',
    province: 'Hà Nội',
    website: 'https://ulsa.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Nội vụ (trước thuộc Bộ LĐ-TB&XH) chuyên đào tạo quản trị nhân lực, công tác xã hội, tâm lý học, bảo hiểm, kế toán và luật kinh tế.',
    coverage:
      '14 ngành đại học chính quy tại Trụ sở chính Hà Nội (DLX) với điểm chuẩn THPT năm 2025–2026.',
    source: makeSource(
      'https://ulsa.edu.vn/',
      'Trường Đại học Lao động – Xã hội — Cổng thông tin tuyển sinh trụ sở chính Hà Nội (DLX)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'APD',
    name: 'Học viện Chính sách và Phát triển',
    code: 'HCP',
    province: 'Hà Nội',
    website: 'https://apd.edu.vn/',
    description:
      'Học viện công lập trực thuộc Bộ Tài chính (trước thuộc Bộ KH&ĐT) đào tạo chính sách công, kinh tế phát triển, kinh tế đầu tư, kinh tế số, tài chính và luật kinh tế.',
    coverage:
      '13 ngành đại học chính quy tại trụ sở chính Hà Nội (HCP) với điểm chuẩn THPT quy đổi thang 30 năm 2026.',
    source: makeSource(
      'https://dkxt.apd.edu.vn/',
      'Học viện Chính sách và Phát triển — Cổng thông tin tuyển sinh chính quy (HCP)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VCA',
    name: 'Học viện Tòa án',
    code: 'HTA',
    province: 'Hà Nội',
    website: 'https://hvta.toaan.gov.vn/',
    description:
      'Cơ sở đào tạo đại học công lập trực thuộc Tòa án nhân dân tối cao tại Gia Lâm, Hà Nội, chuyên đào tạo cử nhân Luật phục vụ hệ thống tòa án và xã hội.',
    coverage:
      'Đủ 1/1 ngành đại học chính quy (Luật, mã 7380101) năm 2026, phản ánh cơ chế sơ tuyển bắt buộc và mức điểm chuẩn phía Bắc.',
    source: makeSource(
      'https://hvta.toaan.gov.vn/',
      'Học viện Tòa án — Thông tin tuyển sinh đại học chính quy (HTA)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HVKS',
    name: 'Trường Đại học Kiểm sát Hà Nội',
    code: 'DKS',
    province: 'Hà Nội',
    website: 'https://kiemsat.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Viện Kiểm sát nhân dân tối cao tại Hà Đông, Hà Nội, đào tạo ngành Luật (chuyên ngành Kiểm sát & đại trà) và Luật kinh tế – thương mại.',
    coverage:
      '2 ngành luật chủ lực tại trụ sở Hà Nội (DKS) năm 2026: Luật (7380101) và Luật kinh tế định hướng Luật thương mại (7380107).',
    source: makeSource(
      'https://tuyensinh.kiemsat.edu.vn/',
      'Trường Đại học Kiểm sát Hà Nội — Cổng thông tin tuyển sinh chính quy (DKS)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HNMU',
    name: 'Trường Đại học Thủ đô Hà Nội',
    code: 'HNM',
    province: 'Hà Nội',
    website: 'https://hnmu.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc UBND TP. Hà Nội đào tạo đa ngành, nòng cốt là khối Sư phạm (miễn học phí + hỗ trợ 3,63 triệu/tháng theo NĐ 116) cùng CNTT, luật, logistics và du lịch.',
    coverage:
      '19 ngành chính quy tại Hà Nội (HNM); ghi nhận trung thực điểm chuẩn THPT theo năm công bố 2025 và 2026 cùng chính sách NĐ 116 cho khối Sư phạm.',
    source: makeSource(
      'https://hnmu.edu.vn/',
      'Trường Đại học Thủ đô Hà Nội — Cổng thông tin tuyển sinh đại học chính quy (HNM)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VWA',
    name: 'Học viện Phụ nữ Việt Nam',
    code: 'HPN',
    province: 'Hà Nội',
    website: 'https://hvpnvn.edu.vn/',
    description:
      'Học viện công lập trực thuộc Trung ương Hội Liên hiệp Phụ nữ Việt Nam tại Đống Đa, Hà Nội, nổi bật với Giới và Phát triển, Công tác xã hội, Truyền thông, Tâm lý và Kinh tế.',
    coverage:
      '12 ngành đại học chính quy tại cơ sở chính Hà Nội (HPN) với điểm chuẩn THPT phân theo tổ hợp năm 2026.',
    source: makeSource(
      'https://tuyensinh.hvpnvn.edu.vn/',
      'Học viện Phụ nữ Việt Nam — Cổng thông tin tuyển sinh đại học chính quy (HPN)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VYA',
    name: 'Học viện Thanh thiếu niên Việt Nam',
    code: 'HTN',
    province: 'Hà Nội',
    website: 'https://vya.edu.vn/',
    description:
      'Học viện công lập trực thuộc Trung ương Đoàn TNCS Hồ Chí Minh tại Hà Nội, đào tạo Công tác thanh thiếu niên, Công tác xã hội, Tâm lý, Quan hệ công chúng, Xây dựng Đảng và Luật.',
    coverage:
      '9 ngành đại học chính quy tại cơ sở Hà Nội (HTN) với điểm chuẩn THPT năm 2025–2026; ngành Xây dựng Đảng và chính quyền nhà nước miễn 100% học phí theo NĐ 238/2025.',
    source: makeSource(
      'https://tuyensinh.vya.edu.vn/',
      'Học viện Thanh thiếu niên Việt Nam — Cổng tuyển sinh đại học chính quy (HTN)',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
];

export const nwNorthVnuSpecTuitionRanges = {
  'IS-VNU': {
    min: 40,
    max: 110,
    label: '40 – 65 triệu/năm (ĐHQGHN cấp bằng) · 75 – 110+ triệu/năm (song bằng/liên kết)',
    source: 'https://vnuis.edu.vn/',
  },
  VJU: {
    min: 35,
    max: 58,
    label: '35 triệu/năm (Kỹ thuật xây dựng) · 58 triệu/năm (các ngành chuẩn Nhật Bản)',
    source: 'https://vju.ac.vn/',
  },
  'SIS-VNU': {
    min: 30.4,
    max: 38.2,
    label: '30,4 – 31,8 triệu/năm (2025–2026) · 34,2 – 38,2 triệu/năm (dự kiến 2026–2027)',
    source: 'https://sis.vnu.edu.vn/',
  },
  VNUF: {
    min: 15,
    max: 25,
    label: '15 – 25 triệu/năm (tùy khối ngành lâm nghiệp, kỹ thuật, kinh tế)',
    source: 'https://tuyensinh.vnuf.edu.vn/',
  },
  KMA: {
    min: 18,
    max: 22,
    label: '525 – 595 nghìn đ/tín chỉ (~18 – 22 triệu/năm hệ dân sự đóng học phí)',
    source: 'https://actvn.edu.vn/',
  },
  VATM: {
    min: 27.6,
    max: 58,
    label: '27,6 – 31 triệu/năm (2025–2026) · 56 – 58 triệu/năm (dự kiến tự chủ 2026–2027)',
    source: 'https://vutm.edu.vn/',
  },
  HUNRE: {
    min: 15,
    max: 22,
    label: '15 – 22 triệu/năm (tùy khối ngành tài nguyên, môi trường, kỹ thuật và kinh tế)',
    source: 'https://hunre.edu.vn/',
  },
  ULSA: {
    min: 15,
    max: 20,
    label: '513 – 670 nghìn đ/tín chỉ (~15 – 20 triệu/năm)',
    source: 'https://ulsa.edu.vn/',
  },
  APD: {
    min: 28,
    max: 40,
    label: '~28 triệu/năm (chương trình chuẩn) · 35 – 40 triệu/năm (chất lượng cao)',
    source: 'https://dkxt.apd.edu.vn/',
  },
  VCA: {
    min: 15.2,
    max: 17.9,
    label: '15,2 triệu/năm (2025–2026) · dự kiến ~17,9 triệu/năm (2026–2027)',
    source: 'https://hvta.toaan.gov.vn/',
  },
  HVKS: {
    min: 0,
    max: 20,
    label: 'Hỗ trợ học phí chuyên ngành Kiểm sát · ~16 – 20 triệu/năm (hệ dân sự / Luật KT)',
    source: 'https://tuyensinh.kiemsat.edu.vn/',
  },
  HNMU: {
    min: 0,
    max: 22,
    label: 'Miễn 100% HP + 3,63 tr/tháng khối Sư phạm (NĐ 116) · 15 – 22 tr/năm ngoài SP',
    source: 'https://hnmu.edu.vn/',
  },
  VWA: {
    min: 17,
    max: 32,
    label: '499 – 630 nghìn đ/tín chỉ đại trà (~17–21 tr/năm) · 892–899 nghìn/tín chỉ (CLC)',
    source: 'https://tuyensinh.hvpnvn.edu.vn/',
  },
  VYA: {
    min: 0,
    max: 19,
    label: 'Miễn 100% HP ngành Xây dựng Đảng (NĐ 238 Đ.15) · ~19 triệu/năm các ngành còn lại',
    source: 'https://tuyensinh.vya.edu.vn/',
  },
};

export const nwNorthVnuSpecLocations = {
  'IS-VNU': {
    lat: 21.0382,
    lng: 105.7827,
    area: 'Nhà G7 & G8, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
    campuses: [
      {
        name: 'Cơ sở chính · 144 Xuân Thủy (Cầu Giấy)',
        lat: 21.0382,
        lng: 105.7827,
        area: 'Nhà G7 & G8, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
      {
        name: 'Cơ sở ĐHQGHN tại Hòa Lạc',
        lat: 21.0124,
        lng: 105.5150,
        area: 'Khu đô thị ĐHQGHN, Hòa Lạc, Thạch Thất, Hà Nội',
        cluster: 'hanoi-hoalac',
      },
    ],
  },
  VJU: {
    lat: 21.0124,
    lng: 105.5150,
    area: 'Khu đô thị ĐHQGHN, Hòa Lạc, Thạch Thất, Hà Nội',
    cluster: 'hanoi-hoalac',
    campuses: [
      {
        name: 'Cơ sở chính · ĐHQGHN Hòa Lạc',
        lat: 21.0124,
        lng: 105.5150,
        area: 'Khu QGHN-04 & Tòa nhà HT1, ĐHQGHN Hòa Lạc, Thạch Thất, Hà Nội',
        cluster: 'hanoi-hoalac',
      },
      {
        name: 'Cơ sở Mỹ Đình (Nam Từ Liêm)',
        lat: 21.0337,
        lng: 105.7647,
        area: 'Đường Lưu Hữu Phước, Khu đô thị Mỹ Đình II, Nam Từ Liêm, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  'SIS-VNU': {
    lat: 21.0380,
    lng: 105.7829,
    area: 'Nhà G7, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
    campuses: [
      {
        name: 'Trụ sở chính · 144 Xuân Thủy (Cầu Giấy)',
        lat: 21.0380,
        lng: 105.7829,
        area: 'Nhà G7, 144 Xuân Thủy, Cầu Giấy, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
      {
        name: 'Cơ sở Hòa Lạc (ĐHQGHN)',
        lat: 21.0126,
        lng: 105.5155,
        area: 'Khu đô thị ĐHQGHN, Hòa Lạc, Thạch Thất, Hà Nội',
        cluster: 'hanoi-hoalac',
      },
    ],
  },
  VNUF: {
    lat: 20.8920,
    lng: 105.5764,
    area: 'Thị trấn Xuân Mai, Chương Mỹ, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  KMA: {
    lat: 20.9806,
    lng: 105.7962,
    area: '141 Chiến Thắng, Tân Triều, Thanh Trì (giáp Hà Đông), Hà Nội',
    cluster: 'hanoi-hadong',
  },
  VATM: {
    lat: 20.9835,
    lng: 105.7924,
    area: 'Số 2 Trần Phú, Hà Đông / Đại Mỗ, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HUNRE: {
    lat: 21.0477,
    lng: 105.7623,
    area: '41A Phú Diễn, Bắc Từ Liêm, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  ULSA: {
    lat: 21.0110,
    lng: 105.8027,
    area: '43 Trần Duy Hưng, Trung Hòa, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  APD: {
    lat: 20.9967,
    lng: 105.7165,
    area: 'Khu đô thị Nam An Khánh, An Khánh, Hoài Đức, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  VCA: {
    lat: 21.0159,
    lng: 105.9845,
    area: 'Đường Dương Đức Hiền, Thuận An (Kim Sơn), Gia Lâm, Hà Nội',
    cluster: 'hanoi-longbien',
  },
  HVKS: {
    lat: 20.9739,
    lng: 105.7445,
    area: 'Số 59 ngõ 230 Ỷ La, Dương Nội, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HNMU: {
    lat: 21.0338,
    lng: 105.7985,
    area: '98 Dương Quảng Hàm, Nghĩa Đô / Quan Hoa, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  VWA: {
    lat: 21.0218,
    lng: 105.8096,
    area: '68 Nguyễn Chí Thanh, Láng Thượng, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  VYA: {
    lat: 21.0258,
    lng: 105.8054,
    area: 'Số 3 Chùa Láng, Láng Thượng, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
};

const SCHOOL_CONFIG = {
  'IS-VNU': {
    program: 'Chương trình cử nhân tiếng Anh / song bằng tại Trường Quốc tế – ĐHQGHN (QHQ)',
    source: nwNorthVnuSpecUniversities[0].source,
    scoreSource: 'https://vnuis.edu.vn/',
    combinationSource: 'https://vnuis.edu.vn/',
    tuition: {
      value: 40_000_000,
      maxValue: 65_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://vnuis.edu.vn/',
      note: 'Học phí chương trình do ĐHQGHN cấp bằng dao động khoảng 40–65 triệu/năm; các chương trình song bằng và liên kết quốc tế từ 75–110+ triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://vnuis.edu.vn/',
      note: 'Chương trình cử nhân chính quy giảng dạy bằng tiếng Anh (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, ĐGNL ĐHQGHN (HSA), chứng chỉ tiếng Anh quốc tế (IELTS ≥ 5.5) kết hợp học bạ/điểm thi và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm quy đổi HSA/IELTS) + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn THPT công bố trên thang 30; thí sinh thường cần đạt ngưỡng năng lực tiếng Anh theo đề án từng chương trình (hoặc học dự bị tiếng Anh đầu khóa).',
        'Các chương trình song bằng (HELP Malaysia, Keuka Hoa Kỳ...) có mức học phí và điều kiện chuyển tiếp đối tác riêng.',
        'Sử dụng đồng thời mã xét tuyển QHQ01–QHQ14 gắn với mã ngành 7 chữ số của Bộ GD&ĐT.',
      ],
      needs: ['Điểm thi THPT theo tổ hợp A00/A01/D01/D07 hoặc HSA / chứng chỉ IELTS quốc tế'],
    },
  },
  VJU: {
    program: 'Chương trình đại học chính quy chuẩn Nhật Bản – ĐHQG Hà Nội (VJU)',
    source: nwNorthVnuSpecUniversities[1].source,
    scoreSource: 'https://vju.ac.vn/',
    combinationSource: 'https://vju.ac.vn/',
    tuition: {
      value: 58_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://vju.ac.vn/',
      note: 'Học phí chuẩn tại Trường ĐH Việt Nhật là 58 triệu đồng/năm (29 triệu/học kỳ); riêng ngành Kỹ thuật xây dựng áp dụng mức 35 triệu đồng/năm.',
    },
    duration: {
      years: 4,
      source: 'https://vju.ac.vn/',
      note: 'Chương trình cử nhân / kỹ sư chuẩn Nhật Bản tại Trường ĐH Việt Nhật (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi THPT, ĐGNL ĐHQGHN (HSA), chứng chỉ quốc tế (SAT, JLPT, IELTS) kết hợp phỏng vấn năng lực và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (đã cộng điểm ưu tiên quy đổi theo quy định ĐHQGHN).',
      requirements: [
        'Điểm chuẩn THPT công bố thống nhất trên thang 30; hầu hết các chương trình đào tạo theo chuẩn Nhật Bản tích hợp tiếng Nhật/tiếng Anh.',
        'Sinh viên học tập chủ yếu tại Khu đô thị ĐHQGHN Hòa Lạc và Cơ sở Mỹ Đình tùy từng giai đoạn chương trình.',
        'Các ngành Công nghệ kỹ thuật chip bán dẫn và Khoa học & Kỹ thuật máy tính có mức điểm chuẩn dẫn đầu trường.',
      ],
      needs: ['Điểm thi THPT (A00/A01/D01/D06/C00) hoặc kết quả HSA / SAT / hồ sơ phỏng vấn VJU'],
    },
  },
  'SIS-VNU': {
    program: 'Chương trình đại học chính quy liên ngành & nghệ thuật – ĐHQGHN (QHK)',
    source: nwNorthVnuSpecUniversities[2].source,
    scoreSource: 'https://sis.vnu.edu.vn/',
    combinationSource: 'https://sis.vnu.edu.vn/',
    tuition: {
      value: 30_400_000,
      maxValue: 38_200_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://sis.vnu.edu.vn/',
      note: 'Học phí năm học 2025–2026 khoảng 30,4–31,8 triệu/năm (820 nghìn – 1 triệu/tín chỉ); dự kiến năm học 2026–2027 từ 34,2–38,2 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://sis.vnu.edu.vn/',
      note: 'Chương trình cử nhân chính quy 4 năm (riêng Kiến trúc và thiết kế cảnh quan đào tạo Kiến trúc sư 5 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi THPT, ĐGNL ĐHQGHN (HSA), chứng chỉ quốc tế kết hợp phỏng vấn và thi tuyển môn Năng khiếu đối với nhóm Thiết kế – Nghệ thuật – Kiến trúc.',
      formula: 'Nhóm Quản trị/Truyền thông: ĐXT /30 = Tổng 3 môn tổ hợp + Ưu tiên; Nhóm Thiết kế/Kiến trúc: kết hợp điểm văn hóa (THPT/HSA) và điểm thi Năng khiếu vẽ.',
      requirements: [
        'Các ngành Thiết kế sáng tạo (Đồ họa, Thời trang, Nội thất) và Nghệ thuật thị giác bắt buộc dự thi môn Năng khiếu theo tổ hợp H00, H02.',
        'Ngành Kiến trúc và thiết kế cảnh quan xét tổ hợp V00, V01, V02, V10 (có môn Năng khiếu Vẽ mỹ thuật).',
        'Các ngành Quản trị thương hiệu, Quản trị tài nguyên di sản, Quản lý giải trí & sự kiện, Quản trị đô thị thông minh xét điểm THPT/HSA thang 30.',
      ],
      needs: ['Điểm thi THPT / HSA và điểm thi Năng khiếu Vẽ (nếu đăng ký khối Thiết kế, Nghệ thuật, Kiến trúc)'],
    },
  },
  VNUF: {
    program: 'Chương trình đại học chính quy tại cơ sở chính Xuân Mai, Hà Nội (LNH)',
    source: nwNorthVnuSpecUniversities[3].source,
    scoreSource: 'https://tuyensinh.vnuf.edu.vn/',
    combinationSource: 'https://tuyensinh.vnuf.edu.vn/',
    tuition: {
      value: 15_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.vnuf.edu.vn/',
      note: 'Học phí công lập từ 15–25 triệu đồng/năm (~7–8 triệu/học kỳ khối lâm nghiệp – kỹ thuật; cao hơn nhẹ ở khối kinh tế).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.vnuf.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại ĐH Lâm nghiệp (4 năm; riêng ngành Thú y / Kiến trúc cảnh quan 4,5–5 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT (ngưỡng nhận phổ biến ≥ 18,0), kết quả ĐGNL (HSA) / ĐGTD (TSA) và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực/đối tượng.',
      requirements: [
        'Điểm chuẩn THPT năm 2026 tại cơ sở chính Xuân Mai (Hà Nội) áp dụng mức sàn trúng tuyển 15,00 điểm trên thang 30; năm 2025 dao động 15,00–20,10 điểm.',
        'Hai ngành Kiến trúc cảnh quan và Thiết kế nội thất có thêm phương án xét tổ hợp năng khiếu vẽ (V01, H00) bên cạnh các tổ hợp văn hóa.',
        'Thí sinh phân biệt mã tuyển sinh tại cơ sở chính Hà Nội (LNH) với phân hiệu Đồng Nai và phân hiệu Gia Lai.',
      ],
      needs: ['Điểm thi THPT (hoặc học bạ THPT / HSA / TSA) và điểm năng khiếu nếu chọn tổ hợp V01/H00'],
    },
  },
  KMA: {
    program: 'Chương trình kỹ sư hệ đóng học phí tại Hà Nội (KMA)',
    source: nwNorthVnuSpecUniversities[4].source,
    scoreSource: 'https://actvn.edu.vn/',
    combinationSource: 'https://actvn.edu.vn/',
    tuition: {
      value: 595_000,
      period: 'tín chỉ',
      year: '2026–2027',
      approximate: false,
      source: 'https://actvn.edu.vn/',
      note: 'Học phí hệ đào tạo đóng học phí phục vụ kinh tế – xã hội tại KMA là 595.000 đ/tín chỉ (2025–2026 là 525.000 đ/tín chỉ).',
    },
    duration: {
      years: 4.5,
      source: 'https://actvn.edu.vn/',
      note: 'Chương trình đào tạo kỹ sư chính quy tại Học viện Kỹ thuật Mật mã (4,5–5 năm tùy ngành).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT (kết hợp chứng chỉ ngoại ngữ quốc tế theo quy định) và bổ sung xét kết quả ĐGNL/ĐGTD từ năm 2026 trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00, A01, X06, X26, C01...) + Điểm cộng/ưu tiên.',
      requirements: [
        'Thí sinh cần phân biệt hệ đào tạo phục vụ phát triển kinh tế – xã hội (đóng học phí, xét tuyển chung toàn quốc theo KMA) với hệ mật mã cơ yếu.',
        'Từ năm 2026, ngoài A00/A01, Học viện mở rộng tổ hợp có môn Tin học/Công nghệ (X06, X26, X07) và chấp nhận kết quả ĐGNL/ĐGTD.',
        'Chứng chỉ tiếng Anh quốc tế (IELTS ≥ 5,5 hoặc tương đương) được quy đổi/cộng điểm theo đề án tuyển sinh từng năm.',
      ],
      needs: ['Điểm thi THPT theo tổ hợp A00/A01/X06/X26 hoặc điểm ĐGNL/ĐGTD'],
    },
  },
  VATM: {
    program: 'Chương trình đào tạo nhân lực y – dược chính quy tại Hà Nội (HYD)',
    source: nwNorthVnuSpecUniversities[5].source,
    scoreSource: 'https://vutm.edu.vn/',
    combinationSource: 'https://vutm.edu.vn/',
    tuition: {
      value: 27_600_000,
      maxValue: 58_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://vutm.edu.vn/',
      note: 'Học phí tham chiếu 2025–2026 khoảng 27,6–31 triệu/năm; dự kiến theo cơ chế tự chủ 2026–2027 là 58 triệu/năm (Y khoa) và 56 triệu/năm (Y học cổ truyền, Dược học).',
    },
    duration: {
      years: 6,
      source: 'https://vutm.edu.vn/',
      note: 'Đào tạo Bác sĩ Y khoa và Bác sĩ Y học cổ truyền 6 năm; Dược sĩ đại học 5 năm.',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT trên thang 30 và xét tuyển thẳng; bắt buộc đáp ứng ngưỡng đảm bảo chất lượng đầu vào khối Sức khỏe của Bộ GD&ĐT.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (B00, A00, B03, A02, D08, D07...) + Điểm ưu tiên.',
      requirements: [
        'Thí sinh phải đạt ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe do Bộ GD&ĐT công bố hằng năm.',
        'Điểm chuẩn năm 2026 tăng nhẹ so với năm 2025 ở cả 3 ngành: Y khoa (24,50), Y học cổ truyền (22,30) và Dược học (22,00).',
        'Từ năm 2026, Học viện mở rộng tổ hợp xét tuyển bao gồm B03, A02, D08, X14 (Y khoa/YHCT) và C02, X10 (Dược học).',
      ],
      needs: ['Điểm thi THPT 2026 đạt ngưỡng sàn khối Sức khỏe của Bộ GD&ĐT'],
    },
  },
  HUNRE: {
    program: 'Chương trình đại học chính quy tại trụ sở Hà Nội (DMT)',
    source: nwNorthVnuSpecUniversities[6].source,
    scoreSource: 'https://hunre.edu.vn/',
    combinationSource: 'https://hunre.edu.vn/',
    tuition: {
      value: 15_000_000,
      maxValue: 22_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hunre.edu.vn/',
      note: 'Học phí đại học chính quy thu theo tín chỉ trong khung công lập (~15–22 triệu đồng/năm tùy khối kỹ thuật, môi trường hay kinh tế).',
    },
    duration: {
      years: 4,
      source: 'https://hunre.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại ĐH Tài nguyên và Môi trường Hà Nội (4 năm; các ngành kỹ sư 4,5 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQGHN (HSA) và xét tuyển thẳng trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực/đối tượng.',
      requirements: [
        'Các ngành khối kinh tế, dịch vụ (Logistics, Marketing, Quản trị kinh doanh, Du lịch) có điểm chuẩn THPT 2026 từ 22,25–23,75 điểm.',
        'Các ngành chuyên sâu đặc thù (Khí tượng, Thủy văn, Biến đổi khí hậu, Trắc địa – bản đồ, Địa chất, Môi trường) có mức chuẩn tiếp cận từ 15,00 điểm.',
        'Trường công bố song song điểm chuẩn xét học bạ (18,00–25,00) và điểm chuẩn ĐGNL HSA (70,00–116,67).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả thi ĐGNL HSA'],
    },
  },
  ULSA: {
    program: 'Chương trình đại học chính quy tại Trụ sở chính Hà Nội (DLX)',
    source: nwNorthVnuSpecUniversities[7].source,
    scoreSource: 'https://ulsa.edu.vn/',
    combinationSource: 'https://ulsa.edu.vn/',
    tuition: {
      value: 15_000_000,
      maxValue: 20_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ulsa.edu.vn/',
      note: 'Học phí thu theo tín chỉ khoảng 513.000–670.000 đ/tín chỉ (~15–20 triệu/năm học tùy ngành).',
    },
    duration: {
      years: 4,
      source: 'https://ulsa.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Trụ sở chính ĐH Lao động – Xã hội (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi THPT, học bạ THPT, ĐGNL (HSA) / ĐGTD (TSA), kết hợp chứng chỉ tiếng Anh quốc tế và xét tuyển thẳng.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên.',
      requirements: [
        'Điểm chuẩn năm 2026 tại Trụ sở chính Hà Nội (DLX) tăng rõ rệt ở nhóm Tâm lý học (24,78), Công tác xã hội (24,32), Ngôn ngữ Anh (23,54) và Quản trị nhân lực (23,42).',
        'Thí sinh lưu ý phân biệt mã trường Trụ sở chính Hà Nội (DLX) với Cơ sở II TP.HCM (DLS) và Cơ sở Sơn Tây.',
        'Xét tuyển đa dạng tổ hợp gồm A00, A01, C00, D01, D14, D15 và các tổ hợp GDKTPL (X25, X74).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ / HSA / TSA theo tổ hợp ngành đăng ký'],
    },
  },
  APD: {
    program: 'Chương trình đại học chính quy tại Trụ sở chính Hà Nội (HCP)',
    source: nwNorthVnuSpecUniversities[8].source,
    scoreSource: 'https://dkxt.apd.edu.vn/',
    combinationSource: 'https://dkxt.apd.edu.vn/',
    tuition: {
      value: 28_000_000,
      maxValue: 40_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://dkxt.apd.edu.vn/',
      note: 'Học phí hệ chuẩn khoảng 28 triệu/năm; hệ Chất lượng cao / định hướng quốc tế 35–40 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://dkxt.apd.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Học viện Chính sách và Phát triển (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi THPT, học bạ kết hợp chứng chỉ quốc tế, ĐGNL (HSA) / ĐGTD (TSA) và xét tuyển thẳng, quy đổi về chung thang 30.',
      formula: 'ĐXT /30 = Điểm quy đổi tương đương theo phương thức xét tuyển + Điểm ưu tiên.',
      requirements: [
        'Năm 2026, điểm chuẩn tại Trụ sở chính Hà Nội (HCP) quy đổi thống nhất về thang 30, dao động từ 19,00 đến 23,93 điểm.',
        'Thí sinh phân biệt mã trụ sở chính Hà Nội (HCP) với phân hiệu Bắc Ninh (HCK) và phân hiệu Đà Nẵng (HCD).',
        'Các chương trình Chất lượng cao và định hướng nghề nghiệp quốc tế (như Kế toán ACCA) có mã xét tuyển và khung học phí riêng.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc điểm quy đổi HSA / TSA / chứng chỉ ngoại ngữ quốc tế'],
    },
  },
  VCA: {
    program: 'Chương trình cử nhân Luật chính quy (sơ tuyển hệ thống Tòa án) – HTA',
    source: nwNorthVnuSpecUniversities[9].source,
    scoreSource: 'https://hvta.toaan.gov.vn/',
    combinationSource: 'https://hvta.toaan.gov.vn/',
    tuition: {
      value: 15_200_000,
      maxValue: 17_900_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hvta.toaan.gov.vn/',
      note: 'Học phí công lập tham khảo 15,2 triệu/năm (2025–2026); dự kiến năm học 2026–2027 khoảng 17,9 triệu/năm.',
    },
    duration: {
      years: 4,
      source: 'https://hvta.toaan.gov.vn/',
      note: 'Chương trình cử nhân Luật chính quy tại Học viện Tòa án (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển thẳng, điểm thi tốt nghiệp THPT và học bạ THPT đối với thí sinh đã đạt vòng sơ tuyển của hệ thống Tòa án nhân dân.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00, A01, C00, D01) + Điểm ưu tiên; phân tách chỉ tiêu theo khu vực (Miền Bắc / Miền Nam) và giới tính.',
      requirements: [
        'Bắt buộc đạt vòng sơ tuyển trước khi đăng ký xét tuyển: tuổi không quá 25, đáp ứng tiêu chuẩn sức khỏe và lý lịch chính trị tại Tòa án nhân dân địa phương.',
        'Điểm chuẩn THPT năm 2026 khu vực phía Bắc dao động 21,88–24,18 điểm tùy tổ hợp/giới tính (cao nhất ở A00; năm 2025 đạt 21,03–23,00 điểm).',
        'Thí sinh xét tuyển phải đáp ứng ngưỡng đảm bảo chất lượng đầu vào lĩnh vực Pháp luật của Bộ GD&ĐT.',
      ],
      needs: ['Phiếu đạt sơ tuyển Học viện Tòa án và điểm thi THPT (A00/A01/C00/D01) hoặc học bạ THPT'],
    },
  },
  HVKS: {
    program: 'Chương trình cử nhân Luật chính quy tại Hà Nội (DKS)',
    source: nwNorthVnuSpecUniversities[10].source,
    scoreSource: 'https://tuyensinh.kiemsat.edu.vn/',
    combinationSource: 'https://tuyensinh.kiemsat.edu.vn/',
    tuition: {
      value: 18_000_000,
      maxValue: 20_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.kiemsat.edu.vn/',
      note: 'Sinh viên chuyên ngành Kiểm sát được miễn/hỗ trợ học phí theo chính sách ngành Kiểm sát; hệ đại trà và Luật kinh tế đóng học phí công lập (~16–20 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.kiemsat.edu.vn/',
      note: 'Chương trình cử nhân Luật chính quy tại Trường ĐH Kiểm sát Hà Nội (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, ĐGNL và học bạ kết hợp chứng chỉ; phân tách giữa chuyên ngành Kiểm sát (có sơ tuyển) và hệ dân sự/Luật kinh tế.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (A00, A01, C00/C03/C04, D01...) + Điểm ưu tiên.',
      requirements: [
        'Ngành Luật có 2 nhánh: chuyên ngành Kiểm sát (bắt buộc sơ tuyển lý lịch, chiều cao, sức khỏe; điểm chuẩn miền Bắc 2026: Nam 25,65 / Nữ 26,32) và hệ Luật đại trà (23,40 điểm).',
        'Ngành Luật kinh tế (định hướng Luật thương mại, mã 7380107) không yêu cầu sơ tuyển ngành Kiểm sát, điểm chuẩn năm 2026 là 23,90 điểm.',
        'Đáp ứng ngưỡng đảm bảo chất lượng đầu vào lĩnh vực Pháp luật của Bộ GD&ĐT (Toán hoặc Ngữ văn ≥ 6,0/10).',
      ],
      needs: ['Điểm thi THPT 2026 (kèm kết quả sơ tuyển nếu đăng ký chuyên ngành Kiểm sát)'],
    },
  },
  HNMU: {
    program: 'Chương trình đại học chính quy tại Hà Nội (HNM)',
    source: nwNorthVnuSpecUniversities[11].source,
    scoreSource: 'https://hnmu.edu.vn/',
    combinationSource: 'https://hnmu.edu.vn/',
    tuition: {
      value: 17_000_000,
      maxValue: 22_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hnmu.edu.vn/',
      note: 'Các ngành Sư phạm được miễn 100% học phí và hỗ trợ 3,63 triệu đ/tháng sinh hoạt phí theo Nghị định 116; các ngành ngoài sư phạm thu khoảng 1,9–2,2 triệu/tháng (~15–22 triệu/năm).',
    },
    duration: {
      years: 4,
      source: 'https://hnmu.edu.vn/',
      note: 'Chương trình cử nhân chính quy chuẩn tại Trường ĐH Thủ đô Hà Nội (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHSP Hà Nội (SPT) và xét tuyển kết hợp quy đổi về chung thang 30.',
      formula: 'ĐXT /30 = Điểm quy đổi tương đương theo phương thức + Điểm ưu tiên; xét tiêu chí phụ Thứ tự nguyện vọng (TTNV).',
      requirements: [
        'Khối Sư phạm hưởng chính sách Nghị định 116 (miễn 100% học phí + hỗ trợ 3,63 triệu đ/tháng) và bắt buộc đạt ngưỡng sàn Sư phạm của Bộ GD&ĐT.',
        'Nhiều ngành áp dụng tiêu chí phụ Thứ tự nguyện vọng (TTNV) khi thí sinh bằng điểm chuẩn ở cuối chỉ tiêu.',
        'Năm 2026 trường công bố điểm chuẩn các ngành mở mới/cập nhật như Sư phạm KHTN (22,00), Quản trị kinh doanh (22,60), Tài chính – Ngân hàng (22,87)...; các ngành Sư phạm truyền thống ghi nhận theo kỳ tuyển sinh 2025 (24,17–27,38).',
      ],
      needs: ['Điểm thi THPT / học bạ / SPT và thứ tự nguyện vọng hợp lệ trên hệ thống'],
    },
  },
  VWA: {
    program: 'Chương trình đại học chính quy tại cơ sở chính Hà Nội (HPN)',
    source: nwNorthVnuSpecUniversities[12].source,
    scoreSource: 'https://tuyensinh.hvpnvn.edu.vn/',
    combinationSource: 'https://tuyensinh.hvpnvn.edu.vn/',
    tuition: {
      value: 548_000,
      maxValue: 899_000,
      period: 'tín chỉ',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.hvpnvn.edu.vn/',
      note: 'Hệ đại trà năm học 2025–2026: 499.000–548.000 đ/tín chỉ (dự kiến 2026–2027: 550.000–630.000 đ/tín chỉ); hệ Chất lượng cao: 892.000–899.000 đ/tín chỉ.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.hvpnvn.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Học viện Phụ nữ Việt Nam (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL và xét tuyển thẳng tại cơ sở chính Hà Nội (HPN) theo từng tổ hợp.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (có phân hóa mức điểm theo từng tổ hợp A00/D01/C00/C03/D14/D15).',
      requirements: [
        'Năm 2026, Học viện công bố điểm chuẩn riêng theo từng tổ hợp môn (chênh 0,5–1,0 điểm giữa D01/C00 và các tổ hợp A01/C03/D14/D15).',
        'Thí sinh phân biệt mã cơ sở chính Hà Nội (HPN) với Phân hiệu TP.HCM (SPN).',
        'Một số ngành có thêm hệ Chất lượng cao (như Quản trị kinh doanh, Kinh tế) với mức điểm chuẩn và học phí riêng.',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL theo đúng tổ hợp đăng ký'],
    },
  },
  VYA: {
    program: 'Chương trình đại học chính quy tại cơ sở Hà Nội (HTN)',
    source: nwNorthVnuSpecUniversities[13].source,
    scoreSource: 'https://tuyensinh.vya.edu.vn/',
    combinationSource: 'https://tuyensinh.vya.edu.vn/',
    tuition: {
      value: 19_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.vya.edu.vn/',
      note: 'Học phí trung bình khoảng 19 triệu đồng/năm học; riêng ngành Xây dựng Đảng và chính quyền nhà nước được miễn 100% học phí theo Nghị định 238/2025 (Điều 15).',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.vya.edu.vn/',
      note: 'Chương trình cử nhân chính quy tại Học viện Thanh thiếu niên Việt Nam (4 năm).',
    },
    criteria: {
      summary:
        'Xét tuyển thẳng, điểm thi tốt nghiệp THPT, học bạ THPT (áp dụng tùy ngành) và các phương thức kết hợp trên thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (bắt buộc có Toán hoặc Ngữ văn chiếm ≥ 1/3 trọng số) + Điểm ưu tiên.',
      requirements: [
        'Ngành Xây dựng Đảng và chính quyền nhà nước (7310202) được miễn 100% học phí theo quy định tại Điều 15 Nghị định 238/2025/NĐ-CP.',
        'Xét tuyển bình đẳng theo điểm chuẩn, không phân biệt thứ tự nguyện vọng.',
        'Điểm chuẩn THPT năm 2026 tại cơ sở Hà Nội dao động từ 17,00 đến 22,00 điểm (năm 2025 dao động 20,00–25,80 điểm).',
      ],
      needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp có môn Toán hoặc Ngữ văn'],
    },
  },
};

function buildMajor({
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
}) {
  const cfg = SCHOOL_CONFIG[universityId];
  const fieldData = fields[field];
  if (!cfg || !fieldData) {
    throw new Error(`Invalid universityId (${universityId}) or field (${field}) for ${id}`);
  }
  if (!/^\d{7}$/.test(code)) {
    throw new Error(`Invalid 7-digit MOET code "${code}" for ${id}`);
  }
  for (const combo of combinations) {
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo) || !VALID_COMBINATIONS.has(combo)) {
      throw new Error(`Invalid or unknown combination "${combo}" for ${id}`);
    }
  }

  const years = durationYears ?? cfg.duration.years;
  const label = `${years.toLocaleString('vi-VN')} năm`;

  const requirements = [...cfg.criteria.requirements];
  if (field === 'law') {
    requirements.push(
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn và điểm môn Toán hoặc Ngữ văn đạt từ 6,0/10 trở lên.',
    );
  }
  if (extraNote) {
    requirements.push(extraNote);
  }
  if (requirements.length < 3) {
    throw new Error(`Insufficient requirements (<3) for ${id}`);
  }

  const admissionScores = scores.map((s) => ({
    year: s.year,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: NW_NORTH_VNU_SPEC_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale ?? 30,
    source: cfg.scoreSource,
    combinations: s.combinations ?? [],
    ...(s.methodLabel ? { methodLabel: s.methodLabel } : {}),
    ...(s.combinationScope ? { combinationScope: s.combinationScope } : {}),
    note: s.note,
  }));

  const primaryYear = admissionScores[0]?.year ?? 2026;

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
    admissionYear: primaryYear,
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
      checkedAt: NW_NORTH_VNU_SPEC_CHECKED_AT,
      label,
      note: durationNote || cfg.duration.note,
      quote: `Thời gian đào tạo chuẩn: ${label}.`,
      educationLevel: 'university',
      code,
    },
    admissionCriteria: {
      year: primaryYear,
      programId: id,
      universityId,
      programCode: code,
      source: cfg.scoreSource,
      combinationSource: cfg.combinationSource,
      checkedAt: NW_NORTH_VNU_SPEC_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

// 1. IS-VNU — Trường Quốc tế – ĐHQG Hà Nội (14 ngành)
const IS_COMBO_STD = ['A00', 'A01', 'D01', 'D07', 'C01', 'C02'];
const IS_COMBO_ENG = ['A00', 'A01', 'D07', 'C01', 'C02'];
const isVnuMajors = [
  ['IS-VNU-2026-001', '7340120', 'Kinh doanh quốc tế', 'business', IS_COMBO_STD, 20.5, 22.0, 'QHQ01'],
  ['IS-VNU-2026-002', '7340301', 'Kế toán, phân tích và kiểm toán', 'business', IS_COMBO_STD, 20.0, 20.0, 'QHQ02'],
  ['IS-VNU-2026-003', '7340405', 'Hệ thống thông tin quản lý', 'it', IS_COMBO_STD, 19.0, 19.5, 'QHQ03'],
  ['IS-VNU-2026-004', '7480111', 'Tin học và Kỹ thuật máy tính', 'it', IS_COMBO_ENG, 19.0, 19.5, 'QHQ04'],
  ['IS-VNU-2026-005', '7340125', 'Phân tích dữ liệu kinh doanh', 'it', IS_COMBO_STD, 20.0, 20.0, 'QHQ05'],
  ['IS-VNU-2026-006', '7340115', 'Marketing (Song bằng ĐH HELP, Malaysia)', 'business', [...IS_COMBO_STD, 'D09'], 19.0, 19.5, 'QHQ06'],
  ['IS-VNU-2026-007', '7340401', 'Quản lý (Song bằng ĐH Keuka, Hoa Kỳ)', 'business', [...IS_COMBO_STD, 'D09'], 19.0, 19.0, 'QHQ07'],
  ['IS-VNU-2026-008', '7520216', 'Tự động hóa và Tin học', 'engineering', IS_COMBO_ENG, 19.0, 19.5, 'QHQ08'],
  ['IS-VNU-2026-009', '7220201', 'Ngôn ngữ Anh (chuyên sâu Kinh doanh – CNTT)', 'language', ['A01', 'D01', 'D14', 'D15'], 21.25, null, 'QHQ09'],
  ['IS-VNU-2026-010', '7480201', 'Công nghệ thông tin ứng dụng', 'it', IS_COMBO_STD, 19.0, null, 'QHQ10'],
  ['IS-VNU-2026-011', '7340205', 'Công nghệ tài chính và Kinh doanh số', 'business', IS_COMBO_STD, 19.25, null, 'QHQ11'],
  ['IS-VNU-2026-012', '7520118', 'Kỹ thuật hệ thống công nghiệp và Logistics', 'engineering', IS_COMBO_STD, 19.5, null, 'QHQ12'],
  ['IS-VNU-2026-013', '7340122', 'Kinh doanh số', 'business', IS_COMBO_STD, 21.0, null, 'QHQ13'],
  ['IS-VNU-2026-014', '7320104', 'Truyền thông số', 'media', ['A01', 'D01', 'D14', 'D15'], 21.0, null, 'QHQ14'],
].map(([id, code, name, field, combinations, v2026, v2025, qhqCode]) => {
  const isJoint = qhqCode === 'QHQ06' || qhqCode === 'QHQ07';
  const scores = [
    {
      year: 2026,
      method: 'thpt',
      value: v2026,
      scale: 30,
      note: `Điểm chuẩn THPT năm 2026 mã xét tuyển ${qhqCode} tại Trường Quốc tế – ĐHQGHN, thang 30.`,
    },
  ];
  if (v2025 !== null) {
    scores.push({
      year: 2025,
      method: 'thpt',
      value: v2025,
      scale: 30,
      note: `Điểm chuẩn THPT năm 2025 mã xét tuyển ${qhqCode} tại Trường Quốc tế – ĐHQGHN, thang 30.`,
    });
  }
  return buildMajor({
    id,
    universityId: 'IS-VNU',
    code,
    name,
    field,
    combinations,
    program: `Mã xét tuyển ${qhqCode} — Trường Quốc tế – ĐHQG Hà Nội`,
    tuitionOverride: isJoint
      ? {
          value: 75_000_000,
          maxValue: 110_000_000,
          period: 'năm học',
          year: '2025–2026',
          approximate: true,
          source: 'https://vnuis.edu.vn/',
          note: 'Chương trình đồng cấp bằng quốc tế tại IS-VNU có mức học phí khoảng 75–110+ triệu/năm theo lộ trình đối tác nước ngoài.',
        }
      : undefined,
    scores,
  });
});

// 2. VJU — Trường Đại học Việt Nhật – ĐHQG Hà Nội (9 ngành)
const VJU_COMBO_TECH = ['A00', 'A01', 'C01', 'C02', 'D01', 'D06', 'D07'];
const VJU_COMBO_JAP = ['C00', 'D01', 'D06', 'D14', 'D15', 'X78'];
const vjuMajors = [
  ['VJU-2026-001', '7510301', 'Công nghệ kỹ thuật chip bán dẫn', 'engineering', VJU_COMBO_TECH, 21.25, 21.0, 'VJU8'],
  ['VJU-2026-002', '7310613', 'Nhật Bản học', 'language', VJU_COMBO_JAP, 21.0, 22.0, 'VJU1'],
  ['VJU-2026-003', '7480101', 'Khoa học và Kỹ thuật máy tính', 'it', VJU_COMBO_TECH, 20.75, 20.75, 'VJU2'],
  ['VJU-2026-004', '7520114', 'Kỹ thuật cơ điện tử thông minh và sản xuất theo phương thức Nhật Bản', 'engineering', VJU_COMBO_TECH, 20.5, 20.5, 'VJU3'],
  ['VJU-2026-005', '7520216', 'Điều khiển thông minh và Tự động hóa', 'engineering', VJU_COMBO_TECH, 20.25, 20.0, 'VJU9'],
  ['VJU-2026-006', '7540101', 'Công nghệ thực phẩm và sức khỏe', 'bio', [...VJU_COMBO_TECH, 'B00'], 20.0, 20.0, 'VJU4'],
  ['VJU-2026-007', '7519002', 'Nông nghiệp thông minh và bền vững', 'bio', [...VJU_COMBO_TECH, 'B00'], 20.0, 20.0, 'VJU5'],
  ['VJU-2026-008', '7580201', 'Kỹ thuật xây dựng', 'engineering', VJU_COMBO_TECH, 20.0, 20.0, 'VJU6'],
  ['VJU-2026-009', '7310601', 'Đổi mới và phát triển toàn cầu', 'social', ['A00', 'A01', 'D01', 'D06', 'D14'], 20.0, 20.5, 'VJU7'],
].map(([id, code, name, field, combinations, v2026, v2025, vjuCode]) =>
  buildMajor({
    id,
    universityId: 'VJU',
    code,
    name,
    field,
    combinations,
    program: `Mã xét tuyển ${vjuCode} — Trường ĐH Việt Nhật – ĐHQG Hà Nội`,
    tuitionOverride:
      vjuCode === 'VJU6'
        ? {
            value: 35_000_000,
            period: 'năm học',
            year: '2025–2026',
            approximate: false,
            source: 'https://vju.ac.vn/',
            note: 'Học phí ưu đãi ngành Kỹ thuật xây dựng tại VJU là 35 triệu đồng/năm (17,5 triệu/học kỳ).',
          }
        : undefined,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: `Điểm chuẩn THPT năm 2026 (${vjuCode}) tại ĐH Việt Nhật – ĐHQGHN, thang 30.`,
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: `Điểm chuẩn THPT năm 2025 (${vjuCode}) tại ĐH Việt Nhật – ĐHQGHN, thang 30.`,
      },
    ],
  }),
);

// 3. SIS-VNU — Trường Khoa học Liên ngành và Nghệ thuật – ĐHQG Hà Nội (10 ngành)
const SIS_COMBO_MGMT = ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'];
const sisVnuMajors = [
  ['SIS-VNU-2026-001', '7229042', 'Quản lý giải trí và sự kiện', 'media', SIS_COMBO_MGMT, 24.5, 'thpt', 4],
  ['SIS-VNU-2026-002', '7340115', 'Quản trị thương hiệu', 'business', SIS_COMBO_MGMT, 23.57, 'thpt', 4, 'Bản tiếng Việt đạt 23,57 điểm; bản tiếng Anh đạt 22,00 điểm năm 2026.'],
  ['SIS-VNU-2026-003', '7900205', 'Quản trị tài nguyên di sản', 'social', SIS_COMBO_MGMT, 22.75, 'thpt', 4],
  ['SIS-VNU-2026-004', '7320106', 'Công nghệ truyền thông', 'media', SIS_COMBO_MGMT, 22.75, 'thpt', 4],
  ['SIS-VNU-2026-005', '7900204', 'Quản trị đô thị thông minh và bền vững', 'environment', ['A00', 'A01', 'D01', 'D07', 'D10'], 20.75, 'thpt', 4],
  ['SIS-VNU-2026-006', '7210403', 'Thiết kế sáng tạo – Đồ họa công nghệ số', 'media', ['H00', 'H02'], 23.3, 'aptitude-thpt', 4, 'Bắt buộc dự thi môn Năng khiếu (tổ hợp H00, H02) kết hợp kết quả học tập/THPT.'],
  ['SIS-VNU-2026-007', '7580108', 'Thiết kế sáng tạo – Nội thất bền vững', 'media', ['H00', 'H02'], 22.45, 'aptitude-thpt', 4, 'Bắt buộc dự thi môn Năng khiếu (tổ hợp H00, H02) kết hợp kết quả học tập/THPT.'],
  ['SIS-VNU-2026-008', '7210404', 'Thiết kế sáng tạo – Thời trang và sáng tạo', 'media', ['H00', 'H02'], 21.8, 'aptitude-thpt', 4, 'Bắt buộc dự thi môn Năng khiếu (tổ hợp H00, H02) kết hợp kết quả học tập/THPT.'],
  ['SIS-VNU-2026-009', '7210301', 'Nghệ thuật thị giác (Nhiếp ảnh mỹ thuật & Tạo hình đương đại)', 'media', ['H00', 'H02'], 20.9, 'aptitude-thpt', 4, 'Bắt buộc dự thi môn Năng khiếu (tổ hợp H00, H02) kết hợp kết quả học tập/THPT.'],
  ['SIS-VNU-2026-010', '7580101', 'Kiến trúc và thiết kế cảnh quan', 'engineering', ['V00', 'V01', 'V02', 'V10'], 20.01, 'aptitude-thpt', 5, 'Chương trình Kiến trúc sư 5 năm; xét tổ hợp năng khiếu vẽ V00, V01, V02, V10.'],
].map(([id, code, name, field, combinations, v2026, method, years, extraNote]) =>
  buildMajor({
    id,
    universityId: 'SIS-VNU',
    code,
    name,
    field,
    combinations,
    durationYears: years,
    extraNote,
    scores: [
      {
        year: 2026,
        method,
        value: v2026,
        scale: 30,
        note:
          method === 'aptitude-thpt'
            ? 'Điểm chuẩn kết hợp THPT/HSA và thi Năng khiếu năm 2026 tại VNU-SIS (QHK), thang 30.'
            : 'Điểm chuẩn THPT năm 2026 tại Trường Khoa học Liên ngành và Nghệ thuật – ĐHQGHN (QHK), thang 30.',
      },
    ],
  }),
);

// 4. VNUF — Trường Đại học Lâm nghiệp (25 ngành tại cơ sở chính Xuân Mai, Hà Nội)
const VNUF_COMBO_BIZ = ['A01', 'C00', 'D01', 'D14', 'D15', 'X01'];
const VNUF_COMBO_TECH = ['A00', 'A01', 'C01', 'D01'];
const VNUF_COMBO_BIO = ['A00', 'A01', 'B00', 'B03', 'C02', 'D01'];
const vnufMajors = [
  ['VNUF-2026-001', '7310101', 'Kinh tế', 'business', VNUF_COMBO_BIZ, 15.0, 16.2],
  ['VNUF-2026-002', '7340101', 'Quản trị kinh doanh', 'business', VNUF_COMBO_BIZ, 15.0, 15.2],
  ['VNUF-2026-003', '7340116', 'Bất động sản', 'business', ['C00', 'C03', 'C04', 'D01'], 15.0, 15.5],
  ['VNUF-2026-004', '7340201', 'Tài chính – Ngân hàng', 'business', VNUF_COMBO_BIZ, 15.0, 17.0],
  ['VNUF-2026-005', '7340301', 'Kế toán', 'business', VNUF_COMBO_BIZ, 15.0, 16.0],
  ['VNUF-2026-006', '7420201', 'Công nghệ sinh học', 'bio', VNUF_COMBO_BIO, 15.0, 15.0],
  ['VNUF-2026-007', '7480104', 'Hệ thống thông tin', 'it', ['A00', 'A01', 'C01', 'C02', 'D01'], 15.0, 15.2],
  ['VNUF-2026-008', '7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', VNUF_COMBO_TECH, 15.0, 15.3],
  ['VNUF-2026-009', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', VNUF_COMBO_TECH, 15.0, 15.2],
  ['VNUF-2026-010', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', VNUF_COMBO_BIZ, 15.0, 16.5],
  ['VNUF-2026-011', '7520103', 'Kỹ thuật cơ khí', 'engineering', VNUF_COMBO_TECH, 15.0, 16.5],
  ['VNUF-2026-012', '7520118', 'Kỹ thuật hệ thống công nghiệp', 'engineering', VNUF_COMBO_TECH, 15.0, 20.1],
  ['VNUF-2026-013', '7549001', 'Công nghệ chế biến lâm sản', 'engineering', ['A00', 'D01', 'D07'], 15.0, 15.0],
  ['VNUF-2026-014', '7580102', 'Kiến trúc cảnh quan', 'engineering', ['A00', 'D01', 'V01'], 15.0, 16.0, 5, 'Xét tổ hợp văn hóa hoặc kết hợp môn Năng khiếu vẽ (V01).'],
  ['VNUF-2026-015', '7580108', 'Thiết kế nội thất', 'media', ['A00', 'D01', 'H00'], 15.0, 16.5, 4.5, 'Xét tổ hợp văn hóa hoặc kết hợp môn Năng khiếu vẽ (H00).'],
  ['VNUF-2026-016', '7580201', 'Kỹ thuật xây dựng', 'engineering', VNUF_COMBO_TECH, 15.0, 15.2],
  ['VNUF-2026-017', '7620105', 'Chăn nuôi', 'bio', VNUF_COMBO_BIO, 15.0, 16.5],
  ['VNUF-2026-018', '7620110', 'Khoa học cây trồng', 'bio', VNUF_COMBO_BIO, 15.0, 19.0],
  ['VNUF-2026-019', '7620205', 'Lâm sinh', 'bio', VNUF_COMBO_BIO, 15.0, 15.0],
  ['VNUF-2026-020', '7620210', 'Lâm nghiệp', 'bio', VNUF_COMBO_BIO, 15.0, 15.0],
  ['VNUF-2026-021', '7620211', 'Quản lý tài nguyên rừng', 'environment', VNUF_COMBO_BIO, 15.0, 15.0],
  ['VNUF-2026-022', '7640101', 'Thú y', 'bio', ['A00', 'B00', 'B03', 'D08'], 15.0, 15.5, 5],
  ['VNUF-2026-023', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 15.0, 16.7],
  ['VNUF-2026-024', '7850101', 'Quản lý tài nguyên và môi trường', 'environment', ['A00', 'B00', 'D01', 'D07'], 15.0, 15.0],
  ['VNUF-2026-025', '7850103', 'Quản lý đất đai', 'environment', ['C04', 'D01', 'D14', 'D15', 'X01'], 15.0, 16.6],
].map(([id, code, name, field, combinations, v2026, v2025, years, extraNote]) =>
  buildMajor({
    id,
    universityId: 'VNUF',
    code,
    name,
    field,
    combinations,
    durationYears: years,
    extraNote,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại cơ sở chính Xuân Mai (Hà Nội), mã LNH, thang 30.',
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2025 tại cơ sở chính Xuân Mai (Hà Nội), mã LNH, thang 30.',
      },
    ],
  }),
);

// 5. KMA — Học viện Kỹ thuật Mật mã (3 ngành tại cơ sở Hà Nội)
const kmaMajors = [
  ['KMA-2026-001', '7480202', 'An toàn thông tin', 'it', ['A00', 'A01', 'C01', 'X06', 'X26'], 25.8, 24.42],
  ['KMA-2026-002', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'X06', 'X26'], 24.63, 24.17],
  ['KMA-2026-003', '7520207', 'Kỹ thuật điện tử – viễn thông', 'engineering', ['A00', 'A01', 'X06', 'X07'], 23.96, 23.1],
].map(([id, code, name, field, combinations, v2026, v2025]) =>
  buildMajor({
    id,
    universityId: 'KMA',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại cơ sở Hà Nội (KMA), thang 30.',
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2025 tại cơ sở Hà Nội (KMA), thang 30.',
      },
    ],
  }),
);

// 6. VATM — Học viện Y – Dược học cổ truyền Việt Nam (3 ngành)
const vatmMajors = [
  ['VATM-2026-001', '7720101', 'Y khoa', 'health', ['B00', 'B03', 'A02', 'D08', 'X14'], 24.5, 24.25, 6, 58_000_000],
  ['VATM-2026-002', '7720115', 'Y học cổ truyền', 'health', ['B00', 'B03', 'A02', 'D08', 'X14'], 22.3, 21.0, 6, 56_000_000],
  ['VATM-2026-003', '7720201', 'Dược học', 'health', ['A00', 'B00', 'C02', 'D07', 'X10'], 22.0, 21.35, 5, 56_000_000],
].map(([id, code, name, field, combinations, v2026, v2025, years, fee2026]) =>
  buildMajor({
    id,
    universityId: 'VATM',
    code,
    name,
    field,
    combinations,
    durationYears: years,
    durationNote: `Chương trình đào tạo ${years} năm tại Học viện Y – Dược học cổ truyền Việt Nam.`,
    tuitionOverride: {
      value: 27_600_000,
      maxValue: fee2026,
      period: 'năm học',
      year: '2025–2027',
      approximate: true,
      source: 'https://vutm.edu.vn/',
      note: `Học phí 2025–2026 khoảng 27,6–31 triệu/năm; dự kiến theo tự chủ 2026–2027 khoảng ${(fee2026 / 1_000_000).toLocaleString('vi-VN')} triệu/năm.`,
    },
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại Học viện Y – Dược học cổ truyền Việt Nam (HYD), thang 30.',
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2025 tại Học viện Y – Dược học cổ truyền Việt Nam (HYD), thang 30.',
      },
    ],
  }),
);

// 7. HUNRE — Trường Đại học Tài nguyên và Môi trường Hà Nội (19 ngành)
const HUNRE_COMBO_ENV = ['A00', 'A01', 'B00', 'D01', 'D07'];
const HUNRE_COMBO_BIZ = ['A00', 'A01', 'C00', 'D01'];
const hunreMajors = [
  ['HUNRE-2026-001', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', HUNRE_COMBO_BIZ, 23.75, 116.67],
  ['HUNRE-2026-002', '7340115', 'Marketing', 'business', HUNRE_COMBO_BIZ, 23.0, 112.67],
  ['HUNRE-2026-003', '7340101', 'Quản trị kinh doanh', 'business', HUNRE_COMBO_BIZ, 22.85, 111.87],
  ['HUNRE-2026-004', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['C00', 'D01', 'D14', 'D15'], 22.5, 110.0],
  ['HUNRE-2026-005', '7340301', 'Kế toán', 'business', HUNRE_COMBO_BIZ, 22.25, 108.67],
  ['HUNRE-2026-006', '7810201', 'Quản trị khách sạn', 'tourism', ['C00', 'D01', 'D14', 'D15'], 21.0, null],
  ['HUNRE-2026-007', '7850101', 'Quản lý tài nguyên và môi trường', 'environment', HUNRE_COMBO_ENV, 20.95, null],
  ['HUNRE-2026-008', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01'], 20.0, null],
  ['HUNRE-2026-009', '7850103', 'Quản lý đất đai', 'environment', ['A00', 'A01', 'C04', 'D01'], 19.25, null],
  ['HUNRE-2026-010', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 15.0, 70.0],
  ['HUNRE-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.0, null],
  ['HUNRE-2026-012', '7510406', 'Công nghệ kỹ thuật môi trường', 'environment', HUNRE_COMBO_ENV, 15.0, 70.0],
  ['HUNRE-2026-013', '7440301', 'Khoa học môi trường', 'environment', HUNRE_COMBO_ENV, 15.0, 70.0],
  ['HUNRE-2026-014', '7520503', 'Kỹ thuật trắc địa – bản đồ', 'engineering', ['A00', 'A01', 'D01', 'D10'], 15.0, 70.0],
  ['HUNRE-2026-015', '7520501', 'Kỹ thuật địa chất', 'engineering', ['A00', 'A01', 'D01', 'D10'], 15.0, 70.0],
  ['HUNRE-2026-016', '7440222', 'Khí tượng và khí hậu học', 'science', ['A00', 'A01', 'D01', 'D10'], 15.0, 70.0],
  ['HUNRE-2026-017', '7440224', 'Thủy văn học', 'science', ['A00', 'A01', 'D01', 'D10'], 15.0, 70.0],
  ['HUNRE-2026-018', '7440298', 'Biến đổi khí hậu và phát triển bền vững', 'environment', HUNRE_COMBO_ENV, 15.0, 70.0],
  ['HUNRE-2026-019', '7850199', 'Quản lý biển', 'environment', ['A00', 'A01', 'C00', 'D01'], 15.0, null],
].map(([id, code, name, field, combinations, v2026, hsa2026]) => {
  const scores = [
    {
      year: 2026,
      method: 'thpt',
      value: v2026,
      scale: 30,
      note: 'Điểm chuẩn THPT năm 2026 tại ĐH Tài nguyên và Môi trường Hà Nội (DMT), thang 30.',
    },
  ];
  if (hsa2026 !== null) {
    scores.push({
      year: 2026,
      method: 'hsa',
      value: hsa2026,
      scale: 150,
      note: 'Điểm chuẩn phương thức xét kết quả thi ĐGNL ĐHQGHN (HSA) năm 2026 tại HUNRE, thang 150.',
    });
  }
  return buildMajor({
    id,
    universityId: 'HUNRE',
    code,
    name,
    field,
    combinations,
    scores,
  });
});

// 8. ULSA — Trường Đại học Lao động – Xã hội (14 ngành tại Trụ sở chính Hà Nội)
const ULSA_COMBO_BIZ = ['A00', 'A01', 'D01', 'X25'];
const ULSA_COMBO_SOC = ['C00', 'D01', 'D14', 'D15', 'X74'];
const ulsaMajors = [
  ['ULSA-2026-001', '7310401', 'Tâm lý học', 'social', ULSA_COMBO_SOC, 24.78, 22.8],
  ['ULSA-2026-002', '7760101', 'Công tác xã hội', 'social', ULSA_COMBO_SOC, 24.32, 22.1],
  ['ULSA-2026-003', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 23.54, 20.5],
  ['ULSA-2026-004', '7340404', 'Quản trị nhân lực', 'business', [...ULSA_COMBO_BIZ, 'C00'], 23.42, 15.0],
  ['ULSA-2026-005', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ULSA_COMBO_SOC, 23.34, 17.78],
  ['ULSA-2026-006', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01', 'X25'], 23.02, 18.0],
  ['ULSA-2026-007', '7340101', 'Quản trị kinh doanh', 'business', ULSA_COMBO_BIZ, 21.69, 14.0],
  ['ULSA-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', ULSA_COMBO_BIZ, 21.02, 14.0],
  ['ULSA-2026-009', '7310101', 'Kinh tế (Kinh tế lao động / Kinh tế số)', 'business', ULSA_COMBO_BIZ, 17.0, 18.2, 'Năm 2026: Kinh tế lao động 17,00 điểm, Kinh tế số 21,53 điểm.'],
  ['ULSA-2026-010', '7340204', 'Bảo hiểm', 'business', ULSA_COMBO_BIZ, 17.0, 14.0],
  ['ULSA-2026-011', '7340301', 'Kế toán', 'business', ULSA_COMBO_BIZ, 17.5, 14.0],
  ['ULSA-2026-012', '7340302', 'Kiểm toán', 'business', ULSA_COMBO_BIZ, 17.5, 14.0],
  ['ULSA-2026-013', '7340405', 'Hệ thống thông tin quản lý', 'it', ['A00', 'A01', 'D01', 'X06'], 17.0, 14.0],
  ['ULSA-2026-014', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 17.5, 14.0],
].map(([id, code, name, field, combinations, v2026, v2025, extraNote]) =>
  buildMajor({
    id,
    universityId: 'ULSA',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại Trụ sở chính Hà Nội – ĐH Lao động – Xã hội (DLX), thang 30.',
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2025 tại Trụ sở chính Hà Nội (DLX), thang 30.',
      },
    ],
  }),
);

// 9. APD — Học viện Chính sách và Phát triển (13 ngành tại Hà Nội)
const APD_COMBO_ECON = ['A00', 'A01', 'D01', 'D07'];
const APD_COMBO_LAW = ['A00', 'A01', 'C00', 'D01', 'D09'];
const apdMajors = [
  ['APD-2026-001', '7340301', 'Kế toán', 'business', APD_COMBO_ECON, 23.93],
  ['APD-2026-002', '7310109', 'Kinh tế số', 'business', APD_COMBO_ECON, 23.24],
  ['APD-2026-003', '7340302', 'Kiểm toán', 'business', APD_COMBO_ECON, 22.06],
  ['APD-2026-004', '7340115', 'Marketing', 'business', APD_COMBO_ECON, 21.94],
  ['APD-2026-005', '7310106', 'Kinh tế quốc tế', 'business', APD_COMBO_ECON, 21.8],
  ['APD-2026-006', '7310105', 'Kinh tế phát triển', 'business', APD_COMBO_ECON, 21.33],
  ['APD-2026-007', '7380107', 'Luật kinh tế', 'law', APD_COMBO_LAW, 21.23],
  ['APD-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', APD_COMBO_ECON, 20.98],
  ['APD-2026-009', '7340101', 'Quản trị kinh doanh', 'business', APD_COMBO_ECON, 20.57],
  ['APD-2026-010', '7310101', 'Kinh tế', 'business', APD_COMBO_ECON, 20.52],
  ['APD-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D09', 'D10'], 20.52],
  ['APD-2026-012', '7310104', 'Kinh tế đầu tư', 'business', APD_COMBO_ECON, 19.3],
  ['APD-2026-013', '7310205', 'Quản lý nhà nước', 'social', APD_COMBO_LAW, 19.25],
].map(([id, code, name, field, combinations, v2026]) =>
  buildMajor({
    id,
    universityId: 'APD',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn quy đổi về thang 30 năm 2026 tại Trụ sở chính Hà Nội – Học viện Chính sách và Phát triển (HCP).',
      },
    ],
  }),
);

// 10. VCA — Học viện Tòa án (1 ngành)
const vcaMajors = [
  buildMajor({
    id: 'VCA-2026-001',
    universityId: 'VCA',
    code: '7380101',
    name: 'Luật',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'D01'],
    extraNote:
      'Điểm chuẩn năm 2026 khu vực phía Bắc dao động từ 21,88 đến 24,18 điểm tùy tổ hợp và giới tính (tổ hợp A00 lấy cao nhất; khu vực phía Nam 20,67–22,97 điểm).',
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: 24.18,
        scale: 30,
        combinations: ['A00', 'A01', 'C00', 'D01'],
        combinationScope: 'programme-list',
        note: 'Mức trần điểm chuẩn THPT năm 2026 khu vực phía Bắc tại Học viện Tòa án (tổ hợp A00 đạt 24,18; các tổ hợp khác từ 21,88 điểm).',
      },
      {
        year: 2025,
        method: 'thpt',
        value: 23.0,
        scale: 30,
        combinations: ['A00', 'A01', 'C00', 'D01'],
        combinationScope: 'programme-list',
        note: 'Điểm chuẩn THPT năm 2025 tại Học viện Tòa án (cao nhất 23,00 điểm đối với thí sinh Nữ phía Bắc; phổ chung 21,03–23,00).',
      },
    ],
  }),
];

// 11. HVKS — Trường Đại học Kiểm sát Hà Nội (2 ngành)
const hvksMajors = [
  buildMajor({
    id: 'HVKS-2026-001',
    universityId: 'HVKS',
    code: '7380101',
    name: 'Luật',
    field: 'law',
    combinations: ['A00', 'A01', 'C00', 'C01', 'C03', 'C04', 'D01'],
    extraNote:
      'Chuyên ngành Kiểm sát (có sơ tuyển) khu vực miền Bắc năm 2026 lấy 25,65 điểm (Nam) và 26,32 điểm (Nữ); hệ Luật đại trà tại Hà Nội lấy 23,40 điểm.',
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: 23.4,
        scale: 30,
        note: 'Điểm chuẩn hệ Luật đại trà năm 2026 tại Hà Nội (23,40 điểm); chuyên ngành Kiểm sát miền Bắc lấy 25,65–26,32 điểm (Nam/Nữ).',
      },
    ],
  }),
  buildMajor({
    id: 'HVKS-2026-002',
    universityId: 'HVKS',
    code: '7380107',
    name: 'Luật kinh tế (định hướng Luật thương mại)',
    field: 'law',
    combinations: ['A00', 'A01', 'C01', 'C03', 'C04', 'D01', 'D07'],
    extraNote:
      'Đào tạo chuyên sâu pháp luật kinh doanh – thương mại (không yêu cầu sơ tuyển ngành Kiểm sát).',
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: 23.9,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 ngành Luật kinh tế tại Trụ sở chính Hà Nội – ĐH Kiểm sát (DKS), thang 30.',
      },
    ],
  }),
];

// 12. HNMU — Trường Đại học Thủ đô Hà Nội (18 ngành)
const HNMU_PED_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://hnmu.edu.vn/',
  note: 'Ngành đào tạo giáo viên được miễn 100% học phí và hỗ trợ 3,63 triệu đồng/tháng sinh hoạt phí theo Nghị định 116/2020/NĐ-CP.',
};

const hnmuMajors = [
  ['HNMU-2026-001', '7140247', 'Sư phạm Khoa học tự nhiên', 'education', ['A01', 'B00', 'D07', 'D08'], 22.0, 2026, true],
  ['HNMU-2026-002', '7140218', 'Sư phạm Lịch sử', 'education', ['C00', 'C03', 'C19', 'D14', 'X70'], 27.38, 2025, true, 'Tổ hợp C00 lấy 27,38 điểm; các tổ hợp C03, C19, D14, X70 lấy 28,13 điểm năm 2025.'],
  ['HNMU-2026-003', '7140217', 'Sư phạm Ngữ văn', 'education', ['C00', 'C03', 'C04', 'C14', 'D01', 'D04', 'X01'], 27.35, 2025, true, 'Tổ hợp C00 lấy 27,35 điểm; các tổ hợp C03, C04, C14, D01, D04, X01 lấy 28,10 điểm năm 2025.'],
  ['HNMU-2026-004', '7140209', 'Sư phạm Toán học', 'education', ['A00', 'A01', 'A02', 'C01'], 27.34, 2025, true],
  ['HNMU-2026-005', '7140211', 'Sư phạm Vật lý', 'education', ['A00', 'A01', 'A02', 'C01'], 26.27, 2025, true],
  ['HNMU-2026-006', '7140231', 'Sư phạm Tiếng Anh', 'education', ['D01', 'D04', 'D14', 'D15', 'D66'], 25.89, 2025, true],
  ['HNMU-2026-007', '7140202', 'Giáo dục Tiểu học', 'education', ['D01', 'C03', 'C04', 'C14'], 25.33, 2025, true],
  ['HNMU-2026-008', '7140201', 'Giáo dục Mầm non', 'education', ['C03', 'C04', 'C14', 'D01', 'D04', 'X01'], 24.25, 2025, true],
  ['HNMU-2026-009', '7140203', 'Giáo dục Đặc biệt', 'education', ['D01', 'D04', 'D14', 'D15', 'D66', 'X78'], 24.17, 2025, true],
  ['HNMU-2026-010', '7460112', 'Toán ứng dụng', 'science', ['A00', 'A01', 'D01', 'D07'], 23.62, 2026, false, 'Năm 2025 đạt 24,44 điểm.'],
  ['HNMU-2026-011', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 22.87, 2026, false, 'Năm 2025 đạt 23,40 điểm.'],
  ['HNMU-2026-012', '7310110', 'Quản lý kinh tế', 'business', ['A00', 'C00', 'D01', 'D14'], 22.75, 2026, false, 'Năm 2025 đạt 21,23 điểm.'],
  ['HNMU-2026-013', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'D01', 'D07', 'X01'], 22.6, 2026, false, 'Năm 2025 đạt 22,85 điểm.'],
  ['HNMU-2026-014', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['D01', 'D14', 'D15', 'X78'], 22.2, 2026, false, 'Năm 2025 đạt 23,96 điểm.'],
  ['HNMU-2026-015', '7380101', 'Luật', 'law', ['D01', 'D14', 'D15', 'D66'], 25.38, 2025, false],
  ['HNMU-2026-016', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D14', 'D15', 'D66'], 25.32, 2025, false],
  ['HNMU-2026-017', '7760101', 'Công tác xã hội', 'social', ['C00', 'D01', 'D14', 'D15'], 24.66, 2025, false],
  ['HNMU-2026-018', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A01', 'D01', 'D07', 'D08'], 23.66, 2025, false],
  ['HNMU-2026-019', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 22.95, 2025, false],
].map(([id, code, name, field, combinations, value, year, isPed, extraNote]) =>
  buildMajor({
    id,
    universityId: 'HNMU',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isPed ? HNMU_PED_TUITION : undefined,
    extraNote,
    scores: [
      {
        year,
        method: 'thpt',
        value,
        scale: 30,
        note: `Điểm chuẩn THPT năm ${year} tại Trường ĐH Thủ đô Hà Nội (HNM), thang 30.`,
      },
    ],
  }),
);

// 13. VWA — Học viện Phụ nữ Việt Nam (12 ngành tại cơ sở Hà Nội)
const VWA_COMBO_SOC = ['A00', 'A01', 'C00', 'C03', 'D01', 'D14', 'D15'];
const VWA_COMBO_BIZ = ['A00', 'A01', 'C03', 'D01', 'D07', 'X26'];
const vwaMajors = [
  ['VWA-2026-001', '7320104', 'Truyền thông đa phương tiện', 'media', ['C00', 'C03', 'D01', 'D14', 'D15'], 26.1, 'Tổ hợp C00/D01 đạt 26,10 điểm; C03/D14/D15 đạt 25,60 điểm.'],
  ['VWA-2026-002', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', VWA_COMBO_SOC, 25.17, 'Tổ hợp A00/D01 đạt 25,17 điểm; A01/C03/D14/D15 đạt 24,67; C00 đạt 24,17 điểm.'],
  ['VWA-2026-003', '7760101', 'Công tác xã hội', 'social', ['C00', 'C03', 'D01', 'D14', 'D15'], 25.0, 'Tổ hợp D01 đạt 25,00 điểm; C03/D14/D15 đạt 24,50; C00 đạt 24,00 điểm.'],
  ['VWA-2026-004', '7340115', 'Marketing', 'business', VWA_COMBO_SOC, 24.85, 'Tổ hợp A00/C00/D01 đạt 24,85 điểm; A01/C03/D14/D15 đạt 24,35 điểm.'],
  ['VWA-2026-005', '7310401', 'Tâm lý học', 'social', ['C00', 'C03', 'D01', 'D14', 'D15'], 24.6, 'Tổ hợp C00/D01 đạt 24,60 điểm; C03/D14/D15 đạt 24,10 điểm.'],
  ['VWA-2026-006', '7340101', 'Quản trị kinh doanh', 'business', VWA_COMBO_SOC, 24.52, 'Hệ đại trà A00/C00/D01 đạt 24,52 điểm (hệ Chất lượng cao 17,50–18,00 điểm).'],
  ['VWA-2026-007', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'], 24.0, 'Tổ hợp A00/D01 đạt 24,00 điểm; A01/D14/D15 đạt 23,50; C00 đạt 23,00 điểm.'],
  ['VWA-2026-008', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'], 23.5, 'Tổ hợp A00/D01 đạt 23,50 điểm; A01/D14/D15 đạt 23,00; C00 đạt 22,50 điểm.'],
  ['VWA-2026-009', '7310101', 'Kinh tế', 'business', VWA_COMBO_BIZ, 23.25, 'Hệ đại trà A00/D01 đạt 23,25 điểm (A01/C03/D07/X26 đạt 22,75; hệ CLC 17,50–18,00 điểm).'],
  ['VWA-2026-010', '7310109', 'Kinh tế số', 'business', VWA_COMBO_BIZ, 23.25, 'Tổ hợp A00/D01 đạt 23,25 điểm; A01/C03/D07/X26 đạt 22,75 điểm.'],
  ['VWA-2026-011', '7310399', 'Giới và Phát triển', 'social', ['C00', 'C03', 'D01', 'D09', 'D14', 'D15'], 22.85, 'Tổ hợp D01 đạt 22,85 điểm; C03/D09/D14/D15 đạt 22,35; C00 đạt 21,85 điểm.'],
  ['VWA-2026-012', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D09', 'X06', 'X26'], 21.8, 'Tổ hợp A00/D01 đạt 21,80 điểm; A01/D09/X06/X26 đạt 21,30 điểm.'],
].map(([id, code, name, field, combinations, v2026, extraNote]) =>
  buildMajor({
    id,
    universityId: 'VWA',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại cơ sở Hà Nội – Học viện Phụ nữ Việt Nam (HPN), thang 30.',
      },
    ],
  }),
);

// 14. VYA — Học viện Thanh thiếu niên Việt Nam (9 ngành tại cơ sở Hà Nội)
const VYA_COMBO_SOC = ['C00', 'D01', 'D10', 'X74'];
const VYA_COMBO_TECH = ['A00', 'A04', 'D01', 'D10'];
const VYA_FREE_TUITION = {
  value: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://tuyensinh.vya.edu.vn/',
  note: 'Miễn 100% học phí theo Điều 15 Nghị định 238/2025/NĐ-CP đối với ngành Xây dựng Đảng và chính quyền nhà nước.',
};

const vyaMajors = [
  ['VYA-2026-001', '7310401', 'Tâm lý học', 'social', VYA_COMBO_SOC, 22.0, 25.3, false],
  ['VYA-2026-002', '7310202', 'Xây dựng Đảng và chính quyền nhà nước', 'social', VYA_COMBO_SOC, 21.0, 24.0, true],
  ['VYA-2026-003', '7310205', 'Quản lý nhà nước', 'social', VYA_COMBO_SOC, 21.0, 24.1, false],
  ['VYA-2026-004', '7760101', 'Công tác xã hội', 'social', VYA_COMBO_SOC, 21.0, 24.5, false],
  ['VYA-2026-005', '7320108', 'Quan hệ công chúng', 'media', VYA_COMBO_SOC, 20.0, 25.8, false],
  ['VYA-2026-006', '7380101', 'Luật', 'law', ['A00', ...VYA_COMBO_SOC], 20.0, 24.8, false],
  ['VYA-2026-007', '7760102', 'Công tác thanh thiếu niên', 'social', VYA_COMBO_SOC, 20.0, 23.8, false],
  ['VYA-2026-008', '7310101', 'Kinh tế', 'business', VYA_COMBO_TECH, 18.5, 21.0, false],
  ['VYA-2026-009', '7480201', 'Công nghệ thông tin', 'it', VYA_COMBO_TECH, 17.0, 20.0, false],
].map(([id, code, name, field, combinations, v2026, v2025, isFree]) =>
  buildMajor({
    id,
    universityId: 'VYA',
    code,
    name,
    field,
    combinations,
    tuitionOverride: isFree ? VYA_FREE_TUITION : undefined,
    scores: [
      {
        year: 2026,
        method: 'thpt',
        value: v2026,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2026 tại cơ sở Hà Nội – Học viện Thanh thiếu niên Việt Nam (HTN), thang 30.',
      },
      {
        year: 2025,
        method: 'thpt',
        value: v2025,
        scale: 30,
        note: 'Điểm chuẩn THPT năm 2025 tại cơ sở Hà Nội (HTN), thang 30.',
      },
    ],
  }),
);

export const nwNorthVnuSpecMajors = [
  ...isVnuMajors,
  ...vjuMajors,
  ...sisVnuMajors,
  ...vnufMajors,
  ...kmaMajors,
  ...vatmMajors,
  ...hunreMajors,
  ...ulsaMajors,
  ...apdMajors,
  ...vcaMajors,
  ...hvksMajors,
  ...hnmuMajors,
  ...vwaMajors,
  ...vyaMajors,
];

// Kiểm tra tự động tính nhất quán cụm địa điểm ngay khi nạp module
for (const [uid, loc] of Object.entries(nwNorthVnuSpecLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
