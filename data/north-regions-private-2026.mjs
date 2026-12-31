import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-27';

const makeSource = (url, title, kind = 'official') => ({ url, title, kind, checkedAt });

const SCHOOL_DEFS = [
  // Hà Nội — Tư thục & Công lập mở rộng (8 trường)
  [
    'FPT-HN',
    'Trường Đại học FPT Hà Nội',
    'FPT',
    'Hà Nội',
    'Trường tại Hà Nội',
    'private',
    'https://daihoc.fpt.edu.vn/',
    'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
    'Đào tạo định hướng công nghệ, thiết kế số, kinh doanh, quản trị và ngôn ngữ tại Khu CNC Hòa Lạc.',
    '14 ngành/chuyên ngành trọng điểm bậc ĐH chính quy năm 2026 tại cơ sở Hòa Lạc; xét tuyển kết hợp điểm thi THPT và học bạ lớp 12 cùng xếp hạng SchoolRank.',
  ],
  [
    'PHENIKAA',
    'Trường Đại học Phenikaa',
    'PKA',
    'Hà Nội',
    'Trường tại Hà Nội',
    'private',
    'https://phenikaa-uni.edu.vn/',
    'https://phenikaa-uni.edu.vn/',
    'Đại học đa ngành định hướng đổi mới sáng tạo về công nghệ, kỹ thuật, sức khỏe, kinh tế và ngôn ngữ tại Hà Đông.',
    '18 ngành tiêu biểu từ bảng điểm chuẩn đại học chính quy năm 2026 của Phenikaa (THPT /30, Học bạ, ĐGNL HSA); chưa bao gồm toàn bộ 80+ chương trình/chuyên ngành.',
  ],
  [
    'VINUNI',
    'Trường Đại học VinUni',
    'VIN',
    'Hà Nội',
    'Trường tại Hà Nội',
    'private',
    'https://vinuni.edu.vn/',
    'https://vinuni.edu.vn/',
    'Đại học tinh hoa phi lợi nhuận giảng dạy bằng tiếng Anh về kinh doanh, kỹ thuật, máy tính và khoa học sức khỏe.',
    '8 ngành đào tạo đại học chính quy theo chuẩn quốc tế; xét tuyển toàn diện (Holistic Review) qua hồ sơ năng lực, IELTS ≥ 6,5 và phỏng vấn, không có điểm chuẩn THPT /30 tĩnh.',
  ],
  [
    'CMC',
    'Trường Đại học CMC',
    'CMC',
    'Hà Nội',
    'Trường tại Hà Nội',
    'private',
    'https://cmcu.edu.vn/',
    'https://cmcu.edu.vn/',
    'Đại học công nghệ số trực thuộc Tập đoàn CMC, đào tạo CNTT, vi mạch, thiết kế, kinh tế và ngôn ngữ.',
    '9 ngành đại học chính quy năm 2026; trường công bố điểm chuẩn THPT trên thang 40 (nhân hệ số môn chính) kèm quy đổi tương đương thang 30.',
  ],
  [
    'TLU-PRIV',
    'Trường Đại học Thăng Long',
    'DTL',
    'Hà Nội',
    'Trường tại Hà Nội',
    'private',
    'https://thanglong.edu.vn/',
    'https://thanglong.edu.vn/',
    'Đại học tư thục đa ngành tại Hà Nội với các khối CNTT, truyền thông, kinh tế, điều dưỡng và ngôn ngữ.',
    '14 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 của Trường ĐH Thăng Long (mã DTL).',
  ],
  [
    'HOU',
    'Trường Đại học Mở Hà Nội',
    'MHN',
    'Hà Nội',
    'Trường tại Hà Nội',
    'public',
    'https://hou.edu.vn/',
    'https://www.tuyensinh-hou.edu.vn/',
    'Đại học công lập tự chủ đa ngành từ công nghệ, kiến trúc – thiết kế, luật, kinh tế đến du lịch và ngôn ngữ.',
    '18 ngành chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 của ĐH Mở Hà Nội; các ngành Kiến trúc/Thiết kế kết hợp thi năng khiếu.',
  ],
  [
    'USTH',
    'Trường Đại học Khoa học và Công nghệ Hà Nội',
    'KCN',
    'Hà Nội',
    'Trường tại Hà Nội',
    'public',
    'https://usth.edu.vn/',
    'https://usth.edu.vn/',
    'Trường công lập quốc tế (ĐH Việt Pháp) trực thuộc Viện Hàn lâm KH&CN Việt Nam, đào tạo STEM, dược và hàng không.',
    '13 ngành đại học đối chiếu từ công bố năm 2026; chương trình chuẩn 3 năm theo chuẩn Bologna (riêng Dược học 5 năm, Kỹ thuật hàng không xét tuyển đặc thù).',
  ],
  [
    'UTT',
    'Trường Đại học Công nghệ Giao thông Vận tải',
    'GTA',
    'Hà Nội',
    'Trường tại Hà Nội',
    'public',
    'https://utt.edu.vn/',
    'https://utt.edu.vn/',
    'Đại học công lập trọng điểm về công nghệ kỹ thuật giao thông, ô tô, cơ điện tử, CNTT, logistics và kinh tế xây dựng.',
    '13 ngành tiêu biểu tại cơ sở chính Hà Nội đối chiếu từ bảng điểm chuẩn THPT năm 2026 của ĐH Công nghệ GTVT.',
  ],
  // Hải Phòng — Công lập (3 trường)
  [
    'VMU',
    'Trường Đại học Hàng hải Việt Nam',
    'HHA',
    'TP. Hải Phòng',
    'Trường miền Bắc khác',
    'public',
    'https://vimaru.edu.vn/',
    'https://tuyensinh.vimaru.edu.vn/',
    'Trường công lập trọng điểm quốc gia về hàng hải, đóng tàu, logistics, kinh tế vận tải biển và kỹ thuật công nghệ.',
    '15 ngành chính quy đối chiếu từ điểm chuẩn THPT năm 2026 (quy đổi theo tổ hợp gốc D01) tại cơ sở chính Hải Phòng.',
  ],
  [
    'HPMU',
    'Trường Đại học Y Dược Hải Phòng',
    'YPB',
    'TP. Hải Phòng',
    'Trường miền Bắc khác',
    'public',
    'https://hpmu.edu.vn/',
    'https://tuyensinh.hpmu.edu.vn/',
    'Đại học công lập chuyên ngành khoa học sức khỏe trực thuộc Bộ Y tế tại TP. Hải Phòng.',
    'Đủ 7/7 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 của Trường ĐH Y Dược Hải Phòng.',
  ],
  [
    'HPU',
    'Trường Đại học Hải Phòng',
    'THP',
    'TP. Hải Phòng',
    'Trường miền Bắc khác',
    'public',
    'https://dhhp.edu.vn/',
    'https://dhhp.edu.vn/',
    'Đại học công lập đa ngành trực thuộc UBND TP. Hải Phòng, mạnh về sư phạm, kinh tế, ngôn ngữ, CNTT và kỹ thuật.',
    '14 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn năm 2026 của Trường ĐH Hải Phòng; khối Sư phạm áp dụng NĐ 116.',
  ],
  // Đại học Thái Nguyên — Công lập (4 trường)
  [
    'TNUT',
    'Trường Đại học Kỹ thuật Công nghiệp – ĐH Thái Nguyên',
    'DTK',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tnut.edu.vn/',
    'https://admission.tnut.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên chuyên đào tạo kỹ thuật cơ khí, điện – điện tử, tự động hóa, xây dựng và quản lý công nghiệp.',
    '10 ngành chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 của ĐH Kỹ thuật Công nghiệp Thái Nguyên.',
  ],
  [
    'ICTU',
    'Trường Đại học Công nghệ Thông tin và Truyền thông – ĐH Thái Nguyên',
    'DTC',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://ictu.edu.vn/',
    'https://tuyensinh.ictu.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên chuyên sâu về CNTT, an toàn thông tin, truyền thông số, thiết kế đồ họa và điện tử.',
    '10 ngành chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 tại cơ sở chính Thái Nguyên.',
  ],
  [
    'TUMP',
    'Trường Đại học Y – Dược – ĐH Thái Nguyên',
    'DTY',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tump.edu.vn/',
    'https://tuyensinh.tump.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên đào tạo nhân lực y – dược cho khu vực trung du và miền núi phía Bắc.',
    '7 ngành đại học chính quy chủ lực đối chiếu từ điểm chuẩn THPT năm 2026 của Trường ĐH Y – Dược Thái Nguyên.',
  ],
  [
    'TNUE',
    'Trường Đại học Sư phạm – ĐH Thái Nguyên',
    'DTS',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tnue.edu.vn/',
    'https://tuyensinh.tnue.edu.vn/',
    'Trường sư phạm trọng điểm vùng trung du miền núi phía Bắc trực thuộc Đại học Thái Nguyên.',
    '13 ngành đại học chính quy đối chiếu từ điểm chuẩn THPT năm 2026; các ngành đào tạo giáo viên được miễn 100% học phí theo Nghị định 116.',
  ],
  // Thái Bình & Quảng Ninh — Công lập (2 trường)
  [
    'TBUMP',
    'Trường Đại học Y Dược Thái Bình',
    'YTB',
    'Thái Bình',
    'Trường miền Bắc khác',
    'public',
    'https://tbump.edu.vn/',
    'https://tbump.edu.vn/',
    'Đại học công lập trực thuộc Bộ Y tế đào tạo bác sĩ, dược sĩ và nhân lực y tế tại khu vực đồng bằng sông Hồng.',
    'Đủ 6/6 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2026 của Trường ĐH Y Dược Thái Bình.',
  ],
  [
    'HLU-QN',
    'Trường Đại học Hạ Long',
    'DHL',
    'Quảng Ninh',
    'Trường miền Bắc khác',
    'public',
    'https://uhl.edu.vn/',
    'https://uhl.edu.vn/',
    'Đại học công lập trực thuộc UBND tỉnh Quảng Ninh, thế mạnh du lịch – khách sạn, ngôn ngữ, CNTT, thủy sản và sư phạm.',
    '13 ngành chính quy đối chiếu từ bảng điểm chuẩn đợt 1 năm 2026 (THPT, Học bạ, kết hợp chứng chỉ ngoại ngữ).',
  ],
];

export const northRegionsPrivateUniversities = SCHOOL_DEFS.map(
  ([id, name, code, province, system, institutionType, website, admissionUrl, description, coverage]) => ({
    id,
    name,
    code,
    province,
    website,
    description,
    coverage,
    source: makeSource(admissionUrl, `${name} — Thông tin tuyển sinh đại học 2026`),
    system,
    institutionType,
    region: 'Miền Bắc',
  }),
);

const UNIVERSITY_MAP = new Map(northRegionsPrivateUniversities.map((u) => [u.id, u]));

export const northRegionsPrivateTuitionRanges = {
  'FPT-HN': {
    min: 46.4,
    max: 75.2,
    label: '46,4 – 75,2 triệu/năm (3 kỳ/năm tùy nhóm ngành & giai đoạn)',
    source: 'https://daihoc.fpt.edu.vn/',
  },
  PHENIKAA: {
    min: 25.2,
    max: 160,
    label: '25,2 – 48 triệu/năm (Kinh tế/Kỹ thuật/CNTT); Y/RHM ~150 – 160 triệu/năm (chưa trừ ưu đãi)',
    source: 'https://phenikaa-uni.edu.vn/',
  },
  VINUNI: {
    min: 227,
    max: 530,
    label: '~227 – 530 triệu/năm sau hỗ trợ 35% (niêm yết 349,65 – 815,85 triệu/năm)',
    source: 'https://vinuni.edu.vn/',
  },
  CMC: {
    min: 15.4,
    max: 30,
    label: '15,4 – 30 triệu/năm (Tiêu chuẩn ~15,4–18,2 tr; Song ngữ ~24–30 tr)',
    source: 'https://cmcu.edu.vn/',
  },
  'TLU-PRIV': {
    min: 35.1,
    max: 54,
    label: '35,1 – 54 triệu/năm (tùy ngành đào tạo)',
    source: 'https://thanglong.edu.vn/',
  },
  HOU: {
    min: 16.5,
    max: 25,
    label: '16,5 – 25 triệu/năm (ước tính theo tín chỉ)',
    source: 'https://hou.edu.vn/',
  },
  USTH: {
    min: 59,
    max: 130,
    label: '59 triệu/năm (1 bằng) · 77–79 triệu (Dược/Song bằng) · 105–130 triệu (Hàng không)',
    source: 'https://usth.edu.vn/',
  },
  UTT: {
    min: 20,
    max: 25,
    label: '20 – 25 triệu/năm (CT đại trà theo tín chỉ)',
    source: 'https://utt.edu.vn/',
  },
  VMU: {
    min: 16,
    max: 32,
    label: '16 – 32 triệu/năm (đại trà theo tín chỉ; CLC mức riêng)',
    source: 'https://tuyensinh.vimaru.edu.vn/',
  },
  HPMU: {
    min: 48,
    max: 65,
    label: '48 – 65 triệu/năm (khối Sức khỏe tự chủ)',
    source: 'https://hpmu.edu.vn/',
  },
  HPU: {
    min: 0,
    max: 21,
    label: 'Miễn học phí ngành Sư phạm (NĐ 116) · 17 – 21 triệu/năm ngoài SP',
    source: 'https://dhhp.edu.vn/',
  },
  TNUT: {
    min: 15.9,
    max: 18.5,
    label: '15,9 – 18,5 triệu/năm (Kinh tế ~15,9 tr; Kỹ thuật ~18,5 tr)',
    source: 'https://tnut.edu.vn/',
  },
  ICTU: {
    min: 15.2,
    max: 18.5,
    label: '15,2 – 18,5 triệu/năm (1,52 – 1,85 triệu/tháng theo nhóm ngành)',
    source: 'https://ictu.edu.vn/',
  },
  TUMP: {
    min: 43,
    max: 59,
    label: '43 – 59 triệu/năm (Y/RHM/Dược ~55–59 triệu/năm)',
    source: 'https://tump.edu.vn/',
  },
  TNUE: {
    min: 0,
    max: 16,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · ~12 – 16 triệu/năm ngoài SP',
    source: 'https://tnue.edu.vn/',
  },
  TBUMP: {
    min: 42,
    max: 55.5,
    label: '42 – 55,5 triệu/năm (Điều dưỡng/XN/YHDP 42 tr; Y/YHCT/Dược 55,5 tr)',
    source: 'https://tbump.edu.vn/',
  },
  'HLU-QN': {
    min: 0,
    max: 18,
    label: '15 – 18 triệu/năm (ngành SP miễn theo NĐ 116 & chính sách Quảng Ninh)',
    source: 'https://uhl.edu.vn/',
  },
};

export const northRegionsPrivateLocations = {
  'FPT-HN': {
    lat: 21.0135,
    lng: 105.5265,
    area: 'Khu CNC Hòa Lạc, Km29 Đại lộ Thăng Long, Thạch Thất, Hà Nội',
    cluster: 'hanoi-hoalac',
  },
  PHENIKAA: {
    lat: 20.9611,
    lng: 105.7475,
    area: 'Phố Nguyễn Trác, Yên Nghĩa, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  VINUNI: {
    lat: 20.9889,
    lng: 105.9460,
    area: 'Khu đô thị Vinhomes Ocean Park, Gia Lâm, Hà Nội',
    cluster: 'hanoi-longbien',
  },
  CMC: {
    lat: 20.9702,
    lng: 105.7806,
    area: '84C Nguyễn Thanh Bình, Vạn Phúc, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
    campuses: [
      {
        name: 'Cơ sở Vạn Phúc 1 (Hà Đông)',
        lat: 20.9702,
        lng: 105.7806,
        area: '84C Nguyễn Thanh Bình, Vạn Phúc, Hà Đông, Hà Nội',
        cluster: 'hanoi-hadong',
      },
      {
        name: 'Cơ sở Vạn Phúc 2 (Tố Hữu, Hà Đông)',
        lat: 20.9834,
        lng: 105.7727,
        area: 'Tòa nhà Vạn Phúc, đường Tố Hữu, Hà Đông, Hà Nội',
        cluster: 'hanoi-hadong',
      },
      {
        name: 'Văn phòng & Cơ sở Duy Tân (Cầu Giấy)',
        lat: 21.0287,
        lng: 105.7836,
        area: 'Phố Duy Tân, Cầu Giấy, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  'TLU-PRIV': {
    lat: 20.9760,
    lng: 105.8159,
    area: 'Đường Nghiêm Xuân Yêm, Đại Kim, Hoàng Mai, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  HOU: {
    lat: 21.0012,
    lng: 105.8475,
    area: 'Nhà B101 phố Nguyễn Hiền, Bạch Mai, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  USTH: {
    lat: 21.0482,
    lng: 105.8012,
    area: 'Tòa nhà A21, số 18 Hoàng Quốc Việt, Nghĩa Đô, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  UTT: {
    lat: 20.9789,
    lng: 105.7972,
    area: '54 Triều Khúc, Thanh Xuân, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  VMU: {
    lat: 20.8465,
    lng: 106.6853,
    area: '484 Lạch Tray, Lê Chân / Ngô Quyền, TP. Hải Phòng',
    cluster: 'haiphong',
  },
  HPMU: {
    lat: 20.8429,
    lng: 106.6978,
    area: '72A Nguyễn Bỉnh Khiêm, Ngô Quyền, TP. Hải Phòng',
    cluster: 'haiphong',
  },
  HPU: {
    lat: 20.8075,
    lng: 106.6202,
    area: '171 Phan Đăng Lưu, Kiến An, TP. Hải Phòng',
    cluster: 'haiphong',
  },
  TNUT: {
    lat: 21.5672,
    lng: 105.8252,
    area: '666 đường 3/2, Tích Lương, TP. Thái Nguyên',
    cluster: 'thainguyen',
  },
  ICTU: {
    lat: 21.5860,
    lng: 105.8068,
    area: 'Đường Z115, Quyết Thắng, TP. Thái Nguyên',
    cluster: 'thainguyen',
  },
  TUMP: {
    lat: 21.5883,
    lng: 105.8276,
    area: '284 Lương Ngọc Quyến, Phan Đình Phùng, TP. Thái Nguyên',
    cluster: 'thainguyen',
  },
  TNUE: {
    lat: 21.5950,
    lng: 105.8420,
    area: '20 Lương Ngọc Quyến, Phan Đình Phùng, TP. Thái Nguyên',
    cluster: 'thainguyen',
  },
  TBUMP: {
    lat: 20.4442,
    lng: 106.3385,
    area: '373 Lý Bôn, Trần Lãm, TP. Thái Bình',
    cluster: 'thaibinh',
  },
  'HLU-QN': {
    lat: 21.0421,
    lng: 106.8324,
    area: '258 Bạch Đằng, TP. Uông Bí, Quảng Ninh',
    cluster: 'quangninh',
    campuses: [
      {
        name: 'Cơ sở 1 · Uông Bí',
        lat: 21.0421,
        lng: 106.8324,
        area: '258 Bạch Đằng, TP. Uông Bí, Quảng Ninh',
        cluster: 'quangninh',
      },
      {
        name: 'Cơ sở 2 · Hạ Long',
        lat: 20.9558,
        lng: 107.0968,
        area: '58 Nguyễn Văn Cừ / Cái Lân, TP. Hạ Long, Quảng Ninh',
        cluster: 'quangninh',
      },
    ],
  },
};

function makeScore(method, value, scale, source, note, combinations = [], extra = {}) {
  return {
    method,
    value,
    scale,
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt,
    source,
    announcementSource: source,
    combinations,
    note,
    ...extra,
  };
}

function makeDuration(universityId, programId, code, years, source, note) {
  return {
    years,
    programId,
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

function appendStatutoryRules(field, name, reqs) {
  const n = name.toLowerCase();
  if (field === 'health' || n.includes('y khoa') || n.includes('dược') || n.includes('điều dưỡng')) {
    const high = n.includes('y khoa') || n.includes('răng') || n.includes('dược') || n.includes('y học cổ truyền');
    reqs.push(
      high
        ? 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT 2026: ngành Y khoa/RHM/Dược/YHCT yêu cầu học lực lớp 12 loại Tốt (Giỏi) hoặc ĐXTN ≥ 8,0–8,5 khi xét học bạ/kết hợp.'
        : 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT 2026: nhóm Điều dưỡng/Hộ sinh/Xét nghiệm/YHDP yêu cầu học lực lớp 12 từ Khá trở lên hoặc ĐXTN ≥ 6,5 khi xét ngoài điểm thi THPT.',
    );
  }
  if (field === 'education' || n.startsWith('sư phạm') || n.includes('giáo dục')) {
    reqs.push(
      'Ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL đầu vào của Bộ GD&ĐT; sinh viên Sư phạm được hưởng chính sách miễn học phí & hỗ trợ sinh hoạt phí theo Nghị định 116/2020/NĐ-CP.',
    );
  }
  if (field === 'law' || n === 'luật' || n.startsWith('luật ')) {
    reqs.push(
      'Ngành Luật/Luật kinh tế/Luật quốc tế tuân thủ chuẩn chương trình đào tạo và điều kiện điểm môn Ngữ văn/Toán tối thiểu theo đề án của trường.',
    );
  }
}

function buildMajor(universityId, index, spec) {
  const {
    code,
    name,
    field,
    years = 4,
    tuition,
    combos,
    scores,
    program,
    admissionsNote,
    summary,
    formula,
    requirements = [],
    needs = [],
  } = spec;
  const fieldData = fields[field];
  if (!fieldData) throw new Error(`Invalid field ${field} for ${universityId} ${name}`);
  const uni = UNIVERSITY_MAP.get(universityId);
  if (!uni) throw new Error(`Unknown university ${universityId}`);

  const id = `${universityId}-${String(index + 1).padStart(3, '0')}`;
  const reqList = [...requirements];
  appendStatutoryRules(field, name, reqList);

  return {
    id,
    universityId,
    name,
    code: code || null,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: program || `Chương trình đại học chính quy tại ${uni.name} · tuyển sinh 2026`,
    admissionYear: 2026,
    tuition,
    combinations: combos,
    combinationsSource: uni.source.url,
    cutoff: null,
    admissionScores: scores,
    ...(admissionsNote ? { admissionsNote } : {}),
    source: uni.source,
    verified: true,
    duration: makeDuration(
      universityId,
      id,
      code || null,
      years,
      uni.source.url,
      `Chương trình đại học chính quy ngành ${name} tại ${uni.name} (${years.toLocaleString('vi-VN')} năm).`,
    ),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId,
      programCode: code || null,
      source: uni.source.url,
      combinationSource: uni.source.url,
      checkedAt,
      summary,
      formula,
      requirements: reqList,
      needs,
      combinations: combos,
    },
  };
}

// 1. FPT-HN (14 ngành) — xét kết hợp THPT + lớp 12 (18,0/30) & SchoolRank
const fptSpecs = [
  ['7480103', 'Kỹ thuật phần mềm', 'it', true, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26']],
  ['7480107', 'Trí tuệ nhân tạo', 'it', true, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26']],
  ['7480202', 'An toàn thông tin', 'it', true, ['A00', 'A01', 'C01', 'D01', 'X06', 'X26']],
  ['7480201', 'Thiết kế vi mạch bán dẫn', 'engineering', true, ['A00', 'A01', 'C01', 'D01', 'X06']],
  ['7210403', 'Thiết kế mỹ thuật số', 'media', true, ['A00', 'A01', 'C01', 'D01', 'H01']],
  ['7320106', 'Truyền thông đa phương tiện', 'media', true, ['A00', 'A01', 'C00', 'D01', 'D14', 'D15']],
  ['7340114', 'Digital Marketing', 'business', true, ['A00', 'A01', 'C00', 'D01', 'D14', 'D15']],
  ['7340120', 'Kinh doanh quốc tế', 'business', true, ['A00', 'A01', 'C00', 'D01', 'D14', 'D15']],
  ['7340201', 'Tài chính', 'business', true, ['A00', 'A01', 'C01', 'D01']],
  ['7810201', 'Quản trị khách sạn', 'tourism', false, ['A00', 'A01', 'C00', 'D01', 'D14', 'D15']],
  ['7220201', 'Ngôn ngữ Anh', 'language', false, ['A01', 'D01', 'D14', 'D15']],
  ['7220209', 'Ngôn ngữ Nhật', 'language', false, ['A01', 'D01', 'D06', 'D14', 'D15']],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', false, ['A01', 'D01', 'DD2', 'D14', 'D15']],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', false, ['A01', 'D01', 'D04', 'D14', 'D15']],
].map(([code, name, field, isStemBiz, combos], i) =>
  buildMajor('FPT-HN', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: isStemBiz ? 22_120_000 : 15_480_000,
      maxValue: isStemBiz ? 25_060_000 : 17_540_000,
      period: 'học kỳ',
      year: '2026–2027',
      source: 'https://daihoc.fpt.edu.vn/',
      note: isStemBiz
        ? 'Khối CNTT/Kinh doanh/Truyền thông: HK1–3 là 22,12 triệu/kỳ; HK4–6 là 23,52 triệu/kỳ; HK7–9 là 25,06 triệu/kỳ (chưa gồm kỳ định hướng & tiếng Anh dự bị nếu thiếu IELTS 6.0).'
        : 'Khối Ngôn ngữ/Du lịch-Khách sạn: HK1–3 là 15,48 triệu/kỳ; HK4–6 là 16,46 triệu/kỳ; HK7–9 là 17,54 triệu/kỳ (chưa gồm kỳ định hướng & tiếng Anh dự bị).',
    },
    scores: [
      makeScore(
        'combined',
        18,
        30,
        'https://daihoc.fpt.edu.vn/',
        'Điểm chuẩn xét tuyển kết hợp năm 2026 (THPT + học bạ lớp 12 theo công thức ĐKH = (THPT + ĐTB12×3)/2 + khuyến khích + ưu tiên); ngưỡng sơ tuyển tổng 3 môn THPT ≥ 15,0.',
        combos,
      ),
    ],
    admissionsNote:
      'ĐH FPT dùng tổ hợp mở Axx (Toán + 2 môn bất kỳ) hoặc Cxx (Ngữ văn + 2 môn bất kỳ ngoài CNTT/KHMT) và xét xếp hạng SchoolRank.',
    summary: 'Xét tuyển kết hợp điểm thi THPT + học bạ lớp 12 và xếp hạng SchoolRank (Top 50) năm 2026 tại cơ sở Hòa Lạc.',
    formula: 'ĐXT = (Điểm tổ hợp THPT + ĐTB lớp 12 × 3) / 2 + Điểm khuyến khích + Điểm ưu tiên.',
    requirements: [
      'Tổng điểm 3 môn thi tốt nghiệp THPT theo tổ hợp Axx/Cxx đạt tối thiểu 15,0 điểm (điều kiện sơ tuyển).',
      'Thí sinh chưa có IELTS 6.0 (hoặc tương đương) học thêm tiếng Anh dự bị tối đa 6 mức trước khi vào học kỳ chuyên ngành.',
    ],
    needs: ['Điểm trung bình lớp 12 / bảng điểm SchoolRank để tính điểm xét tuyển kết hợp'],
  }),
);

// 2. PHENIKAA (18 ngành) — verified 2026 THPT /30 & HSA /150
const phenikaaSpecs = [
  ['7480101', 'Khoa học máy tính', 'it', 4, 35_200_000, 48_000_000, 21.0, 24.5, 73.0, ['A00', 'A01', 'D01', 'X06']],
  ['7480201', 'Công nghệ thông tin', 'it', 4, 35_200_000, 48_000_000, 21.0, 24.5, 73.0, ['A00', 'A01', 'D01', 'X06']],
  ['7480107', 'Trí tuệ nhân tạo', 'it', 4, 35_200_000, 48_000_000, 21.0, 24.5, 73.0, ['A00', 'A01', 'D01', 'X06']],
  ['7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 28_000_000, 35_000_000, 22.0, 25.25, 76.85, ['A00', 'A01', 'C01', 'D07']],
  ['7520114', 'Kỹ thuật cơ điện tử', 'engineering', 4, 25_200_000, 31_000_000, 20.0, 23.71, 69.14, ['A00', 'A01', 'C01', 'D07']],
  ['7520130', 'Kỹ thuật ô tô', 'engineering', 4, 25_200_000, 31_000_000, 18.0, 22.0, 62.56, ['A00', 'A01', 'C01', 'D07']],
  ['7420201', 'Công nghệ sinh học', 'bio', 4, 25_200_000, 31_000_000, 19.0, 22.86, 66.0, ['A00', 'B00', 'D07', 'D08']],
  ['7720101', 'Y khoa', 'health', 6, 150_000_000, 160_000_000, 22.5, null, 79.0, ['A00', 'B00', 'D07', 'D08']],
  ['7720201', 'Dược học', 'health', 5, 40_000_000, 50_000_000, 20.0, null, 69.14, ['A00', 'B00', 'D07', 'D08']],
  ['7720301', 'Điều dưỡng', 'health', 4, 28_000_000, 40_000_000, 18.0, 22.0, 62.56, ['A00', 'B00', 'D07', 'D08']],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 6, 150_000_000, 160_000_000, 22.0, null, 76.85, ['A00', 'B00', 'D07', 'D08']],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, 28_000_000, 35_000_000, 20.0, 23.5, 69.14, ['A00', 'A01', 'C00', 'D01']],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 28_000_000, 35_000_000, 19.0, 22.0, 66.0, ['A00', 'A01', 'D01', 'D07']],
  ['7340301', 'Kế toán', 'business', 4, 28_000_000, 35_000_000, 18.0, 22.0, 62.56, ['A00', 'A01', 'D01', 'D07']],
  ['7380107', 'Luật kinh tế', 'law', 4, 28_000_000, 35_000_000, 20.0, 23.5, 69.14, ['A00', 'A01', 'C00', 'D01']],
  ['7220201', 'Ngôn ngữ Anh', 'language', 4, 26_000_000, 32_000_000, 18.5, 22.5, 64.21, ['A01', 'D01', 'D14', 'D15']],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 4, 26_000_000, 32_000_000, 18.0, 22.0, 62.56, ['A01', 'D01', 'DD2', 'D14']],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 28_000_000, 35_000_000, 18.0, 22.0, 62.56, ['A00', 'A01', 'C00', 'D01']],
].map(([code, name, field, years, minFee, maxFee, thpt, hb, hsa, combos], i) => {
  const scores = [
    makeScore('thpt', thpt, 30, 'https://phenikaa-uni.edu.vn/', 'Điểm chuẩn THPT năm 2026 tại ĐH Phenikaa (áp dụng chung các tổ hợp).', combos),
    makeScore('dgnl', hsa, 150, 'https://phenikaa-uni.edu.vn/', 'Điểm chuẩn ĐGNL ĐHQG Hà Nội (HSA) quy đổi năm 2026.', combos, { methodLabel: 'ĐGNL ĐHQG-HN (HSA)' }),
  ];
  if (hb !== null) {
    scores.push(makeScore('transcript', hb, 30, 'https://phenikaa-uni.edu.vn/', 'Điểm chuẩn xét học bạ THPT năm 2026.', combos));
  }
  return buildMajor('PHENIKAA', i, {
    code,
    name,
    field,
    years,
    combos,
    scores,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://phenikaa-uni.edu.vn/',
      note:
        minFee >= 150_000_000
          ? 'Học phí niêm yết khối Y khoa/RHM ~150–160 triệu/năm (thường có chính sách ưu đãi giảm theo khóa nhập học).'
          : 'Khung học phí ước tính theo năm dựa trên đơn giá tín chỉ công bố của ĐH Phenikaa.',
    },
    summary: 'Xét tuyển năm 2026 theo THPT (/30), Học bạ THPT, ĐGNL HSA (/150), ĐGTD TSA (/100) và V-SAT.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (THPT hoặc Học bạ) + Điểm ưu tiên; HSA/TSA/V-SAT quy đổi tương đương.',
    requirements: ['Độ chênh lệch điểm chuẩn giữa các tổ hợp trong cùng một ngành bằng 0.'],
    needs: ['Điểm học bạ THPT, HSA hoặc TSA nếu xét ngoài phương thức thi tốt nghiệp THPT'],
  });
});

// 3. VINUNI (8 ngành) — Holistic Review, không có điểm chuẩn THPT /30 tĩnh
const vinuniSpecs = [
  ['7480101', 'Khoa học máy tính', 'it', 4, 815_850_000, 530_000_000],
  ['7460108', 'Khoa học dữ liệu', 'it', 4, 815_850_000, 530_000_000],
  ['7520201', 'Kỹ thuật điện', 'engineering', 4, 815_850_000, 530_000_000],
  ['7520101', 'Kỹ thuật cơ khí', 'engineering', 4, 815_850_000, 530_000_000],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, 815_850_000, 530_000_000],
  ['7810201', 'Quản trị khách sạn', 'tourism', 4, 815_850_000, 530_000_000],
  ['7720101', 'Y khoa', 'health', 6, 815_850_000, 530_000_000],
  ['7720301', 'Điều dưỡng', 'health', 4, 349_650_000, 227_000_000],
].map(([code, name, field, years, listedFee, netFee], i) =>
  buildMajor('VINUNI', i, {
    code,
    name,
    field,
    years,
    combos: [],
    scores: [],
    program: 'Chương trình đại học chính quy giảng dạy bằng tiếng Anh · xét hồ sơ & phỏng vấn',
    admissionsNote:
      'VinUni tuyển sinh toàn diện (Holistic Review) dựa trên hồ sơ học lực THPT, bài luận, thư giới thiệu, chứng chỉ tiếng Anh (tối thiểu IELTS 6.5 hoặc tương đương) và phỏng vấn trực tiếp; không áp dụng điểm chuẩn THPT /30 tĩnh.',
    tuition: {
      value: netFee,
      maxValue: listedFee,
      period: 'năm học',
      year: '2025–2026',
      source: 'https://vinuni.edu.vn/',
      note: `Học phí niêm yết ${(listedFee / 1_000_000).toLocaleString('vi-VN')} triệu/năm; sau Hỗ trợ Phát triển Giáo dục 35% từ Tập đoàn Vingroup còn khoảng ${(netFee / 1_000_000).toLocaleString('vi-VN')} triệu/năm (chưa tính học bổng 50–100%).`,
    },
    summary: 'Tuyển sinh toàn diện (Holistic Review): đánh giá hồ sơ học thuật, chứng chỉ tiếng Anh, bài luận cá nhân, thư giới thiệu và vòng phỏng vấn.',
    formula: 'Không dùng công thức cộng điểm thi THPT /30; Hội đồng tuyển sinh đánh giá theo mô hình AACC (Năng lực học thuật, Đam mê, Tư duy sáng tạo, Bản lĩnh).',
    requirements: [
      'Đáp ứng chuẩn tiếng Anh đầu vào tối thiểu IELTS 6.5 (hoặc TOEFL iBT / PTE tương đương) và tốt nghiệp THPT.',
      'Hoàn thành vòng sàng lọc hồ sơ (GPA, chứng chỉ SAT/ACT/IB/A-Level nếu có, bài luận, thư giới thiệu) và phỏng vấn với Hội đồng tuyển sinh.',
    ],
    needs: ['Hồ sơ năng lực, học bạ THPT, bài luận cá nhân, thư giới thiệu và chứng chỉ IELTS ≥ 6,5'],
  }),
);

// 4. CMC (9 ngành) — công bố thang 40 (môn chính ×2) và quy đổi thang 30
const cmcSpecs = [
  ['7480201', 'Công nghệ thông tin', 'it', 25.30, 18.98, ['A00', 'A01', 'D01', 'X06']],
  ['7480101', 'Khoa học máy tính', 'it', 26.90, 20.18, ['A00', 'A01', 'D01', 'X06']],
  ['7480103', 'Kỹ thuật phần mềm', 'it', 25.30, 18.98, ['A00', 'A01', 'D01', 'X06']],
  ['7510302', 'Công nghệ kỹ thuật điện tử – viễn thông (Thiết kế vi mạch)', 'engineering', 26.90, 20.18, ['A00', 'A01', 'C01', 'D07']],
  ['7210403', 'Thiết kế đồ họa', 'media', 23.50, 17.63, ['A00', 'A01', 'D01', 'H01']],
  ['7340101', 'Quản trị kinh doanh', 'business', 24.00, 18.00, ['A00', 'A01', 'C00', 'D01']],
  ['7340115', 'Marketing', 'business', 24.00, 18.00, ['A00', 'A01', 'C00', 'D01']],
  ['7220209', 'Ngôn ngữ Nhật', 'language', 22.70, 17.03, ['A01', 'D01', 'D06', 'D14']],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 22.70, 17.03, ['A01', 'D01', 'DD2', 'D14']],
].map(([code, name, field, score40, eq30, combos], i) =>
  buildMajor('CMC', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: 15_400_000,
      maxValue: 30_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: 'https://cmcu.edu.vn/',
      note: 'Chương trình Tiêu chuẩn khoảng 15,4–18,2 triệu/năm; Chương trình Song ngữ khoảng 24–30 triệu/năm (chưa trừ học bổng CMC 30–100%).',
    },
    scores: [
      makeScore(
        'composite',
        score40,
        40,
        'https://cmcu.edu.vn/',
        'Điểm chuẩn THPT năm 2026 thang 40 của ĐH CMC (môn chính nhân hệ số 2).',
        combos,
        { methodLabel: 'THPT nhân hệ số · thang 40' },
      ),
      makeScore(
        'thpt-equivalent',
        eq30,
        30,
        'https://cmcu.edu.vn/',
        'Mức quy đổi tương đương về thang 30 theo công bố tuyển sinh 2026 của ĐH CMC (không phải điểm chuẩn 3 môn không hệ số).',
        combos,
      ),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (thang 40, môn chính nhân hệ số 2), Học bạ THPT và kỳ thi CMC-TEST.',
    formula: 'ĐXT /40 = Môn chính × 2 + Môn 2 + Môn 3 + Điểm ưu tiên quy đổi.',
    requirements: ['Đạt chuẩn tiếng Anh đầu vào hoặc hoàn thành học phần tiếng Anh tăng cường trước khi học chuyên ngành.'],
    needs: ['Điểm học bạ THPT hoặc điểm bài thi đánh giá năng lực CMC-TEST nếu xét ngoài điểm thi THPT'],
  }),
);

// 5. TLU-PRIV (14 ngành) — Trường ĐH Thăng Long (DTL)
const tluPrivSpecs = [
  ['7480101', 'Khoa học máy tính', 'it', 4, 16.00, ['A00', 'A01', 'D01']],
  ['7480201', 'Công nghệ thông tin', 'it', 4, 16.00, ['A00', 'A01', 'D01']],
  ['7480104', 'Hệ thống thông tin', 'it', 4, 16.00, ['A00', 'A01', 'D01']],
  ['7320104', 'Truyền thông đa phương tiện', 'media', 4, 23.31, ['A00', 'A01', 'C00', 'D01']],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, 18.75, ['A00', 'A01', 'D01']],
  ['7340115', 'Marketing', 'business', 4, 20.10, ['A00', 'A01', 'D01']],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 19.00, ['A00', 'A01', 'D01']],
  ['7340301', 'Kế toán', 'business', 4, 18.35, ['A00', 'A01', 'D01']],
  ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, 19.00, ['A00', 'A01', 'D01']],
  ['7720301', 'Điều dưỡng', 'health', 4, 20.75, ['A00', 'B00', 'D01', 'D07']],
  ['7380107', 'Luật kinh tế', 'law', 4, 20.10, ['A00', 'A01', 'C00', 'D01']],
  ['7220201', 'Ngôn ngữ Anh', 'language', 4, 21.00, ['A01', 'D01', 'D14', 'D15']],
  ['7220209', 'Ngôn ngữ Nhật', 'language', 4, 19.00, ['A01', 'D01', 'D06']],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 22.35, ['A01', 'D01', 'D04']],
].map(([code, name, field, years, thpt, combos], i) =>
  buildMajor('TLU-PRIV', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: 35_100_000,
      maxValue: 54_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://thanglong.edu.vn/',
      note: 'Khung học phí công bố 35,1 – 54 triệu đồng/năm học tùy theo nhóm ngành đào tạo tại ĐH Thăng Long.',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://thanglong.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Thăng Long (DTL).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo kết quả thi tốt nghiệp THPT (/30), Học bạ THPT, ĐGNL ĐHQG-HN (HSA) và ĐGTD ĐHBK-HN (TSA).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực/đối tượng (ngành Ngôn ngữ có thể quy đổi hệ số theo đề án).',
    requirements: ['Thí sinh kiểm tra quy định môn chính nhân hệ số đối với nhóm ngành Ngôn ngữ và Năng khiếu.'],
    needs: ['Điểm học bạ THPT hoặc điểm HSA/TSA 2026 nếu xét tuyển ngoài phương thức THPT'],
  }),
);

// 6. HOU (18 ngành) — Trường ĐH Mở Hà Nội (MHN)
const houSpecs = [
  ['7480201', 'Công nghệ thông tin', 'it', 4, 19.00, ['A00', 'A01', 'D01', 'X26']],
  ['7510302', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', 4, 18.75, ['A00', 'A01', 'D01']],
  ['7420201', 'Công nghệ sinh học', 'bio', 4, 17.52, ['A00', 'B00', 'D07', 'D08']],
  ['7540101', 'Công nghệ thực phẩm', 'bio', 4, 17.80, ['A00', 'B00', 'D07']],
  ['7580101', 'Kiến trúc', 'media', 4.5, 17.50, ['V00', 'V01', 'V02']],
  ['7210401', 'Thiết kế nội thất', 'media', 4, 20.10, ['H00', 'H01', 'H06']],
  ['7210403', 'Thiết kế đồ họa', 'media', 4, 19.66, ['H00', 'H01', 'H06']],
  ['7210404', 'Thiết kế thời trang', 'media', 4, 17.34, ['H00', 'H01', 'H06']],
  ['7380101', 'Luật', 'law', 4, 21.50, ['C00', 'C01', 'D01', 'X01']],
  ['7380107', 'Luật kinh tế', 'law', 4, 22.00, ['C00', 'C01', 'D01', 'X01']],
  ['7380108', 'Luật quốc tế', 'law', 4, 20.00, ['C00', 'C01', 'D01', 'X01']],
  ['7340301', 'Kế toán', 'business', 4, 19.75, ['A00', 'A01', 'D01', 'X26']],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 19.00, ['A00', 'A01', 'D01']],
  ['7340101', 'Quản trị kinh doanh', 'business', 4, 19.50, ['A00', 'A01', 'D01', 'X26']],
  ['7340122', 'Thương mại điện tử', 'business', 4, 21.75, ['A00', 'A01', 'D01', 'X26']],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 19.25, ['C00', 'D01', 'D14', 'D15']],
  ['7220201', 'Ngôn ngữ Anh', 'language', 4, 20.75, ['D01']],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 24.26, ['D01', 'D04']],
].map(([code, name, field, years, thpt, combos], i) => {
  const isDesign = ['Kiến trúc', 'Thiết kế nội thất', 'Thiết kế đồ họa', 'Thiết kế thời trang'].includes(name);
  const isEconLaw = field === 'business' || field === 'law' || field === 'language' || field === 'tourism';
  return buildMajor('HOU', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: isEconLaw ? 16_500_000 : 18_000_000,
      maxValue: isEconLaw ? 20_000_000 : 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hou.edu.vn/',
      note: 'Học phí thu theo tín chỉ (600–800 nghìn/tín chỉ tùy khối ngành); ước tính 16,5–20 triệu/năm (Kinh tế/Luật) và 18–25 triệu/năm (Kỹ thuật/Kiến trúc/CNTT).',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://www.tuyensinh-hou.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Mở Hà Nội (MHN).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ, ĐGNL HSA, ĐGTD TSA; nhóm Kiến trúc/Thiết kế kết hợp thi môn Năng khiếu.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc điểm môn năng khiếu quy đổi) + Điểm ưu tiên.',
    requirements: isDesign
      ? ['Bắt buộc dự thi hoặc nộp kết quả hợp lệ môn Năng khiếu (Vẽ mỹ thuật/Bố cục màu) theo tổ hợp V/H của ĐH Mở Hà Nội.']
      : ['Áp dụng tiêu chí phụ Thứ tự nguyện vọng (TTNV) đối với thí sinh có điểm bằng ngưỡng điểm chuẩn.'],
    needs: isDesign ? ['Kết quả thi môn Năng khiếu Vẽ theo lịch thi của ĐH Mở Hà Nội'] : ['Kiểm tra tiêu chí phụ thứ tự nguyện vọng tại cổng tuyển sinh MHN'],
  });
});

// 7. USTH (13 ngành) — ĐH Khoa học và Công nghệ Hà Nội (KCN)
const usthSpecs = [
  ['7480201DD', 'Công nghệ thông tin và truyền thông', 'it', 3, 79_000_000, 24.47, 'thpt', ['A00', 'A01', 'D01']],
  ['7460108', 'Khoa học dữ liệu', 'it', 3, 59_000_000, 20.00, 'thpt', ['A00', 'A01', 'D01']],
  ['7480202', 'An toàn thông tin', 'it', 3, 59_000_000, 20.25, 'thpt', ['A00', 'A01', 'X06']],
  ['7520120', 'Kỹ thuật hàng không', 'engineering', 3, 105_000_000, 24.03, 'combined', ['A00', 'A01']],
  ['7420201', 'Công nghệ sinh học – Phát triển thuốc', 'bio', 3, 59_000_000, 20.25, 'thpt', ['A00', 'B00', 'D07', 'D08']],
  ['7720601', 'Khoa học và công nghệ y khoa', 'health', 3, 59_000_000, 20.00, 'thpt', ['A00', 'B00', 'D07']],
  ['7720201', 'Dược học', 'health', 5, 77_000_000, 21.28, 'thpt', ['A00', 'B00', 'D07']],
  ['7520201', 'Kỹ thuật điện và năng lượng tái tạo', 'engineering', 3, 59_000_000, 20.50, 'thpt', ['A00', 'A01']],
  ['7440122', 'Khoa học vật liệu tiên tiến và công nghệ nano', 'science', 3, 59_000_000, 20.00, 'thpt', ['A00', 'A01', 'A02']],
  ['7520121', 'Khoa học vũ trụ và công nghệ vệ tinh', 'science', 3, 59_000_000, 19.75, 'thpt', ['A00', 'A01']],
  ['7520401', 'Công nghệ vi mạch bán dẫn', 'engineering', 3, 59_000_000, 23.00, 'thpt', ['A00', 'A01']],
  ['7520130', 'Kỹ thuật ô tô', 'engineering', 3, 59_000_000, 19.00, 'thpt', ['A00', 'A01']],
  ['7440112', 'Hóa học', 'science', 3, 59_000_000, 19.00, 'thpt', ['A00', 'A02', 'B00', 'D07']],
].map(([code, name, field, years, fee, scoreVal, method, combos], i) =>
  buildMajor('USTH', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: fee,
      ...(fee === 105_000_000 ? { maxValue: 130_000_000 } : {}),
      period: 'năm học',
      year: '2026–2027',
      source: 'https://usth.edu.vn/',
      note:
        fee === 105_000_000
          ? 'Kỹ thuật hàng không: 105 triệu/năm (định hướng vận hành/bảo dưỡng) hoặc 130 triệu/năm (định hướng B1/B2).'
          : fee === 79_000_000
            ? 'Chương trình song bằng Việt–Pháp 79 triệu/năm (chương trình một bằng 59 triệu/năm).'
            : fee === 77_000_000
              ? 'Ngành Dược học 77 triệu/năm (5 năm).'
              : 'Chương trình cử nhân một bằng giảng dạy bằng tiếng Anh 59 triệu/năm (chuẩn 3 năm Bologna).',
    },
    scores: [
      makeScore(
        method,
        scoreVal,
        30,
        'https://usth.edu.vn/',
        method === 'combined'
          ? 'Kỹ thuật hàng không xét tuyển đặc thù (kết hợp phỏng vấn/đánh giá năng lực tại trường, điểm chuẩn quy đổi năm 2026 là 24,03/30).'
          : 'Điểm chuẩn THPT năm 2026 tại USTH (cơ sở 18 Hoàng Quốc Việt).',
        combos,
      ),
    ],
    summary: 'Xét tuyển theo ĐGNL do USTH tổ chức, xét học bạ kết hợp phỏng vấn, xét tuyển thẳng và kết quả thi THPT năm 2026.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên; riêng Kỹ thuật hàng không áp dụng xét tuyển đặc thù.',
    requirements: ['Chương trình giảng dạy bằng tiếng Anh; sinh viên cần đáp ứng trình độ tiếng Anh theo khung của USTH.'],
    needs: ['Học bạ THPT và phỏng vấn nếu xét theo phương thức học bạ/ĐGNL riêng của USTH'],
  }),
);

// 8. UTT (13 ngành) — ĐH Công nghệ Giao thông Vận tải (GTA)
const uttSpecs = [
  ['GTADCTT2', 'Công nghệ thông tin', 'it', 22.50, ['A00', 'A01', 'D01', 'X26']],
  ['GTADCHT2', 'Hệ thống thông tin', 'it', 21.00, ['A00', 'A01', 'D01', 'X26']],
  ['GTADCOT2', 'Công nghệ kỹ thuật ô tô', 'engineering', 23.50, ['A00', 'A01', 'C01', 'D07']],
  ['GTADCCN2', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 24.25, ['A00', 'A01', 'C01', 'D07']],
  ['GTADCDT2', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', 22.75, ['A00', 'A01', 'C01', 'D07']],
  ['GTADCXD2', 'Công nghệ kỹ thuật xây dựng', 'engineering', 18.00, ['A00', 'A01', 'C01', 'D01']],
  ['GTADCGT2', 'Công nghệ kỹ thuật giao thông', 'engineering', 18.00, ['A00', 'A01', 'C01', 'D01']],
  ['GTADCLG2', 'Logistics và quản lý chuỗi cung ứng', 'business', 25.00, ['A00', 'A01', 'D01', 'D07']],
  ['GTADCKX2', 'Kinh tế xây dựng', 'business', 20.00, ['A00', 'A01', 'D01', 'D07']],
  ['GTADCQT2', 'Quản trị kinh doanh', 'business', 21.25, ['A00', 'A01', 'D01', 'D07']],
  ['GTADCTD2', 'Thương mại điện tử', 'business', 23.75, ['A00', 'A01', 'D01', 'D07']],
  ['GTADCKT2', 'Kế toán', 'business', 22.25, ['A00', 'A01', 'D01', 'D07']],
  ['GTADCTN2', 'Tài chính – Ngân hàng', 'business', 24.50, ['A00', 'A01', 'D01', 'D07']],
].map(([code, name, field, thpt, combos], i) =>
  buildMajor('UTT', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: 20_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://utt.edu.vn/',
      note: 'Chương trình đại trà tính theo tín chỉ (~470–600 nghìn/tín chỉ), tương đương khoảng 20–25 triệu đồng/năm học.',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://utt.edu.vn/', 'Điểm chuẩn THPT năm 2026 tại cơ sở chính Hà Nội (54 Triều Khúc).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ THPT, ĐGNL HSA và ĐGTD TSA tại cơ sở chính Hà Nội.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Bộ GD&ĐT.',
    requirements: ['Áp dụng cho mã tuyển sinh tại cơ sở chính Hà Nội; các phân hiệu Vĩnh Phúc và Thái Nguyên có mã/mức điểm riêng.'],
    needs: ['Điểm học bạ THPT hoặc HSA/TSA nếu đăng ký xét tuyển sớm/kết hợp'],
  }),
);

// 9. VMU (15 ngành) — ĐH Hàng hải Việt Nam (HHA)
const vmuSpecs = [
  ['D101', 'Khoa học hàng hải', 'engineering', 22.75, ['A00', 'A01', 'C01', 'D01']],
  ['D107', 'Kỹ thuật tàu thủy', 'engineering', 20.50, ['A00', 'A01', 'C01', 'D01']],
  ['D106', 'Kỹ thuật máy tàu thủy', 'engineering', 20.85, ['A00', 'A01', 'C01', 'D01']],
  ['D407', 'Logistics và quản lý chuỗi cung ứng', 'business', 25.55, ['A00', 'A01', 'D01', 'D07']],
  ['D401', 'Kinh tế vận tải', 'business', 24.65, ['A00', 'A01', 'D01', 'D07']],
  ['D403', 'Quản trị kinh doanh', 'business', 23.60, ['A00', 'A01', 'D01', 'D07']],
  ['D404', 'Kế toán', 'business', 23.35, ['A00', 'A01', 'D01', 'D07']],
  ['D405', 'Tài chính – Ngân hàng', 'business', 23.25, ['A00', 'A01', 'D01', 'D07']],
  ['D109', 'Công nghệ thông tin', 'it', 23.00, ['A00', 'A01', 'D01', 'X02']],
  ['D105', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 24.00, ['A00', 'A01', 'C01', 'D01']],
  ['D104', 'Kỹ thuật điện', 'engineering', 23.10, ['A00', 'A01', 'C01', 'D01']],
  ['D116', 'Kỹ thuật cơ khí', 'engineering', 22.60, ['A00', 'A01', 'C01', 'D01']],
  ['D110', 'Kỹ thuật xây dựng công trình thủy', 'engineering', 19.00, ['A00', 'A01', 'C01', 'D01']],
  ['D125', 'Ngôn ngữ Anh', 'language', 21.75, ['D01', 'D14', 'D15']],
  ['D132', 'Luật', 'law', 23.20, ['A00', 'C00', 'C01', 'D01']],
].map(([code, name, field, thpt, combos], i) =>
  buildMajor('VMU', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: 16_000_000,
      maxValue: 32_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.vimaru.edu.vn/',
      note: 'Học phí đại trà thu theo tín chỉ (~16–32 triệu/năm tùy khối ngành và chương trình chuẩn/CLC); các ngành đi biển có nhiều học bổng doanh nghiệp tài trợ.',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tuyensinh.vimaru.edu.vn/', 'Điểm chuẩn THPT năm 2026 tại ĐH Hàng hải Việt Nam (theo tổ hợp gốc D01).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo 6 phương thức: THPT (/30), xét kết hợp chứng chỉ ngoại ngữ, Học bạ (Kỹ thuật–Công nghệ), ĐGNL/ĐGTD và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp gốc D01 (hoặc quy đổi chênh lệch giữa các tổ hợp) + Điểm ưu tiên.',
    requirements:
      code === 'D101' || code === 'D106'
        ? ['Ngành đi biển yêu cầu đạt tiêu chuẩn sức khỏe hàng hải (thị lực, thể lực) theo quy định ngành.']
        : ['Kiểm tra bảng chênh lệch điểm giữa các tổ hợp so với tổ hợp gốc D01 tại cổng tuyển sinh VMU.'],
    needs: ['Chứng chỉ tiếng Anh quốc tế hoặc điểm ĐGNL/ĐGTD nếu xét phương thức kết hợp'],
  }),
);

// 10. HPMU (7 ngành) — ĐH Y Dược Hải Phòng (YPB)
const hpmuSpecs = [
  ['7720101', 'Y khoa', 'health', 6, 25.10, 60_000_000, 65_000_000, ['A00', 'B00', 'D07']],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 6, 24.75, 55_000_000, 62_000_000, ['A00', 'B00', 'D07']],
  ['7720201', 'Dược học', 'health', 5, 20.00, 58_000_000, 65_000_000, ['A00', 'B00', 'D07']],
  ['7720110', 'Y học dự phòng', 'health', 6, 18.00, 48_000_000, 55_000_000, ['A00', 'B00', 'D07']],
  ['7720115', 'Y học cổ truyền', 'health', 6, 22.20, 48_000_000, 58_000_000, ['A00', 'B00', 'D07']],
  ['7720301', 'Điều dưỡng', 'health', 4, 19.95, 48_000_000, 55_000_000, ['A00', 'B00', 'D07', 'D08']],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, 20.85, 48_000_000, 55_000_000, ['A00', 'B00', 'D07', 'D08']],
].map(([code, name, field, years, thpt, minFee, maxFee, combos], i) =>
  buildMajor('HPMU', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hpmu.edu.vn/',
      note: 'Học phí trường công lập tự chủ khối Sức khỏe tại Hải Phòng (ước tính 48–65 triệu/năm tùy ngành).',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tuyensinh.hpmu.edu.vn/', 'Điểm chuẩn THPT năm 2026 của Trường ĐH Y Dược Hải Phòng (YPB).', combos),
    ],
    summary: 'Xét tuyển kết quả thi tốt nghiệp THPT (/30) và tuyển thẳng theo quy chế Bộ GD&ĐT.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực/đối tượng.',
    requirements: ['Thí sinh bảo đảm đủ điều kiện sức khỏe theo quy định đào tạo khối ngành khoa học sức khỏe.'],
    needs: ['Bảng điểm thi tốt nghiệp THPT 2026 theo tổ hợp B00/A00/D07'],
  }),
);

// 11. HPU (14 ngành) — ĐH Hải Phòng (THP)
const hpuSpecs = [
  ['714020901', 'Sư phạm Toán học', 'education', 23.50, ['A00', 'A01', 'D01']],
  ['714021701', 'Sư phạm Ngữ văn', 'education', 25.50, ['C00', 'C03', 'D01']],
  ['714023101', 'Sư phạm Tiếng Anh', 'education', 25.75, ['A01', 'D01', 'D14']],
  ['714020201', 'Giáo dục Tiểu học', 'education', 25.00, ['A01', 'C01', 'C03', 'C04', 'D01']],
  ['714020101', 'Giáo dục Mầm non', 'education', 21.75, ['M00', 'M01', 'M02', 'M03']],
  ['748020101', 'Công nghệ thông tin', 'it', 20.00, ['A00', 'A01', 'D01']],
  ['734030101', 'Kế toán', 'business', 21.25, ['A00', 'A01', 'D01']],
  ['734010101', 'Quản trị kinh doanh', 'business', 22.00, ['A00', 'A01', 'D01']],
  ['734020101', 'Tài chính – Ngân hàng', 'business', 20.50, ['A00', 'A01', 'C01', 'D01', 'D07']],
  ['781010301', 'Du lịch', 'tourism', 22.50, ['C00', 'C03', 'C04', 'D01']],
  ['738010101', 'Luật', 'law', 21.75, ['A00', 'C00', 'D01']],
  ['722020101', 'Ngôn ngữ Anh', 'language', 17.50, ['D01', 'D09', 'D10', 'D14', 'D15']],
  ['722020401', 'Ngôn ngữ Trung Quốc', 'language', 21.00, ['D01', 'D04', 'D09', 'D14']],
  ['752020101', 'Kỹ thuật điện', 'engineering', 19.50, ['A00', 'A01', 'C01', 'D01']],
].map(([code, name, field, thpt, combos], i) => {
  const isPed = field === 'education';
  return buildMajor('HPU', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: isPed
      ? {
          value: 0,
          period: 'năm học',
          year: '2026–2027',
          approximate: false,
          source: 'https://dhhp.edu.vn/',
          note: 'Sinh viên ngành Sư phạm được miễn 100% học phí và hỗ trợ 3,63 triệu/tháng sinh hoạt phí theo Nghị định 116/2020/NĐ-CP (khung gốc ~595 nghìn/tín chỉ).',
        }
      : {
          value: 17_000_000,
          maxValue: 21_000_000,
          period: 'năm học',
          year: '2025–2026',
          approximate: true,
          source: 'https://dhhp.edu.vn/',
          note: 'Học phí ngoài sư phạm thu theo tín chỉ (~545–633 nghìn/tín chỉ), tương đương 17–21 triệu đồng/năm học.',
        },
    scores: [
      makeScore('thpt', thpt, 30, 'https://dhhp.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Hải Phòng (THP).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ, ĐGNL HSA/SPT; riêng Giáo dục Mầm non kết hợp thi năng khiếu.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements:
      name === 'Giáo dục Mầm non'
        ? ['Thí sinh dự thi môn Năng khiếu (Hát – Kể chuyện – Đọc diễn cảm) theo tổ hợp M00–M03 của ĐH Hải Phòng.']
        : [],
    needs: name === 'Giáo dục Mầm non' ? ['Kết quả thi năng khiếu Giáo dục Mầm non 2026'] : ['Điểm thi THPT 2026 hoặc học bạ/HSA đối với các ngành ngoài sư phạm'],
  });
});

// 12. TNUT (10 ngành) — ĐH Kỹ thuật Công nghiệp – ĐH Thái Nguyên (DTK)
const tnutSpecs = [
  ['KTC', 'Kỹ thuật cơ khí', 'engineering', 22.50, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['KCT', 'Kỹ thuật cơ điện tử', 'engineering', 23.25, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['CTO', 'Kỹ thuật ô tô', 'engineering', 21.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['KTD', 'Kỹ thuật điện', 'engineering', 22.75, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['TDH', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 23.76, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['CBM', 'Kỹ thuật điện tử – viễn thông', 'engineering', 24.50, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['KMT', 'Kỹ thuật máy tính', 'engineering', 21.50, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['KXD', 'Kỹ thuật xây dựng', 'engineering', 19.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['QLC', 'Quản lý công nghiệp', 'business', 22.05, 15_900_000, ['A00', 'A01', 'D01', 'X05', 'X25']],
  ['KCN', 'Kinh tế công nghiệp', 'business', 19.50, 15_900_000, ['A00', 'A01', 'D01', 'X05', 'X25']],
].map(([code, name, field, thpt, fee, combos], i) =>
  buildMajor('TNUT', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: fee,
      period: 'năm học',
      year: '2025–2026',
      source: 'https://tnut.edu.vn/',
      note: `Học phí chương trình đại trà khoảng ${(fee / 1_000_000).toLocaleString('vi-VN')} triệu đồng/năm học (chương trình tiên tiến tiếng Anh mức riêng).`,
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://admission.tnut.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Kỹ thuật Công nghiệp – ĐH Thái Nguyên (DTK).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ THPT, V-SAT và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Bộ GD&ĐT.',
    requirements: ['Áp dụng cho chương trình đại trà tại TP. Thái Nguyên; chương trình tiên tiến giảng dạy bằng tiếng Anh có mã riêng.'],
    needs: ['Điểm học bạ THPT hoặc V-SAT 2026 nếu xét tuyển ngoài điểm thi THPT'],
  }),
);

// 13. ICTU (10 ngành) — ĐH CNTT & Truyền thông – ĐH Thái Nguyên (DTC)
const ictuSpecs = [
  ['7480201', 'Công nghệ thông tin', 'it', 19.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7480101', 'Khoa học máy tính', 'it', 21.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7480103', 'Kỹ thuật phần mềm', 'it', 20.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7480202', 'An toàn thông tin', 'it', 20.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7320106', 'Công nghệ truyền thông', 'media', 18.50, 16_900_000, ['A00', 'A01', 'C01', 'D01']],
  ['7210403', 'Thiết kế đồ họa', 'media', 18.50, 15_200_000, ['A00', 'A01', 'C01', 'D01']],
  ['7340122', 'Thương mại điện tử', 'business', 20.50, 15_900_000, ['A00', 'A01', 'C01', 'D01']],
  ['7510302', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', 20.50, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 21.00, 18_500_000, ['A00', 'A01', 'C01', 'D01']],
  ['7340101', 'Quản trị kinh doanh số', 'business', 20.50, 15_900_000, ['A00', 'A01', 'C01', 'D01']],
].map(([code, name, field, thpt, fee, combos], i) =>
  buildMajor('ICTU', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: {
      value: fee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ictu.edu.vn/',
      note: `Quy đổi 10 tháng/năm từ mức thu công bố theo tháng (${(fee / 10_000_000).toLocaleString('vi-VN')} triệu/tháng).`,
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tuyensinh.ictu.edu.vn/', 'Điểm chuẩn THPT năm 2026 tại cơ sở chính ĐH CNTT & Truyền thông – ĐH Thái Nguyên (DTC).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ THPT, kỳ thi V-SAT ĐH Thái Nguyên và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: ['Ngành Thiết kế đồ họa/Nghệ thuật số cho phép tổ hợp linh hoạt Toán + 2 môn hoặc xét kết hợp năng khiếu.'],
    needs: ['Điểm học bạ THPT hoặc kết quả V-SAT ĐH Thái Nguyên nếu xét ngoài THPT'],
  }),
);

// 14. TUMP (7 ngành) — ĐH Y – Dược – ĐH Thái Nguyên (DTY)
const tumpSpecs = [
  ['7720101', 'Y khoa', 'health', 6, 26.50, 55_000_000, 59_000_000, ['B00', 'A00', 'A02', 'D07', 'D08']],
  ['7720501', 'Răng – Hàm – Mặt', 'health', 6, 26.80, 55_000_000, 59_000_000, ['B00', 'A00', 'A02', 'D07', 'D08']],
  ['7720201', 'Dược học', 'health', 5, 21.25, 55_000_000, 59_000_000, ['B00', 'A00', 'A01', 'A02', 'D07']],
  ['7720110', 'Y học dự phòng', 'health', 6, 19.75, 43_000_000, 48_000_000, ['B00', 'A00', 'A02', 'D07', 'D08']],
  ['7720301', 'Điều dưỡng', 'health', 4, 22.00, 43_000_000, 48_000_000, ['B00', 'A00', 'A02', 'D01', 'D07', 'D08']],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, 23.25, 43_000_000, 48_000_000, ['B00', 'A00', 'A01', 'A02', 'D07', 'D08']],
  ['7720302', 'Hộ sinh', 'health', 4, 20.35, 43_000_000, 48_000_000, ['B00', 'A00', 'A02', 'D07', 'D08']],
].map(([code, name, field, years, thpt, minFee, maxFee, combos], i) =>
  buildMajor('TUMP', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: minFee,
      maxValue: maxFee,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tump.edu.vn/',
      note: 'Khung học phí công lập khối Sức khỏe tại ĐH Y – Dược Thái Nguyên: 43–59 triệu đồng/năm tùy ngành.',
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tuyensinh.tump.edu.vn/', 'Điểm chuẩn THPT năm 2026 tại ĐH Y – Dược – ĐH Thái Nguyên (DTY).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), Học bạ, ĐGNL HSA, V-SAT và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên và điểm cộng (nếu có).',
    requirements: ['Đảm bảo tiêu chuẩn sức khỏe thực hành lâm sàng và quy định ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT.'],
    needs: ['Bảng điểm THPT 2026 hoặc V-SAT/HSA nếu xét phương thức khác'],
  }),
);

// 15. TNUE (13 ngành) — ĐH Sư phạm – ĐH Thái Nguyên (DTS)
const tnueSpecs = [
  ['7140201', 'Giáo dục Mầm non', 'education', 24.33, true, ['C03', 'D01', 'X01']],
  ['7140202', 'Giáo dục Tiểu học', 'education', 24.95, true, ['C01', 'C03', 'D01']],
  ['7140209', 'Sư phạm Toán học', 'education', 27.13, true, ['A00', 'A01', 'D01']],
  ['7140210', 'Sư phạm Tin học', 'education', 24.69, true, ['A00', 'A01', 'D01']],
  ['7140211', 'Sư phạm Vật lý', 'education', 26.73, true, ['A00', 'A01', 'D01']],
  ['7140212', 'Sư phạm Hóa học', 'education', 26.13, true, ['A00', 'B00', 'D01', 'D07']],
  ['7140213', 'Sư phạm Sinh học', 'education', 24.85, true, ['B00', 'B03', 'B08']],
  ['7140217', 'Sư phạm Ngữ văn', 'education', 26.63, true, ['C00', 'D01', 'D14']],
  ['7140218', 'Sư phạm Lịch sử', 'education', 26.79, true, ['C00', 'D14']],
  ['7140219', 'Sư phạm Địa lý', 'education', 26.63, true, ['C00', 'C04', 'D01', 'D10']],
  ['7140231', 'Sư phạm Tiếng Anh', 'education', 25.80, true, ['D01', 'D09', 'D15']],
  ['7140205', 'Giáo dục Chính trị', 'education', 24.63, true, ['C00', 'X74']],
  ['7310403', 'Tâm lý học giáo dục', 'social', 24.23, false, ['C00', 'X70', 'X74']],
].map(([code, name, field, thpt, isPed, combos], i) =>
  buildMajor('TNUE', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: isPed
      ? {
          value: 0,
          period: 'năm học',
          year: '2026–2027',
          approximate: false,
          source: 'https://tnue.edu.vn/',
          note: 'Miễn 100% học phí và hỗ trợ 3,63 triệu đồng/tháng sinh hoạt phí theo Nghị định 116/2020/NĐ-CP cho ngành đào tạo giáo viên.',
        }
      : {
          value: 14_000_000,
          maxValue: 16_000_000,
          period: 'năm học',
          year: '2025–2026',
          approximate: true,
          source: 'https://tnue.edu.vn/',
          note: 'Ngành ngoài Sư phạm thu theo khung học phí đại học công lập (~1,2–1,6 triệu/tháng).',
        },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tuyensinh.tnue.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Sư phạm – ĐH Thái Nguyên (DTS).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), ĐGNL HSA/SPT, V-SAT và xét tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp gốc (hoặc quy đổi tương đương theo tổ hợp xét tuyển) + Điểm ưu tiên.',
    requirements: ['Một số ngành Sư phạm áp dụng tiêu chí phụ về điểm môn chính (Toán, Hóa học, Tiếng Anh...) khi thí sinh đồng điểm chuẩn.'],
    needs: ['Kiểm tra tiêu chí phụ môn chính và mức quy đổi tổ hợp trên cổng tuyển sinh DTS'],
  }),
);

// 16. TBUMP (6 ngành) — ĐH Y Dược Thái Bình (YTB)
const tbumpSpecs = [
  ['7720101', 'Y khoa', 'health', 6, 25.10, 55_500_000, ['B00', 'D07', 'D08']],
  ['7720115', 'Y học cổ truyền', 'health', 6, 21.60, 55_500_000, ['B00', 'D07', 'D08']],
  ['7720110', 'Y học dự phòng', 'health', 6, 18.00, 42_000_000, ['B00', 'D07', 'D08']],
  ['7720201', 'Dược học', 'health', 5, 20.00, 55_500_000, ['A00', 'A01', 'D07']],
  ['7720301', 'Điều dưỡng', 'health', 4, 18.50, 42_000_000, ['B00', 'D07', 'D08']],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 4, 20.80, 42_000_000, ['B00', 'A00', 'A01', 'D07', 'D08']],
].map(([code, name, field, years, thpt, fee, combos], i) =>
  buildMajor('TBUMP', i, {
    code,
    name,
    field,
    years,
    combos,
    tuition: {
      value: fee,
      period: 'năm học',
      year: '2025–2026',
      source: 'https://tbump.edu.vn/',
      note: `Mức học phí công bố: ${(fee / 1_000_000).toLocaleString('vi-VN')} triệu đồng/năm học tại Trường ĐH Y Dược Thái Bình.`,
    },
    scores: [
      makeScore('thpt', thpt, 30, 'https://tbump.edu.vn/', 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Y Dược Thái Bình (YTB).', combos),
    ],
    summary: 'Xét tuyển năm 2026 theo kết quả thi tốt nghiệp THPT (/30) kết hợp cộng điểm khuyến khích chứng chỉ IELTS Academic từ 5.5 (nếu có).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên + Điểm khuyến khích ngoại ngữ (theo đề án).',
    requirements: ['Đảm bảo điều kiện sức khỏe học tập và thực hành ngành Y Dược.'],
    needs: ['Chứng chỉ IELTS Academic từ 5.5 trở lên nếu đăng ký cộng điểm khuyến khích'],
  }),
);

// 17. HLU-QN (13 ngành) — ĐH Hạ Long (DHL)
const hluSpecs = [
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 15.00, 18.00, 17.75, 16_500_000, ['A00', 'A01', 'C00', 'D01', 'D14']],
  ['7810201', 'Quản trị khách sạn', 'tourism', 15.00, 18.00, 17.75, 16_500_000, ['A00', 'A01', 'C03', 'D01']],
  ['7810202', 'Quản trị nhà hàng và dịch vụ ăn uống', 'tourism', 15.00, 18.00, 17.75, 16_500_000, ['C00', 'C03', 'D01']],
  ['7220201', 'Ngôn ngữ Anh', 'language', 16.00, 20.00, 18.00, 16_500_000, ['A01', 'D01', 'D14', 'D15']],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 20.00, 22.00, 21.00, 16_500_000, ['A01', 'D01', 'D04', 'D14', 'D15']],
  ['7220209', 'Ngôn ngữ Nhật', 'language', 15.00, 18.00, 17.75, 16_500_000, ['A01', 'D01', 'D06', 'D14']],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 15.00, 18.00, 17.75, 16_500_000, ['A01', 'D01', 'D14', 'D15']],
  ['7480101', 'Khoa học máy tính', 'it', 15.00, 18.00, 17.75, 18_000_000, ['A00', 'A01', 'C01', 'D01']],
  ['7480201', 'Công nghệ thông tin', 'it', 15.00, 18.00, 17.75, 18_000_000, ['A00', 'A01', 'C01', 'D01']],
  ['7620301', 'Nuôi trồng thủy sản', 'bio', 15.00, 18.00, 17.75, 18_000_000, ['A00', 'B00', 'D07']],
  ['7850101', 'Quản lý tài nguyên và môi trường', 'environment', 15.00, 18.00, 17.75, 16_500_000, ['A00', 'A01', 'B00', 'D01']],
  ['7140209', 'Sư phạm Toán học', 'education', 25.30, null, null, 0, ['A00', 'A01', 'C01', 'D01']],
  ['7140247', 'Sư phạm Khoa học tự nhiên', 'education', 24.00, null, null, 0, ['A00', 'A01', 'A02', 'B00']],
].map(([code, name, field, thpt, hb, pt409, fee, combos], i) => {
  const isPed = field === 'education';
  const scores = [
    makeScore('thpt', thpt, 30, 'https://uhl.edu.vn/', 'Điểm chuẩn đợt 1 THPT (PT100) năm 2026 tại ĐH Hạ Long.', combos),
  ];
  if (hb !== null) {
    scores.push(makeScore('transcript', hb, 30, 'https://uhl.edu.vn/', 'Điểm chuẩn xét học bạ THPT (PT200) năm 2026.', combos));
  }
  if (pt409 !== null) {
    scores.push(
      makeScore(
        'combined',
        pt409,
        30,
        'https://uhl.edu.vn/',
        'Điểm chuẩn xét kết hợp điểm thi THPT với chứng chỉ ngoại ngữ quốc tế (PT409) năm 2026.',
        combos,
        { methodLabel: 'THPT kết hợp CCNN (PT409)' },
      ),
    );
  }
  return buildMajor('HLU-QN', i, {
    code,
    name,
    field,
    years: 4,
    combos,
    tuition: isPed
      ? {
          value: 0,
          period: 'năm học',
          year: '2026–2027',
          approximate: false,
          source: 'https://uhl.edu.vn/',
          note: 'Sinh viên ngành Sư phạm được hưởng chính sách miễn học phí & hỗ trợ sinh hoạt phí theo Nghị định 116 và chính sách hỗ trợ đặc thù của tỉnh Quảng Ninh.',
        }
      : {
          value: fee,
          period: 'năm học',
          year: '2025–2026',
          approximate: true,
          source: 'https://uhl.edu.vn/',
          note: `Quy đổi 10 tháng/năm từ mức thu công bố theo tháng (${(fee / 10_000_000).toLocaleString('vi-VN')} triệu/tháng); tỉnh Quảng Ninh có chính sách hỗ trợ học phí theo nghị quyết địa phương.`,
        },
    scores,
    summary: isPed
      ? 'Khối Sư phạm xét tuyển theo điểm thi THPT (PT100) và ngưỡng ĐBCL của Bộ GD&ĐT năm 2026.'
      : 'Xét tuyển năm 2026 theo 3 phương thức chính: THPT (PT100), Học bạ (PT200) và kết hợp THPT với chứng chỉ ngoại ngữ (PT409).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc quy đổi chứng chỉ ngoại ngữ) + Điểm ưu tiên.',
    requirements: ['Ghi nhận đúng danh mục 22 ngành đại học chính quy đợt 1 năm 2026 tại ĐH Hạ Long (Uông Bí & Hạ Long).'],
    needs: ['Điểm học bạ THPT hoặc chứng chỉ ngoại ngữ quốc tế nếu xét PT200/PT409'],
  });
});

export const northRegionsPrivateMajors = [
  ...fptSpecs,
  ...phenikaaSpecs,
  ...vinuniSpecs,
  ...cmcSpecs,
  ...tluPrivSpecs,
  ...houSpecs,
  ...usthSpecs,
  ...uttSpecs,
  ...vmuSpecs,
  ...hpmuSpecs,
  ...hpuSpecs,
  ...tnutSpecs,
  ...ictuSpecs,
  ...tumpSpecs,
  ...tnueSpecs,
  ...tbumpSpecs,
  ...hluSpecs,
];
