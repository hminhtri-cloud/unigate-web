// Expansion of missing verified 2026 regular undergraduate majors for 5 flagship
// Economics & Law universities in Ho Chi Minh City:
// UEH (25), FTU2 (6), HUB (15), UFM (10), ULAW (6) — total 62 new majors.
// Every record is sourced from official 2026 university portals and verified announcements.

import { fields, combinations as knownCombinations } from '../shared/domain.mjs';

export const EXPANSION_CHECKED_AT = '2026-12-27';

const SCHOOL_CONFIG = {
  UEH: {
    program: 'Chương trình cử nhân chính quy tại TP.HCM (KSA)',
    source: {
      url: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
      title: 'UEH — Chương trình cử nhân chính quy tại TP.HCM',
      kind: 'official',
      checkedAt: EXPANSION_CHECKED_AT,
    },
    scoreSource: 'https://tuyensinh.ueh.edu.vn/bai-viet/ueh-cong-bo-ket-qua-xet-tuyen-khoa-52-dai-hoc-chinh-quy-nam-2026-gia-tang-co-hoi-hoc-tap-quoc-te/',
    combinationSource: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
    tuition: {
      value: 33_000_000,
      maxValue: 60_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://ueh.edu.vn/',
      note: 'Khung học phí tham khảo công bố của trường (33 – 60 triệu/năm (chuẩn & tiếng Anh)); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    duration: {
      years: 3.5,
      source: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
      note: 'Chương trình cử nhân chính quy chuẩn tại UEH (3,5 năm / 7 học kỳ chính, ~120 tín chỉ).',
    },
    criteria: {
      summary: 'Phương thức xét tuyển tích hợp (95% chỉ tiêu) thang 100 tại cơ sở TP.HCM (KSA): 60% điểm thi + 40% GPA THPT có trọng số.',
      formula: 'ĐXT /100 = 60% × Điểm thi (max THPT quy đổi / ĐGNL ĐHQG-HCM) + 40% × [(ĐTB10×1 + ĐTB11×2 + ĐTB12×3)/6 quy đổi] + Điểm cộng (≤10%) + Ưu tiên.',
      requirements: [
        'Ngưỡng nhận hồ sơ tại cơ sở TP.HCM (KSA) là 65/100 điểm (chưa tính điểm cộng và ưu tiên; cơ sở UEH Mekong KSV là 60/100).',
        'Thành phần điểm thi cho phép chọn phương án có lợi nhất giữa thi tốt nghiệp THPT (Toán hệ số 2 ở đa số ngành) và ĐGNL ĐHQG-HCM.',
        'Điểm cộng tối đa 10% dành cho IELTS ≥ 6.0, TOEFL iBT ≥ 73, TOEIC 4 kỹ năng ≥ 785, giải HSG cấp tỉnh hoặc học sinh trường chuyên.',
      ],
      needs: [
        'Điểm trung bình cả năm lớp 10, 11, 12 để tính 40% GPA có trọng số',
        'Chứng chỉ tiếng Anh quốc tế / HSG (nếu xét điểm cộng tối đa 10%)',
      ],
    },
  },
  FTU2: {
    program: 'Chương trình đại học chính quy tại Phân hiệu TP.HCM (NTS)',
    source: {
      url: 'https://hcmc.ftu.edu.vn/',
      title: 'Phân hiệu Trường Đại học Ngoại thương tại TP.HCM — Tuyển sinh chính quy 2026',
      kind: 'official',
      checkedAt: EXPANSION_CHECKED_AT,
    },
    scoreSource: 'https://hcmc.ftu.edu.vn/',
    combinationSource: 'https://hcmc.ftu.edu.vn/',
    tuition: {
      value: 25_000_000,
      maxValue: 45_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: 'https://hcmc.ftu.edu.vn/',
      note: 'Khung học phí tham khảo công bố của trường (25 – 45 triệu/năm (chuẩn & CLC)); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    duration: {
      years: 4,
      source: 'https://hcmc.ftu.edu.vn/',
      note: 'Chương trình cử nhân đại học chính quy chuẩn tại Phân hiệu ĐH Ngoại thương TP.HCM (4 năm, ~130–140 tín chỉ).',
    },
    criteria: {
      summary: 'Xét tuyển theo điểm thi tốt nghiệp THPT, xét tuyển kết hợp chứng chỉ ngoại ngữ quốc tế (IELTS ≥ 6.5) và kết quả ĐGNL tại Phân hiệu TP.HCM (mã trường NTS).',
      formula: 'ĐXT THPT /30 = Tổng điểm 3 môn tổ hợp gốc A00 + Điểm ưu tiên (các tổ hợp A01, D01, D06, D07 áp dụng mức chênh lệch giảm 1,0 điểm so với A00).',
      requirements: [
        'Mức điểm chuẩn công bố trên thang 30 áp dụng cho tổ hợp gốc A00; các tổ hợp khác (A01, D01, D06, D07) thấp hơn 1,0 điểm theo quy định năm 2026 của FTU2.',
        'Xét tuyển kết hợp cho phép quy đổi chứng chỉ ngoại ngữ quốc tế (như IELTS ≥ 6.5) thay thế điểm môn Ngoại ngữ theo bảng quy đổi của trường.',
        'Thí sinh cần đáp ứng ngưỡng đảm bảo chất lượng đầu vào theo quy chế tuyển sinh đại học chính quy của ĐH Ngoại thương.',
      ],
      needs: [
        'Điểm thi tốt nghiệp THPT theo tổ hợp A00 hoặc A01/D01/D06/D07',
        'Chứng chỉ ngoại ngữ quốc tế (IELTS/TOEFL) hoặc kết quả ĐGNL nếu đăng ký diện xét tuyển kết hợp',
      ],
    },
  },
  HUB: {
    program: 'Chương trình đại học chính quy tại TP.HCM (NHS)',
    source: {
      url: 'https://tuyensinh.hub.edu.vn/',
      title: 'Trường Đại học Ngân hàng TP.HCM — Cổng tuyển sinh đại học chính quy',
      kind: 'official',
      checkedAt: EXPANSION_CHECKED_AT,
    },
    scoreSource: 'https://tuyensinh.hub.edu.vn/tin-tuyen-sinh/thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-nam-2026',
    combinationSource: 'https://tuyensinh.hub.edu.vn/tin-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026-truong-dai-hoc-ngan-hang-tp-hcm-ma-truong-nhs',
    tuition: {
      value: 12_765_500,
      period: 'học kỳ',
      year: '2026–2027 · chương trình chính quy Chuẩn',
      source: 'https://tuyensinh.hub.edu.vn/tin-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026-truong-dai-hoc-ngan-hang-tp-hcm-ma-truong-nhs',
      checkedAt: EXPANSION_CHECKED_AT,
      note: 'Mức dự kiến/học kỳ của chương trình Chuẩn theo thông tin tuyển sinh 2026; các chương trình Tiếng Anh bán phần, Đặc biệt hoặc Elite có mức thu riêng.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.hub.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại ĐH Ngân hàng TP.HCM (4 năm).',
    },
    criteria: {
      summary: 'Kết hợp THPT, V-SAT và Tổng hợp (Học bạ + thành tích/chứng chỉ) quy đổi bách phân vị về chung một thang 30.',
      formula: 'ĐXT /30 = Điểm quy đổi bách phân vị (THPT / Tổng hợp học bạ + IELTS/HSG / V-SAT 3 môn thi nhiều đợt lấy cao nhất) + Điểm ưu tiên.',
      requirements: [
        'Phương thức V-SAT cho phép thi nhiều đợt (tháng 3–5/2026) và chọn kết quả cao nhất của 3 môn theo tổ hợp xét tuyển.',
        'Phương thức tổng hợp yêu cầu kết quả học tập cả năm lớp 10, 11, 12 đạt từ Khá trở lên và quy đổi IELTS/HSG/trường chuyên.',
        'Ngưỡng nhận hồ sơ tương đương từ 15,0/30 trở lên; các chương trình Đặc biệt/Elite có yêu cầu tiếng Anh (IELTS ≥ 5.5) riêng.',
      ],
      needs: [
        'Điểm học bạ lớp 10–12, kết quả V-SAT (nếu có) và chứng chỉ IELTS/HSG để tính thành phần tổng hợp',
      ],
    },
  },
  UFM: {
    program: 'Chương trình đại học chính quy tại TP.HCM (DMS)',
    source: {
      url: 'https://tuyensinh.ufm.edu.vn/',
      title: 'ĐH Tài chính – Marketing — Cổng tuyển sinh và ngành đào tạo 2026',
      kind: 'official',
      checkedAt: EXPANSION_CHECKED_AT,
    },
    scoreSource: 'https://tuyensinh.ufm.edu.vn/',
    combinationSource: 'https://tuyensinh.ufm.edu.vn/',
    tuition: {
      value: 30_000_000,
      period: 'năm học',
      year: 'Khóa tuyển 2026',
      source: 'https://login.ufm.edu.vn/Resources/Docs/SubDomain/tuyensinh/2026/THONGTINTS2026-FINAL_compressed.pdf',
      note: 'Mức học phí chương trình Chuẩn theo thông tin tuyển sinh chính thức 2026; các chương trình Tích hợp/Đặc thù/Tiếng Anh toàn phần có mức thu riêng.',
    },
    duration: {
      years: 4,
      source: 'https://tuyensinh.ufm.edu.vn/',
      note: 'Chương trình đại học chính quy chuẩn tại ĐH Tài chính – Marketing (4 năm).',
    },
    criteria: {
      summary: 'Xét tuyển 05 phương thức độc lập (THPT, Học bạ, ĐGNL ĐHQG-HCM, V-SAT, Xét thẳng) quy đổi tương đương về thang 30; bắt buộc có môn Toán trong tổ hợp.',
      formula: 'ĐXT /30 = Điểm quy đổi tương đương phương thức (THPT / ĐGNL / Học bạ / V-SAT) + Điểm cộng + Điểm ưu tiên (chương trình tiếng Anh nhân hệ số 2 Toán).',
      requirements: [
        'Mọi tổ hợp xét tuyển tại UFM bắt buộc có môn Toán; chương trình Tiếng Anh toàn phần/định hướng quốc tế nhân hệ số 2 môn Toán rồi quy về thang 30.',
        'Ngưỡng nhận hồ sơ chung từ 16,0/30 điểm cho tất cả các phương thức (trừ ngành Luật kinh tế áp dụng ngưỡng riêng của khối Pháp luật).',
        'Tách biệt mã/ngưỡng điểm chuẩn giữa Chương trình Chuẩn, Chương trình Đặc thù và Chương trình Tích hợp.',
      ],
      needs: [
        'Điểm môn Toán và 2 môn tổ hợp theo phương thức THPT/Học bạ/ĐGNL/V-SAT; xác định rõ hệ Chuẩn, Đặc thù hay Tích hợp',
      ],
    },
  },
  ULAW: {
    program: 'Chương trình đại học chính quy tại cơ sở chính TP.HCM (LPS)',
    source: {
      url: 'https://hcmulaw.edu.vn/vi/chuong-trinh-dao-tao-534/cac-chuong-trinh-dao-tao-he-cu-nhan',
      title: 'ĐH Luật TP.HCM — Chương trình cử nhân chính quy 2026',
      kind: 'official',
      checkedAt: EXPANSION_CHECKED_AT,
    },
    scoreSource: 'https://tuyensinh.hcmulaw.edu.vn/thong-tin-tuyen-sinh-dai-hoc/cong-bo-diem-xet-trung-tuyen-trinh-do-dai-hoc-hinh-thuc-dao-tao-chinh-quy-nam-2026-776.html',
    combinationSource: 'https://tuyensinh.hcmulaw.edu.vn/thong-tin-tuyen-sinh-dai-hoc',
    tuition: {
      value: 1_200_000,
      period: 'tín chỉ',
      year: '2026–2027 · Khóa 51 tại cơ sở chính',
      source: 'https://tuyensinh.hcmulaw.edu.vn/thong-tin-tuyen-sinh-dai-hoc/hoc-phi-cac-chuong-trinh-dao-tao-trinh-do-dai-hoc-hinh-thuc-dao-tao-chinh-quy-khoa-51-nam-hoc-2026-2027-779.html',
      checkedAt: EXPANSION_CHECKED_AT,
      note: 'Đơn giá tham chiếu chương trình chuẩn giảng dạy bằng tiếng Việt tại cơ sở chính TP.HCM; thực thu phụ thuộc số tín chỉ đăng ký.',
    },
    duration: {
      years: 3.5,
      source: 'https://hcmulaw.edu.vn/vi/chuong-trinh-dao-tao-534/cac-chuong-trinh-dao-tao-he-cu-nhan',
      note: 'Mô hình 3 học kỳ/năm từ 2025–2026 tại ĐH Luật TP.HCM rút ngắn thời gian đào tạo chuẩn xuống 3,5 năm.',
    },
    criteria: {
      summary: 'Áp dụng 05 phương thức (THPT, Học bạ kết hợp IELTS/SAT, Học bạ trường ưu tiên ĐHQG, V-SAT, Xét thẳng) quy đổi tương đương thang 30.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn quy đổi (hoặc V-SAT/Học bạ + quy đổi IELTS ≥ 5.5 / SAT) + Điểm cộng + Điểm ưu tiên.',
      requirements: [
        'Phương thức xét tuyển kết hợp chấp nhận IELTS ≥ 5.5 (hoặc SAT) kết hợp điểm học bạ THPT theo bảng quy đổi của ULAW.',
        'Các phương thức học bạ diện ưu tiên xét tuyển áp dụng cho học sinh thuộc danh sách trường THPT của ĐHQG-HCM.',
        'Trong các tổ hợp xét tuyển, thí sinh phải sử dụng môn Toán hoặc Ngữ văn làm môn nền tảng theo quy định tuyển sinh 2026 của trường.',
      ],
      needs: [
        'Chứng chỉ IELTS/SAT hoặc kết quả V-SAT 2026 (nếu xét tuyển kết hợp)',
        'Kiểm tra trọng số và điều kiện môn Toán/Ngữ văn theo từng tổ hợp xét tuyển của ULAW',
      ],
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
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn (từ ≥ 18,0 đến ≥ 20,0/30 tùy phương thức/trường) và điểm môn Toán/Ngữ văn đạt từ 6,0/10 (hoặc ≥ 60% thang tối đa) trở lên.',
    );
  }
  if (extraNote) {
    requirements.push(extraNote);
  }

  const admissionScores = scores.map((s) => ({
    year: 2026,
    scoreType: 'cutoff',
    round: 'Đợt 1',
    checkedAt: EXPANSION_CHECKED_AT,
    method: s.method,
    value: s.value,
    scale: s.scale,
    source: cfg.scoreSource,
    combinations: s.combinations ?? [],
    ...(s.methodLabel ? { methodLabel: s.methodLabel } : {}),
    ...(s.combinationScope ? { combinationScope: s.combinationScope } : {}),
    ...(s.combinationExpression ? { combinationExpression: s.combinationExpression } : {}),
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
    tuition: { ...cfg.tuition },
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
      checkedAt: EXPANSION_CHECKED_AT,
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
      checkedAt: EXPANSION_CHECKED_AT,
      summary: cfg.criteria.summary,
      formula: cfg.criteria.formula,
      requirements,
      needs: [...cfg.criteria.needs],
      combinations: [...combinations],
    },
  };
}

const UEH_NOTE = 'Phương thức xét tuyển tích hợp KSA tại TP.HCM năm 2026 (thang 100).';
const UEH_COMBO_BIZ = ['A00', 'A01', 'D01', 'D07', 'D09'];
const UEH_COMBO_IT = ['A00', 'A01', 'D01', 'D07', 'X26'];
const UEH_COMBO_LAW = ['A00', 'A01', 'D01', 'D09', 'X25'];

const uehSpecs = [
  ['UEH-EXP-001', '7510605', 'Logistics và Quản lý chuỗi cung ứng', 'business', UEH_COMBO_BIZ, 97.0],
  ['UEH-EXP-002', '7340206', 'Tài chính quốc tế', 'business', UEH_COMBO_BIZ, 92.5],
  ['UEH-EXP-003', '7340302', 'Kiểm toán', 'business', UEH_COMBO_BIZ, 91.1],
  ['UEH-EXP-004', '7320106', 'Truyền thông số và thiết kế đa phương tiện', 'media', ['A00', 'A01', 'D01', 'D07'], 90.2],
  ['UEH-EXP-005', '7340121', 'Kinh doanh thương mại', 'business', UEH_COMBO_BIZ, 88.5],
  ['UEH-EXP-006', '7460108', 'Khoa học dữ liệu', 'it', UEH_COMBO_IT, 88.1],
  ['UEH-EXP-007', '7340405', 'Hệ thống thông tin quản lý', 'it', UEH_COMBO_BIZ, 86.8],
  ['UEH-EXP-008', '7310101', 'Kinh tế', 'business', UEH_COMBO_BIZ, 85.2],
  ['UEH-EXP-009', '7220201', 'Tiếng Anh thương mại', 'language', ['D01', 'D09', 'D14'], 83.4],
  ['UEH-EXP-010', '7340404', 'Quản trị nhân lực', 'business', UEH_COMBO_BIZ, 83.3],
  ['UEH-EXP-011', '7310107', 'Thống kê kinh doanh', 'science', UEH_COMBO_BIZ, 83.0],
  ['UEH-EXP-012', '7380107', 'Luật kinh tế', 'law', UEH_COMBO_LAW, 82.5],
  ['UEH-EXP-013', '7380101', 'Luật kinh doanh quốc tế', 'law', UEH_COMBO_LAW, 82.5, 'Mã tuyển sinh chi tiết UEH: 7380101_1 (thuộc nhóm ngành Luật).'],
  ['UEH-EXP-014', '7310108', 'Toán tài chính', 'science', UEH_COMBO_BIZ, 82.2, 'Mã tuyển sinh chi tiết UEH: 731010801 (thuộc ngành Toán kinh tế).'],
  ['UEH-EXP-015', '7310104', 'Kinh tế đầu tư', 'business', UEH_COMBO_BIZ, 80.5],
  ['UEH-EXP-016', '7380109', 'Luật thương mại quốc tế', 'law', UEH_COMBO_LAW, 80.0],
  ['UEH-EXP-017', '7810201', 'Quản trị khách sạn', 'tourism', UEH_COMBO_BIZ, 78.5],
  ['UEH-EXP-018', '7480103', 'Kỹ thuật phần mềm', 'it', UEH_COMBO_IT, 76.6],
  ['UEH-EXP-019', '7340403', 'Quản lý công', 'business', UEH_COMBO_BIZ, 76.0],
  ['UEH-EXP-020', '7380101', 'Luật', 'law', UEH_COMBO_LAW, 76.0, 'Mã tuyển sinh chi tiết UEH: 7380101_2.'],
  ['UEH-EXP-021', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', UEH_COMBO_BIZ, 75.3],
  ['UEH-EXP-022', '7340204', 'Bảo hiểm', 'business', UEH_COMBO_BIZ, 75.3],
  ['UEH-EXP-023', '7480107', 'Robot và Trí tuệ nhân tạo', 'engineering', UEH_COMBO_IT, 75.0, 'Chương trình hệ kỹ sư tại UEH (mã chi tiết 7480107_1).', 4, 'Chương trình Kỹ sư Robot và Trí tuệ nhân tạo tại UEH (4 năm).'],
  ['UEH-EXP-024', '7340116', 'Bất động sản', 'business', UEH_COMBO_BIZ, 72.5],
  ['UEH-EXP-025', '7340101', 'Quản trị bệnh viện', 'business', ['A00', 'A01', 'D01', 'D07'], 71.9, 'Chuyên ngành thuộc nhóm Quản trị kinh doanh tại UEH (mã chi tiết 7340101_3).'],
].map(([id, code, name, field, combinations, value, extraNote, durationYears, durationNote]) =>
  buildMajor({
    id,
    universityId: 'UEH',
    code,
    name,
    field,
    combinations,
    extraNote,
    durationYears,
    durationNote,
    scores: [{ method: 'composite', value, scale: 100, note: UEH_NOTE }],
  }),
);

const ftu2Specs = [
  ['FTU2-EXP-001', '7310106', 'Kinh tế đối ngoại', 'business', ['A00', 'A01', 'D01', 'D06', 'D07'], 27.9, 'NTSKT01', 'Chương trình Tiêu chuẩn / Chất lượng cao Kinh tế đối ngoại (NTSKT01).'],
  ['FTU2-EXP-002', '7510605', 'Logistics toàn cầu và đổi mới chuỗi cung ứng', 'business', ['A00', 'A01', 'D01', 'D07'], 28.5, 'NTSKT02', 'Chương trình ĐH định hướng nghề nghiệp quốc tế Logistics toàn cầu và đổi mới chuỗi cung ứng (NTSKT02).'],
  ['FTU2-EXP-003', '7340115', 'Truyền thông Marketing tích hợp', 'business', ['A00', 'A01', 'D01', 'D07'], 27.65, 'NTSMT04', 'Chương trình ĐH định hướng nghề nghiệp quốc tế Truyền thông Marketing tích hợp (NTSMT04).'],
  ['FTU2-EXP-004', '7340201', 'Tài chính – Ngân hàng', 'business', ['A00', 'A01', 'D01', 'D07'], 27.45, 'NTSTC05', 'Chương trình Tiêu chuẩn / Chất lượng cao Tài chính – Ngân hàng (NTSTC05).'],
  ['FTU2-EXP-005', '7340301', 'Kế toán – Kiểm toán', 'business', ['A00', 'A01', 'D01', 'D07'], 26.85, 'NTSKE06', 'Chương trình Tiêu chuẩn Kế toán – Kiểm toán (NTSKE06).'],
  ['FTU2-EXP-006', '7340101', 'Quản trị kinh doanh', 'business', ['A00', 'A01', 'D01', 'D07'], 26.8, 'NTSQT03', 'Chương trình Tiêu chuẩn / Chất lượng cao Quản trị kinh doanh (NTSQT03).'],
].map(([id, code, name, field, combinations, a00Value, admCode, programLabel]) => {
  const otherCombos = combinations.filter((c) => c !== 'A00');
  const otherValue = Math.round((a00Value - 1) * 100) / 100;
  return buildMajor({
    id,
    universityId: 'FTU2',
    code,
    name,
    field,
    combinations,
    program: programLabel,
    extraNote: `Mã xét tuyển tại Phân hiệu ĐH Ngoại thương TP.HCM (NTS): ${admCode}.`,
    scores: [
      {
        method: 'thpt',
        value: a00Value,
        scale: 30,
        combinations: ['A00'],
        combinationScope: 'specific',
        methodLabel: 'THPT · Tổ hợp gốc A00',
        note: `Điểm chuẩn trúng tuyển THPT 2026 mã ${admCode} áp dụng tổ hợp gốc A00.`,
      },
      {
        method: 'thpt',
        value: otherValue,
        scale: 30,
        combinations: otherCombos,
        combinationScope: 'specific',
        methodLabel: `THPT · Tổ hợp ${otherCombos.join(', ')}`,
        note: `Điểm chuẩn trúng tuyển THPT 2026 mã ${admCode} áp dụng cho ${otherCombos.join(', ')} (chênh lệch giảm 1,0 điểm so với A00).`,
      },
    ],
  });
});

const HUB_COMBO_STD = ['A00', 'A01', 'C01', 'C02', 'D01', 'D07', 'X02', 'X26'];
const HUB_COMBO_LANG = ['A01', 'D01', 'D07', 'D09', 'D10'];
const HUB_NOTE = 'Mốc trúng tuyển 2026 chương trình chuẩn dùng chung cho các tổ hợp, đã quy về thang 30 và gồm ưu tiên.';

const hubSpecs = [
  ['HUB-EXP-001', '7340120', 'Kinh doanh quốc tế', 'business', HUB_COMBO_STD, 24.53],
  ['HUB-EXP-002', '7340302', 'Kiểm toán', 'business', HUB_COMBO_STD, 24.48],
  ['HUB-EXP-003', '7340122', 'Thương mại điện tử', 'business', HUB_COMBO_STD, 23.96],
  ['HUB-EXP-004', '7510605', 'Logistics và Quản lý chuỗi cung ứng', 'business', HUB_COMBO_STD, 23.56],
  ['HUB-EXP-005', '7340115', 'Marketing', 'business', HUB_COMBO_STD, 23.47],
  ['HUB-EXP-006', '7340405', 'Hệ thống thông tin quản lý', 'it', HUB_COMBO_STD, 23.2],
  ['HUB-EXP-007', '7310106', 'Kinh tế quốc tế', 'business', HUB_COMBO_STD, 22.99],
  ['HUB-EXP-008', '7340205', 'Công nghệ tài chính', 'business', HUB_COMBO_STD, 22.82],
  ['HUB-EXP-009', '7380107', 'Luật kinh tế', 'law', HUB_COMBO_STD, 21.9],
  ['HUB-EXP-010', '7220201', 'Ngôn ngữ Anh', 'language', HUB_COMBO_LANG, 21.83],
  ['HUB-EXP-011', '7460108', 'Khoa học dữ liệu', 'it', HUB_COMBO_STD, 21.8],
  ['HUB-EXP-012', '7480107', 'Trí tuệ nhân tạo', 'it', HUB_COMBO_STD, 20.1],
  ['HUB-EXP-013', '7380101', 'Luật', 'law', HUB_COMBO_STD, 20.0, 'Ngành Luật có mức trúng tuyển 20,00 điểm ở phương thức chính và 18,44 điểm ở phương thức bổ sung/quy đổi khác.'],
  ['HUB-EXP-014', '7480201', 'Công nghệ thông tin', 'it', HUB_COMBO_STD, 19.3],
  ['HUB-EXP-015', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['A01', 'D01', 'D04', 'D07', 'D09', 'D10'], 19.0],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'HUB',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [{ method: 'thpt-equivalent', value, scale: 30, note: HUB_NOTE }],
  }),
);

const UFM_COMBO_STD = ['A00', 'A01', 'C01', 'C04', 'D01', 'D07'];

const ufmSpecs = [
  ['UFM-EXP-001', '7340405', 'Hệ thống thông tin quản lý', 'it', UFM_COMBO_STD, 25.41, 'THPT · Chương trình chuẩn'],
  ['UFM-EXP-002', '7460108', 'Khoa học dữ liệu', 'it', ['A00', 'A01', 'C01', 'D01', 'D07'], 23.23, 'THPT · Chương trình chuẩn'],
  ['UFM-EXP-003', '7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'], 22.75, 'THPT · Chương trình tích hợp'],
  ['UFM-EXP-004', '7810201', 'Quản trị khách sạn', 'tourism', ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'], 22.25, 'THPT · Chương trình tích hợp'],
  ['UFM-EXP-005', '7310101', 'Kinh tế', 'business', UFM_COMBO_STD, 21.25, 'THPT · Chương trình chuẩn'],
  ['UFM-EXP-006', '7310110', 'Quản lý kinh tế', 'business', UFM_COMBO_STD, 21.0, 'THPT · Chương trình chuẩn'],
  ['UFM-EXP-007', '7340302', 'Kiểm toán', 'business', ['A00', 'A01', 'D01', 'D07'], 20.85, 'THPT · Chương trình tích hợp'],
  ['UFM-EXP-008', '7810202', 'Quản trị nhà hàng và dịch vụ ăn uống', 'tourism', ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'], 20.35, 'THPT · Chương trình đặc thù'],
  ['UFM-EXP-009', '7310102', 'Kinh tế chính trị', 'business', ['A00', 'A01', 'C01', 'C03', 'C04', 'D01'], 18.6, 'THPT · Chương trình chuẩn'],
  ['UFM-EXP-010', '7480107', 'Trí tuệ nhân tạo', 'it', ['A00', 'A01', 'C01', 'D01', 'D07'], 16.5, 'THPT · Chương trình chuẩn'],
].map(([id, code, name, field, combinations, value, methodLabel]) =>
  buildMajor({
    id,
    universityId: 'UFM',
    code,
    name,
    field,
    combinations,
    scores: [
      {
        method: 'thpt',
        value,
        scale: 30,
        methodLabel,
        note: `Điểm chuẩn trúng tuyển THPT 2026 của UFM (${methodLabel.replace('THPT · ', '')}).`,
      },
    ],
  }),
);

const ULAW_COMBO_BIZ = ['A00', 'A01', 'D01', 'D07', 'X25', 'X26'];
const ULAW_NOTE = 'Điểm xét trúng tuyển năm 2026 khu vực 3 (thang 30, không nhân hệ số), áp dụng THPT PT5 và điểm sau quy đổi PT2/3/4.';

const ulawSpecs = [
  ['ULAW-EXP-001', '7220204', 'Ngôn ngữ Trung Quốc', 'language', ['D01', 'D04', 'D09', 'D10', 'D14', 'D15', 'X78'], 20.3, 'Định hướng tiếng Trung pháp lý và tiếng Trung thương mại (bắt đầu tuyển sinh năm 2026).'],
  ['ULAW-EXP-002', '7340120', 'Kinh doanh quốc tế', 'business', ULAW_COMBO_BIZ, 19.75],
  ['ULAW-EXP-003', '7340122', 'Thương mại điện tử', 'business', ULAW_COMBO_BIZ, 18.5],
  ['ULAW-EXP-004', '7340201', 'Tài chính – Ngân hàng', 'business', ULAW_COMBO_BIZ, 18.25],
  ['ULAW-EXP-005', '7310109', 'Kinh tế số', 'business', ULAW_COMBO_BIZ, 16.25, 'Chuyên ngành Kinh tế bền vững và phân tích dữ liệu kinh tế (mở mới năm 2026).'],
  ['ULAW-EXP-006', '7340205', 'Công nghệ tài chính', 'business', ULAW_COMBO_BIZ, 16.0, 'Chuyên ngành Tài chính và Pháp lý số (mở mới năm 2026).'],
].map(([id, code, name, field, combinations, value, extraNote]) =>
  buildMajor({
    id,
    universityId: 'ULAW',
    code,
    name,
    field,
    combinations,
    extraNote,
    scores: [{ method: 'thpt-equivalent', value, scale: 30, note: ULAW_NOTE }],
  }),
);

export const econLawExpansionMajors = [
  ...uehSpecs,
  ...ftu2Specs,
  ...hubSpecs,
  ...ufmSpecs,
  ...ulawSpecs,
];
