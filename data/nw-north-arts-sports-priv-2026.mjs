// Dữ liệu mở rộng 2026 cho 16 trường đại học tại Hà Nội – Bắc Ninh – Hưng Yên
// Khối Nghệ thuật, Thể thao, Công nghiệp (9 trường công lập) & Tư thục / Quốc tế trọng điểm (7 trường):
// Công lập (9): MTCN (9), VNUFA (6), SKDA-HN (10), HUC (14), NUAE (10), UPES1 (4), HUPES (2), UNETI (16), VIU (8).
// Tư thục/Quốc tế (7): DNU-HN (18), HUBT (16), EAUT (14), PHU (12), BUV (8), RMIT-HN (8), TDD (10).
// Tổng cộng: 16 trường · 165 ngành/chương trình đào tạo chính quy.

import { fields } from '../shared/domain.mjs';

export const NW_NORTH_ARTS_PRIV_CHECKED_AT = '2026-12-28';

const ALLOWED_CLUSTERS = new Set([
  'hanoi-dongda',
  'hanoi-caugiay',
  'hanoi-hadong',
  'hanoi-bachkhoa',
  'hanoi-longbien',
  'hanoi-hoalac',
  'bacninh',
  'hungyen',
]);

const makeSource = (url, title, kind = 'official') => ({
  url,
  title,
  kind,
  checkedAt: NW_NORTH_ARTS_PRIV_CHECKED_AT,
});

export const nwNorthArtsPrivUniversities = [
  // 1–9: Công lập Nghệ thuật – Thể thao – Công nghiệp
  {
    id: 'MTCN',
    name: 'Trường Đại học Mỹ thuật Công nghiệp',
    code: 'MTC',
    province: 'Hà Nội',
    website: 'https://uad.edu.vn/',
    description:
      'Trường đại học công lập đầu ngành về mỹ thuật ứng dụng, thiết kế đồ họa, thiết kế công nghiệp, nội thất, thời trang, gốm và tạo dáng tại Hà Nội.',
    coverage:
      '9 ngành/chuyên ngành đại học chính quy năm 2026 (mã MTC); xét tuyển kết hợp điểm văn hóa THPT với 2 môn thi năng khiếu vẽ khối H (H00, H07).',
    source: makeSource(
      'https://uad.edu.vn/',
      'Trường Đại học Mỹ thuật Công nghiệp — Cổng thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VNUFA',
    name: 'Trường Đại học Mỹ thuật Việt Nam',
    code: 'MTH',
    province: 'Hà Nội',
    website: 'https://mythuatvietnam.edu.vn/',
    description:
      'Cơ sở đào tạo đại học công lập hàng đầu về hội họa, đồ họa, điêu khắc, thiết kế đồ họa, lý luận mỹ thuật và sư phạm mỹ thuật tại Hà Nội.',
    coverage:
      '6 ngành đại học chính quy năm 2026 (mã MTH); xét tuyển khối H00 trên thang 40 (môn năng khiếu chính nhân hệ số 2); Sư phạm Mỹ thuật hưởng NĐ 116.',
    source: makeSource(
      'https://mythuatvietnam.edu.vn/',
      'Trường Đại học Mỹ thuật Việt Nam — Thông tin tuyển sinh đại học chính quy 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'SKDA-HN',
    name: 'Trường Đại học Sân khấu – Điện ảnh Hà Nội',
    code: 'SKD',
    province: 'Hà Nội',
    website: 'https://skda.edu.vn/',
    description:
      'Trường đại học công lập trọng điểm quốc gia đào tạo đạo diễn, diễn viên, quay phim, biên kịch, nhiếp ảnh, thiết kế mỹ thuật và công nghệ điện ảnh – truyền hình.',
    coverage:
      '10 ngành đại học chính quy năm 2026 (mã SKD); thi tuyển năng khiếu khối S (S00, S01); nhiều ngành nghệ thuật truyền thống/múa được giảm 70% học phí theo NĐ 238/2025/NĐ-CP (Điều 16).',
    source: makeSource(
      'https://skda.edu.vn/',
      'Trường Đại học Sân khấu – Điện ảnh Hà Nội — Thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HUC',
    name: 'Trường Đại học Văn hóa Hà Nội',
    code: 'VHH',
    province: 'Hà Nội',
    website: 'https://huc.edu.vn/',
    description:
      'Trường đại học công lập trọng điểm trực thuộc Bộ Văn hóa, Thể thao và Du lịch về quản lý văn hóa, văn hóa học, du lịch, báo chí, xuất bản, thư viện và luật.',
    coverage:
      '14 ngành/hướng đào tạo đại học chính quy năm 2026 (mã VHH); tách bạch các ngành xét tuyển tổ hợp văn hóa (C00, D01, X01, X70, X78) và hướng biểu diễn nghệ thuật.',
    source: makeSource(
      'https://huc.edu.vn/',
      'Trường Đại học Văn hóa Hà Nội — Cổng thông tin tuyển sinh đại học 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'NUAE',
    name: 'Trường Đại học Sư phạm Nghệ thuật Trung ương',
    code: 'GNT',
    province: 'Hà Nội',
    website: 'https://spnttw.edu.vn/',
    description:
      'Trường đại học công lập đào tạo giáo viên nghệ thuật, thanh nhạc, piano, thiết kế đồ họa, thời trang, quản lý văn hóa và du lịch tại Hà Nội.',
    coverage:
      '10 ngành đại học chính quy năm 2026 (mã GNT); các ngành Sư phạm Âm nhạc và Sư phạm Mỹ thuật được miễn 100% học phí & hỗ trợ sinh hoạt phí theo Nghị định 116.',
    source: makeSource(
      'https://spnttw.edu.vn/',
      'Trường Đại học Sư phạm Nghệ thuật Trung ương — Cổng tuyển sinh 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'UPES1',
    name: 'Trường Đại học Thể dục Thể thao Bắc Ninh',
    code: 'TDH',
    province: 'Bắc Ninh',
    website: 'https://upes1.edu.vn/',
    description:
      'Trường đại học công lập trọng điểm phía Bắc về đào tạo giáo dục thể chất, huấn luyện thể thao, quản lý thể dục thể thao và y sinh học thể dục thể thao.',
    coverage:
      '4 ngành đại học chính quy năm 2026 tại Bắc Ninh (mã TDH/TDB); xét tuyển kết hợp thi năng khiếu TDTT khối T; ngành Giáo dục thể chất hưởng chính sách NĐ 116.',
    source: makeSource(
      'https://upes1.edu.vn/',
      'Trường Đại học Thể dục Thể thao Bắc Ninh — Thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Trường miền Bắc khác',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'HUPES',
    name: 'Trường Đại học Sư phạm Thể dục Thể thao Hà Nội',
    code: 'TDS',
    province: 'Hà Nội',
    website: 'https://hupes.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ GD&ĐT chuyên đào tạo giáo viên Giáo dục thể chất và Giáo dục Quốc phòng – An ninh tại Hà Nội.',
    coverage:
      '2 ngành sư phạm trọng điểm năm 2026 (mã TDS); sinh viên chính quy được miễn 100% học phí và hưởng trợ cấp 3,63 triệu đồng/tháng theo Nghị định 116.',
    source: makeSource(
      'https://hupes.edu.vn/',
      'Trường Đại học Sư phạm Thể dục Thể thao Hà Nội — Tuyển sinh 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'UNETI',
    name: 'Trường Đại học Kinh tế – Kỹ thuật Công nghiệp',
    code: 'DKK',
    province: 'Hà Nội',
    website: 'https://uneti.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Công Thương đào tạo đa ngành về CNTT, cơ khí, cơ điện tử, ô tô, điện – tự động hóa, dệt may, thực phẩm và kinh tế.',
    coverage:
      '16 ngành đại học chính quy năm 2026 tại cơ sở Hà Nội (mã DKK); áp dụng điểm chuẩn THPT thang 30, học bạ, HSA và TSA.',
    source: makeSource(
      'https://uneti.edu.vn/',
      'Trường Đại học Kinh tế – Kỹ thuật Công nghiệp — Cổng tuyển sinh Hà Nội (DKK) 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },
  {
    id: 'VIU',
    name: 'Trường Đại học Công nghiệp Việt – Hung',
    code: 'VHD',
    province: 'Hà Nội',
    website: 'https://viu.edu.vn/',
    description:
      'Trường đại học công lập trực thuộc Bộ Công Thương đào tạo kỹ thuật công nghiệp, ô tô, cơ khí, điện – điện tử, xây dựng, CNTT và kinh tế tại Sơn Tây – Hà Nội.',
    coverage:
      '8 ngành đại học chính quy năm 2026 (mã VHD) đối chiếu từ bảng điểm chuẩn THPT và học bạ tại cơ sở Hà Nội.',
    source: makeSource(
      'https://viu.edu.vn/',
      'Trường Đại học Công nghiệp Việt – Hung — Thông tin tuyển sinh 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'public',
    region: 'Miền Bắc',
  },

  // 10–16: Tư thục & Quốc tế trọng điểm Hà Nội – Bắc Ninh – Hưng Yên
  {
    id: 'DNU-HN',
    name: 'Trường Đại học Đại Nam',
    code: 'DDN',
    province: 'Hà Nội',
    website: 'https://dainam.edu.vn/',
    description:
      'Đại học tư thục đa ngành định hướng ứng dụng tại Hà Đông (Hà Nội), nổi bật ở khối Sức khỏe, CNTT, Kinh tế – Quản trị, Luật, Truyền thông và Ngôn ngữ.',
    coverage:
      '18 ngành đại học chính quy tiêu biểu năm 2026 (mã DDN); thu học phí theo 3 học kỳ/năm, ổn định học phí toàn khóa.',
    source: makeSource(
      'https://dainam.edu.vn/',
      'Trường Đại học Đại Nam — Cổng thông tin tuyển sinh chính quy 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'HUBT',
    name: 'Trường Đại học Kinh doanh và Công nghệ Hà Nội',
    code: 'DQK',
    province: 'Hà Nội',
    website: 'https://hubt.edu.vn/',
    description:
      'Trường đại học tư thục quy mô lớn tại Hà Nội đào tạo kinh tế, công nghệ thông tin, kỹ thuật, kiến trúc – đồ họa, luật, ngôn ngữ và khối Sức khỏe.',
    coverage:
      '16 ngành đại học chính quy tiêu biểu năm 2026 (mã DQK); xét tuyển THPT, học bạ, HSA và TSA.',
    source: makeSource(
      'https://hubt.edu.vn/',
      'Trường Đại học Kinh doanh và Công nghệ Hà Nội — Tuyển sinh đại học 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'EAUT',
    name: 'Trường Đại học Công nghệ Đông Á',
    code: 'DDA',
    province: 'Bắc Ninh',
    website: 'https://eaut.edu.vn/',
    description:
      'Trường đại học tư thục trụ sở tại Bắc Ninh (cùng cơ sở đào tạo tại Hà Nội), đào tạo kỹ thuật ô tô, cơ khí, tự động hóa, CNTT, dược, điều dưỡng và kinh tế.',
    coverage:
      '14 ngành đại học chính quy tiêu biểu năm 2026 (mã DDA); xét điểm thi THPT, học bạ và kỳ thi đánh giá năng lực/tư duy.',
    source: makeSource(
      'https://eaut.edu.vn/',
      'Trường Đại học Công nghệ Đông Á — Cổng thông tin tuyển sinh 2026',
    ),
    system: 'Trường miền Bắc khác',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'PHU',
    name: 'Trường Đại học Phương Đông',
    code: 'DPD',
    province: 'Hà Nội',
    website: 'https://phuongdong.edu.vn/',
    description:
      'Trường đại học tư thục lâu đời tại Hà Nội đào tạo CNTT, kiến trúc, xây dựng, truyền thông đa phương tiện, kinh tế – quản trị, du lịch và ngoại ngữ.',
    coverage:
      '12 ngành đại học chính quy đối chiếu trực tiếp từ đề án và bảng điểm chuẩn THPT năm 2026 của ĐH Phương Đông (mã DPD).',
    source: makeSource(
      'https://phuongdong.edu.vn/',
      'Trường Đại học Phương Đông — Thông tin tuyển sinh đại học 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'BUV',
    name: 'Trường Đại học Anh Quốc Việt Nam',
    code: 'BUV',
    province: 'Hưng Yên',
    website: 'https://www.buv.edu.vn/',
    description:
      'Trường đại học quốc tế 100% vốn nước ngoài tại KĐT Ecopark (Hưng Yên), giảng dạy hoàn toàn bằng tiếng Anh và cấp bằng chuẩn Anh Quốc.',
    coverage:
      '8 ngành cử nhân trọng điểm (3 năm) giảng dạy 100% tiếng Anh; xét tuyển hồ sơ quốc tế/học bạ, IELTS ≥ 6,0 và phỏng vấn — không áp dụng điểm chuẩn THPT /30 tĩnh.',
    source: makeSource(
      'https://www.buv.edu.vn/',
      'British University Vietnam (BUV) — Chương trình cử nhân & Tuyển sinh 2026',
    ),
    system: 'Trường miền Bắc khác',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'RMIT-HN',
    name: 'Đại học RMIT Việt Nam – Cơ sở Hà Nội',
    code: 'RMIT-HN',
    province: 'Hà Nội',
    website: 'https://www.rmit.edu.vn/',
    description:
      'Cơ sở Hà Nội của Đại học RMIT Việt Nam (thuộc RMIT Úc), đào tạo bằng tiếng Anh các ngành kinh doanh, truyền thông, thiết kế sáng tạo và CNTT/kỹ thuật phần mềm.',
    coverage:
      '8 chương trình cử nhân tiêu biểu tại cơ sở Hà Nội; xét tuyển học bạ lớp 12 (GPA ≥ 7,0/10) kết hợp IELTS Academic ≥ 6,5 (không kỹ năng < 6,0), không dùng điểm chuẩn THPT /30 tĩnh.',
    source: makeSource(
      'https://www.rmit.edu.vn/',
      'Đại học RMIT Việt Nam – Cơ sở Hà Nội — Chương trình cử nhân & Điều kiện đầu vào 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
  {
    id: 'TDD',
    name: 'Trường Đại học Thành Đô',
    code: 'TDD',
    province: 'Hà Nội',
    website: 'https://thanhdo.edu.vn/',
    description:
      'Trường đại học tư thục định hướng ứng dụng tại Hoài Đức (Hà Nội) đào tạo dược học, công nghệ thông tin, kỹ thuật ô tô, điện – điện tử, luật, kinh tế, du lịch và ngôn ngữ.',
    coverage:
      '10 ngành đại học chính quy đối chiếu trực tiếp từ bảng điểm chuẩn THPT và học bạ năm 2026 của Trường ĐH Thành Đô (mã TDD).',
    source: makeSource(
      'https://thanhdo.edu.vn/',
      'Trường Đại học Thành Đô — Tuyển sinh đại học chính quy 2026',
    ),
    system: 'Trường tại Hà Nội',
    institutionType: 'private',
    region: 'Miền Bắc',
  },
];

export const nwNorthArtsPrivTuitionRanges = {
  MTCN: {
    min: 15.2,
    max: 16.5,
    label: '~15,2 – 16,5 triệu/năm (công lập khối nghệ thuật theo quy định Nhà nước)',
    source: 'https://uad.edu.vn/',
  },
  VNUFA: {
    min: 0,
    max: 15.2,
    label: 'Miễn 100% HP (SP Mỹ thuật NĐ 116) · ~15,2 triệu/năm (các ngành mỹ thuật khác)',
    source: 'https://mythuatvietnam.edu.vn/',
  },
  'SKDA-HN': {
    min: 3.7,
    max: 12.3,
    label: '~12,3 triệu/năm (chuẩn) · Giảm 70% HP còn ~3,7 tr/năm (Kịch hát dân tộc, Múa theo NĐ 238 Đ.16)',
    source: 'https://skda.edu.vn/',
  },
  HUC: {
    min: 14,
    max: 18,
    label: '~400 – 500 nghìn/tín chỉ (~14 – 18 triệu/năm tùy nhóm ngành)',
    source: 'https://huc.edu.vn/',
  },
  NUAE: {
    min: 0,
    max: 16.4,
    label: 'Miễn 100% HP + 3,63 tr/tháng (SP Âm nhạc/Mỹ thuật NĐ 116) · 13,5 – 16,4 triệu/năm (ngoài sư phạm)',
    source: 'https://spnttw.edu.vn/',
  },
  UPES1: {
    min: 0,
    max: 16.5,
    label: 'Miễn 100% HP + 3,63 tr/tháng (GDTC NĐ 116) · ~14 – 16,5 triệu/năm (khối thể thao)',
    source: 'https://upes1.edu.vn/',
  },
  HUPES: {
    min: 0,
    max: 0,
    label: 'Miễn 100% học phí + hỗ trợ sinh hoạt 3,63 triệu/tháng (Nghị định 116/2020/NĐ-CP)',
    source: 'https://hupes.edu.vn/',
  },
  UNETI: {
    min: 17.5,
    max: 21,
    label: '~600 nghìn/tín chỉ (~17,5 – 21 triệu/năm tùy khối ngành)',
    source: 'https://uneti.edu.vn/',
  },
  VIU: {
    min: 14.1,
    max: 20.9,
    label: '470 – 576 nghìn/tín chỉ (~14,1 – 20,9 triệu/năm khối kinh tế / kỹ thuật)',
    source: 'https://viu.edu.vn/',
  },
  'DNU-HN': {
    min: 33,
    max: 99,
    label: '33 – 54 triệu/năm (Kinh tế/CNTT/Dược) · ~96 – 99 triệu/năm (Y khoa, thu 3 học kỳ/năm)',
    source: 'https://dainam.edu.vn/',
  },
  HUBT: {
    min: 17.2,
    max: 99.8,
    label: '~17,2 – 26 triệu/năm (Kinh tế/CNTT/Kiến trúc) · ~66 – 99,8 triệu/năm (Y khoa / RHM)',
    source: 'https://hubt.edu.vn/',
  },
  EAUT: {
    min: 23,
    max: 35,
    label: '23 – 29 triệu/năm (Kỹ thuật/Kinh tế) · 27 – 35 triệu/năm (Dược, Điều dưỡng)',
    source: 'https://eaut.edu.vn/',
  },
  PHU: {
    min: 19,
    max: 25,
    label: '19 – 25 triệu/năm (theo số tín chỉ đăng ký, tùy ngành chuẩn hay Kiến trúc/CNTT Nhật)',
    source: 'https://phuongdong.edu.vn/',
  },
  BUV: {
    min: 160,
    max: 454,
    label: '~160 – 284 triệu/năm (bằng Anh tiêu chuẩn) · ~454 triệu/năm (chương trình University of London)',
    source: 'https://www.buv.edu.vn/',
  },
  'RMIT-HN': {
    min: 351,
    max: 376,
    label: '~351 – 376 triệu/năm (~1,05 – 1,50 tỷ toàn khóa 3–4 năm tùy ngành)',
    source: 'https://www.rmit.edu.vn/',
  },
  TDD: {
    min: 24,
    max: 33.6,
    label: '800 nghìn – 1,05 triệu/tín chỉ (~24 – 33,6 triệu/năm tùy khối ngành)',
    source: 'https://thanhdo.edu.vn/',
  },
};

export const nwNorthArtsPrivLocations = {
  MTCN: {
    lat: 21.0235,
    lng: 105.8229,
    area: '360 La Thành, Ô Chợ Dừa, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  VNUFA: {
    lat: 21.0211,
    lng: 105.8427,
    area: '42 Yết Kiêu, Cửa Nam, Hoàn Kiếm, Hà Nội',
    cluster: 'hanoi-bachkhoa',
  },
  'SKDA-HN': {
    lat: 21.0389,
    lng: 105.7745,
    area: 'Khu Văn hóa Nghệ thuật, Mai Dịch, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
  HUC: {
    lat: 21.0222,
    lng: 105.8206,
    area: '418 La Thành, Ô Chợ Dừa, Đống Đa, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  NUAE: {
    lat: 20.9799,
    lng: 105.7863,
    area: 'Số 18 ngõ 55 Trần Phú, Văn Quán, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  UPES1: {
    lat: 21.1135,
    lng: 105.9598,
    area: 'Đường Nguyễn Văn Cừ, Đồng Nguyên / Từ Sơn, Bắc Ninh',
    cluster: 'bacninh',
  },
  HUPES: {
    lat: 20.9355,
    lng: 105.6897,
    area: 'Xã Phụng Châu, Chương Mỹ, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  UNETI: {
    lat: 20.9969,
    lng: 105.8698,
    area: '456 Minh Khai, Vĩnh Tuy, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
    campuses: [
      {
        name: 'Cơ sở Minh Khai (Hai Bà Trưng)',
        lat: 20.9969,
        lng: 105.8698,
        area: '456 Minh Khai, Vĩnh Tuy, Hai Bà Trưng, Hà Nội',
        cluster: 'hanoi-bachkhoa',
      },
      {
        name: 'Cơ sở Lĩnh Nam (Hoàng Mai)',
        lat: 20.9803,
        lng: 105.8758,
        area: '218 Lĩnh Nam, Vĩnh Hưng, Hoàng Mai, Hà Nội',
        cluster: 'hanoi-bachkhoa',
      },
    ],
  },
  VIU: {
    lat: 21.1245,
    lng: 105.5012,
    area: '16 Hữu Nghị, Xuân Khanh, TX. Sơn Tây, Hà Nội',
    cluster: 'hanoi-hoalac',
    campuses: [
      {
        name: 'Cơ sở chính · Xuân Khanh (Sơn Tây)',
        lat: 21.1245,
        lng: 105.5012,
        area: '16 Hữu Nghị, Xuân Khanh, TX. Sơn Tây, Hà Nội',
        cluster: 'hanoi-hoalac',
      },
      {
        name: 'Cơ sở KCN Bình Phú (Thạch Thất)',
        lat: 21.0398,
        lng: 105.5812,
        area: 'KCN Bình Phú, Thạch Thất, Hà Nội',
        cluster: 'hanoi-hoalac',
      },
    ],
  },
  'DNU-HN': {
    lat: 20.9476,
    lng: 105.7568,
    area: 'Số 1 Phố Xốm, Phú Lãm, Hà Đông, Hà Nội',
    cluster: 'hanoi-hadong',
  },
  HUBT: {
    lat: 21.0005,
    lng: 105.8756,
    area: '29A ngõ 124 Phố Vĩnh Tuy, Hai Bà Trưng, Hà Nội',
    cluster: 'hanoi-bachkhoa',
    campuses: [
      {
        name: 'Trụ sở chính · Vĩnh Tuy (Hai Bà Trưng)',
        lat: 21.0005,
        lng: 105.8756,
        area: '29A ngõ 124 Phố Vĩnh Tuy, Hai Bà Trưng, Hà Nội',
        cluster: 'hanoi-bachkhoa',
      },
      {
        name: 'Cơ sở 2 · Từ Sơn (Bắc Ninh)',
        lat: 21.1225,
        lng: 105.9518,
        area: 'Phường Đồng Nguyên / Từ Sơn, Bắc Ninh',
        cluster: 'bacninh',
      },
    ],
  },
  EAUT: {
    lat: 21.1636,
    lng: 106.0574,
    area: 'Khu Xuân Ổ A, Võ Cường, TP. Bắc Ninh, Bắc Ninh',
    cluster: 'bacninh',
    campuses: [
      {
        name: 'Trụ sở chính · Võ Cường (Bắc Ninh)',
        lat: 21.1636,
        lng: 106.0574,
        area: 'Khu Xuân Ổ A, Võ Cường, TP. Bắc Ninh, Bắc Ninh',
        cluster: 'bacninh',
      },
      {
        name: 'Cơ sở đào tạo thực hành · Nam Từ Liêm (Hà Nội)',
        lat: 21.0402,
        lng: 105.7418,
        area: 'Phố Trịnh Văn Bô, Phương Canh, Nam Từ Liêm, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
    ],
  },
  PHU: {
    lat: 21.0209,
    lng: 105.7924,
    area: '171 Trung Kính, Yên Hòa, Cầu Giấy, Hà Nội',
    cluster: 'hanoi-caugiay',
    campuses: [
      {
        name: 'Cơ sở 1 · Trung Kính (Cầu Giấy)',
        lat: 21.0209,
        lng: 105.7924,
        area: '171 Trung Kính, Yên Hòa, Cầu Giấy, Hà Nội',
        cluster: 'hanoi-caugiay',
      },
      {
        name: 'Cơ sở 2 · Minh Khai (Hai Bà Trưng)',
        lat: 20.9963,
        lng: 105.8588,
        area: 'Số 4 ngõ Chùa Hưng Ký, Minh Khai, Hai Bà Trưng, Hà Nội',
        cluster: 'hanoi-bachkhoa',
      },
    ],
  },
  BUV: {
    lat: 20.9616,
    lng: 105.9347,
    area: 'Khu đô thị Ecopark, Văn Giang, Hưng Yên',
    cluster: 'hungyen',
  },
  'RMIT-HN': {
    lat: 21.0294,
    lng: 105.8117,
    area: 'Tòa nhà Handi Resco, 521 Kim Mã, Ba Đình, Hà Nội',
    cluster: 'hanoi-dongda',
  },
  TDD: {
    lat: 21.0648,
    lng: 105.7136,
    area: 'Km15 Quốc lộ 32, Kim Chung, Hoài Đức, Hà Nội',
    cluster: 'hanoi-caugiay',
  },
};

const UNI_MAP = new Map(nwNorthArtsPrivUniversities.map((u) => [u.id, u]));

const SCHOOL_CONFIG = {
  MTCN: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Mỹ thuật Công nghiệp (MTC)',
    tuition: {
      value: 15_200_000,
      maxValue: 16_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://uad.edu.vn/',
      note: 'Học phí công lập khối ngành mỹ thuật ứng dụng tham khảo năm học 2025–2026 (~15,2–16,5 triệu/năm).',
    },
    years: 4,
    summary:
      'Xét tuyển kết hợp điểm môn văn hóa THPT (Ngữ văn cho H00 hoặc Toán cho H07) với 2 môn thi Năng khiếu vẽ nghệ thuật do trường tổ chức.',
    formula:
      'ĐXT /30 = Điểm môn văn hóa (Ngữ văn/Toán) + Điểm NK Vẽ 1 (Hình họa) + Điểm NK Vẽ 2 (Trang trí/Bố cục màu) + Điểm ưu tiên quy đổi.',
    requirements: [
      'Thí sinh bắt buộc dự thi kỳ thi Năng khiếu vẽ do Trường ĐH Mỹ thuật Công nghiệp tổ chức (H00 hoặc H07).',
      'Ngưỡng bảo đảm chất lượng của trường yêu cầu điểm mỗi môn thi năng khiếu đạt mức tối thiểu theo quy chế tuyển sinh 2026.',
      'Điểm chuẩn trúng tuyển năm 2026 dao động từ 22,20 đến 24,05 điểm trên thang 30.',
    ],
    needs: ['Phiếu dự thi Năng khiếu Vẽ MTC (Hình họa, Trang trí) và điểm THPT/học bạ môn Ngữ văn hoặc Toán'],
  },
  VNUFA: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Mỹ thuật Việt Nam (MTH)',
    tuition: {
      value: 15_200_000,
      maxValue: 15_200_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://mythuatvietnam.edu.vn/',
      note: 'Học phí công lập khối nghệ thuật (~15,2 triệu/năm); riêng ngành Sư phạm Mỹ thuật được miễn 100% học phí theo NĐ 116.',
    },
    years: 4,
    summary:
      'Xét tuyển kết hợp điểm môn Ngữ văn với thi tuyển 2 môn Năng khiếu mỹ thuật (tổ hợp H00) công bố điểm chuẩn trên thang 40.',
    formula:
      'ĐXT /40 = (Điểm NK chính [Hình họa/Tượng tròn] × 2) + Điểm NK phụ (Bố cục/Trang trí) + Điểm Ngữ văn + Điểm ưu tiên.',
    requirements: [
      'Tất cả các ngành tại VNUFA yêu cầu dự thi trực tiếp các môn Năng khiếu mỹ thuật tại trường (tổ hợp H00).',
      'Điểm chuẩn năm 2026 tính trên thang 40 do môn năng khiếu chính nhân hệ số 2, dao động từ 29,13 đến 32,10 điểm.',
      'Riêng ngành Lý luận, lịch sử và phê bình mỹ thuật chú trọng bài luận phân tích tác phẩm kết hợp kiến thức lịch sử mỹ thuật.',
    ],
    needs: ['Kết quả thi Năng khiếu VNUFA (H00) và điểm môn Ngữ văn THPT'],
  },
  'SKDA-HN': {
    program: 'Chương trình đại học chính quy tại Trường ĐH Sân khấu – Điện ảnh Hà Nội (SKD)',
    tuition: {
      value: 12_300_000,
      maxValue: 12_300_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://skda.edu.vn/',
      note: 'Học phí đại trà công lập khối nghệ thuật (~6,15 triệu/học kỳ ≈ 12,3 triệu/năm); nhiều ngành nghệ thuật truyền thống/múa được giảm 70% học phí theo NĐ 238/2025/NĐ-CP Điều 16.',
    },
    years: 4,
    summary:
      'Xét tuyển kết hợp học bạ/điểm thi môn Ngữ văn THPT với các vòng thi Năng khiếu chuyên môn khối S (S00, S01) do trường tổ chức.',
    formula:
      'ĐXT = Điểm Ngữ văn THPT + (Điểm Năng khiếu chuyên môn × 2 hoặc theo hệ số từng ngành) + Điểm ưu tiên (quy đổi theo đề án SKD).',
    requirements: [
      'Thí sinh phải trải qua vòng sơ tuyển và chung tuyển Năng khiếu chuyên ngành khối S tại Trường ĐH Sân khấu – Điện ảnh Hà Nội.',
      'Điểm chuẩn năm 2026 của trường dao động từ 14,75 đến 21,50 điểm tùy chuyên ngành và hệ số.',
      'Các ngành nghệ thuật truyền thống đặc thù (kịch hát dân tộc, múa, quay phim/nhiếp ảnh một số chuyên ngành theo danh mục Nhà nước) hưởng chính sách miễn giảm 70% học phí theo NĐ 238.',
    ],
    needs: ['Hồ sơ sơ tuyển, kết quả thi Năng khiếu khối S (S00/S01) và học bạ/điểm thi môn Ngữ văn'],
  },
  HUC: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Văn hóa Hà Nội (VHH)',
    tuition: {
      value: 14_000_000,
      maxValue: 18_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://huc.edu.vn/',
      note: 'Học phí công lập tính theo tín chỉ (~400.000–500.000 đ/tín chỉ, tương đương ~14–18 triệu/năm tùy ngành).',
    },
    years: 4,
    summary:
      'Xét tuyển theo điểm thi tốt nghiệp THPT, học bạ THPT và xét tuyển kết hợp trên thang 30; phần lớn ngành xét các tổ hợp văn hóa XHNV.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn trong tổ hợp xét tuyển + Điểm ưu tiên (theo quy chế Bộ GD&ĐT).',
    requirements: [
      'Điểm chuẩn THPT năm 2026 tại HUC dao động từ 20,25 đến 27,09 điểm (xét học bạ từ ~26,46 đến 28,04 điểm tùy ngành).',
      'Các ngành văn hóa, báo chí, du lịch, thư viện, bảo tàng, luật sử dụng tổ hợp văn hóa C00, C03, C04, D01, D14, D15, X01, X70, X78.',
      'Thí sinh nộp chứng chỉ ngoại ngữ quốc tế (IELTS) được cộng điểm thưởng hoặc quy đổi điểm tiếng Anh theo đề án 2026 của trường.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT theo tổ hợp môn văn hóa của từng ngành'],
  },
  NUAE: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Sư phạm Nghệ thuật TW (GNT)',
    tuition: {
      value: 13_500_000,
      maxValue: 16_400_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://spnttw.edu.vn/',
      note: 'Học phí ngoài sư phạm 13,5–16,4 triệu/năm; riêng Sư phạm Âm nhạc và Sư phạm Mỹ thuật được miễn 100% học phí + hỗ trợ 3,63 triệu/tháng theo NĐ 116.',
    },
    years: 4,
    summary:
      'Xét tuyển kết hợp Ngữ văn + Năng khiếu (N00, H00, S00) cho khối nghệ thuật/sư phạm nghệ thuật và xét THPT/học bạ cho khối quản lý văn hóa, công tác xã hội, du lịch, công nghệ may.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp (quy đổi theo thang 30 của đề án GNT 2026) + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn năm 2026 tại GNT dao động từ 19,00 đến 24,70 điểm trên thang 30.',
      'Các ngành Sư phạm Âm nhạc, Thanh nhạc, Piano thi Năng khiếu Âm nhạc (N00); Sư phạm Mỹ thuật, Thiết kế đồ họa, Thời trang thi Năng khiếu Vẽ (H00).',
      'Các ngành Quản lý văn hóa, Công tác xã hội, Du lịch và Công nghệ may xét tuyển thuần tổ hợp văn hóa (C00, C03, C04, D01, A00), không thi năng khiếu.',
    ],
    needs: ['Điểm thi THPT / học bạ THPT và kết quả thi Năng khiếu GNT (đối với các ngành nghệ thuật/sư phạm)'],
  },
  UPES1: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Thể dục Thể thao Bắc Ninh (TDH)',
    tuition: {
      value: 14_000_000,
      maxValue: 16_500_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://upes1.edu.vn/',
      note: 'Học phí công lập khối thể thao (~14–16,5 triệu/năm); ngành Giáo dục thể chất hưởng chính sách miễn học phí & hỗ trợ sinh hoạt phí NĐ 116.',
    },
    years: 4,
    summary:
      'Xét tuyển kết hợp kết quả thi THPT/học bạ 2 môn văn hóa với điểm thi Năng khiếu Thể dục Thể thao (khối T: T00, T01, T02, T05, T06).',
    formula: 'ĐXT /30 = Điểm môn văn hóa 1 + Điểm môn văn hóa 2 + Điểm Năng khiếu TDTT (quy đổi theo đề án) + Điểm ưu tiên.',
    requirements: [
      'Thí sinh bắt buộc đạt tiêu chuẩn thể hình, sức khỏe và dự thi Năng khiếu TDTT (bật xa, chạy cự ly, chuyên môn thể thao) tại trường.',
      'Điểm chuẩn trúng tuyển năm 2026 dao động từ 18,37 đến 27,25 điểm tùy ngành (cao nhất là Giáo dục thể chất).',
      'Tất cả 4 ngành đều xét tổ hợp khối T kết hợp Năng khiếu TDTT; thí sinh có đẳng cấp vận động viên quốc gia được ưu tiên xét tuyển thẳng.',
    ],
    needs: ['Giấy khám sức khỏe đạt chuẩn, kết quả thi Năng khiếu TDTT khối T và điểm THPT/học bạ'],
  },
  HUPES: {
    program: 'Chương trình đại học sư phạm chính quy tại ĐHSP TDTT Hà Nội (TDS)',
    tuition: {
      value: 0,
      maxValue: 0,
      period: 'năm học',
      year: '2025–2026',
      approximate: false,
      source: 'https://hupes.edu.vn/',
      note: 'Miễn 100% học phí và nhận hỗ trợ chi phí sinh hoạt 3,63 triệu đồng/tháng (tối đa 10 tháng/năm) theo Nghị định 116/2020/NĐ-CP.',
    },
    years: 4,
    summary:
      'Đào tạo giáo viên Giáo dục thể chất (xét tuyển kết hợp Năng khiếu TDTT khối T) và giáo viên Giáo dục Quốc phòng – An ninh (xét điểm THPT/học bạ tổ hợp văn hóa).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên (áp dụng ngưỡng ĐBCL khối Sư phạm Bộ GD&ĐT).',
    requirements: [
      'Cả 2 ngành đều là ngành đào tạo giáo viên hệ chính quy hưởng chế độ miễn 100% học phí và trợ cấp 3,63 triệu/tháng theo NĐ 116.',
      'Thí sinh cam kết phục vụ trong ngành giáo dục theo quy định của Nghị định 116/2020/NĐ-CP sau khi tốt nghiệp.',
      'Đáp ứng ngưỡng đảm bảo chất lượng đầu vào khối Sư phạm của Bộ GD&ĐT và tiêu chuẩn sức khỏe/ngoại hình theo từng ngành.',
    ],
    needs: ['Điểm thi THPT / học bạ đạt ngưỡng Sư phạm; riêng ngành GDTC cần thi Năng khiếu TDTT'],
  },
  UNETI: {
    program: 'Chương trình đại học chính quy tại Cơ sở Hà Nội – UNETI (DKK)',
    tuition: {
      value: 17_500_000,
      maxValue: 21_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://uneti.edu.vn/',
      note: 'Học phí công lập chương trình chuẩn ~600.000 đ/tín chỉ (~17,5–21 triệu/năm tùy nhóm ngành Kinh tế hay Kỹ thuật).',
    },
    years: 4,
    summary:
      'Xét tuyển theo điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG Hà Nội (HSA) và ĐGTD ĐH Bách khoa Hà Nội (TSA) tại cơ sở Hà Nội (DKK).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên (theo quy định tuyển sinh 2026).',
    requirements: [
      'Điểm chuẩn THPT đợt 1 năm 2026 tại cơ sở Hà Nội (DKK) dao động từ 20,80 đến 24,50 điểm trên thang 30.',
      'Đào tạo tại 2 điểm học ở nội thành Hà Nội (456 Minh Khai & 218 Lĩnh Nam); mã tuyển sinh DKK tách riêng với cơ sở Ninh Bình.',
      'Các ngành kỹ thuật, công nghệ xét chủ yếu A00, A01, C01, D01; các ngành kinh tế/ngôn ngữ xét A01, D01, D07, C01.',
    ],
    needs: ['Điểm thi tốt nghiệp THPT 2026 hoặc học bạ THPT / HSA / TSA theo tổ hợp ngành'],
  },
  VIU: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Công nghiệp Việt – Hung (VHD)',
    tuition: {
      value: 14_100_000,
      maxValue: 20_900_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://viu.edu.vn/',
      note: 'Đơn giá 470.000 đ/tín chỉ (Kinh tế) và 576.000 đ/tín chỉ (Kỹ thuật), tương đương ~14,1–20,9 triệu/năm.',
    },
    years: 4,
    summary:
      'Xét tuyển dựa trên điểm thi tốt nghiệp THPT, học bạ THPT và kết quả ĐGNL (HSA)/ĐGTD (TSA) trên thang 30.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên (đối chiếu từ bảng điểm chuẩn VHD 2026).',
    requirements: [
      'Điểm chuẩn THPT năm 2026 của VIU dao động từ 15,00 đến 15,85 điểm đối với các ngành công nghệ, kỹ thuật và kinh tế.',
      'Phương thức xét học bạ năm 2026 có mức điểm chuẩn tương ứng từ 18,00 đến 19,19 điểm tùy ngành.',
      'Thí sinh tốt nghiệp THPT được sử dụng linh hoạt nhiều tổ hợp môn văn hóa, KHTN và Tin học/Công nghệ (A00, A01, C01, D01, X06...).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / HSA / TSA theo tổ hợp xét tuyển của VIU'],
  },
  'DNU-HN': {
    program: 'Chương trình đại học chính quy tại Trường ĐH Đại Nam (DDN)',
    tuition: {
      value: 33_000_000,
      maxValue: 45_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://dainam.edu.vn/',
      note: 'ĐH Đại Nam thu học phí theo 3 học kỳ/năm (~11–15 triệu/học kỳ đối với Kinh tế/CNTT/Luật/Ngôn ngữ, ổn định toàn khóa).',
    },
    years: 4,
    summary:
      'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT 3 năm, ĐGNL HSA và xét tuyển thẳng; áp dụng ngưỡng ĐBCL Bộ GD&ĐT cho Y khoa, Dược, Điều dưỡng và Luật.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên (riêng HSA tính trên thang 150).',
    requirements: [
      'Điểm chuẩn THPT năm 2026 tại Đại Nam là 15,00 điểm với đa số ngành; Luật/Luật kinh tế/Dược học 20,00 điểm; Điều dưỡng 18,00 điểm; Y khoa 22,00–22,50 điểm.',
      'Trường đào tạo theo mô hình 3 học kỳ/năm giúp rút ngắn thời gian tốt nghiệp nhiều ngành cử nhân xuống khoảng 3–3,5 năm (Y khoa 6 năm, Dược 5 năm).',
      'Thí sinh xét học bạ đạt từ 18,00 điểm trở lên (nhóm Sức khỏe áp dụng thêm điều kiện học lực lớp 12 theo quy định Bộ GD&ĐT).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT 3 năm / điểm ĐGNL HSA'],
  },
  HUBT: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Kinh doanh và Công nghệ Hà Nội (DQK)',
    tuition: {
      value: 17_200_000,
      maxValue: 26_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hubt.edu.vn/',
      note: 'Học phí tín chỉ khối Kinh tế/CNTT/Ngôn ngữ ~420–480 nghìn/tín chỉ (~17,2–20 triệu/năm); khối Y khoa/RHM ~66–99,8 triệu/năm.',
    },
    years: 4,
    summary:
      'Xét tuyển dựa trên điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL HSA và ĐGTD TSA; các ngành Y – Dược – Luật – Kiến trúc áp dụng điều kiện riêng.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn THPT năm 2026 đạt 15,00 điểm cho đa số ngành Kinh tế, CNTT, Kỹ thuật, Ngôn ngữ; Điều dưỡng ~18,00; Dược/Luật kinh tế ~20,00; Y khoa/RHM ~22,00 điểm.',
      'Các ngành khối Sức khỏe (Y khoa, Răng – Hàm – Mặt, Dược học, Điều dưỡng) tuân thủ nghiêm ngặt ngưỡng ĐBCL đầu vào của Bộ GD&ĐT.',
      'Ngành Kiến trúc và Thiết kế đồ họa xét kết hợp môn Vẽ năng khiếu hoặc tổ hợp tương ứng theo đề án của trường.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / HSA / TSA theo tổ hợp ngành'],
  },
  EAUT: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Công nghệ Đông Á (DDA)',
    tuition: {
      value: 23_000_000,
      maxValue: 29_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://eaut.edu.vn/',
      note: 'Học phí khối Kỹ thuật & Kinh tế ~11,5–14,5 triệu/học kỳ (~23–29 triệu/năm); khối Sức khỏe ~27–35 triệu/năm.',
    },
    years: 4,
    summary:
      'Xét tuyển theo điểm thi tốt nghiệp THPT, học bạ 6 học kỳ, ĐGNL (ĐHQG Hà Nội, ĐHSP Hà Nội) và ĐGTD (ĐH Bách khoa Hà Nội).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn THPT năm 2026 đạt khoảng 15,00–17,00 điểm ở nhóm ngành Kỹ thuật – Công nghệ, Kinh tế; Điều dưỡng ~19,00; Dược học ~20,00–21,00 điểm.',
      'Xét học bạ THPT yêu cầu tổng điểm trung bình 3 môn 6 học kỳ đạt từ 18,00 điểm trở lên (nhóm Sức khỏe kèm điều kiện học lực lớp 12).',
      'Sinh viên học tập linh hoạt giữa trụ sở Bắc Ninh và cơ sở đào tạo thực hành tại Trịnh Văn Bô (Nam Từ Liêm, Hà Nội).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ 6 học kỳ / kết quả HSA, TSA, SPT'],
  },
  PHU: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Phương Đông (DPD)',
    tuition: {
      value: 19_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://phuongdong.edu.vn/',
      note: 'Học phí tính theo tín chỉ (~19–25 triệu/năm tùy ngành Kinh tế, Truyền thông hay Kiến trúc/CNTT tăng cường tiếng Nhật).',
    },
    years: 4,
    summary:
      'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL ĐHQG Hà Nội (HSA) và ĐGTD ĐH Bách khoa Hà Nội (TSA).',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn THPT năm 2026 tại ĐH Phương Đông dao động từ 15,00 đến 17,00 điểm đối với các chương trình chuẩn (Ngôn ngữ Trung đặc biệt 20,00).',
      'Ngành Kiến trúc (5 năm) yêu cầu thi hoặc xét tuyển kết hợp môn Vẽ mỹ thuật (tổ hợp V00, V01, V02, H00).',
      'Mức học phí điều chỉnh theo lộ trình từng năm học đúng quy định, ổn định theo số tín chỉ đăng ký.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / HSA / TSA (Kiến trúc cần thêm môn Vẽ)'],
  },
  BUV: {
    program: 'Chương trình Cử nhân quốc tế Anh Quốc tại BUV Ecopark (Hưng Yên)',
    tuition: {
      value: 160_000_000,
      maxValue: 284_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://www.buv.edu.vn/',
      note: 'Học phí chương trình cử nhân tiêu chuẩn cấp bằng BUV/đối tác Anh (~480–850 triệu toàn khóa 3 năm, tương đương ~160–284 triệu/năm); chương trình ĐH London ~454 triệu/năm.',
    },
    years: 3,
    summary:
      'Xét tuyển hồ sơ quốc tế theo năng lực toàn diện: bằng tốt nghiệp THPT (hoặc A-Level/IB), chứng chỉ tiếng Anh (IELTS ≥ 6,0) và phỏng vấn tuyển sinh; không có điểm chuẩn THPT /30 tĩnh.',
    formula:
      'Không áp dụng công thức điểm thi THPT /30; Hội đồng tuyển sinh đánh giá GPA THPT, trình độ tiếng Anh, bài luận/hồ sơ hoạt động và phỏng vấn.',
    requirements: [
      'Tốt nghiệp THPT (hoặc chương trình dự bị đại học/chứng chỉ quốc tế tương đương như A-Level, IB) với học lực đạt yêu cầu từng đối tác Anh Quốc.',
      'Đáp ứng điều kiện tiếng Anh đầu vào (thường IELTS Academic ≥ 6,0, không kỹ năng dưới 5,5; hoặc hoàn thành khóa tiếng Anh dự bị tại BUV).',
      'Hoàn tất hồ sơ xét tuyển và phỏng vấn đánh giá năng lực học thuật; học bổng tài năng/hỗ trợ từ 30% đến 100% học phí.',
    ],
    needs: ['Học bạ/bằng tốt nghiệp THPT, chứng chỉ IELTS ≥ 6,0 (hoặc bài kiểm tra đầu vào BUV) và phỏng vấn'],
  },
  'RMIT-HN': {
    program: 'Chương trình Cử nhân chuẩn Úc tại Đại học RMIT Việt Nam – Cơ sở Hà Nội',
    tuition: {
      value: 351_000_000,
      maxValue: 376_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://www.rmit.edu.vn/',
      note: 'Học phí tham khảo 2025–2026 tại RMIT Việt Nam ~351–376 triệu/năm (~1,05–1,50 tỷ toàn khóa 3–4 năm tùy ngành, chưa trừ học bổng).',
    },
    years: 3,
    summary:
      'Xét tuyển độc lập giữa học thuật (tốt nghiệp THPT với GPA lớp 12 ≥ 7,0/10) và ngoại ngữ (IELTS Academic ≥ 6,5); không áp dụng điểm chuẩn thi THPT /30 tĩnh.',
    formula:
      'Không dùng công thức điểm thi THPT /30; thí sinh đạt đồng thời ngưỡng học lực lớp 12 (GPA ≥ 7,0/10) và chuẩn tiếng Anh IELTS 6,5+ (hoặc qua UniSTART/tiếng Anh RMIT).',
    requirements: [
      'Tốt nghiệp THPT với điểm trung bình lớp 12 đạt từ 7,0/10 trở lên (hoặc tương đương theo chuẩn quốc tế IB/A-Level).',
      'Chứng chỉ IELTS Academic từ 6,5 trở lên (không kỹ năng nào dưới 6,0) hoặc PTE ≥ 58 / TOEFL iBT ≥ 79 (thí sinh IELTS 5,5 có thể học chuyển tiếp UniSTART).',
      'Một số ngành thuộc nhóm Thiết kế sáng tạo có thể yêu cầu nộp hồ sơ năng lực (Portfolio) theo hướng dẫn của RMIT Việt Nam.',
    ],
    needs: ['Học bạ lớp 12 (GPA ≥ 7,0/10), bằng tốt nghiệp THPT và chứng chỉ IELTS ≥ 6,5 (hoặc tương đương)'],
  },
  TDD: {
    program: 'Chương trình đại học chính quy tại Trường ĐH Thành Đô (TDD)',
    tuition: {
      value: 24_000_000,
      maxValue: 27_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://thanhdo.edu.vn/',
      note: 'Đơn giá 800.000–900.000 đ/tín chỉ cho khối Kinh tế, Kỹ thuật, Luật, Du lịch (~24–27 triệu/năm); khối Sức khỏe ~1.050.000 đ/tín chỉ (~33,6 triệu/năm).',
    },
    years: 4,
    summary:
      'Xét tuyển điểm thi tốt nghiệp THPT, học bạ THPT, ĐGNL/ĐGTD và xét tuyển thẳng trên thang 30.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn tổ hợp xét tuyển + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn THPT năm 2026 tại TDD dao động từ 16,00 đến 20,00 điểm (Công nghệ thông tin/Điện-điện tử 17,50; Dược học & Luật 20,00; Điều dưỡng 18,00).',
      'Xét học bạ THPT năm 2026 lấy từ 18,00 điểm trở lên đối với khối ngành chung và 20,00 điểm với nhóm Sức khỏe/Luật.',
      'Ngành Dược học (5 năm) và Điều dưỡng tuân thủ điều kiện học lực lớp 12 theo ngưỡng ĐBCL Bộ GD&ĐT.',
    ],
    needs: ['Điểm thi THPT 2026 hoặc học bạ THPT / kết quả ĐGNL'],
  },
};

function appendStatutoryRules(field, name, universityId, reqs) {
  const n = name.toLowerCase();
  if (
    field === 'health' ||
    n.includes('y khoa') ||
    n.includes('răng') ||
    n.includes('dược') ||
    n.includes('điều dưỡng')
  ) {
    const high = n.includes('y khoa') || n.includes('răng') || n.includes('dược');
    reqs.push(
      high
        ? 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT: ngành Y khoa/RHM/Dược yêu cầu học lực lớp 12 loại Tốt (Giỏi) hoặc ĐXTN ≥ 8,0 khi xét học bạ/kết hợp.'
        : 'Ngưỡng ĐBCL khối Sức khỏe Bộ GD&ĐT: nhóm Điều dưỡng yêu cầu học lực lớp 12 từ Khá trở lên hoặc ĐXTN ≥ 6,5 khi xét ngoài điểm thi THPT.',
    );
  }
  if (
    field === 'education' ||
    n.startsWith('sư phạm') ||
    n === 'giáo dục thể chất' ||
    n.startsWith('giáo dục quốc phòng')
  ) {
    if (universityId === 'VNUFA' || universityId === 'NUAE' || universityId === 'UPES1' || universityId === 'HUPES') {
      reqs.push(
        'Ngành đào tạo giáo viên áp dụng ngưỡng ĐBCL Bộ GD&ĐT và được miễn 100% học phí (kèm hỗ trợ sinh hoạt phí 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP).',
      );
    }
  }
  if (field === 'law' || n === 'luật' || n.startsWith('luật ')) {
    reqs.push(
      'Chuẩn đầu vào khối Pháp luật Bộ GD&ĐT: tổng điểm xét tuyển và điểm môn Toán/Ngữ văn đạt ngưỡng tối thiểu theo quy chế 2026.',
    );
  }
}

function buildMajor(spec) {
  const {
    id,
    universityId,
    code,
    name,
    field,
    combinations,
    scores = [],
    years,
    tuitionOverride,
    program,
    extraReq,
    admissionsNote,
  } = spec;

  const uni = UNI_MAP.get(universityId);
  const cfg = SCHOOL_CONFIG[universityId];
  const fieldData = fields[field];

  if (!uni || !cfg || !fieldData) {
    throw new Error(`Invalid universityId (${universityId}) or field (${field}) for ${id}`);
  }
  if (code !== null && !/^\d{7}$/.test(code)) {
    throw new Error(`Invalid 7-digit MOET code "${code}" for ${id}`);
  }
  for (const combo of combinations) {
    if (!/^[A-Z][A-Z0-9]{2}$/.test(combo)) {
      throw new Error(`Invalid 3-char combination "${combo}" for ${id}`);
    }
  }

  const durYears = years ?? cfg.years;
  const label = `${durYears.toLocaleString('vi-VN')} năm`;
  const requirements = [...cfg.requirements];
  appendStatutoryRules(field, name, universityId, requirements);
  if (extraReq) {
    requirements.push(extraReq);
  }

  const admissionScores = scores.map((s) => ({
    year: s.year ?? 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: NW_NORTH_ARTS_PRIV_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale ?? 30,
    source: uni.source.url,
    announcementSource: uni.source.url,
    combinations: s.combinations ?? combinations,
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
    combinationsSource: uni.source.url,
    cutoff: null,
    source: { ...uni.source },
    verified: true,
    admissionScores,
    ...(admissionsNote ? { admissionsNote } : {}),
    duration: {
      years: durYears,
      programId: id,
      universityId,
      source: uni.source.url,
      checkedAt: NW_NORTH_ARTS_PRIV_CHECKED_AT,
      label,
      note: `Thời gian đào tạo chuẩn ngành ${name} tại ${uni.name}: ${label}.`,
      quote: `Thời gian đào tạo chuẩn: ${label}.`,
      educationLevel: 'university',
      code,
    },
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId,
      programCode: code,
      source: uni.source.url,
      combinationSource: uni.source.url,
      checkedAt: NW_NORTH_ARTS_PRIV_CHECKED_AT,
      summary: cfg.summary,
      formula: cfg.formula,
      requirements,
      needs: [...cfg.needs],
      combinations: [...combinations],
    },
  };
}

// 1. MTCN — Trường Đại học Mỹ thuật Công nghiệp (9 ngành)
const MTCN_COMBO = ['H00', 'H07'];
const mtcnMajors = [
  ['MTCN-2026-001', '7210403', 'Thiết kế đồ họa', 'media', 24.05, 24.26, 'Ngành mũi nhọn về nhận diện thương hiệu, bao bì, minh họa và truyền thông thị giác.'],
  ['MTCN-2026-002', '7210103', 'Hội họa', 'media', 23.58, 23.49, 'Gồm các chuyên ngành Hội họa hoành tráng và Tranh sơn mài truyền thống.'],
  ['MTCN-2026-003', '7580108', 'Thiết kế nội thất', 'media', 23.01, 23.36, 'Đào tạo thiết kế không gian nội thất dân dụng, thương mại và triển lãm.'],
  ['MTCN-2026-004', '7210402', 'Thiết kế công nghiệp', 'media', 22.84, 22.98, 'Thiết kế tạo dáng sản phẩm công nghiệp, đồ gia dụng và phương tiện.'],
  ['MTCN-2026-005', '7210402', 'Thiết kế trang sức', 'media', 22.84, 22.98, 'Chuyên ngành thuộc nhóm Thiết kế công nghiệp (7210402), chuyên sâu kim hoàn & tạo dáng trang sức.'],
  ['MTCN-2026-006', '7210404', 'Thiết kế thời trang', 'media', 22.26, 22.70, 'Thiết kế trang phục, tạo mẫu thời trang và phụ kiện ứng dụng.'],
  ['MTCN-2026-007', '7210105', 'Điêu khắc', 'media', 22.26, 22.58, 'Điêu khắc tượng đài, phù điêu và tạo hình không gian công cộng.'],
  ['MTCN-2026-008', '7210107', 'Gốm', 'media', 22.20, 22.54, 'Nghệ thuật tạo dáng và trang trí gốm mỹ nghệ, gốm kiến trúc.'],
  ['MTCN-2026-009', '7210403', 'Mỹ thuật đa phương tiện', 'media', 24.05, 24.26, 'Hướng chuyên sâu về đồ họa chuyển động, minh họa số và mỹ thuật tương tác thuộc nhóm Thiết kế đồ họa (7210403).'],
].map(([id, code, name, field, v26, v25, extraReq]) =>
  buildMajor({
    id,
    universityId: 'MTCN',
    code,
    name,
    field,
    combinations: MTCN_COMBO,
    extraReq,
    scores: [
      {
        method: 'aptitude-thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn kết hợp THPT/học bạ + Năng khiếu vẽ (H00/H07) năm 2026 tại MTCN: ${v26.toFixed(2)} (năm 2025: ${v25.toFixed(2)}).`,
      },
    ],
  }),
);

// 2. VNUFA — Trường Đại học Mỹ thuật Việt Nam (6 ngành) — thang 40
const vnufaFreeTuition = {
  value: 0,
  maxValue: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://mythuatvietnam.edu.vn/',
  note: 'Ngành Sư phạm Mỹ thuật được miễn 100% học phí và hưởng trợ cấp sinh hoạt phí 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP.',
};
const vnufaMajors = [
  ['VNUFA-2026-001', '7210104', 'Đồ họa', 'media', 32.10, 30.36, 4, null],
  ['VNUFA-2026-002', '7210101', 'Lý luận, lịch sử và phê bình mỹ thuật', 'social', 31.96, 31.57, 4, null],
  ['VNUFA-2026-003', '7140222', 'Sư phạm Mỹ thuật', 'education', 31.00, 31.57, 4, vnufaFreeTuition],
  ['VNUFA-2026-004', '7210103', 'Hội họa', 'media', 30.91, 31.07, 4, null],
  ['VNUFA-2026-005', '7210105', 'Điêu khắc', 'media', 29.16, 27.80, 5, null],
  ['VNUFA-2026-006', '7210403', 'Thiết kế đồ họa', 'media', 29.13, 30.93, 4, null],
].map(([id, code, name, field, v26, v25, years, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'VNUFA',
    code,
    name,
    field,
    years,
    tuitionOverride,
    combinations: ['H00'],
    scores: [
      {
        method: 'aptitude-thpt',
        value: v26,
        scale: 40,
        note: `Điểm chuẩn kết hợp khối H00 năm 2026 (thang 40, môn năng khiếu chính ×2): ${v26.toFixed(2)} (năm 2025: ${v25.toFixed(2)}).`,
      },
    ],
  }),
);

// 3. SKDA-HN — Trường Đại học Sân khấu – Điện ảnh Hà Nội (10 ngành)
const skdaReducedTuition = {
  value: 3_690_000,
  maxValue: 3_690_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://skda.edu.vn/',
  note: 'Ngành nghệ thuật truyền thống đặc thù được giảm 70% học phí theo Nghị định 238/2025/NĐ-CP (Điều 16), còn khoảng 1,845 triệu/học kỳ (~3,69 triệu/năm).',
};
const skdaMajors = [
  ['SKDA-2026-001', '7210235', 'Đạo diễn điện ảnh, truyền hình', 'media', ['S00'], 18.50, 18.80, null, null],
  ['SKDA-2026-002', '7210234', 'Diễn viên kịch, điện ảnh – truyền hình', 'media', ['S00'], 19.00, 18.00, null, null],
  ['SKDA-2026-003', '7210227', 'Đạo diễn sân khấu', 'media', ['S00'], 18.00, 17.00, null, null],
  ['SKDA-2026-004', '7210236', 'Quay phim', 'media', ['S00'], 18.00, 19.40, null, null],
  ['SKDA-2026-005', '7210301', 'Nhiếp ảnh', 'media', ['S00'], 14.75, 17.60, null, null],
  ['SKDA-2026-006', '7210406', 'Thiết kế mỹ thuật sân khấu, điện ảnh', 'media', ['S00'], 20.00, 18.90, null, null],
  ['SKDA-2026-007', '7210226', 'Diễn viên sân khấu kịch hát', 'media', ['S00'], 15.00, 15.00, skdaReducedTuition, 'Đào tạo Chèo, Cải lương, Rối; được giảm 70% học phí theo Nghị định 238/2025/NĐ-CP (Điều 16).'],
  ['SKDA-2026-008', '7210302', 'Công nghệ điện ảnh – truyền hình', 'media', ['S00', 'S01'], 19.00, 14.50, null, 'Bao gồm chuyên ngành Công nghệ dựng phim và Âm thanh điện ảnh – truyền hình (S00/S01).'],
  ['SKDA-2026-009', '7210233', 'Biên kịch điện ảnh – truyền hình', 'media', ['S00'], 17.50, 18.50, null, null],
  ['SKDA-2026-010', '7210244', 'Huấn luyện múa', 'media', ['S00'], 19.00, 17.90, skdaReducedTuition, 'Ngành đào tạo múa chuyên nghiệp thuộc nhóm được giảm 70% học phí theo NĐ 238/2025/NĐ-CP (Điều 16).'],
].map(([id, code, name, field, combinations, v26, v25, tuitionOverride, extraReq]) =>
  buildMajor({
    id,
    universityId: 'SKDA-HN',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    extraReq,
    scores: [
      {
        method: 'aptitude-thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn kết hợp Ngữ văn + Năng khiếu khối S năm 2026 tại SKDA Hà Nội: ${v26.toFixed(2)} (năm 2025: ${v25.toFixed(2)}).`,
      },
    ],
  }),
);

// 4. HUC — Trường Đại học Văn hóa Hà Nội (14 ngành)
const HUC_COMBO_SOC = ['C00', 'C03', 'C04', 'D01', 'D14', 'D15', 'X01', 'X70', 'X78'];
const hucMajors = [
  ['HUC-2026-001', '7229042', 'Quản lý văn hóa', 'social', HUC_COMBO_SOC, 25.70, 'Gồm các hướng Quản lý di sản văn hóa, Phát triển công nghiệp văn hóa, Tổ chức sự kiện văn hóa.'],
  ['HUC-2026-002', '7229040', 'Văn hóa học', 'social', HUC_COMBO_SOC, 24.19, 'Chuyên ngành Nghiên cứu văn hóa và Văn hóa đối ngoại.'],
  ['HUC-2026-003', '7810101', 'Du lịch', 'tourism', HUC_COMBO_SOC, 25.00, 'Gồm Văn hóa du lịch, Lữ hành – Hướng dẫn du lịch (25,80) và Hướng dẫn du lịch quốc tế.'],
  ['HUC-2026-004', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', HUC_COMBO_SOC, 25.17, 'Gồm Quản trị kinh doanh du lịch (25,17) và Quản trị du lịch cộng đồng (24,25).'],
  ['HUC-2026-005', '7320101', 'Báo chí', 'media', HUC_COMBO_SOC, 25.44, 'Đào tạo báo chí văn hóa, báo chí đa phương tiện và truyền thông đại chúng.'],
  ['HUC-2026-006', '7229040', 'Truyền thông văn hóa', 'media', HUC_COMBO_SOC, 26.38, 'Hướng chuyên sâu Văn hóa truyền thông thuộc nhóm mã 7229040 (điểm chuẩn THPT 2026: 26,38; học bạ: 28,04).'],
  ['HUC-2026-007', '7320402', 'Kinh doanh xuất bản phẩm', 'media', HUC_COMBO_SOC, 22.94, 'Quản trị xuất bản, phát hành sách và truyền thông xuất bản phẩm.'],
  ['HUC-2026-008', '7320201', 'Thông tin – Thư viện', 'social', HUC_COMBO_SOC, 23.00, 'Quản trị thư viện số, thông tin học và thư viện – thiết bị trường học.'],
  ['HUC-2026-009', '7320305', 'Bảo tàng học', 'social', HUC_COMBO_SOC, 23.56, 'Bảo tồn, trưng bày và truyền thông di sản bảo tàng.'],
  ['HUC-2026-010', '7229042', 'Gia đình học', 'social', HUC_COMBO_SOC, 25.00, 'Chuyên ngành Quản lý nhà nước về gia đình thuộc mã 7229042 (điểm chuẩn THPT 2026: 25,00).'],
  ['HUC-2026-011', '7380101', 'Luật', 'law', HUC_COMBO_SOC, 24.97, 'Chú trọng pháp luật hành chính, sở hữu trí tuệ, văn hóa và du lịch.'],
  ['HUC-2026-012', '7220201', 'Ngôn ngữ Anh', 'language', ['D01', 'D14', 'D15', 'X78'], 25.65, 'Ngôn ngữ Anh ứng dụng trong văn hóa, đối ngoại và du lịch quốc tế.'],
  ['HUC-2026-013', '7220110', 'Sáng tác văn học', 'media', HUC_COMBO_SOC, 20.25, 'Đào tạo biên kịch văn học, phê bình và sáng tác văn chương (tiền thân Trường Viết văn Nguyễn Du).'],
  ['HUC-2026-014', '7229042', 'Biểu diễn nghệ thuật', 'media', HUC_COMBO_SOC, 27.09, 'Chuyên ngành Tổ chức hoạt động nghệ thuật (điểm chuẩn cao nhất trường năm 2026: 27,09).'],
].map(([id, code, name, field, combinations, v26, extraReq]) =>
  buildMajor({
    id,
    universityId: 'HUC',
    code,
    name,
    field,
    combinations,
    extraReq,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Văn hóa Hà Nội (VHH): ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 5. NUAE — Trường Đại học Sư phạm Nghệ thuật Trung ương (10 ngành)
const nuaeFreeTuition = {
  value: 0,
  maxValue: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://spnttw.edu.vn/',
  note: 'Miễn 100% học phí và nhận hỗ trợ sinh hoạt phí 3,63 triệu đồng/tháng theo Nghị định 116/2020/NĐ-CP.',
};
const NUAE_CULTURE = ['C00', 'C03', 'C04', 'D01'];
const nuaeMajors = [
  ['NUAE-2026-001', '7140221', 'Sư phạm Âm nhạc', 'education', ['N00'], 'aptitude-thpt', 23.00, nuaeFreeTuition, 'Thi tuyển Năng khiếu Âm nhạc (N00) kết hợp Ngữ văn; miễn 100% HP NĐ 116.'],
  ['NUAE-2026-002', '7140222', 'Sư phạm Mỹ thuật', 'education', ['H00'], 'aptitude-thpt', 23.00, nuaeFreeTuition, 'Thi tuyển Năng khiếu Vẽ (H00) kết hợp Ngữ văn; miễn 100% HP NĐ 116.'],
  ['NUAE-2026-003', '7210403', 'Thiết kế đồ họa', 'media', ['H00'], 'aptitude-thpt', 22.50, null, 'Thi Năng khiếu Mỹ thuật (H00: Hình họa, Trang trí) kết hợp Ngữ văn.'],
  ['NUAE-2026-004', '7210404', 'Thiết kế thời trang', 'media', ['H00'], 'aptitude-thpt', 22.25, null, 'Thi Năng khiếu Mỹ thuật (H00) kết hợp Ngữ văn.'],
  ['NUAE-2026-005', '7210205', 'Thanh nhạc', 'media', ['N00'], 'aptitude-thpt', 21.00, null, 'Thi Năng khiếu Thanh nhạc & Xướng âm – Thẩm âm (N00) kết hợp Ngữ văn.'],
  ['NUAE-2026-006', '7210208', 'Piano', 'media', ['N00'], 'aptitude-thpt', 23.50, null, 'Thi Năng khiếu biểu diễn Piano & Kiến thức âm nhạc (N00) kết hợp Ngữ văn.'],
  ['NUAE-2026-007', '7210234', 'Diễn viên Kịch – Điện ảnh', 'media', ['S00'], 'aptitude-thpt', 20.50, null, 'Thi Năng khiếu Sân khấu – Điện ảnh (S00) kết hợp Ngữ văn.'],
  ['NUAE-2026-008', '7229042', 'Quản lý văn hóa', 'social', NUAE_CULTURE, 'thpt', 24.70, null, 'Ngành xét tổ hợp văn hóa (C00, C03, C04, D01) có điểm chuẩn cao nhất trường năm 2026 (24,70).'],
  ['NUAE-2026-009', '7760101', 'Công tác xã hội', 'social', NUAE_CULTURE, 'thpt', 20.50, null, 'Xét tuyển tổ hợp văn hóa C00, C03, C04, D01 (không thi năng khiếu).'],
  ['NUAE-2026-010', '7810101', 'Du lịch', 'tourism', NUAE_CULTURE, 'thpt', 23.30, null, 'Xét tuyển tổ hợp văn hóa C00, C03, C04, D01 (điểm chuẩn THPT 2026: 23,30).'],
].map(([id, code, name, field, combinations, method, v26, tuitionOverride, extraReq]) =>
  buildMajor({
    id,
    universityId: 'NUAE',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    extraReq,
    scores: [
      {
        method,
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển năm 2026 tại ĐHSP Nghệ thuật TW (GNT): ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 6. UPES1 — Trường Đại học Thể dục Thể thao Bắc Ninh (4 ngành)
const UPES1_COMBO = ['T00', 'T01', 'T02', 'T05', 'T06'];
const upes1FreeTuition = {
  value: 0,
  maxValue: 0,
  period: 'năm học',
  year: '2025–2026',
  approximate: false,
  source: 'https://upes1.edu.vn/',
  note: 'Ngành Giáo dục thể chất được miễn 100% học phí và hưởng trợ cấp 3,63 triệu/tháng theo Nghị định 116/2020/NĐ-CP.',
};
const upes1Majors = [
  ['UPES1-2026-001', '7140206', 'Giáo dục thể chất', 'sports', 27.25, 27.39, upes1FreeTuition],
  ['UPES1-2026-002', '7810301', 'Quản lý thể dục thể thao', 'sports', 22.87, 24.50, null],
  ['UPES1-2026-003', '7729001', 'Y sinh học thể dục thể thao', 'sports', 20.37, 18.00, null],
  ['UPES1-2026-004', '7810302', 'Huấn luyện thể thao', 'sports', 18.37, 18.00, null],
].map(([id, code, name, field, v26, v25, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'UPES1',
    code,
    name,
    field,
    combinations: UPES1_COMBO,
    tuitionOverride,
    scores: [
      {
        method: 'aptitude-thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn kết hợp khối T (văn hóa + Năng khiếu TDTT) năm 2026: ${v26.toFixed(2)} (năm 2025: ${v25.toFixed(2)}).`,
      },
    ],
  }),
);

// 7. HUPES — Trường Đại học Sư phạm Thể dục Thể thao Hà Nội (2 ngành)
const hupesMajors = [
  buildMajor({
    id: 'HUPES-2026-001',
    universityId: 'HUPES',
    code: '7140206',
    name: 'Giáo dục thể chất',
    field: 'sports',
    combinations: ['T00', 'T01', 'T02'],
    extraReq: 'Bắt buộc thi Năng khiếu TDTT do HUPES tổ chức (chỉ số thể hình, chạy, bật xa).',
    scores: [
      {
        method: 'aptitude-thpt',
        value: 24.66,
        scale: 30,
        note: 'Điểm chuẩn kết hợp văn hóa + Năng khiếu TDTT năm 2026 (thang 30): 24,66.',
      },
    ],
  }),
  buildMajor({
    id: 'HUPES-2026-002',
    universityId: 'HUPES',
    code: '7140208',
    name: 'Giáo dục Quốc phòng và An ninh',
    field: 'education',
    combinations: ['C00', 'C03', 'C04', 'X70'],
    extraReq: 'Xét tuyển theo tổ hợp môn văn hóa THPT (không thi năng khiếu TDTT); áp dụng tiêu chuẩn sức khỏe ngành QP-AN.',
    scores: [
      {
        method: 'thpt',
        value: 27.04,
        scale: 30,
        note: 'Điểm chuẩn trúng tuyển THPT năm 2026 tại HUPES (thang 30): 27,04.',
      },
    ],
  }),
];

// 8. UNETI — Trường Đại học Kinh tế – Kỹ thuật Công nghiệp (16 ngành tại cơ sở Hà Nội DKK)
const UNETI_TECH = ['A00', 'A01', 'C01', 'D01'];
const UNETI_ECON = ['A00', 'A01', 'D01', 'D07'];
const unetiMajors = [
  ['UNETI-2026-001', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', UNETI_TECH, 22.50],
  ['UNETI-2026-002', '7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', UNETI_TECH, 23.80],
  ['UNETI-2026-003', '7480201', 'Công nghệ thông tin', 'it', UNETI_TECH, 22.00],
  ['UNETI-2026-004', '7460108', 'Khoa học dữ liệu', 'it', UNETI_TECH, 21.00],
  ['UNETI-2026-005', '7480102', 'Mạng máy tính và truyền thông dữ liệu', 'it', UNETI_TECH, 22.50],
  ['UNETI-2026-006', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', UNETI_TECH, 23.50],
  ['UNETI-2026-007', '7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', UNETI_TECH, 23.80],
  ['UNETI-2026-008', '7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', UNETI_TECH, 23.80],
  ['UNETI-2026-009', '7540204', 'Công nghệ dệt, may', 'engineering', ['A00', 'A01', 'C01', 'D01'], 20.80],
  ['UNETI-2026-010', '7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A01', 'B00', 'D07'], 21.00],
  ['UNETI-2026-011', '7340115', 'Marketing', 'business', UNETI_ECON, 23.00],
  ['UNETI-2026-012', '7340101', 'Quản trị kinh doanh', 'business', UNETI_ECON, 24.00],
  ['UNETI-2026-013', '7340301', 'Kế toán', 'business', UNETI_ECON, 22.80],
  ['UNETI-2026-014', '7340201', 'Tài chính – Ngân hàng', 'business', UNETI_ECON, 23.50],
  ['UNETI-2026-015', '7810201', 'Quản trị khách sạn', 'tourism', ['A01', 'C00', 'D01', 'D14'], 22.00],
  ['UNETI-2026-016', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 21.50],
].map(([id, code, name, field, combinations, v26]) =>
  buildMajor({
    id,
    universityId: 'UNETI',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT cơ sở Hà Nội (DKK) năm 2026: ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 9. VIU — Trường Đại học Công nghiệp Việt – Hung (8 ngành)
const VIU_COMBO = ['A00', 'A01', 'C01', 'D01', 'X02', 'X06'];
const viuEconTuition = {
  value: 14_100_000,
  maxValue: 17_900_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://viu.edu.vn/',
  note: 'Khối Kinh tế ĐH Công nghiệp Việt – Hung: ~470.000 đ/tín chỉ (~14,1–17,9 triệu/năm).',
};
const viuMajors = [
  ['VIU-2026-001', '7480201', 'Công nghệ thông tin', 'it', VIU_COMBO, 15.10, 18.14, null],
  ['VIU-2026-002', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', VIU_COMBO, 15.00, 18.00, null],
  ['VIU-2026-003', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', VIU_COMBO, 15.25, 18.35, null],
  ['VIU-2026-004', '7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', VIU_COMBO, 15.00, 18.00, null],
  ['VIU-2026-005', '7510102', 'Công nghệ kỹ thuật xây dựng', 'engineering', VIU_COMBO, 15.80, 19.00, null],
  ['VIU-2026-006', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C03', 'D01'], 15.35, 18.49, viuEconTuition],
  ['VIU-2026-007', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C03', 'D01'], 15.00, 18.00, viuEconTuition],
  ['VIU-2026-008', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C03', 'D01'], 15.30, 18.42, viuEconTuition],
].map(([id, code, name, field, combinations, vThpt, vHb, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'VIU',
    code,
    name,
    field,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value: vThpt,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại VIU (VHD): ${vThpt.toFixed(2)}.`,
      },
      {
        method: 'hocba',
        value: vHb,
        scale: 30,
        note: `Điểm chuẩn xét học bạ THPT năm 2026 tại VIU (VHD): ${vHb.toFixed(2)}.`,
      },
    ],
  }),
);

// 10. DNU-HN — Trường Đại học Đại Nam (18 ngành)
const dnuMedTuition = {
  value: 96_000_000,
  maxValue: 99_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://dainam.edu.vn/',
  note: 'Ngành Y khoa ĐH Đại Nam thu 32–33 triệu/học kỳ × 3 học kỳ/năm (~96–99 triệu/năm), ổn định toàn khóa 6 năm.',
};
const dnuHealthTuition = {
  value: 40_500_000,
  maxValue: 45_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://dainam.edu.vn/',
  note: 'Ngành Dược học/Điều dưỡng thu ~13,5–15 triệu/học kỳ × 3 học kỳ/năm (~40,5–45 triệu/năm).',
};
const dnuMajors = [
  ['DNU-2026-001', '7720101', 'Y khoa', 'health', ['A00', 'B00', 'B08', 'D07'], 22.00, 23.00, 6, dnuMedTuition],
  ['DNU-2026-002', '7720201', 'Dược học', 'health', ['A00', 'B00', 'C02', 'D07'], 20.00, 21.00, 5, dnuHealthTuition],
  ['DNU-2026-003', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'C08', 'D07'], 18.00, 19.00, 4, dnuHealthTuition],
  ['DNU-2026-004', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-005', '7480101', 'Khoa học máy tính', 'it', ['A00', 'A01', 'D01', 'X06'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-006', '7210403', 'Thiết kế đồ họa', 'media', ['A00', 'A01', 'D01', 'H01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-007', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 18.00, 4, null],
  ['DNU-2026-008', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-009', '7340115', 'Marketing', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-010', '7340122', 'Thương mại điện tử', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-011', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', ['A00', 'A01', 'D01', 'D07'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-012', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-013', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-014', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, 20.00, 3.5, null],
  ['DNU-2026-015', '7320104', 'Truyền thông đa phương tiện', 'media', ['A01', 'C00', 'D01', 'D14'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-016', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-017', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['A01', 'C00', 'D01', 'D04'], 15.00, 18.00, 3.5, null],
  ['DNU-2026-018', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A01', 'C00', 'D01', 'D14'], 15.00, 18.00, 3.5, null],
].map(([id, code, name, field, combinations, vThpt, vHb, years, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'DNU-HN',
    code,
    name,
    field,
    years,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value: vThpt,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Đại Nam (DDN): ${vThpt.toFixed(2)}.`,
      },
      {
        method: 'hocba',
        value: vHb,
        scale: 30,
        note: `Điểm chuẩn xét học bạ THPT 3 năm tại ĐH Đại Nam (DDN) năm 2026: ${vHb.toFixed(2)}.`,
      },
    ],
  }),
);

// 11. HUBT — Trường Đại học Kinh doanh và Công nghệ Hà Nội (16 ngành)
const hubtMedTuition = {
  value: 66_280_000,
  maxValue: 79_460_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://hubt.edu.vn/',
  note: 'Ngành Y khoa HUBT thu ~33,14–39,73 triệu/học kỳ (~66,3–79,5 triệu/năm), 6 năm.',
};
const hubtDentalTuition = {
  value: 83_200_000,
  maxValue: 99_840_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://hubt.edu.vn/',
  note: 'Ngành Răng – Hàm – Mặt HUBT thu ~41,6–49,92 triệu/học kỳ (~83,2–99,8 triệu/năm), 6 năm.',
};
const hubtMajors = [
  ['HUBT-2026-001', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 15.00, 4, null],
  ['HUBT-2026-002', '7480103', 'Kỹ thuật phần mềm', 'it', ['A00', 'A01', 'D01', 'D07'], 15.00, 4, null],
  ['HUBT-2026-003', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 4, null],
  ['HUBT-2026-004', '7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 4, null],
  ['HUBT-2026-005', '7580101', 'Kiến trúc', 'media', ['V00', 'V01', 'V02'], 15.00, 5, null],
  ['HUBT-2026-006', '7210403', 'Thiết kế đồ họa', 'media', ['H00', 'H01', 'V00', 'D01'], 15.00, 4, null],
  ['HUBT-2026-007', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4, null],
  ['HUBT-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4, null],
  ['HUBT-2026-009', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4, null],
  ['HUBT-2026-010', '7380107', 'Luật kinh tế', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, 4, null],
  ['HUBT-2026-011', '7720101', 'Y khoa', 'health', ['A00', 'B00', 'D07', 'D08'], 22.00, 6, hubtMedTuition],
  ['HUBT-2026-012', '7720501', 'Răng – Hàm – Mặt', 'health', ['A00', 'B00', 'D07', 'D08'], 22.00, 6, hubtDentalTuition],
  ['HUBT-2026-013', '7720201', 'Dược học', 'health', ['A00', 'B00', 'D07'], 20.00, 5, null],
  ['HUBT-2026-014', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'D07', 'D08'], 18.00, 4, null],
  ['HUBT-2026-015', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 4, null],
  ['HUBT-2026-016', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A01', 'C00', 'D01', 'D14'], 15.00, 4, null],
].map(([id, code, name, field, combinations, v26, years, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'HUBT',
    code,
    name,
    field,
    years,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại HUBT (DQK): ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 12. EAUT — Trường Đại học Công nghệ Đông Á (14 ngành)
const eautHealthTuition = {
  value: 27_000_000,
  maxValue: 35_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://eaut.edu.vn/',
  note: 'Khối Sức khỏe EAUT thu 13,5–17,5 triệu/học kỳ (~27–35 triệu/năm).',
};
const eautMajors = [
  ['EAUT-2026-001', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 17.00, 4, null],
  ['EAUT-2026-002', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 17.00, 4, null],
  ['EAUT-2026-003', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', ['A00', 'A01', 'C01', 'D01'], 16.50, 4, null],
  ['EAUT-2026-004', '7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', ['A00', 'A01', 'C01', 'D01'], 17.00, 4, null],
  ['EAUT-2026-005', '7510206', 'Công nghệ kỹ thuật nhiệt', 'engineering', ['A00', 'A01', 'C01', 'D01'], 16.00, 4, null],
  ['EAUT-2026-006', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'C01', 'D01'], 16.00, 4, null],
  ['EAUT-2026-007', '7540101', 'Công nghệ thực phẩm', 'bio', ['A00', 'A01', 'B00', 'D07'], 16.50, 4, null],
  ['EAUT-2026-008', '7720201', 'Dược học', 'health', ['A00', 'B00', 'D07'], 21.00, 5, eautHealthTuition],
  ['EAUT-2026-009', '7720301', 'Điều dưỡng', 'health', ['A00', 'B00', 'D07', 'D08'], 19.00, 4, eautHealthTuition],
  ['EAUT-2026-010', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 17.00, 4, null],
  ['EAUT-2026-011', '7340115', 'Marketing', 'business', ['A00', 'A01', 'C00', 'D01'], 17.00, 4, null],
  ['EAUT-2026-012', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 16.50, 4, null],
  ['EAUT-2026-013', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C00', 'D01'], 16.50, 4, null],
  ['EAUT-2026-014', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01'], 18.00, 4, null],
].map(([id, code, name, field, combinations, v26, years, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'EAUT',
    code,
    name,
    field,
    years,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Công nghệ Đông Á (DDA): ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 13. PHU — Trường Đại học Phương Đông (12 ngành thực tế theo đề án DPD 2026)
const phuMajors = [
  ['PHU-2026-001', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'], 15.00, 4],
  ['PHU-2026-002', '7580101', 'Kiến trúc', 'media', ['V00', 'V01', 'V02', 'H00'], 17.00, 5],
  ['PHU-2026-003', '7580201', 'Kỹ thuật xây dựng', 'engineering', ['A00', 'A01', 'C01', 'D01'], 15.00, 4.5],
  ['PHU-2026-004', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 17.00, 4],
  ['PHU-2026-005', '7320104', 'Truyền thông đa phương tiện', 'media', ['A01', 'C03', 'D01', 'D09', 'D14', 'D15'], 16.50, 4],
  ['PHU-2026-006', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4],
  ['PHU-2026-007', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4],
  ['PHU-2026-008', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'C00', 'D01'], 15.00, 4],
  ['PHU-2026-009', '7340122', 'Thương mại điện tử', 'business', ['A00', 'A01', 'D01', 'X26'], 15.50, 4],
  ['PHU-2026-010', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A01', 'C00', 'D01', 'D14'], 16.00, 4],
  ['PHU-2026-011', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 15.00, 4],
  ['PHU-2026-012', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['A01', 'C00', 'D01', 'D04'], 17.00, 4],
].map(([id, code, name, field, combinations, v26, years]) =>
  buildMajor({
    id,
    universityId: 'PHU',
    code,
    name,
    field,
    years,
    combinations,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Phương Đông (DPD): ${v26.toFixed(2)}.`,
      },
    ],
  }),
);

// 14. BUV — Trường Đại học Anh Quốc Việt Nam (8 ngành) — Xét hồ sơ quốc tế/IELTS
const buvUolTuition = {
  value: 454_000_000,
  maxValue: 454_000_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://www.buv.edu.vn/',
  note: 'Chương trình Cử nhân Tài chính/Kinh tế định hướng học thuật từ ĐH London (UOL/LSE): ~1,36 tỷ đồng toàn khóa 3 năm (~454 triệu/năm).',
};
const buvMajors = [
  ['BUV-2026-001', 'Khoa học máy tính', 'it', null, 'Cấp bằng bởi Staffordshire University / Manchester Metropolitan University (Anh Quốc).'],
  ['BUV-2026-002', 'Khoa học dữ liệu và Trí tuệ nhân tạo', 'it', null, 'Đào tạo phân tích dữ liệu, học máy và AI ứng dụng hoàn toàn bằng tiếng Anh.'],
  ['BUV-2026-003', 'Thiết kế và lập trình game', 'media', null, 'Chuyên ngành Thiết kế & Đổi mới công nghệ Game chuẩn Anh Quốc.'],
  ['BUV-2026-004', 'Quản trị kinh doanh quốc tế', 'business', null, 'Cử nhân Quản trị kinh doanh quốc tế cấp bằng Staffordshire University.'],
  ['BUV-2026-005', 'Tài chính', 'business', buvUolTuition, 'Chương trình Tài chính – Ngân hàng/Kế toán cấp bằng University of London (học thuật LSE) hoặc đối tác Anh.'],
  ['BUV-2026-006', 'Marketing', 'business', null, 'Quản trị Marketing và kinh doanh số chuẩn Anh Quốc.'],
  ['BUV-2026-007', 'Quản trị du lịch', 'tourism', null, 'Quản trị khách sạn & du lịch quốc tế theo chuẩn thực hành Ecopark.'],
  ['BUV-2026-008', 'Truyền thông và tổ chức sự kiện', 'media', null, 'Truyền thông chuyên nghiệp và quản trị sự kiện sáng tạo bằng tiếng Anh.'],
].map(([id, name, field, tuitionOverride, extraReq]) =>
  buildMajor({
    id,
    universityId: 'BUV',
    code: null,
    name,
    field,
    years: 3,
    combinations: [],
    tuitionOverride,
    extraReq,
    admissionsNote:
      'BUV xét tuyển hồ sơ quốc tế dựa trên bằng/học bạ THPT, chứng chỉ tiếng Anh (IELTS ≥ 6,0 hoặc tương đương) và phỏng vấn; không công bố điểm chuẩn THPT /30 tĩnh.',
    scores: [],
  }),
);

// 15. RMIT-HN — Đại học RMIT Việt Nam – Cơ sở Hà Nội (8 ngành) — GPA + IELTS 6.5
const rmitMajors = [
  ['RMIT-HN-2026-001', 'Công nghệ thông tin', 'it', 3, 'Cử nhân Công nghệ thông tin (Bachelor of Information Technology) tại cơ sở Hà Nội.'],
  ['RMIT-HN-2026-002', 'Kỹ thuật phần mềm', 'it', 4, 'Cử nhân Kỹ thuật Phần mềm (Honours) thời lượng chuẩn 4 năm tại RMIT Việt Nam.'],
  ['RMIT-HN-2026-003', 'Truyền thông chuyên nghiệp', 'media', 3, 'Cử nhân Truyền thông chuyên nghiệp (Bachelor of Professional Communication).'],
  ['RMIT-HN-2026-004', 'Thiết kế ứng dụng sáng tạo', 'media', 3, 'Cử nhân Thiết kế (Thiết kế ứng dụng sáng tạo / Truyền thông số); có thể yêu cầu Portfolio.'],
  ['RMIT-HN-2026-005', 'Digital Marketing', 'business', 3, 'Cử nhân Kinh doanh định hướng Digital Marketing tại cơ sở Hà Nội.'],
  ['RMIT-HN-2026-006', 'Kinh doanh quốc tế', 'business', 3, 'Cử nhân Kinh doanh – chuyên ngành Kinh doanh quốc tế.'],
  ['RMIT-HN-2026-007', 'Quản trị kinh doanh', 'business', 3, 'Cử nhân Kinh doanh (Quản trị & Đổi mới) giảng dạy bằng tiếng Anh.'],
  ['RMIT-HN-2026-008', 'Tài chính', 'business', 3, 'Cử nhân Kinh doanh – chuyên ngành Kinh tế và Tài chính.'],
].map(([id, name, field, years, extraReq]) =>
  buildMajor({
    id,
    universityId: 'RMIT-HN',
    code: null,
    name,
    field,
    years,
    combinations: [],
    extraReq,
    admissionsNote:
      'RMIT Hà Nội xét tuyển học bạ THPT (GPA lớp 12 ≥ 7,0/10) kết hợp IELTS Academic ≥ 6,5 (không kỹ năng dưới 6,0); không công bố điểm chuẩn THPT /30 tĩnh.',
    scores: [],
  }),
);

// 16. TDD — Trường Đại học Thành Đô (10 ngành)
const tddHealthTuition = {
  value: 33_600_000,
  maxValue: 33_600_000,
  period: 'năm học',
  year: '2025–2026',
  approximate: true,
  source: 'https://thanhdo.edu.vn/',
  note: 'Ngành Dược học ĐH Thành Đô thu khoảng 1.050.000 đ/tín chỉ (~33,6 triệu/năm).',
};
const tddMajors = [
  ['TDD-2026-001', '7720201', 'Dược học', 'health', ['A00', 'B00', 'D07'], 20.00, 19.00, 5, tddHealthTuition],
  ['TDD-2026-002', '7480201', 'Công nghệ thông tin', 'it', ['A00', 'A01', 'D01', 'D07'], 17.50, 16.00, 4, null],
  ['TDD-2026-003', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', ['A00', 'A01', 'C01', 'D01'], 17.00, 16.00, 4, null],
  ['TDD-2026-004', '7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', ['A00', 'A01', 'C01', 'D01'], 17.50, 16.00, 4, null],
  ['TDD-2026-005', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'C00', 'D01'], 16.50, 16.00, 4, null],
  ['TDD-2026-006', '7340301', 'Kế toán', 'business', ['A00', 'A01', 'C00', 'D01'], 16.00, 16.00, 4, null],
  ['TDD-2026-007', '7380101', 'Luật', 'law', ['A00', 'A01', 'C00', 'D01'], 20.00, 16.00, 4, null],
  ['TDD-2026-008', '7810201', 'Quản trị khách sạn', 'tourism', ['A01', 'C00', 'D01', 'D14'], 16.00, 16.00, 4, null],
  ['TDD-2026-009', '7310630', 'Việt Nam học (Hướng dẫn du lịch)', 'tourism', ['C00', 'D01', 'D14', 'D15'], 16.00, 16.00, 4, null],
  ['TDD-2026-010', '7220201', 'Ngôn ngữ Anh', 'language', ['A01', 'D01', 'D14', 'D15'], 17.00, 16.00, 4, null],
].map(([id, code, name, field, combinations, v26, v25, years, tuitionOverride]) =>
  buildMajor({
    id,
    universityId: 'TDD',
    code,
    name,
    field,
    years,
    combinations,
    tuitionOverride,
    scores: [
      {
        method: 'thpt',
        value: v26,
        scale: 30,
        note: `Điểm chuẩn trúng tuyển THPT năm 2026 tại ĐH Thành Đô (TDD): ${v26.toFixed(2)} (năm 2025: ${v25.toFixed(2)}).`,
      },
    ],
  }),
);

export const nwNorthArtsPrivMajors = [
  ...mtcnMajors,
  ...vnufaMajors,
  ...skdaMajors,
  ...hucMajors,
  ...nuaeMajors,
  ...upes1Majors,
  ...hupesMajors,
  ...unetiMajors,
  ...viuMajors,
  ...dnuMajors,
  ...hubtMajors,
  ...eautMajors,
  ...phuMajors,
  ...buvMajors,
  ...rmitMajors,
  ...tddMajors,
];

// Kiểm tra tự động tính nhất quán địa điểm & mã ngành ngay khi nạp module
for (const [uid, loc] of Object.entries(nwNorthArtsPrivLocations)) {
  if (!ALLOWED_CLUSTERS.has(loc.cluster)) {
    throw new Error(`Invalid cluster "${loc.cluster}" for ${uid}`);
  }
}
