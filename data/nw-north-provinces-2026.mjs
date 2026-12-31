import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-28';

const makeSource = (url, title, kind = 'official') => ({ url, title, kind, checkedAt });

const SCHOOL_DEFS = [
  // Đại học Thái Nguyên — 4 trường thành viên còn lại (4/8)
  [
    'TUEBA',
    'Trường Đại học Kinh tế và Quản trị Kinh doanh – ĐH Thái Nguyên',
    'DTE',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tueba.edu.vn/',
    'https://tuyensinh.tueba.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên đào tạo chuyên sâu về kinh tế, quản trị kinh doanh, tài chính, kế toán, thương mại điện tử và luật kinh tế.',
    '12 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2025–2026 của Trường ĐH Kinh tế và Quản trị Kinh doanh – ĐH Thái Nguyên (DTE).',
  ],
  [
    'TUAF',
    'Trường Đại học Nông Lâm – ĐH Thái Nguyên',
    'DTN',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tuaf.edu.vn/',
    'https://tuyensinh.tuaf.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên trọng điểm vùng trung du miền núi phía Bắc về nông nghiệp, lâm nghiệp, thú y, công nghệ thực phẩm và môi trường.',
    '12 ngành đại học chính quy đối chiếu từ thông tin tuyển sinh và điểm chuẩn THPT năm 2026 (16,00 điểm) của ĐH Nông Lâm – ĐH Thái Nguyên (DTN).',
  ],
  [
    'TNUS',
    'Trường Đại học Khoa học – ĐH Thái Nguyên',
    'DTZ',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://tnus.edu.vn/',
    'https://tnus.edu.vn/',
    'Trường thành viên Đại học Thái Nguyên đào tạo đa ngành về khoa học tự nhiên, công nghệ thông tin, hóa dược, báo chí – truyền thông, luật và ngôn ngữ.',
    '12 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2025–2026 của Trường ĐH Khoa học – ĐH Thái Nguyên (DTZ).',
  ],
  [
    'SFL-TNU',
    'Trường Ngoại ngữ – ĐH Thái Nguyên',
    'DTF',
    'Thái Nguyên',
    'Đại học Thái Nguyên',
    'public',
    'https://sfl.tnu.edu.vn/',
    'https://sfl.tnu.edu.vn/',
    'Đơn vị thành viên chuyên đào tạo sư phạm ngoại ngữ và cử nhân ngôn ngữ Anh, Trung, Hàn, Pháp, Nga trực thuộc Đại học Thái Nguyên.',
    '8 ngành đào tạo đại học chính quy đối chiếu từ thông báo điểm chuẩn năm 2026 của Trường Ngoại ngữ – ĐH Thái Nguyên (DTF); khối Sư phạm miễn 100% học phí theo NĐ 116.',
  ],
  // Các tỉnh Bắc Bộ & Tây Bắc (13 trường)
  [
    'HMTU',
    'Trường Đại học Kỹ thuật Y tế Hải Dương',
    'DKY',
    'Hải Dương',
    'Trường miền Bắc khác',
    'public',
    'https://www.hmtu.edu.vn/',
    'https://www.hmtu.edu.vn/',
    'Đại học công lập trực thuộc Bộ Y tế chuyên đào tạo bác sĩ y khoa, điều dưỡng và kỹ thuật viên y học chất lượng cao tại Hải Dương.',
    'Đủ 5/5 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT và học bạ năm 2026 của Trường ĐH Kỹ thuật Y tế Hải Dương (DKY).',
  ],
  [
    'SDU',
    'Trường Đại học Sao Đỏ',
    'SDU',
    'Hải Dương',
    'Trường miền Bắc khác',
    'public',
    'https://saodo.edu.vn/',
    'https://saodo.edu.vn/',
    'Đại học công lập trực thuộc Bộ Công Thương tại TP. Chí Linh (Hải Dương), thế mạnh kỹ thuật ô tô, cơ khí, điện – điện tử, CNTT, công nghệ may và quản trị.',
    '10 ngành đại học chính quy đối chiếu từ thông tin tuyển sinh và điểm chuẩn THPT năm 2025–2026 của Trường ĐH Sao Đỏ (SDU).',
  ],
  [
    'UTEHY',
    'Trường Đại học Sư phạm Kỹ thuật Hưng Yên',
    'SKH',
    'Hưng Yên',
    'Trường miền Bắc khác',
    'public',
    'https://utehy.edu.vn/',
    'https://utehy.edu.vn/',
    'Đại học công lập trực thuộc Bộ GD&ĐT đào tạo kỹ sư công nghệ, CNTT, cơ điện tử, tự động hóa, may – thời trang và kinh tế tại Hưng Yên.',
    '14 ngành đại học chính quy tiêu biểu đối chiếu từ bảng điểm chuẩn THPT năm 2025 của Trường ĐH Sư phạm Kỹ thuật Hưng Yên (SKH).',
  ],
  [
    'NUTE',
    'Trường Đại học Sư phạm Kỹ thuật Nam Định',
    'SKN',
    'Nam Định',
    'Trường miền Bắc khác',
    'public',
    'https://nute.edu.vn/',
    'https://nute.edu.vn/',
    'Đại học công lập trực thuộc Bộ GD&ĐT đào tạo nhân lực kỹ thuật – công nghệ, cơ khí, ô tô, điện tử, CNTT và kinh tế tại Nam Định.',
    '10 ngành đại học chính quy đối chiếu từ công bố điểm chuẩn THPT năm 2026 (16,00 điểm) và 2025 (14,00 điểm) của ĐH SPKT Nam Định (SKN).',
  ],
  [
    'NDUN',
    'Trường Đại học Điều dưỡng Nam Định',
    'YDN',
    'Nam Định',
    'Trường miền Bắc khác',
    'public',
    'https://ndun.edu.vn/',
    'https://ndun.edu.vn/',
    'Đại học công lập trực thuộc Bộ Y tế chuyên sâu đào tạo điều dưỡng, hộ sinh và dinh dưỡng tại khu vực đồng bằng sông Hồng.',
    'Đủ 3/3 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT, học bạ và ĐGNL HSA năm 2026 của Trường ĐH Điều dưỡng Nam Định.',
  ],
  [
    'HVU',
    'Trường Đại học Hùng Vương',
    'THV',
    'Phú Thọ',
    'Trường miền Bắc khác',
    'public',
    'https://www.hvu.edu.vn/',
    'https://www.hvu.edu.vn/',
    'Đại học công lập đa ngành trực thuộc UBND tỉnh Phú Thọ, trọng tâm là đào tạo giáo viên (NĐ 116), kinh tế, CNTT, ngôn ngữ, thú y và du lịch.',
    '12 ngành đại học chính quy tiêu biểu đối chiếu từ bảng điểm chuẩn THPT năm 2025–2026 của Trường ĐH Hùng Vương (THV).',
  ],
  [
    'TBU',
    'Trường Đại học Tây Bắc',
    'TTB',
    'Sơn La',
    'Trường miền Bắc khác',
    'public',
    'https://www.utb.edu.vn/',
    'https://www.utb.edu.vn/',
    'Đại học công lập đa ngành tại Sơn La đào tạo giáo viên, nông lâm nghiệp, CNTT và quản trị kinh doanh cho vùng Tây Bắc.',
    '12 ngành đại học chính quy tiêu biểu đối chiếu từ công bố điểm chuẩn THPT năm 2025–2026 của Trường ĐH Tây Bắc (TTB); khối Sư phạm miễn 100% học phí NĐ 116.',
  ],
  [
    'NBU',
    'Trường Đại học Hoa Lư',
    'DNB',
    'Ninh Bình',
    'Trường miền Bắc khác',
    'public',
    'https://hluv.edu.vn/',
    'https://hluv.edu.vn/',
    'Đại học công lập trực thuộc UBND tỉnh Ninh Bình đào tạo sư phạm, kinh tế, kế toán và du lịch phục vụ vùng Nam đồng bằng sông Hồng.',
    '8 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT năm 2025–2026 của Trường ĐH Hoa Lư (DNB); khối Sư phạm áp dụng NĐ 116.',
  ],
  [
    'TBUNI',
    'Trường Đại học Thái Bình',
    'DTB',
    'Thái Bình',
    'Trường miền Bắc khác',
    'public',
    'https://tbu.edu.vn/',
    'https://tbu.edu.vn/',
    'Đại học công lập trực thuộc UBND tỉnh đào tạo CNTT, kỹ thuật điện – cơ khí, kế toán, tài chính – ngân hàng, quản trị và ngoại ngữ.',
    '8 ngành đại học chính quy đối chiếu từ thông báo điểm chuẩn THPT năm 2025–2026 của Trường ĐH Thái Bình (DTB).',
  ],
  [
    'TQU',
    'Trường Đại học Tân Trào',
    'TQU',
    'Tuyên Quang',
    'Trường miền Bắc khác',
    'public',
    'https://daihoctantrao.edu.vn/',
    'https://daihoctantrao.edu.vn/',
    'Đại học công lập đa ngành tại Tuyên Quang đào tạo sư phạm, sức khỏe (điều dưỡng, dược học), lâm sinh, CNTT, kinh tế và du lịch.',
    '10 ngành đại học chính quy tiêu biểu đối chiếu từ thông tin tuyển sinh năm 2025–2026 của Trường ĐH Tân Trào (TQU); khối Sư phạm miễn học phí NĐ 116.',
  ],
  [
    'BAFU',
    'Trường Đại học Nông Lâm Bắc Giang',
    'DBG',
    'Bắc Giang',
    'Trường miền Bắc khác',
    'public',
    'https://www.bafu.edu.vn/',
    'https://www.bafu.edu.vn/',
    'Đại học công lập trực thuộc Bộ Nông nghiệp và Môi trường đào tạo thú y, chăn nuôi, nông học, lâm học, công nghệ thực phẩm và quản lý đất đai.',
    '8 ngành đại học chính quy đối chiếu từ bảng điểm chuẩn THPT và học bạ năm 2025–2026 của Trường ĐH Nông Lâm Bắc Giang (DBG).',
  ],
  [
    'DHP',
    'Trường Đại học Quản lý và Công nghệ Hải Phòng',
    'DHP',
    'TP. Hải Phòng',
    'Trường miền Bắc khác',
    'private',
    'https://hpu.edu.vn/',
    'https://tuyensinh.hpu.edu.vn/',
    'Đại học tư thục đa ngành tại Hải Phòng đào tạo CNTT, kỹ thuật điện – xây dựng, quản trị kinh doanh, kế toán, du lịch và ngoại ngữ.',
    '8 ngành đại học chính quy tiêu biểu đối chiếu từ thông tin tuyển sinh năm 2025–2026 của Trường ĐH Quản lý và Công nghệ Hải Phòng (DHP).',
  ],
  [
    'FTU-QN',
    'Trường Đại học Ngoại thương – Cơ sở Quảng Ninh',
    'NTQ',
    'Quảng Ninh',
    'Trường miền Bắc khác',
    'public',
    'https://csquangninh.ftu.edu.vn/',
    'https://tuyensinh.ftu.edu.vn/',
    'Cơ sở đào tạo tại TP. Uông Bí (Quảng Ninh) thuộc Trường ĐH Ngoại thương, đào tạo kinh doanh quốc tế, quản trị và kế toán theo chuẩn FTU.',
    '4 ngành trọng điểm thuộc danh mục cơ sở Quảng Ninh đối chiếu từ thông tin tuyển sinh của ĐH Ngoại thương (điểm chuẩn chung cơ sở Quảng Ninh 23,00 năm 2026; 24,00 năm 2025).',
  ],
];

export const nwNorthProvincesUniversities = SCHOOL_DEFS.map(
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

const UNIVERSITY_MAP = new Map(nwNorthProvincesUniversities.map((u) => [u.id, u]));

export const nwNorthProvincesTuitionRanges = {
  TUEBA: {
    min: 18,
    max: 22,
    label: '18 – 22 triệu/năm (9 – 11 triệu/học kỳ CT đại trà; CLC/tiếng Anh mức riêng)',
    source: 'https://tuyensinh.tueba.edu.vn/',
  },
  TUAF: {
    min: 14.1,
    max: 18.5,
    label: '14,1 – 18,5 triệu/năm (CT đại trà; CT tiên tiến ~28,9 triệu/năm)',
    source: 'https://tuaf.edu.vn/',
  },
  TNUS: {
    min: 14.1,
    max: 16.4,
    label: '14,1 – 16,4 triệu/năm (phân hóa theo khối Khoa học xã hội và Tự nhiên – Công nghệ)',
    source: 'https://tnus.edu.vn/',
  },
  'SFL-TNU': {
    min: 0,
    max: 15,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · 13 – 15 triệu/năm khối Ngôn ngữ',
    source: 'https://sfl.tnu.edu.vn/',
  },
  HMTU: {
    min: 28,
    max: 48,
    label: '28 – 35 triệu/năm (Điều dưỡng/Kỹ thuật y học) · 38 – 48 triệu/năm (Y khoa)',
    source: 'https://www.hmtu.edu.vn/',
  },
  SDU: {
    min: 14,
    max: 17,
    label: '14 – 17 triệu/năm (đại trà theo khối ngành Kỹ thuật, Kinh tế)',
    source: 'https://saodo.edu.vn/',
  },
  UTEHY: {
    min: 13.5,
    max: 15.8,
    label: '13,5 – 15,8 triệu/năm (năm 2025–2026; lớp tiếng Anh/CLC ~24 triệu/năm)',
    source: 'https://utehy.edu.vn/',
  },
  NUTE: {
    min: 16,
    max: 19,
    label: '16 – 19 triệu/năm (Kinh tế 490–570 nghìn/TC; Kỹ thuật/CNTT 550–640 nghìn/TC)',
    source: 'https://nute.edu.vn/',
  },
  NDUN: {
    min: 18,
    max: 19.3,
    label: '18 – 19,3 triệu/năm (~540.000 đồng/tín chỉ theo số tín chỉ đăng ký)',
    source: 'https://ndun.edu.vn/',
  },
  HVU: {
    min: 0,
    max: 16,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · ~16 triệu/năm ngoài SP',
    source: 'https://www.hvu.edu.vn/',
  },
  TBU: {
    min: 0,
    max: 15,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · 12,8 – 15 triệu/năm ngoài SP',
    source: 'https://www.utb.edu.vn/',
  },
  NBU: {
    min: 0,
    max: 9,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · ~6 – 9 triệu/năm ngoài SP',
    source: 'https://hluv.edu.vn/',
  },
  TBUNI: {
    min: 9.8,
    max: 12,
    label: '9,8 – 12 triệu/năm (~4,9 triệu/kỳ Kinh tế; ~5,85 triệu/kỳ Kỹ thuật)',
    source: 'https://tbu.edu.vn/',
  },
  TQU: {
    min: 0,
    max: 14.3,
    label: 'Miễn 100% học phí ngành Sư phạm (NĐ 116) · 9,8 – 14,3 triệu/năm ngoài SP & Sức khỏe',
    source: 'https://daihoctantrao.edu.vn/',
  },
  BAFU: {
    min: 11,
    max: 12.5,
    label: '11 – 12,5 triệu/năm (~350–450 nghìn/tín chỉ; ~5,6 triệu/học kỳ)',
    source: 'https://www.bafu.edu.vn/',
  },
  DHP: {
    min: 20,
    max: 24,
    label: '~22,07 triệu/năm (618.000 đồng/tín chỉ chương trình đại trà)',
    source: 'https://tuyensinh.hpu.edu.vn/',
  },
  'FTU-QN': {
    min: 25.5,
    max: 27.5,
    label: '25,5 – 27,5 triệu/năm (chương trình chuẩn tại Cơ sở Quảng Ninh)',
    source: 'https://tuyensinh.ftu.edu.vn/',
  },
};

export const nwNorthProvincesLocations = {
  TUEBA: {
    lat: 21.5855,
    lng: 105.8080,
    area: 'Phường Tân Thịnh, TP. Thái Nguyên, Thái Nguyên',
    cluster: 'thainguyen',
  },
  TUAF: {
    lat: 21.5940,
    lng: 105.8115,
    area: 'Tổ 10, Phường Quyết Thắng, TP. Thái Nguyên, Thái Nguyên',
    cluster: 'thainguyen',
  },
  TNUS: {
    lat: 21.5890,
    lng: 105.8100,
    area: 'Phường Tân Thịnh, TP. Thái Nguyên, Thái Nguyên',
    cluster: 'thainguyen',
  },
  'SFL-TNU': {
    lat: 21.5912,
    lng: 105.8072,
    area: 'Đường Z115, Phường Quyết Thắng, TP. Thái Nguyên, Thái Nguyên',
    cluster: 'thainguyen',
  },
  HMTU: {
    lat: 20.9392,
    lng: 106.3058,
    area: 'Số 1 Vũ Hựu, Phường Lê Thanh Nghị, TP. Hải Dương, Hải Dương',
    cluster: 'haiduong',
  },
  SDU: {
    lat: 21.1150,
    lng: 106.3570,
    area: 'Số 76 Nguyễn Thị Duệ, Phường Sao Đỏ, TP. Chí Linh, Hải Dương',
    cluster: 'haiduong',
  },
  UTEHY: {
    lat: 20.8453,
    lng: 106.0078,
    area: 'Xã Dân Tiến, Huyện Khoái Châu, Hưng Yên',
    cluster: 'hungyen',
    campuses: [
      {
        name: 'Cơ sở 1 · Khoái Châu',
        lat: 20.8453,
        lng: 106.0078,
        area: 'Xã Dân Tiến, Huyện Khoái Châu, Hưng Yên',
        cluster: 'hungyen',
      },
      {
        name: 'Cơ sở 2 · Mỹ Hào',
        lat: 20.9367,
        lng: 106.0628,
        area: 'Phường Nhân Hòa, TX. Mỹ Hào, Hưng Yên',
        cluster: 'hungyen',
      },
    ],
  },
  NUTE: {
    lat: 20.4493,
    lng: 106.1833,
    area: 'Số 172 Phù Nghĩa, Phường Lộc Hạ, TP. Nam Định, Nam Định',
    cluster: 'namdinh',
  },
  NDUN: {
    lat: 20.4377,
    lng: 106.1829,
    area: 'Số 257 Hàn Thuyên, TP. Nam Định, Nam Định',
    cluster: 'namdinh',
  },
  HVU: {
    lat: 21.3388,
    lng: 105.3831,
    area: 'Đường Nguyễn Tất Thành, Phường Nông Trang, TP. Việt Trì, Phú Thọ',
    cluster: 'phutho',
  },
  TBU: {
    lat: 21.3098,
    lng: 103.9417,
    area: 'Đường Đặng Thai Mai, Phường Quyết Tâm, TP. Sơn La, Sơn La',
    cluster: 'sonla',
  },
  NBU: {
    lat: 20.2552,
    lng: 105.9549,
    area: 'Thôn Kỳ Vĩ, Xã Ninh Nhất, TP. Ninh Bình, Ninh Bình',
    cluster: 'ninhbinh',
  },
  TBUNI: {
    lat: 20.4720,
    lng: 106.3188,
    area: 'Xã Tân Bình, TP. Thái Bình, Thái Bình',
    cluster: 'thaibinh',
  },
  TQU: {
    lat: 21.8377,
    lng: 105.1753,
    area: 'Km6 Xã Trung Môn, Huyện Yên Sơn, Tuyên Quang',
    cluster: 'tuyenquang',
  },
  BAFU: {
    lat: 21.2780,
    lng: 106.1040,
    area: 'Phường Bích Động, TX. Việt Yên, Bắc Giang',
    cluster: 'bacgiang',
  },
  DHP: {
    lat: 20.8460,
    lng: 106.6850,
    area: 'Số 36 Dân Lập, Phường Dư Hàng Kênh, Quận Lê Chân, TP. Hải Phòng',
    cluster: 'haiphong',
  },
  'FTU-QN': {
    lat: 21.0350,
    lng: 106.7720,
    area: 'Số 260 Bạch Đằng, Phường Nam Khê, TP. Uông Bí, Quảng Ninh',
    cluster: 'quangninh',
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

function appendStatutoryRules(field, name, reqs, uni) {
  const n = name.toLowerCase();
  if (field === 'health' || n.includes('y khoa') || n.includes('dược') || n.includes('điều dưỡng') || n.includes('hộ sinh') || n.includes('dinh dưỡng')) {
    const high = n.includes('y khoa') || n.includes('dược');
    reqs.push(
      high
        ? 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT 2026: ngành Y khoa/Dược học yêu cầu học lực lớp 12 loại Tốt (Giỏi) hoặc ĐXTN ≥ 8,0 khi xét học bạ/kết hợp.'
        : 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT 2026: nhóm Điều dưỡng/Hộ sinh/Dinh dưỡng/Kỹ thuật y học yêu cầu học lực lớp 12 từ Khá trở lên hoặc ĐXTN ≥ 6,5 khi xét ngoài THPT.',
    );
  }
  if (field === 'education' || n.startsWith('sư phạm') || n.includes('giáo dục')) {
    reqs.push(
      'Ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL đầu vào của Bộ GD&ĐT; sinh viên Sư phạm được miễn 100% học phí và hỗ trợ 3,63 triệu đồng/tháng theo Nghị định 116/2020/NĐ-CP.',
    );
  }
  if (field === 'law' || n === 'luật' || n.startsWith('luật ')) {
    reqs.push(
      'Ngành Luật/Luật kinh tế tuân thủ chuẩn chương trình đào tạo và điều kiện điểm môn Ngữ văn/Toán tối thiểu theo đề án của trường.',
    );
  }
  while (reqs.length < 3) {
    if (reqs.length === 1) {
      reqs.push(`Thí sinh tốt nghiệp THPT (hoặc tương đương) theo quy chế tuyển sinh đại học chính quy năm 2026 của ${uni.name}.`);
    } else {
      reqs.push(`Đảm bảo điều kiện sức khỏe, hồ sơ hợp lệ và ngưỡng đầu vào từng phương thức do ${uni.name} công bố.`);
    }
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
  appendStatutoryRules(field, name, reqList, uni);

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

function mapStandardSpecs(universityId, rows, config) {
  return rows.map((row, i) => {
    const [code, name, field, years, thpt, combos, extraScores = []] = row;
    const uni = UNIVERSITY_MAP.get(universityId);
    const isPed = config.pedagogicalFree && field === 'education';
    const tuition = isPed
      ? {
          value: 0,
          period: 'năm học',
          year: '2026–2027',
          approximate: false,
          source: uni.website,
          note: 'Sinh viên ngành đào tạo giáo viên được miễn 100% học phí và hỗ trợ sinh hoạt phí theo Nghị định 116/2020/NĐ-CP.',
        }
      : config.getTuition(row);

    const scores = [
      makeScore(
        'thpt',
        thpt,
        30,
        uni.source.url,
        config.thptNote,
        combos,
        config.thptExtra || {},
      ),
      ...extraScores.map((s) =>
        makeScore(s.method, s.value, s.scale || 30, uni.source.url, s.note, combos, s.extra || {}),
      ),
    ];

    const requirements = typeof config.requirements === 'function' ? config.requirements(row) : [...config.requirements];
    return buildMajor(universityId, i, {
      code,
      name,
      field,
      years,
      combos,
      tuition,
      scores,
      ...(config.admissionsNote ? { admissionsNote: config.admissionsNote(row) } : {}),
      summary: typeof config.summary === 'function' ? config.summary(row) : config.summary,
      formula: typeof config.formula === 'function' ? config.formula(row) : config.formula,
      requirements,
      needs: config.needs,
    });
  });
}

// 1. TUEBA (12 ngành) — ĐH Kinh tế và Quản trị Kinh doanh – ĐH Thái Nguyên (DTE)
const tuebaMajors = mapStandardSpecs(
  'TUEBA',
  [
    ['7310101', 'Kinh tế', 'business', 4, 17.50, ['A00', 'A01', 'C01', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 18.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340115', 'Marketing', 'business', 4, 18.50, ['A00', 'A01', 'C01', 'D01']],
    ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 18.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 18.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340302', 'Kiểm toán', 'business', 4, 18.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340120', 'Kinh doanh quốc tế', 'business', 4, 18.00, ['A00', 'A01', 'D01', 'D07']],
    ['7340122', 'Thương mại điện tử', 'business', 4, 19.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, 20.00, ['A00', 'A01', 'C01', 'D01']],
    ['7380107', 'Luật kinh tế', 'law', 4, 20.00, ['A00', 'A01', 'C00', 'D01']],
    ['7340405', 'Hệ thống thông tin quản lý', 'it', 4, 18.00, ['A00', 'A01', 'C01', 'D01']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 18.00, ['A00', 'A01', 'C00', 'D01']],
  ],
  {
    getTuition: () => ({
      value: 18_000_000,
      maxValue: 22_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tueba.edu.vn/',
      note: 'Học phí chương trình đại trà khoảng 9 – 11 triệu đồng/học kỳ (~18 – 22 triệu/năm); chương trình giảng dạy bằng tiếng Anh/tiếng Trung tính theo tín chỉ riêng.',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Kinh tế & QTKD – ĐH Thái Nguyên (DTE).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT, V-SAT ĐH Thái Nguyên và ĐGNL/ĐGTD.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực, đối tượng.',
    requirements: [
      'Áp dụng cho chương trình chuẩn tại TP. Thái Nguyên; các lớp CLC/tiếng Anh/tiếng Trung xét mã tổ hợp và mức học phí riêng.',
      'Chuyên ngành Kiểm toán có thể tuyển sinh trực tiếp hoặc phân chuyên ngành từ nhóm ngành Kế toán (7340301) theo đề án của DTE.',
    ],
    needs: ['Điểm học bạ THPT hoặc V-SAT ĐH Thái Nguyên nếu xét ngoài THPT'],
  },
);

// 2. TUAF (12 ngành) — ĐH Nông Lâm – ĐH Thái Nguyên (DTN)
const tuafMajors = mapStandardSpecs(
  'TUAF',
  [
    ['7640101', 'Thú y', 'bio', 5, 16.00, ['A00', 'B00', 'D01', 'D07']],
    ['7620105', 'Chăn nuôi', 'bio', 4, 16.00, ['A00', 'B00', 'C02', 'D01']],
    ['7620109', 'Nông học', 'bio', 4, 16.00, ['A00', 'B00', 'C02', 'D01']],
    ['7620112', 'Bảo vệ thực vật', 'bio', 4, 16.00, ['A00', 'B00', 'C02', 'D01']],
    ['7620205', 'Lâm học', 'bio', 4, 16.00, ['A00', 'B00', 'C02', 'D01']],
    ['7620211', 'Quản lý tài nguyên rừng', 'environment', 4, 16.00, ['A00', 'B00', 'C00', 'D01']],
    ['7540101', 'Công nghệ thực phẩm', 'bio', 4, 16.00, ['A00', 'A01', 'B00', 'D07']],
    ['7420201', 'Công nghệ sinh học', 'bio', 4, 16.00, ['A00', 'B00', 'D07', 'D08']],
    ['7850103', 'Quản lý đất đai', 'environment', 4, 16.00, ['A00', 'A01', 'B00', 'D01']],
    ['7850101', 'Khoa học môi trường', 'environment', 4, 16.00, ['A00', 'B00', 'C00', 'D01']],
    ['7620115', 'Kinh tế nông nghiệp', 'business', 4, 16.00, ['A00', 'B00', 'C00', 'D01']],
    ['7620116', 'Phát triển nông thôn', 'social', 4, 16.00, ['A00', 'B00', 'C00', 'D01']],
  ],
  {
    getTuition: (row) => ({
      value: row[2] === 'business' || row[2] === 'social' ? 14_100_000 : 16_500_000,
      maxValue: 18_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuaf.edu.vn/',
      note: 'Học phí đại trà khoảng 14,1 – 18,5 triệu đồng/năm (~518.800 – 547.200 đồng/tín chỉ); Chương trình tiên tiến ~28,9 triệu/năm.',
    }),
    thptNote: 'Điểm chuẩn THPT năm 2026 là 16,00 điểm (năm 2025 là 15,00 điểm) tại ĐH Nông Lâm – ĐH Thái Nguyên (DTN).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT, V-SAT ĐH Thái Nguyên và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Ngành Thú y có thời gian đào tạo chuẩn 5 năm (150+ tín chỉ chuyên ngành lâm sàng và kiểm dịch).',
      'Một số ngành nông – lâm nghiệp được hỗ trợ học bổng khuyến khích nguồn nhân lực nông nghiệp công nghệ cao.',
    ],
    needs: ['Bảng điểm học bạ THPT hoặc chứng nhận V-SAT nếu xét tuyển ngoài điểm thi THPT'],
  },
);

// 3. TNUS (12 ngành) — ĐH Khoa học – ĐH Thái Nguyên (DTZ)
const tnusMajors = mapStandardSpecs(
  'TNUS',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 18.50, ['A00', 'A01', 'C01', 'D01']],
    ['7460112', 'Toán ứng dụng', 'science', 4, 17.97, ['A00', 'A01', 'C01', 'D01']],
    ['7720203', 'Hóa dược', 'science', 4, 18.98, ['A00', 'B00', 'D07', 'D08']],
    ['7420201', 'Công nghệ sinh học', 'bio', 4, 17.50, ['A00', 'B00', 'D07', 'D08']],
    ['7850101', 'Quản lý tài nguyên và môi trường', 'environment', 4, 17.00, ['A00', 'B00', 'C00', 'D01']],
    ['7320101', 'Báo chí', 'media', 4, 18.20, ['C00', 'D01', 'D14', 'D15']],
    ['7320104', 'Truyền thông đa phương tiện', 'media', 4, 18.00, ['A01', 'C00', 'D01', 'D14']],
    ['7380101', 'Luật', 'law', 4, 20.00, ['A00', 'A01', 'C00', 'D01']],
    ['7760101', 'Công tác xã hội', 'social', 4, 17.72, ['A01', 'C00', 'D01', 'D14']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 17.50, ['C00', 'D01', 'D14', 'D15']],
    ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 4, 18.50, ['D01', 'D04', 'D14', 'D15']],
    ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 21.75, ['D01', 'D04', 'D14', 'D15']],
  ],
  {
    getTuition: (row) => {
      const isStem = ['it', 'science', 'bio', 'environment'].includes(row[2]);
      return {
        value: isStem ? 16_400_000 : 14_100_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://tnus.edu.vn/',
        note: 'Học phí đại trà khoảng 14,1 triệu/năm (KHXH, Luật, Du lịch, Ngôn ngữ) và 16,4 triệu/năm (CNTT, Khoa học tự nhiên, Hóa dược, Công nghệ sinh học).',
      };
    },
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Khoa học – ĐH Thái Nguyên (DTZ).',
    summary: 'Xét tuyển năm 2026 theo 5 phương thức: THPT (/30), Học bạ, V-SAT ĐH Thái Nguyên, ĐGNL/ĐGTD và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Các ngành Khoa học tự nhiên/Hóa dược/CNTT yêu cầu nền tảng môn Toán, Hóa học hoặc Sinh học đáp ứng thực hành phòng thí nghiệm.',
      'Các chương trình định hướng giáo viên (Toán học, Ngữ văn, Lịch sử – Địa lý) có mã xét tuyển và điểm chuẩn riêng trên cổng DTZ.',
    ],
    needs: ['Kết quả V-SAT/HSA/TSA hoặc học bạ THPT nếu xét ngoài điểm thi THPT'],
  },
);

// 4. SFL-TNU (8 ngành) — Trường Ngoại ngữ – ĐH Thái Nguyên (DTF)
const sflTnuMajors = mapStandardSpecs(
  'SFL-TNU',
  [
    ['7140231', 'Sư phạm Tiếng Anh', 'education', 4, 25.60, ['D01', 'D14', 'D15', 'X78']],
    ['7140234', 'Sư phạm Tiếng Trung Quốc', 'education', 4, 26.60, ['D01', 'D04', 'D14', 'D15']],
    ['7220201', 'Ngôn ngữ Anh', 'language', 4, 18.20, ['D01', 'D14', 'D15', 'X78']],
    ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 20.60, ['D01', 'D04', 'D14', 'D15']],
    ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 4, 16.00, ['D01', 'D04', 'D14', 'D15']],
    ['7220203', 'Ngôn ngữ Pháp', 'language', 4, 16.50, ['D01', 'D03', 'D14', 'D66']],
    ['7220202', 'Ngôn ngữ Nga', 'language', 4, 15.00, ['D01', 'D02', 'D14', 'D15']],
    ['7220202', 'Song ngữ Nga – Anh', 'language', 4, 15.50, ['D01', 'D02', 'D14', 'D15']],
  ],
  {
    pedagogicalFree: true,
    getTuition: () => ({
      value: 13_500_000,
      maxValue: 15_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://sfl.tnu.edu.vn/',
      note: 'Khối ngành Ngôn ngữ (ngoài Sư phạm) thu theo khung đại học công lập ~13 – 15 triệu đồng/năm học.',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 (2025 tham khảo cho Ngôn ngữ Pháp/Nga) tại Trường Ngoại ngữ – ĐH Thái Nguyên (DTF).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), xét kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS, HSK, TOPIK...), V-SAT và học bạ.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (hoặc quy đổi chứng chỉ ngoại ngữ) + Điểm ưu tiên.',
    requirements: (row) => [
      row[2] === 'education'
        ? 'Các ngành Sư phạm Ngoại ngữ yêu cầu không nói ngọng, không dị tật phát âm và đạt ngưỡng ĐBCL của Bộ GD&ĐT.'
        : 'Các ngành Ngôn ngữ cho phép quy đổi điểm chứng chỉ IELTS/HSK/TOPIK/DELF theo quy định xét tuyển kết hợp của DTF.',
      'Chuyên ngành Song ngữ Nga – Anh đào tạo theo chương trình tăng cường 2 ngoại ngữ gắn với mã ngành Ngôn ngữ Nga (7220202).',
    ],
    needs: ['Chứng chỉ ngoại ngữ quốc tế (IELTS/HSK/TOPIK) nếu đăng ký xét tuyển kết hợp'],
  },
);

// 5. HMTU (5 ngành) — ĐH Kỹ thuật Y tế Hải Dương (DKY)
const hmtuMajors = mapStandardSpecs(
  'HMTU',
  [
    [
      '7720101',
      'Y khoa',
      'health',
      6,
      25.00,
      ['B00', 'A00', 'D07', 'B08'],
      [{ method: 'transcript', value: 26.75, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Kỹ thuật Y tế Hải Dương (DKY).' }],
    ],
    [
      '7720301',
      'Điều dưỡng',
      'health',
      4,
      22.50,
      ['B00', 'A00', 'D07', 'B08'],
      [{ method: 'transcript', value: 24.50, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Kỹ thuật Y tế Hải Dương (DKY).' }],
    ],
    [
      '7720601',
      'Kỹ thuật xét nghiệm y học',
      'health',
      4,
      23.00,
      ['B00', 'A00', 'D07', 'B08'],
      [{ method: 'transcript', value: 25.00, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Kỹ thuật Y tế Hải Dương (DKY).' }],
    ],
    [
      '7720602',
      'Kỹ thuật hình ảnh y học',
      'health',
      4,
      23.20,
      ['B00', 'A00', 'D07', 'B08'],
      [{ method: 'transcript', value: 25.20, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Kỹ thuật Y tế Hải Dương (DKY).' }],
    ],
    [
      '7720603',
      'Kỹ thuật phục hồi chức năng',
      'health',
      4,
      24.00,
      ['B00', 'A00', 'D07', 'B08'],
      [{ method: 'transcript', value: 26.00, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Kỹ thuật Y tế Hải Dương (DKY).' }],
    ],
  ],
  {
    getTuition: (row) => {
      const isMed = row[0] === '7720101';
      return {
        value: isMed ? 38_000_000 : 28_000_000,
        maxValue: isMed ? 48_000_000 : 35_000_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://www.hmtu.edu.vn/',
        note: isMed
          ? 'Ngành Y khoa (tự chủ): 3,8 – 4,8 triệu/tháng (~1,1 – 1,4 triệu/tín chỉ).'
          : 'Khối Điều dưỡng & Kỹ thuật y học: 2,5 – 3,5 triệu/tháng theo cơ chế tự chủ của trường.',
      };
    },
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Kỹ thuật Y tế Hải Dương (DKY).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT, ĐGNL ĐHQGHN/ĐHQGTPHCM, ĐGTD ĐHBK Hà Nội và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế Bộ GD&ĐT.',
    requirements: [
      'Thí sinh phải đủ sức khỏe học tập và thực hành bệnh viện (không dị tật vận động nặng, đủ thị lực/thính lực theo ngành).',
      'Xét học bạ THPT chỉ áp dụng khi thí sinh đáp ứng đầy đủ ngưỡng đảm bảo chất lượng đầu vào khối ngành Sức khỏe.',
    ],
    needs: ['Học bạ 3 năm THPT hoặc kết quả ĐGNL/ĐGTD nếu đăng ký xét ngoài điểm thi THPT'],
  },
);

// 6. SDU (10 ngành) — Trường Đại học Sao Đỏ (SDU)
const sduMajors = mapStandardSpecs(
  'SDU',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', 4, 15.00, ['A00', 'A01', 'C04', 'D01']],
    ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4, 15.00, ['A00', 'A01', 'C04', 'D01']],
    ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 15.00, ['A00', 'A01', 'C04', 'D01']],
    ['7540101', 'Công nghệ thực phẩm', 'bio', 4, 15.00, ['A00', 'B00', 'D01', 'D07']],
    ['7540204', 'Công nghệ may', 'engineering', 4, 15.00, ['A00', 'A01', 'C04', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 15.00, ['C00', 'C20', 'D01', 'D14']],
  ],
  {
    getTuition: (row) => ({
      value: row[2] === 'business' || row[2] === 'tourism' ? 14_000_000 : 16_000_000,
      maxValue: 17_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://saodo.edu.vn/',
      note: 'Học phí trường công lập trực thuộc Bộ Công Thương dao động khoảng 14 – 17 triệu đồng/năm học tùy nhóm ngành.',
    }),
    thptNote: 'Điểm chuẩn THPT năm 2025 đạt ngưỡng 15,00 điểm tại Trường ĐH Sao Đỏ (SDU).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT, ĐGNL/ĐGTD và xét tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực, đối tượng.',
    requirements: [
      'Đào tạo gắn kết doanh nghiệp khu công nghiệp tại Hải Dương – Quảng Ninh – Hải Phòng với kỳ thực tập hưởng lương.',
      'Thí sinh xét học bạ cần đạt ngưỡng trung bình cộng tổ hợp từ 18,0 điểm trở lên (hoặc theo đề án năm 2026 của trường).',
    ],
    needs: ['Bảng điểm học bạ THPT hoặc kết quả HSA/TSA nếu xét ngoài điểm thi THPT'],
  },
);

// 7. UTEHY (14 ngành) — ĐH Sư phạm Kỹ thuật Hưng Yên (SKH)
const utehyMajors = mapStandardSpecs(
  'UTEHY',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 17.00, ['A00', 'A01', 'D01', 'D07']],
    ['7480101', 'Khoa học máy tính', 'it', 4, 17.00, ['A00', 'A01', 'D01', 'D07']],
    ['7480103', 'Kỹ thuật phần mềm', 'it', 4, 17.00, ['A00', 'A01', 'D01', 'D07']],
    ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', 4, 17.00, ['A00', 'A01', 'D01', 'D07']],
    ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, 15.50, ['A00', 'A01', 'D01', 'D07']],
    ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 4, 16.00, ['A00', 'A01', 'D01', 'D07']],
    ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4, 16.00, ['A00', 'A01', 'D01', 'D07']],
    ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 16.50, ['A00', 'A01', 'D01', 'D07']],
    ['7510401', 'Công nghệ kỹ thuật hóa học', 'engineering', 4, 15.00, ['A00', 'A02', 'B00', 'D07']],
    ['7540204', 'Công nghệ dệt, may', 'engineering', 4, 15.00, ['A00', 'A01', 'D01', 'D07']],
    ['7210404', 'Thiết kế thời trang', 'media', 4, 15.00, ['A00', 'A01', 'C00', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 16.00, ['A00', 'A01', 'D01', 'D07']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 16.00, ['A00', 'A01', 'D01', 'D07']],
    ['7220201', 'Ngôn ngữ Anh', 'language', 4, 15.50, ['A01', 'D01', 'D09', 'D10']],
  ],
  {
    getTuition: (row) => {
      const isTech = ['it', 'engineering'].includes(row[2]);
      return {
        value: isTech ? 15_800_000 : 13_500_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://utehy.edu.vn/',
        note: isTech
          ? 'Khối Công nghệ – Kỹ thuật: ~1,58 triệu đồng/tháng (khoảng 15,8 triệu/năm học 10 tháng); lớp tiếng Anh/CLC ~2,4 triệu/tháng.'
          : 'Khối Kinh tế – Ngoại ngữ: ~1,35 triệu đồng/tháng (khoảng 13,5 triệu/năm học 10 tháng).',
      };
    },
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2025 tại Trường ĐH Sư phạm Kỹ thuật Hưng Yên (SKH).',
    summary: 'Xét tuyển theo điểm thi THPT (/30), học bạ THPT, ĐGNL ĐHQGHN/Sư phạm và tuyển thẳng.',
    formula: (row) =>
      row[0] === '7220201'
        ? 'ĐXT /30 = (Môn 1 + Môn 2 + Tiếng Anh×2) × 3/4 + Điểm ưu tiên (hoặc theo đề án năm xét tuyển).'
        : 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Sinh viên học tập tại Cơ sở 1 Khoái Châu hoặc Cơ sở 2 Mỹ Hào (Hưng Yên) tùy chuyên ngành đào tạo.',
      'Ngành Thiết kế thời trang và Ngôn ngữ Anh kiểm tra kỹ điều kiện nhân hệ số môn chính nếu có trong đề án SKH.',
    ],
    needs: ['Bảng điểm học bạ THPT hoặc ĐGNL/ĐGTD nếu xét ngoài điểm thi THPT'],
  },
);

// 8. NUTE (10 ngành) — ĐH Sư phạm Kỹ thuật Nam Định (SKN)
const nuteMajors = mapStandardSpecs(
  'NUTE',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7510302', 'Công nghệ kỹ thuật máy tính', 'it', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
  ],
  {
    getTuition: (row) => ({
      value: row[2] === 'business' ? 16_000_000 : 18_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://nute.edu.vn/',
      note: 'Học phí khoảng 16 – 19 triệu/năm (Kinh tế 490–570 nghìn/tín chỉ; Kỹ thuật – CNTT 550–640 nghìn/tín chỉ).',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 đạt 16,00 điểm (năm 2025 là 14,00 điểm) tại ĐH SPKT Nam Định (SKN).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT (≥ 17,0), ĐGNL ĐHQGHN (≥ 55) và ĐGTD ĐHBK HN (≥ 40).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Xét học bạ yêu cầu tổng điểm 3 môn tổ hợp đạt từ 17,0 điểm trở lên.',
      'Thí sinh xét bằng ĐGNL ĐHQGHN cần đạt ≥ 55/150 điểm hoặc ĐGTD ĐH Bách khoa Hà Nội đạt ≥ 40/100 điểm.',
    ],
    needs: ['Điểm học bạ THPT hoặc phiếu điểm HSA/TSA nếu xét tuyển ngoài điểm thi THPT'],
  },
);

// 9. NDUN (3 ngành) — ĐH Điều dưỡng Nam Định (YDN)
const ndunMajors = mapStandardSpecs(
  'NDUN',
  [
    [
      '7720301',
      'Điều dưỡng',
      'health',
      4,
      21.10,
      ['A00', 'B00', 'B08', 'D01', 'D07'],
      [
        { method: 'transcript', value: 25.10, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Điều dưỡng Nam Định.' },
        { method: 'hsa', value: 71, scale: 150, note: 'Điểm chuẩn xét ĐGNL HSA ĐHQGHN năm 2026.' },
      ],
    ],
    [
      '7720302',
      'Hộ sinh',
      'health',
      4,
      18.30,
      ['A00', 'B00', 'B08', 'D01', 'D07'],
      [
        { method: 'transcript', value: 22.30, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Điều dưỡng Nam Định.' },
        { method: 'hsa', value: 66, scale: 150, note: 'Điểm chuẩn xét ĐGNL HSA ĐHQGHN năm 2026.' },
      ],
    ],
    [
      '7720401',
      'Dinh dưỡng',
      'health',
      4,
      16.25,
      ['A00', 'B00', 'B04', 'D01', 'D07'],
      [
        { method: 'transcript', value: 20.25, note: 'Điểm chuẩn xét học bạ THPT năm 2026 tại ĐH Điều dưỡng Nam Định.' },
        { method: 'hsa', value: 57, scale: 150, note: 'Điểm chuẩn xét ĐGNL HSA ĐHQGHN năm 2026.' },
      ],
    ],
  ],
  {
    getTuition: () => ({
      value: 18_500_000,
      maxValue: 19_300_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ndun.edu.vn/',
      note: 'Học phí trung bình khoảng 540.000 đồng/tín chỉ (~18 – 19,3 triệu đồng/năm tùy số tín chỉ đăng ký; 143 TC cho Điều dưỡng/Hộ sinh, 134 TC cho Dinh dưỡng).',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại Trường ĐH Điều dưỡng Nam Định (mã YDD/YDN).',
    summary: 'Xét tuyển năm 2026 theo 3 phương thức chính: Điểm thi THPT (/30), Học bạ THPT (/30) và ĐGNL ĐHQGHN (/150).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực, đối tượng.',
    requirements: [
      'Đảm bảo tiêu chuẩn sức khỏe thực hành lâm sàng bệnh viện theo quy định của Bộ Y tế.',
      'Thí sinh xét học bạ THPT phải đáp ứng ngưỡng học lực lớp 12 từ Khá trở lên (theo ngưỡng ĐBCL khối Sức khỏe).',
    ],
    needs: ['Bảng điểm học bạ THPT hoặc phiếu điểm HSA 2026 nếu xét ngoài điểm thi THPT'],
  },
);

// 10. HVU (12 ngành) — ĐH Hùng Vương (THV)
const hvuMajors = mapStandardSpecs(
  'HVU',
  [
    ['7140201', 'Giáo dục Mầm non', 'education', 4, 25.40, ['M00', 'M01', 'M07', 'M09']],
    ['7140202', 'Giáo dục Tiểu học', 'education', 4, 25.60, ['A00', 'C00', 'C01', 'D01']],
    ['7140209', 'Sư phạm Toán học', 'education', 4, 25.80, ['A00', 'A01', 'D01', 'D84']],
    ['7140217', 'Sư phạm Ngữ văn', 'education', 4, 26.80, ['C00', 'C19', 'C20', 'D14']],
    ['7140231', 'Sư phạm Tiếng Anh', 'education', 4, 25.50, ['D01', 'D11', 'D14', 'D15']],
    ['7140249', 'Sư phạm Lịch sử – Địa lý', 'education', 4, 27.50, ['C00', 'C19', 'C20', 'D14']],
    ['7480201', 'Công nghệ thông tin', 'it', 4, 18.00, ['A00', 'A01', 'A10', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 20.00, ['A00', 'A01', 'D01', 'X01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 19.50, ['A00', 'A01', 'D01', 'X01']],
    ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 22.30, ['D01', 'D04', 'D14', 'D15']],
    ['7640101', 'Thú y', 'bio', 5, 18.00, ['A00', 'B00', 'D01', 'D08']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 21.20, ['C00', 'D01', 'X70', 'X74']],
  ],
  {
    pedagogicalFree: true,
    getTuition: () => ({
      value: 16_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://www.hvu.edu.vn/',
      note: 'Hệ đại trà các ngành ngoài Sư phạm trung bình ~16 triệu đồng/năm học (lớp chất lượng cao mức riêng).',
    }),
    thptNote: 'Điểm chuẩn THPT tham khảo (2025–2026) tại Trường ĐH Hùng Vương – Phú Thọ (THV).',
    summary: 'Xét tuyển theo điểm thi THPT (/30), học bạ lớp 12, kết hợp chứng chỉ quốc tế và thi năng khiếu (đối với Giáo dục Mầm non).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên (ngành Giáo dục Mầm non kết hợp điểm thi năng khiếu).',
    requirements: (row) => [
      row[0] === '7140201'
        ? 'Ngành Giáo dục Mầm non bắt buộc tham dự kỳ thi năng khiếu (Hát – Kể chuyện – Đọc diễn cảm) do trường tổ chức hoặc công nhận.'
        : 'Áp dụng cho thí sinh xét tuyển tại cơ sở chính TP. Việt Trì, tỉnh Phú Thọ.',
      'Các ngành Sư phạm xét theo ngưỡng đảm bảo chất lượng đầu vào hằng năm của Bộ GD&ĐT.',
    ],
    needs: ['Kết quả thi năng khiếu nếu đăng ký Giáo dục Mầm non; học bạ lớp 12 nếu xét học bạ'],
  },
);

// 11. TBU (12 ngành) — ĐH Tây Bắc (TTB)
const tbuMajors = mapStandardSpecs(
  'TBU',
  [
    ['7140201', 'Giáo dục Mầm non', 'education', 4, 27.37, ['M00', 'M05', 'M07', 'M13']],
    ['7140202', 'Giáo dục Tiểu học', 'education', 4, 27.74, ['A00', 'A01', 'C00', 'D01']],
    ['7140209', 'Sư phạm Toán học', 'education', 4, 25.49, ['A00', 'A01', 'A02', 'D01']],
    ['7140217', 'Sư phạm Ngữ văn', 'education', 4, 28.11, ['C00', 'C19', 'D01', 'D14']],
    ['7140218', 'Sư phạm Lịch sử', 'education', 4, 28.00, ['C00', 'C03', 'C19', 'D14']],
    ['7140219', 'Sư phạm Địa lý', 'education', 4, 27.96, ['C00', 'C20', 'D10', 'D15']],
    ['7140231', 'Sư phạm Tiếng Anh', 'education', 4, 25.57, ['A01', 'D01', 'D14', 'D15']],
    ['7480201', 'Công nghệ thông tin', 'it', 4, 15.00, ['A00', 'A01', 'A02', 'D01']],
    ['7620109', 'Nông học', 'bio', 4, 15.00, ['A02', 'B00', 'B04', 'D08']],
    ['7620205', 'Lâm học', 'bio', 4, 15.00, ['A02', 'B00', 'B04', 'D08']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 15.00, ['A00', 'A01', 'A02', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 15.00, ['A00', 'A01', 'A02', 'D01']],
  ],
  {
    pedagogicalFree: true,
    getTuition: (row) => {
      const isBiz = row[2] === 'business';
      return {
        value: isBiz ? 12_800_000 : 15_000_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://www.utb.edu.vn/',
        note: isBiz
          ? 'Nhóm Kinh tế – Quản lý: ~12,8 triệu/năm (381.000 – 438.000 đồng/tín chỉ).'
          : 'Nhóm CNTT – Nông Lâm: ~15 triệu/năm (455.000 – 523.000 đồng/tín chỉ).',
      };
    },
    thptNote: 'Điểm chuẩn trúng tuyển THPT tham khảo (2025–2026) tại Trường ĐH Tây Bắc (TTB).',
    summary: 'Xét tuyển theo điểm thi THPT (/30), học bạ THPT, ĐGNL ĐHSP Hà Nội / ĐGTD ĐHBK Hà Nội và xét dự bị đại học.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: (row) => [
      row[0] === '7140201'
        ? 'Ngành Giáo dục Mầm non yêu cầu dự thi năng khiếu Mầm non theo thông báo tuyển sinh của ĐH Tây Bắc.'
        : 'Ưu tiên tuyển sinh và hỗ trợ ký túc xá cho thí sinh các tỉnh vùng Tây Bắc.',
      'Thí sinh hệ dự bị đại học và cử tuyển áp dụng chỉ tiêu riêng theo quy định Nhà nước.',
    ],
    needs: ['Điểm thi năng khiếu (nếu đăng ký Giáo dục Mầm non) hoặc phiếu điểm SPT/TSA/học bạ'],
  },
);

// 12. NBU (8 ngành) — ĐH Hoa Lư (DNB)
const nbuMajors = mapStandardSpecs(
  'NBU',
  [
    ['7140201', 'Giáo dục Mầm non', 'education', 4, 24.40, ['C00', 'C03', 'C04', 'D01']],
    ['7140202', 'Giáo dục Tiểu học', 'education', 4, 24.87, ['C01', 'C03', 'C04', 'D01']],
    ['7140209', 'Sư phạm Toán học', 'education', 4, 25.41, ['A00', 'A01', 'A02', 'B00']],
    ['7140217', 'Sư phạm Ngữ văn', 'education', 4, 25.50, ['C00', 'C19', 'D01', 'D14']],
    ['7140231', 'Sư phạm Tiếng Anh', 'education', 4, 24.50, ['A01', 'D01', 'D14', 'D15']],
    ['7340301', 'Kế toán', 'business', 4, 16.75, ['A00', 'A01', 'C01', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 17.75, ['A00', 'A01', 'C01', 'D01']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 19.10, ['C00', 'C03', 'C04', 'D01']],
  ],
  {
    pedagogicalFree: true,
    getTuition: (row) => ({
      value: row[2] === 'business' ? 6_000_000 : 8_000_000,
      maxValue: 9_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hluv.edu.vn/',
      note: 'Học phí công lập địa phương khoảng 304.000 – 390.000 đồng/tín chỉ (~6 – 9 triệu đồng/năm ngoài Sư phạm).',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 (2025 tham khảo với SP Ngữ văn/Tiếng Anh) tại ĐH Hoa Lư (DNB).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT, xét tuyển kết hợp và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Ngành Quản trị dịch vụ du lịch và lữ hành / Du lịch (7810101) đào tạo gắn thực hành di sản Tràng An – Ninh Bình.',
      'Các ngành Sư phạm xét tuyển theo chỉ tiêu đặt hàng đào tạo giáo viên của tỉnh Ninh Bình và ngưỡng Bộ GD&ĐT.',
    ],
    needs: ['Học bạ THPT nếu xét tuyển phương thức học bạ'],
  },
);

// 13. TBUNI (8 ngành) — ĐH Thái Bình (DTB)
const tbuniMajors = mapStandardSpecs(
  'TBUNI',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7340201', 'Tài chính – Ngân hàng', 'business', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 15.00, ['A00', 'B00', 'C14', 'D01']],
    ['7220201', 'Ngôn ngữ Anh', 'language', 4, 15.00, ['C00', 'C14', 'D01', 'D14']],
    ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 15.00, ['C00', 'D01', 'D04', 'D14']],
  ],
  {
    getTuition: (row) => {
      const isTech = row[2] === 'it' || row[2] === 'engineering';
      return {
        value: isTech ? 11_700_000 : 9_800_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://tbu.edu.vn/',
        note: isTech
          ? 'Khối Kỹ thuật – Công nghệ: ~5,85 triệu/học kỳ (~360.000 đồng/tín chỉ).'
          : 'Khối Kinh tế – Ngôn ngữ: ~4,9 triệu/học kỳ (~310.000 đồng/tín chỉ).',
      };
    },
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2026 đạt 15,00 điểm (năm 2025 đạt 16,00 điểm) tại ĐH Thái Bình (DTB).',
    summary: 'Xét tuyển năm 2026 theo 5 phương thức: THPT (/30), Học bạ 3 năm, HSA ĐHQGHN, TSA ĐHBK HN và SPT ĐHSP HN.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên khu vực, đối tượng.',
    requirements: [
      'Khối Ngôn ngữ (Ngôn ngữ Anh, Ngôn ngữ Trung Quốc) mở rộng tổ hợp theo đề án tuyển sinh từng năm của ĐH Thái Bình.',
      'Thí sinh xét học bạ sử dụng kết quả học tập 3 năm lớp 10, 11, 12 theo tổ hợp đăng ký.',
    ],
    needs: ['Bảng điểm học bạ 3 năm THPT hoặc phiếu điểm HSA/TSA/SPT nếu xét ngoài THPT'],
  },
);

// 14. TQU (10 ngành) — ĐH Tân Trào (TQU)
const tquMajors = mapStandardSpecs(
  'TQU',
  [
    ['7140201', 'Giáo dục Mầm non', 'education', 4, 24.50, ['M00', 'M01', 'M05', 'M07']],
    ['7140202', 'Giáo dục Tiểu học', 'education', 4, 25.50, ['A00', 'C00', 'C03', 'D01']],
    ['7140209', 'Sư phạm Toán học', 'education', 4, 24.00, ['A00', 'A01', 'C01', 'D01']],
    ['7140217', 'Sư phạm Ngữ văn', 'education', 4, 25.50, ['C00', 'C19', 'D01', 'D14']],
    ['7720301', 'Điều dưỡng', 'health', 4, 18.00, ['A00', 'B00', 'B08', 'D07']],
    ['7720201', 'Dược học', 'health', 5, 21.60, ['A00', 'A01', 'B00', 'D07']],
    ['7480201', 'Công nghệ thông tin', 'it', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 15.00, ['A00', 'A01', 'C14', 'D01']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 23.50, ['C00', 'C19', 'C20', 'D01']],
    ['7620205', 'Lâm sinh', 'bio', 4, 15.00, ['A00', 'B00', 'C02', 'D01']],
  ],
  {
    pedagogicalFree: true,
    getTuition: (row) => {
      const isHealth = row[2] === 'health';
      return {
        value: isHealth ? 14_300_000 : 9_800_000,
        maxValue: isHealth ? 14_300_000 : 12_000_000,
        period: 'năm học',
        year: '2025–2026',
        approximate: true,
        source: 'https://daihoctantrao.edu.vn/',
        note: isHealth
          ? 'Khối Sức khỏe (Dược học, Điều dưỡng): ~465.000 đồng/tín chỉ (~7,15 triệu/học kỳ; ~14,3 triệu/năm).'
          : 'Khối ngoài Sư phạm (Kinh tế, CNTT, Du lịch, Lâm sinh): ~9,8 – 12 triệu đồng/năm theo khung công lập địa phương.',
      };
    },
    thptNote: 'Điểm chuẩn THPT tham khảo (2025–2026) tại Trường ĐH Tân Trào – Tuyên Quang (TQU).',
    summary: 'Xét tuyển theo điểm thi THPT (/30), học bạ THPT, xét kết hợp năng khiếu (Giáo dục Mầm non) và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: (row) => [
      row[0] === '7140201'
        ? 'Ngành Giáo dục Mầm non xét kết hợp điểm thi năng khiếu (Đọc – Kể diễn cảm và Hát).'
        : 'Đào tạo tại cơ sở chính Km6 xã Trung Môn, huyện Yên Sơn, tỉnh Tuyên Quang.',
      'Sinh viên thuộc đối tượng chính sách vùng dân tộc thiểu số và miền núi được hưởng hỗ trợ ký túc xá và học bổng.',
    ],
    needs: ['Điểm thi năng khiếu nếu đăng ký Giáo dục Mầm non; học bạ THPT nếu xét học bạ'],
  },
);

// 15. BAFU (8 ngành) — ĐH Nông Lâm Bắc Giang (DBG)
const bafuMajors = mapStandardSpecs(
  'BAFU',
  [
    ['7640101', 'Thú y', 'bio', 5, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7620105', 'Chăn nuôi', 'bio', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7620109', 'Nông học', 'bio', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7620112', 'Bảo vệ thực vật', 'bio', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7620205', 'Lâm học', 'bio', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7540101', 'Công nghệ thực phẩm', 'bio', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7850103', 'Quản lý đất đai', 'environment', 4, 15.00, ['A00', 'A01', 'B00', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
    ['7340301', 'Kế toán', 'business', 4, 15.00, ['A00', 'A01', 'C03', 'D01'], [{ method: 'transcript', value: 18.00, note: 'Điểm chuẩn xét học bạ THPT tại ĐH Nông Lâm Bắc Giang (DBG).' }]],
  ],
  {
    getTuition: (row) => ({
      value: 11_200_000,
      maxValue: row[0] === '7640101' ? 12_500_000 : 11_800_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://www.bafu.edu.vn/',
      note: 'Học phí khoảng 350.000 – 450.000 đồng/tín chỉ (~5,6 triệu/học kỳ; toàn khóa 42–45 triệu, riêng Thú y 5 năm ~57,7 triệu).',
    }),
    thptNote: 'Điểm chuẩn trúng tuyển THPT năm 2025 đạt 15,00 điểm tại ĐH Nông Lâm Bắc Giang (DBG).',
    summary: 'Xét tuyển năm 2026 theo điểm thi THPT (/30), học bạ THPT (từ 18,0), kết quả SPT và tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Thí sinh thường trú tại địa phương theo nghị quyết hỗ trợ nhân lực có cơ hội nhận học bổng và hỗ trợ học phí các ngành STEM/nông nghiệp.',
      'Ngành Thú y đào tạo chuẩn 5 năm gắn với bệnh xá thú y và doanh nghiệp chăn nuôi công nghệ cao.',
    ],
    needs: ['Bảng điểm học bạ THPT hoặc kết quả SPT nếu xét ngoài điểm thi THPT'],
  },
);

// 16. DHP (8 ngành) — ĐH Quản lý và Công nghệ Hải Phòng (DHP)
const dhpMajors = mapStandardSpecs(
  'DHP',
  [
    ['7480201', 'Công nghệ thông tin', 'it', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7520201', 'Kỹ thuật điện, điện tử', 'engineering', 4, 15.50, ['A00', 'A01', 'C01', 'D01']],
    ['7580201', 'Kỹ thuật xây dựng', 'engineering', 4, 15.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7340301', 'Kế toán', 'business', 4, 16.00, ['A00', 'A01', 'C01', 'D01']],
    ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 16.00, ['A00', 'C00', 'D01', 'D14']],
    ['7220201', 'Ngôn ngữ Anh', 'language', 4, 16.50, ['A01', 'D01', 'D14', 'D15']],
    ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 16.50, ['A01', 'D01', 'D04', 'D14']],
  ],
  {
    getTuition: () => ({
      value: 22_070_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.hpu.edu.vn/',
      note: 'Học phí chương trình đại trà khoảng 618.000 đồng/tín chỉ (~22,07 triệu đồng/năm học).',
    }),
    thptNote: 'Điểm chuẩn THPT tham khảo (ngưỡng ổn định 15,00 – 18,50 điểm) tại ĐH Quản lý & Công nghệ Hải Phòng (DHP).',
    summary: 'Xét tuyển năm 2026 theo 3 phương thức: Điểm thi THPT (PT100), Học bạ THPT (PT200) và Xét tuyển thẳng (PT300).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Xét học bạ THPT dựa trên kết quả học tập lớp 12 hoặc trung bình 3 năm THPT theo tổ hợp đăng ký.',
      'Sinh viên được thực tập nghề nghiệp tại các doanh nghiệp cảng biển, xây dựng và khu công nghiệp tại Hải Phòng.',
    ],
    needs: ['Bảng điểm học bạ THPT nếu đăng ký phương thức xét học bạ (PT200)'],
  },
);

// 17. FTU-QN (4 ngành) — ĐH Ngoại thương – Cơ sở Quảng Ninh (NTQ)
const ftuQnMajors = mapStandardSpecs(
  'FTU-QN',
  [
    ['7340120', 'Kinh doanh quốc tế', 'business', 4, 23.00, ['A00', 'A01', 'D01', 'D07']],
    ['7340101', 'Quản trị kinh doanh', 'business', 4, 23.00, ['A00', 'A01', 'D01', 'D07']],
    ['7810201', 'Quản trị khách sạn', 'tourism', 4, 23.00, ['A00', 'A01', 'D01', 'D07']],
    ['7340301', 'Kế toán', 'business', 4, 23.00, ['A00', 'A01', 'D01', 'D07']],
  ],
  {
    getTuition: () => ({
      value: 25_500_000,
      maxValue: 27_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://tuyensinh.ftu.edu.vn/',
      note: 'Học phí chương trình chuẩn tại Cơ sở Quảng Ninh dao động khoảng 25,5 – 27,5 triệu đồng/năm học.',
    }),
    thptNote: 'Điểm chuẩn THPT áp dụng chung cho Cơ sở Quảng Ninh – ĐH Ngoại thương năm 2026 là 23,00 điểm (năm 2025 là 24,00 điểm).',
    admissionsNote: () =>
      'Cơ sở Quảng Ninh xét tuyển theo nhóm mã NTHKK23 với điểm chuẩn thống nhất giữa các tổ hợp; chỉ tiêu tuyển sinh từng kỳ tập trung chủ lực vào Kinh doanh quốc tế và Kế toán – Kiểm toán (QTKD/Quản trị khách sạn cần kiểm tra chỉ tiêu mở lớp theo đề án từng năm).',
    summary: 'Xét tuyển năm 2026 theo phương thức điểm thi THPT (/30), xét kết hợp chứng chỉ ngoại ngữ quốc tế, học bạ chuyên và ĐGNL/ĐGTD của FTU.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp + Điểm ưu tiên + Điểm thưởng (nếu có theo đề án FTU).',
    requirements: [
      'Thí sinh cần đạt ngưỡng điều kiện chất lượng đầu vào chung của Trường ĐH Ngoại thương (không chênh lệch điểm giữa 4 tổ hợp A00, A01, D01, D07).',
      'Sinh viên tốt nghiệp được cấp bằng cử nhân chính quy của Trường ĐH Ngoại thương và có cơ hội học trao đổi tại trụ sở chính Hà Nội hoặc cơ sở TP.HCM.',
    ],
    needs: ['Chứng chỉ IELTS/TOEFL hoặc học bạ trường chuyên nếu xét phương thức kết hợp của FTU'],
  },
);

export const nwNorthProvincesMajors = [
  ...tuebaMajors,
  ...tuafMajors,
  ...tnusMajors,
  ...sflTnuMajors,
  ...hmtuMajors,
  ...sduMajors,
  ...utehyMajors,
  ...nuteMajors,
  ...ndunMajors,
  ...hvuMajors,
  ...tbuMajors,
  ...nbuMajors,
  ...tbuniMajors,
  ...tquMajors,
  ...bafuMajors,
  ...dhpMajors,
  ...ftuQnMajors,
];
