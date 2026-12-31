import { fields } from '../shared/domain.mjs';

const CHECKED_AT = '2026-12-27';

const SOURCES = {
  HCMUTE: {
    url: 'https://tuyensinh.hcmute.edu.vn/',
    title: 'ĐH Công nghệ Kỹ thuật TP.HCM — Cổng tuyển sinh',
    announcement:
      'https://tuyensinh.hcmute.edu.vn/#/dh-chinh-quy/thong-tin-tuyen-sinh-dh-chinh-quy/HCM-UTE-CONG-BO-DIEM-CHUAN-TRUNG-TUYEN-CAC-NGANH-DAI-HOC-CHINH-QUY-NAM-2026-1786270438230',
    tuition: 'https://hcmute.edu.vn/',
  },
  UTH: {
    url: 'https://tuyensinh.ut.edu.vn/',
    title: 'Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh — danh mục ngành/chương trình',
    announcement: 'https://tuyensinh.ut.edu.vn/',
    tuition: 'https://ut.edu.vn/',
  },
  UTC2: {
    url: 'https://tuyensinh.utc.edu.vn/',
    title: 'Phân hiệu Trường Đại học Giao thông vận tải tại TP.HCM — danh mục ngành/chương trình',
    announcement:
      'https://tuyensinh.utc2.edu.vn/vi/thong-bao-ve-viec-cong-bo-diem-chuan-dai-hoc-chinh-quy-nam-2026-2460',
    combinations: 'https://tuyensinh.utc2.edu.vn/',
    tuition: 'https://utc2.edu.vn/',
  },
  VAA: {
    url: 'https://tuyensinh.vaa.edu.vn/vi/tuyen-sinh/dai-hoc',
    title: 'Học viện Hàng không Việt Nam — danh mục ngành/chương trình',
    announcement: 'https://tuyensinh.vaa.edu.vn/',
    tuition: 'https://vaa.edu.vn/',
  },
  'FPT-HCM': {
    url: 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
    title: 'Trường Đại học FPT – Phân hiệu tại TP. Hồ Chí Minh — Chương trình đào tạo',
    announcement: 'https://daihoc.fpt.edu.vn/',
    tuition: 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
  },
};

function buildDuration({ id, universityId, years, source, note, quote, code }) {
  const label = `${years.toLocaleString('vi-VN')} năm`;
  return {
    years,
    programId: id,
    universityId,
    source,
    checkedAt: CHECKED_AT,
    label,
    note,
    quote: quote || `Thời gian đào tạo chuẩn: ${label}.`,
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

function baseMajor({
  id,
  universityId,
  name,
  code,
  field,
  program,
  admissionYear = 2026,
  tuition,
  combinations,
  combinationsSource,
  sourceUrl,
  sourceTitle,
  admissionScores,
  duration,
  admissionCriteria,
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
    admissionYear,
    tuition,
    combinations,
    combinationsSource,
    cutoff: null,
    source: {
      url: sourceUrl,
      title: sourceTitle,
      kind: 'official',
      checkedAt: CHECKED_AT,
    },
    verified: true,
    admissionScores,
    duration,
    admissionCriteria,
  };
  if (admissionsNote) {
    entry.admissionsNote = admissionsNote;
  }
  return entry;
}

// ---------------------------------------------------------------------------
// 1. HCMUTE (Trường ĐH Công nghệ Kỹ thuật TP.HCM) — 22 missing 2026 majors
// ---------------------------------------------------------------------------
const hcmuteRows = [
  ['001', '7510302VM', 'Kỹ thuật thiết kế vi mạch', 'engineering', 26.12, ['A00', 'A01', 'C01', 'X06'],
    'Thuộc nhóm Công nghệ kỹ thuật điện tử – viễn thông (mã xét tuyển 7510302VM); yêu cầu ngưỡng đầu vào toán/tổ hợp theo đề án 2026.'],
  ['002', '7510209V', 'Robot và Trí tuệ nhân tạo', 'engineering', 25.33, ['A00', 'A01', 'C01', 'X06'], null],
  ['003', '7510401V', 'Công nghệ kỹ thuật hóa học', 'engineering', 25.25, ['A00', 'B00', 'C02', 'D07'], null],
  ['004', '7480118V', 'Hệ thống nhúng và IoT', 'it', 25.20, ['A00', 'A01', 'C01', 'D01'], null],
  ['005', '7480108V', 'Công nghệ kỹ thuật máy tính', 'engineering', 24.97, ['A00', 'A01', 'C01', 'D01'], null],
  ['006', '7520212V', 'Kỹ thuật y sinh', 'engineering', 24.88, ['A00', 'A01', 'C01', 'D01'],
    'Chuyên ngành Điện tử y sinh, đào tạo bằng tiếng Việt.'],
  ['007', '7480203V', 'Kỹ thuật dữ liệu', 'it', 24.75, ['A00', 'A01', 'C01', 'D01'], null],
  ['008', '7510202V', 'Công nghệ chế tạo máy', 'engineering', 24.75, ['A00', 'A01', 'C01', 'D01'], null],
  ['009', '7510601V', 'Quản lý công nghiệp', 'business', 24.57, ['A00', 'A01', 'C01', 'D01'], null],
  ['010', '7510208V', 'Năng lượng tái tạo', 'engineering', 24.21, ['A00', 'A01', 'C01', 'D01'], null],
  ['011', '7480202V', 'An toàn thông tin', 'it', 24.20, ['A00', 'A01', 'C01', 'X06'], null],
  ['012', '7510605V', 'Logistics và quản lý chuỗi cung ứng', 'business', 23.90, ['A00', 'A01', 'C01', 'D01'], null],
  ['013', '7320106V', 'Truyền thông số và công nghệ đa phương tiện', 'media', 23.75, ['C03', 'D01', 'X02', 'X26'], null],
  ['014', '7340122V', 'Thương mại điện tử', 'business', 23.50, ['A00', 'A01', 'C01', 'D01'], null],
  ['015', '7510102V', 'Công nghệ kỹ thuật công trình xây dựng', 'engineering', 23.32, ['A00', 'A01', 'C01', 'D01'], null],
  ['016', '7540101V', 'Công nghệ thực phẩm', 'bio', 23.30, ['A00', 'B00', 'C02', 'D07'], null],
  ['017', '7210403V', 'Thiết kế đồ họa', 'media', 23.25, ['V01', 'V02', 'V05', 'H06'],
    'Có xét kết hợp điểm môn năng khiếu Vẽ trang trí màu nước.'],
  ['018', '7210404V', 'Thiết kế thời trang', 'media', 21.20, ['H01', 'H06', 'H08'],
    'Có xét kết hợp điểm môn năng khiếu theo quy định nhóm ngành Nghệ thuật.'],
  ['019', '7580101V', 'Kiến trúc', 'media', 21.90, ['V00', 'V01', 'V02', 'H06'],
    'Có xét kết hợp điểm thi môn năng khiếu Vẽ theo đề án 2026 của HCMUTE.'],
  ['020', '7340120V', 'Kinh doanh quốc tế', 'business', 22.00, ['A00', 'A01', 'C01', 'D01'], null],
  ['021', '7340301V', 'Kế toán', 'business', 20.50, ['A00', 'A01', 'C01', 'D01'], null],
  ['022', '7140231V', 'Sư phạm Tiếng Anh', 'education', 26.42, ['D01', 'D09', 'D10', 'X26'],
    'Ngành đào tạo giáo viên áp dụng ngưỡng bảo đảm chất lượng đầu vào sư phạm từ 20,0 trở lên.'],
];

const hcmuteMajors = hcmuteRows.map(([suffix, code, name, field, cutoff, combos, extraNote]) => {
  const id = `HCMUTE-EXP-${suffix}`;
  const isAptitude = combos.some((c) => c.startsWith('V') || c.startsWith('H'));
  return baseMajor({
    id,
    universityId: 'HCMUTE',
    name,
    code,
    field,
    program: 'Đại học chính quy · đào tạo bằng tiếng Việt',
    tuition: {
      value: 32_500_000,
      maxValue: 62_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: SOURCES.HCMUTE.tuition,
      note: 'Khung học phí tham khảo công bố của trường (32,5 – 62 triệu/năm cho đại trà & CLC); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    combinations: combos,
    combinationsSource: SOURCES.HCMUTE.url,
    sourceUrl: SOURCES.HCMUTE.url,
    sourceTitle: SOURCES.HCMUTE.title,
    admissionScores: [
      {
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt: CHECKED_AT,
        combinations: [],
        method: 'combined',
        value: cutoff,
        scale: null,
        source: SOURCES.HCMUTE.announcement,
        methodLabel: 'Xét tuyển kết hợp · chương trình tiếng Việt',
        note: `Quyết định 76/QĐ-HĐTSĐHCQ ngày 09/08/2026, đúng mã chương trình tiếng Việt (${code}); giữ nguyên điểm kết hợp trên thang quy đổi của trường.${extraNote ? ` ${extraNote}` : ''}`,
      },
    ],
    duration: buildDuration({
      id,
      universityId: 'HCMUTE',
      years: 4,
      source: SOURCES.HCMUTE.url,
      note: 'Chương trình đại học chính quy tại ĐH Công nghệ Kỹ thuật TP.HCM (4 năm, 132–150 tín chỉ cho cả kỹ sư và cử nhân).',
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId: 'HCMUTE',
      code,
      source: SOURCES.HCMUTE.announcement,
      combinationSource: SOURCES.HCMUTE.url,
      summary: isAptitude
        ? 'Xét tuyển kết hợp kết quả học lực THPT/thi THPT với điểm thi môn năng khiếu cho chương trình tiếng Việt mã hậu tố V.'
        : 'Xét tuyển kết hợp đa tiêu chí (THPT, Học bạ, ĐGNL ĐHQG-HCM) cho chương trình tiếng Việt mã hậu tố V.',
      formula: isAptitude
        ? 'ĐXT /30 = Điểm văn hóa (max THPT; 0,8 × Học bạ) kết hợp điểm thi Năng khiếu Vẽ + Điểm cộng (≤3) + Ưu tiên.'
        : 'ĐXT /30 = max(THPT; 0,8 × Học bạ; 0,8 × ĐGNL ĐHQG-HCM quy đổi) + Điểm cộng (≤3) + Điểm ưu tiên (tối đa 30).',
      requirements: [
        `Áp dụng cho chương trình đào tạo tiếng Việt (mã ${code} theo QĐ 76/QĐ-HĐTSĐHCQ ngày 09/08/2026).`,
        'Ngưỡng nhận hồ sơ thi THPT 2026: Sư phạm và Luật ≥ 20,0; các ngành khác ≥ 15,0 (ngành Vi mạch bán dẫn yêu cầu top 20% Toán & top 25% tổ hợp).',
        isAptitude
          ? 'Thí sinh phải dự thi môn năng khiếu Vẽ do HCMUTE tổ chức hoặc dùng kết quả thi năng khiếu từ trường đối tác được công nhận.'
          : 'Điểm cộng tối đa 3,0/30 cho giải HSG cấp tỉnh/quốc gia, trường chuyên/năng khiếu; chứng chỉ IELTS được quy đổi điểm Tiếng Anh trong tổ hợp.',
      ],
      needs: [
        isAptitude
          ? 'Kết quả thi môn năng khiếu Vẽ theo đúng tổ hợp V/H và học bạ THPT'
          : 'Điểm học bạ và ĐGNL ĐHQG-HCM để xét nhánh hệ số tương quan 0,8',
        'Minh chứng học sinh trường chuyên/HSG/IELTS (nếu có)',
      ],
      combinations: combos,
    }),
  });
});

// ---------------------------------------------------------------------------
// 2. UTH (Trường ĐH Giao thông vận tải TP.HCM) — 18 missing 2026 majors
// ---------------------------------------------------------------------------
const uthRows = [
  ['001', '7480201', 'Công nghệ thông tin', 'it', 4, 600, 'UTHGIT01V',
    'Chương trình tiên tiến tại cơ sở Vũng Tàu (mã UTHGIT01V: CNTT, Khoa học dữ liệu & AI) lấy 600/1200.',
    ['A00', 'A01', 'D01', 'X06']],
  ['002', '7460108', 'Khoa học dữ liệu', 'it', 4, 780, 'UTHKDL01A',
    'Chương trình tiên tiến (chuyên ngành Khoa học dữ liệu; Blockchain và AI) lấy 780/1200.',
    ['A00', 'A01', 'D01', 'X06']],
  ['003', '7480102', 'Mạng máy tính và truyền thông dữ liệu', 'it', 4, 720, 'UTHMMT01A',
    'Chương trình tiên tiến (Mạng máy tính & truyền thông dữ liệu; Kỹ thuật thiết kế vi mạch và AI) lấy 720/1200.',
    ['A00', 'A01', 'D01', 'X06']],
  ['004', '7340405', 'Hệ thống thông tin quản lý', 'it', 4, 720, 'UTHHQL01A',
    'Chương trình tiên tiến (UTHHQL01A) và tiếng Anh hoàn toàn (UTHHQL02E) cùng lấy 720/1200.',
    ['A00', 'A01', 'D01', 'D07']],
  ['005', '7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 1080, 'UTHCDK01A',
    'Mã UTHCDK01A (Chương trình tiên tiến, trụ sở chính) đạt 1.080/1200 — cao nhất toàn trường năm 2026.',
    ['A00', 'A01', 'C01', 'X06']],
  ['006', '7520216', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 963, 'UTHKDK01A',
    'Mã UTHKDK01A (Chương trình tiên tiến, trụ sở chính) lấy 963/1200.',
    ['A00', 'A01', 'C01', 'X06']],
  ['007', '7510201', 'Công nghệ kỹ thuật cơ khí', 'engineering', 4, 936, 'UTHCCK01A',
    'Mã UTHCCK01A (Chương trình tiên tiến, trụ sở chính) lấy 936/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['008', '7510205', 'Công nghệ kỹ thuật ô tô', 'engineering', 4, 931, 'UTHCOT01A',
    'Mã UTHCOT01A (Chương trình tiên tiến, trụ sở chính) lấy 931/1200 (hướng cơ điện tử ô tô từ 836/1200).',
    ['A00', 'A01', 'C01', 'D01']],
  ['009', '7520103', 'Kỹ thuật cơ khí', 'engineering', 4, 898, 'UTHKCK01A',
    'Chuyên ngành Cơ khí tự động (UTHKCK01A) lấy 898/1200; Cơ khí hàng không (UTHKCK03A) 720/1200; Đường sắt tốc độ cao (UTHKCK02A) 680/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['010', '7520201', 'Kỹ thuật điện', 'engineering', 4, 868, 'UTHKTD01A',
    'Chương trình tiên tiến (Điện công nghiệp; Hệ thống điện giao thông; Năng lượng tái tạo) lấy 868/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['011', '7510104', 'Công nghệ kỹ thuật giao thông', 'engineering', 4, 900, 'UTHCGT01D',
    'Chương trình chuẩn mã UTHCGT01D (Quy hoạch & quản lý giao thông; Logistics & hạ tầng giao thông) lấy 900/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['012', '7580205', 'Kỹ thuật xây dựng công trình giao thông', 'engineering', 4, 919, 'UTHXDG01D',
    'Chương trình chuẩn (Cầu đường, Đường bộ, Công trình giao thông đô thị) lấy 919/1200; hướng Đường sắt tốc độ cao lấy 680/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['013', '7580201', 'Kỹ thuật xây dựng', 'engineering', 4, 720, 'UTHXDD01A',
    'Chương trình tiên tiến (Xây dựng dân dụng & công nghiệp, Thiết kế nội thất, Ứng dụng công nghệ số) lấy 720/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['014', '7520122', 'Kỹ thuật tàu thủy', 'engineering', 4, 680, 'UTHKTT01D',
    'Chương trình chuẩn (Kỹ thuật tàu thủy, công trình nổi & quản lý hệ thống công nghiệp) lấy 680/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['015', '7840106', 'Khoa học hàng hải', 'engineering', 4, 903, 'UTHKHH01D',
    'Chuyên ngành Điều khiển và quản lý tàu biển lấy 903/1200; Khai thác máy tàu thủy 901/1200; Điện–TĐH hàng hải (tiên tiến) 720/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['016', '7840101', 'Khai thác vận tải', 'business', 4, 868, 'UTHKVT01A',
    'Quản trị logistics & vận tải đa phương thức (tiên tiến) lấy 868/1200; các hướng quản lý kinh doanh vận tải/đường sắt từ 600–720/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['017', '7840104', 'Kinh tế vận tải', 'business', 4, 720, 'UTHKEV01A',
    'Chương trình tiên tiến (Kinh tế hàng hải & đường thủy; Kinh tế hàng không) tại trụ sở chính lấy 720/1200.',
    ['A00', 'A01', 'C01', 'D01']],
  ['018', '7340101', 'Quản trị kinh doanh', 'business', 4, 720, 'UTHQKD01A',
    'Chương trình tiên tiến (Quản trị kinh doanh, Kinh tế biển, Quản lý & công nghệ UAV, Kinh tế không gian tầm thấp) lấy 720/1200.',
    ['A00', 'A01', 'C01', 'D01']],
];

const uthMajors = uthRows.map(([suffix, code, name, field, years, score, uthCode, scoreNote, combos]) => {
  const id = `UTH-EXP-${suffix}`;
  const isStandard = uthCode.endsWith('D');
  return baseMajor({
    id,
    universityId: 'UTH',
    name,
    code,
    field,
    program: 'Chương trình tại TP.HCM · xem nguồn tuyển sinh',
    tuition: {
      value: 18_000_000,
      maxValue: 28_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES.UTH.tuition,
      note: 'Khung học phí tham khảo tại UTH (515.000đ/tín chỉ chương trình chuẩn; 1.120.000đ/tín chỉ chương trình tiên tiến — cam kết giữ ổn định 3 năm đầu khóa 2026); thực thu phụ thuộc số tín chỉ đăng ký.',
    },
    combinations: combos,
    combinationsSource: SOURCES.UTH.url,
    sourceUrl: SOURCES.UTH.url,
    sourceTitle: SOURCES.UTH.title,
    admissionScores: [
      {
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt: CHECKED_AT,
        combinations: [],
        method: 'combined',
        value: score,
        scale: 1200,
        source: SOURCES.UTH.announcement,
        methodLabel: isStandard
          ? 'Xét tuyển kết hợp UTH120 · Chương trình chuẩn'
          : 'Xét tuyển kết hợp UTH120 · Chương trình tiên tiến',
        note: `Thang 1200 (UTH120: kết hợp học bạ lớp 12 + THPT + ĐGNL). ${scoreNote}`,
      },
    ],
    duration: buildDuration({
      id,
      universityId: 'UTH',
      years,
      source: SOURCES.UTH.url,
      note: `Chương trình đại học chính quy tại ĐH Giao thông vận tải TP.HCM (${years} năm, từ 120 tín chỉ chưa gồm GDTC/QP-AN).`,
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId: 'UTH',
      code,
      source: SOURCES.UTH.announcement,
      combinationSource: SOURCES.UTH.url,
      summary: 'Phương thức xét tuyển kết hợp UTH120 thang 1.200 điểm, tích hợp ĐGNL (hoặc điểm thay thế), Học bạ lớp 12 và thi tốt nghiệp THPT.',
      formula: 'UTH120 /1200 = 0,4 × max(k1×ĐGNL; k2×HB12; k3×THPT) + 0,3 × HB12 + 0,3 × THPT + Điểm ưu tiên.',
      requirements: [
        `Mã ngành Bộ GD&ĐT ${code} (mã xét tuyển UTH tiêu biểu: ${uthCode}); tách biệt điểm chuẩn giữa chương trình Chuẩn, Tiên tiến và Tiếng Anh.`,
        'Điểm sàn nhận hồ sơ thang UTH120 từ 600/1200 trở lên cho đa số ngành.',
        'Thí sinh chưa có ĐGNL ĐHQG-HCM/HN vẫn dự tuyển được bằng điểm thay thế từ học bạ lớp 12 và thi THPT theo hệ số quy đổi k2, k3.',
      ],
      needs: [
        'Điểm trung bình lớp 12 theo tổ hợp và điểm ĐGNL (nếu có) để tính công thức UTH120',
      ],
      combinations: combos,
    }),
  });
});

// ---------------------------------------------------------------------------
// 3. UTC2 (Phân hiệu ĐH Giao thông vận tải tại TP.HCM, mã GSA) — 16 majors
// ---------------------------------------------------------------------------
const utc2Rows = [
  ['001', '7520216', 'GSA14', 'Kỹ thuật điều khiển và tự động hóa', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 25.12, null, 897.42, 'TTNV ≤ 15 (chuyên ngành Tự động hóa).'],
  ['002', '7520201', 'GSA12', 'Kỹ thuật điện', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 24.73, 27.62, 876.12, 'TTNV ≤ 11 (Trang bị điện trong công nghiệp & GTVT).'],
  ['003', '7520114', 'GSA09', 'Kỹ thuật cơ điện tử', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 24.61, null, 870.84, 'TTNV ≤ 14.'],
  ['004', '7520207', 'GSA13', 'Kỹ thuật điện tử – viễn thông', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 24.22, 27.35, 853.68, 'TTNV ≤ 10 (chuyên ngành Kỹ thuật viễn thông; hướng Điện tử & tin học CN lấy 23,83 PT1).'],
  ['005', '7480106', 'GSA06', 'Kỹ thuật máy tính', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 23.98, 27.23, 843.12, 'TTNV ≤ 13 (hướng chuyên sâu vi mạch bán dẫn).'],
  ['006', '7520116', 'GSA10', 'Kỹ thuật cơ khí động lực', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 23.74, 27.10, 832.56, 'TTNV ≤ 11 (Máy xây dựng, Máy động lực).'],
  ['007', '7340120', 'GSA03', 'Kinh doanh quốc tế', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 22.51, null, 778.44, 'TTNV ≤ 13.'],
  ['008', '7840101', 'GSA22', 'Khai thác vận tải', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 22.00, null, 756.00, 'TTNV ≤ 15 (Vận tải – TM quốc tế, Quy hoạch & Quản lý GTVT đô thị).'],
  ['009', '7840104', 'GSA23', 'Kinh tế vận tải', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 21.88, null, 750.72, 'TTNV ≤ 8 (Kinh tế vận tải thủy bộ).'],
  ['010', '7580201', 'GSA17', 'Kỹ thuật xây dựng', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 21.61, 25.96, 740.24, 'TTNV ≤ 7 (Xây dựng dân dụng & công nghiệp).'],
  ['011', '7340301', 'GSA05', 'Kế toán', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 21.28, 25.69, 729.02, 'TTNV ≤ 3 (Kế toán tổng hợp).'],
  ['012', '7340201', 'GSA04', 'Tài chính – Ngân hàng', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 20.77, 25.29, 711.68, 'TTNV ≤ 2.'],
  ['013', '7580101', 'GSA15', 'Kiến trúc', 'media', 4.5,
    ['A00', 'A01', 'V00', 'V01'], 20.26, 24.88, 694.34, 'TTNV ≤ 1; tổ hợp V00/V01 gồm môn Vẽ mỹ thuật.'],
  ['014', '7340101', 'GSA02', 'Quản trị kinh doanh', 'business', 4,
    ['A00', 'A01', 'C01', 'D01'], 19.75, 24.47, 677.00, 'TTNV ≤ 8.'],
  ['015', '7580106', 'GSA16', 'Quản lý đô thị và công trình', 'engineering', 4.5,
    ['A00', 'A01', 'C01', 'X06'], 18.91, 23.80, 648.44, 'TTNV ≤ 15.'],
  ['016', '7220201', 'GSA01', 'Ngôn ngữ Anh', 'language', 4,
    ['D01', 'D09', 'D10'], 18.16, 23.10, 617.90, 'TTNV ≤ 15; không nhân hệ số Toán ở PT1.'],
];

const utc2Majors = utc2Rows.map(([suffix, code, gsaCode, name, field, years, combos, pt1, pt2, pt3, extraNote]) => {
  const id = `UTC2-EXP-${suffix}`;
  const scores = [
    {
      year: 2026,
      scoreType: 'cutoff',
      round: 'Đợt 1',
      checkedAt: CHECKED_AT,
      combinations: [],
      method: 'thpt',
      value: pt1,
      scale: 30,
      source: SOURCES.UTC2.announcement,
      note: `PT1, đúng mã ${gsaCode} (mã ngành ${code}) tại Phân hiệu TP.HCM; không lấy bảng GHA Hà Nội. ${extraNote}`,
    },
  ];
  if (pt2 !== null) {
    scores.push({
      year: 2026,
      scoreType: 'cutoff',
      round: 'Đợt 1',
      checkedAt: CHECKED_AT,
      combinations: [],
      method: 'combined',
      value: pt2,
      scale: 30,
      source: SOURCES.UTC2.announcement,
      methodLabel: 'PT2 · học bạ kết hợp điều kiện điểm thi THPT',
      note: `PT2 (${gsaCode}) xét kết hợp học bạ 3 năm và điều kiện điểm thi THPT, không phải học bạ độc lập.`,
    });
  }
  scores.push({
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: CHECKED_AT,
    combinations: [],
    method: 'dgnl',
    value: pt3,
    scale: 1200,
    source: SOURCES.UTC2.announcement,
    note: `PT3 ${gsaCode}: điểm ĐGNL ĐHQG-HCM thang 1200; không dùng cột HSA /150 của GHA.`,
  });

  const degreeLabel = years === 4.5 ? 'Kỹ sư / Kiến trúc sư' : 'Cử nhân';
  return baseMajor({
    id,
    universityId: 'UTC2',
    name,
    code,
    field,
    program: `Chương trình tại TP.HCM (${gsaCode}) · xem nguồn tuyển sinh`,
    tuition: {
      value: 18_000_000,
      maxValue: 25_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: SOURCES.UTC2.tuition,
      note: 'Khung học phí tham khảo công bố của phân hiệu (18 – 25 triệu/năm cho hệ đại trà; CLC cao hơn); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    combinations: combos,
    combinationsSource: SOURCES.UTC2.combinations,
    sourceUrl: SOURCES.UTC2.url,
    sourceTitle: SOURCES.UTC2.title,
    admissionScores: scores,
    duration: buildDuration({
      id,
      universityId: 'UTC2',
      years,
      source: SOURCES.UTC2.combinations,
      note: `Chương trình ${degreeLabel} ${name} tại UTC2 (${years.toLocaleString('vi-VN')} năm).`,
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId: 'UTC2',
      code,
      source: SOURCES.UTC2.announcement,
      combinationSource: SOURCES.UTC2.url,
      summary: 'Xét THPT (Toán hệ số 2 ở đa số ngành), Xét kết hợp học bạ 3 năm và ĐGNL ĐHQG-HCM tại Phân hiệu TP.HCM (mã GSA).',
      formula: 'PT1 /30 = [(Toán×2 + M2 + M3) × 3/4] + Điểm cộng + Ưu tiên (ngành Ngôn ngữ Anh không nhân hệ số Toán).',
      requirements: [
        `Đúng mã phân hiệu ${gsaCode} (mã ngành Bộ GD&ĐT ${code}) tại TP.HCM; tiêu chí phụ thứ tự nguyện vọng chỉ áp dụng khi bằng chính xác điểm chuẩn.`,
        'PT2 xét tuyển kết hợp học bạ 3 năm yêu cầu điểm thi THPT môn chủ trì ≥ 5,0 và ĐTB mỗi môn từng năm ≥ 5,5.',
        'PT3 quy đổi điểm ĐGNL ĐHQG-HCM về thang 30 theo bảng quy đổi tương đương của nhà trường.',
      ],
      needs: [
        'Điểm học bạ 3 năm (mỗi môn ≥ 5,5) và kiểm tra điều kiện môn Toán thi THPT ≥ 5,0 nếu xét kết hợp',
      ],
      combinations: combos,
    }),
  });
});

// ---------------------------------------------------------------------------
// 4. VAA (Học viện Hàng không Việt Nam, mã HHK) — 10 missing 2026 majors
// ---------------------------------------------------------------------------
const vaaRows = [
  ['001', '7840102', 'Quản lý hoạt động bay', 'engineering', 4, 26.50, ['A00', 'A01', 'D01', 'X06'],
    'Chương trình chuẩn (Quản lý hoạt động bay / Hệ thống kỹ thuật quản lý bay) đạt 26,50 điểm THPT; chương trình giảng dạy bằng tiếng Anh đạt 27,50 điểm (cao nhất toàn Học viện).'],
  ['002', '7840104', 'Kinh tế vận tải', 'business', 4, 24.00, ['A00', 'A01', 'D01', 'D07'],
    'Các chuyên ngành Kinh tế hàng không, Logistics & vận tải đa phương thức đạt 24,00 điểm THPT năm 2026.'],
  ['003', '7510605', 'Logistics và quản lý chuỗi cung ứng', 'business', 4, 23.50, ['A00', 'A01', 'D01', 'D07'],
    'Điểm chuẩn THPT 2026 ngành Logistics và Quản lý chuỗi cung ứng đạt 23,50 điểm.'],
  ['004', '7510303', 'Công nghệ kỹ thuật điều khiển và tự động hóa', 'engineering', 4, 24.00, ['A00', 'A01', 'D01', 'X06'],
    'Bao gồm chuyên ngành Điện tự động cảng hàng không (24,00 điểm THPT) và Thiết bị bay không người lái & Robotics.'],
  ['005', '7510102', 'Công nghệ kỹ thuật công trình xây dựng', 'engineering', 4, 23.00, ['A00', 'A01', 'D01', 'X06'],
    'Chuyên ngành Xây dựng & phát triển cảng hàng không (7510102X) lấy 23,00 điểm; Quản lý & khai thác cảng hàng không (7510102Q) lấy 24,00 điểm.'],
  ['006', '7340120', 'Kinh doanh quốc tế', 'business', 4, 24.00, ['A00', 'A01', 'D01', 'D07'],
    'Điểm chuẩn THPT 2026 ngành Kinh doanh quốc tế / Thương mại quốc tế đạt 24,00 điểm.'],
  ['007', '7340404', 'Quản trị nhân lực', 'business', 4, 22.00, ['A00', 'A01', 'D01', 'D07'],
    'Điểm chuẩn THPT 2026 ngành Quản trị nhân lực đạt 22,00 điểm.'],
  ['008', '7340115', 'Marketing', 'business', 4, 18.00, ['A00', 'A01', 'D01', 'D07'],
    'Bao gồm các định hướng Digital Marketing và Công nghệ Marketing (MarTech); điểm chuẩn THPT 2026 đạt 18,00 điểm.'],
  ['009', '7340205', 'Công nghệ tài chính', 'business', 4, 18.00, ['A00', 'A01', 'D01', 'D07'],
    'Điểm chuẩn THPT 2026 ngành Công nghệ tài chính (Fintech) đạt 18,00 điểm.'],
  ['010', '7220204', 'Ngôn ngữ Trung Quốc', 'language', 4, 18.00, ['D01', 'D04', 'D14', 'D15'],
    'Ngành tuyển sinh mới từ năm 2026 của VAA; điểm chuẩn THPT 2026 đạt 18,00 điểm.'],
];

const vaaMajors = vaaRows.map(([suffix, code, name, field, years, score, combos, note]) => {
  const id = `VAA-EXP-${suffix}`;
  const isSpecialFlight = code === '7840102';
  return baseMajor({
    id,
    universityId: 'VAA',
    name,
    code,
    field,
    program: 'Đại học chính quy tại TP.HCM · xem nguồn tuyển sinh',
    tuition: {
      value: isSpecialFlight ? 38_000_000 : 29_400_000,
      maxValue: 44_400_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES.VAA.tuition,
      note: isSpecialFlight
        ? 'Nhóm ngành đặc thù hàng không thu khoảng 1.408.000đ/tín chỉ chuyên ngành (~38–44,4 triệu/năm, chưa gồm các khóa huấn luyện bay riêng).'
        : 'Khung học phí tham khảo VAA năm 2026–2027 (1.056.000đ/tín chỉ cơ sở; 1.155.000đ/tín chỉ chuyên ngành tiếng Việt; tương đương 29,4 – 44,4 triệu/năm).',
    },
    combinations: combos,
    combinationsSource: SOURCES.VAA.announcement,
    sourceUrl: SOURCES.VAA.url,
    sourceTitle: SOURCES.VAA.title,
    admissionScores: [
      {
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt: CHECKED_AT,
        combinations: [],
        method: 'thpt',
        value: score,
        scale: 30,
        source: SOURCES.VAA.announcement,
        note,
      },
    ],
    duration: buildDuration({
      id,
      universityId: 'VAA',
      years,
      source: SOURCES.VAA.url,
      note: `Chương trình đại học chính quy tại Học viện Hàng không Việt Nam (${years} năm, ~120 tín chỉ cho cử nhân; kỹ thuật hàng không 5 năm).`,
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId: 'VAA',
      code,
      source: SOURCES.VAA.announcement,
      combinationSource: SOURCES.VAA.announcement,
      summary: 'Xét tuyển 05 phương thức (THPT, Học bạ 3 năm, ĐGNL ĐHQG-HCM/HN, SAT/ACT/IB, Xét thẳng) với 4 nhóm tổ hợp chính TA01, TA02, DT01, DT02 trên nền tảng tổ hợp 3 môn.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn theo tổ hợp (hoặc công thức trọng số (M1×3 + M2×2 + M3×1)/2 cho nhóm tổ hợp trọng số TA01/TA02/DT01/DT02) + Ưu tiên.',
      requirements: [
        isSpecialFlight
          ? 'Ngành Quản lý hoạt động bay yêu cầu điểm sàn nhận hồ sơ THPT từ 20,0/30 trở lên và đáp ứng tiêu chuẩn sức khỏe, ngoại ngữ đặc thù hàng không.'
          : 'Thí sinh xét bằng Học bạ, ĐGNL hoặc chứng chỉ quốc tế cần đạt ngưỡng nguồn tuyển THPT từ 15,0–20,0/30 tùy ngành theo đề án 2026.',
        'Nhóm tổ hợp mới TA01/TA02/DT01/DT02 áp dụng trọng số 3–2–1 theo môn thế mạnh (Tiếng Anh hoặc môn tự chọn) của từng chuyên ngành.',
        'Một số ngành kỹ thuật và kinh tế hàng không tách mã chuyên ngành (X, Q, E...) khi đăng ký nguyện vọng với mã trường HHK.',
      ],
      needs: [
        'Xác định đúng mã chuyên ngành cụ thể tại tuyensinh.vaa.edu.vn và điểm học bạ 3 năm (nếu xét học bạ)',
      ],
      combinations: combos,
    }),
  });
});

// ---------------------------------------------------------------------------
// 5. FPT-HCM (ĐH FPT – Phân hiệu TP.HCM) — 15 missing 2026 majors/specializations
// ---------------------------------------------------------------------------
const fptRows = [
  ['001', '7480101', 'Khoa học máy tính', 'it',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Mã ngành độc lập 7480101 theo đề án tuyển sinh 2026 (gồm các định hướng Trí tuệ nhân tạo & Khoa học dữ liệu, An ninh mạng & an toàn số).'],
  ['002', '7480103', 'Kỹ thuật phần mềm', 'it',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Chuyên ngành Kỹ thuật phần mềm, trên hệ thống Bộ GD&ĐT đăng ký theo nhóm ngành Công nghệ thông tin (mã 7480201) tại ĐH FPT.'],
  ['003', '7480107', 'Trí tuệ nhân tạo', 'it',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Chuyên ngành Trí tuệ nhân tạo (AI), đăng ký theo nhóm ngành Công nghệ thông tin (7480201) hoặc Khoa học máy tính (7480101) tại ĐH FPT.'],
  ['004', '7480202', 'An toàn thông tin', 'it',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Chuyên ngành An toàn thông tin, trên hệ thống Bộ GD&ĐT đăng ký theo nhóm ngành Công nghệ thông tin (7480201) tại ĐH FPT.'],
  ['005', '7520207', 'Thiết kế vi mạch bán dẫn', 'engineering',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Chuyên ngành Thiết kế Vi mạch bán dẫn, thuộc nhóm ngành Công nghệ thông tin (7480201) tại ĐH FPT.'],
  ['006', '7210403', 'Thiết kế mỹ thuật số', 'media',
    ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
    'Chuyên ngành Thiết kế đồ họa và mỹ thuật số, thuộc nhóm ngành Công nghệ thông tin (7480201) tại ĐH FPT.'],
  ['007', '7340115', 'Digital Marketing', 'business',
    ['A00', 'A01', 'C00', 'D01', 'D07'],
    'Chuyên ngành Marketing / Digital Marketing, thuộc nhóm ngành Quản trị kinh doanh (7340101) tại ĐH FPT.'],
  ['008', '7340120', 'Kinh doanh quốc tế', 'business',
    ['A00', 'A01', 'C00', 'D01', 'D07'],
    'Chuyên ngành Kinh doanh quốc tế, thuộc nhóm ngành Quản trị kinh doanh (7340101) tại ĐH FPT.'],
  ['009', '7340201', 'Tài chính', 'business',
    ['A00', 'A01', 'C00', 'D01', 'D07'],
    'Bao gồm các chuyên ngành Tài chính doanh nghiệp, Tài chính thông minh, Tài chính ngân hàng và Fintech thuộc nhóm Quản trị kinh doanh (7340101).'],
  ['010', '7810201', 'Quản trị khách sạn', 'tourism',
    ['A00', 'A01', 'C00', 'D01', 'D07'],
    'Chuyên ngành Quản trị khách sạn, thuộc nhóm ngành Quản trị kinh doanh (7340101) tại ĐH FPT.'],
  ['011', '7320104', 'Truyền thông đa phương tiện', 'media',
    ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'],
    'Chuyên ngành Truyền thông đa phương tiện, thuộc nhóm ngành Công nghệ truyền thông (7320106) tại ĐH FPT.'],
  ['012', '7220201', 'Ngôn ngữ Anh', 'language',
    ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'],
    'Mã ngành độc lập 7220201 trong đề án tuyển sinh 2026 của ĐH FPT (chuyên ngành Ngôn ngữ Anh, Tiếng Anh thương mại).'],
  ['013', '7220209', 'Ngôn ngữ Nhật', 'language',
    ['A00', 'A01', 'C00', 'D01', 'D06', 'D14'],
    'Chương trình đào tạo Ngôn ngữ Nhật / Song ngữ Nhật–Anh tại ĐH FPT (kiểm tra danh mục mở tuyển theo từng đợt tại cơ sở TP.HCM).'],
  ['014', '7220210', 'Ngôn ngữ Hàn Quốc', 'language',
    ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'],
    'Mã ngành độc lập 7220210 trong đề án tuyển sinh 2026 của ĐH FPT (chuyên ngành Ngôn ngữ Hàn Quốc, Tiếng Hàn thương mại).'],
  ['015', '7220204', 'Ngôn ngữ Trung Quốc', 'language',
    ['A00', 'A01', 'C00', 'D01', 'D04', 'D14'],
    'Mã ngành độc lập 7220204 trong đề án tuyển sinh 2026 của ĐH FPT (chuyên ngành Ngôn ngữ Trung Quốc, Tiếng Trung thương mại).'],
];

const fptMajors = fptRows.map(([suffix, code, name, field, combos, note]) => {
  const id = `FPT-HCM-EXP-${suffix}`;
  const isTech = field === 'it' || field === 'engineering';
  return baseMajor({
    id,
    universityId: 'FPT-HCM',
    name,
    code,
    field,
    program: 'Chương trình đào tạo tại TP.HCM · xét tuyển SchoolRank & ĐKH',
    admissionYear: 2026,
    tuition: {
      value: 94_000_000,
      maxValue: 95_000_000,
      period: 'năm học',
      year: '2026–2027',
      approximate: true,
      source: SOURCES['FPT-HCM'].tuition,
      note: 'Học phí chuyên ngành tham khảo tại cơ sở TP.HCM (~31,6 triệu/học kỳ × 3 học kỳ/năm, ~94–95 triệu/năm; chưa gồm tiếng Anh dự bị và điều chỉnh lộ trình kỳ 4, kỳ 7).',
    },
    combinations: combos,
    combinationsSource: SOURCES['FPT-HCM'].url,
    sourceUrl: SOURCES['FPT-HCM'].url,
    sourceTitle: SOURCES['FPT-HCM'].title,
    admissionScores: [],
    admissionsNote: `${note} ĐH FPT xét tuyển theo chuẩn xếp hạng SchoolRank và công thức kết hợp ĐKH nên không công bố điểm chuẩn số hóa theo kiểu truyền thống.`,
    duration: buildDuration({
      id,
      universityId: 'FPT-HCM',
      years: 4,
      source: SOURCES['FPT-HCM'].url,
      note: 'Chương trình cử nhân chuẩn tại ĐH FPT (4 năm, gồm 9 học kỳ chuyên ngành và kỳ thực tập doanh nghiệp OJT, ~130–150 tín chỉ; chưa tính tiếng Anh dự bị nếu có).',
      code,
    }),
    admissionCriteria: buildCriteria({
      id,
      universityId: 'FPT-HCM',
      code,
      source: SOURCES['FPT-HCM'].announcement,
      combinationSource: SOURCES['FPT-HCM'].url,
      summary: 'Xét kết hợp điểm thi THPT + học bạ lớp 12 và đánh giá xếp hạng năng lực SchoolRank cho phân hiệu tại TP.HCM (mã trường FPT).',
      formula: 'ĐXT = ĐKH (điểm kết hợp tổ hợp THPT và trung bình lớp 12) + ĐKK (khuyến khích) + ĐƯT; kết hợp điều kiện xếp hạng SchoolRank.',
      requirements: [
        isTech
          ? 'Tổ hợp xét tuyển khối CNTT/Kỹ thuật sử dụng nhóm Axx (Toán + 2 môn bất kỳ) theo quy định năm 2026 của ĐH FPT.'
          : 'Tổ hợp xét tuyển linh hoạt: nhóm Axx (Toán + 2 môn bất kỳ) hoặc nhóm Cxx (Ngữ văn + 2 môn bất kỳ) cho các ngành ngoài CNTT/KHMT.',
        'Hệ thống SchoolRank sử dụng học bạ THPT để đánh giá thứ hạng năng lực thí sinh cho điều kiện đầu vào và học bổng.',
        `${note} Cần chọn đúng phân hiệu TP.HCM khi đăng ký nguyện vọng với mã trường FPT.`,
      ],
      needs: [
        'Điểm học bạ lớp 12 để tra cứu xếp hạng SchoolRank và tính thành phần ĐKH theo đề án FPT',
      ],
      combinations: combos,
    }),
  });
});

export const techExpansionMajors = [
  ...hcmuteMajors,
  ...uthMajors,
  ...utc2Majors,
  ...vaaMajors,
  ...fptMajors,
];
