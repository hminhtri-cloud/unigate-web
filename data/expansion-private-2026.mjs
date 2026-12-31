import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-27';

const SOURCES = {
  HUTECH: {
    program: 'https://www.hutech.edu.vn/tuyensinh/tin-tuyen-sinh/14630721-hutech-cong-bo-phuong-an-tuyen-sinh-dai-hoc-chinh-quy-du-kien-nam-2026',
    title: 'HUTECH — Thông tin tuyển sinh đại học 2026',
    scores: 'https://www.hutech.edu.vn/',
    tuition: 'https://www.hutech.edu.vn/tuyensinh/tin-tuyen-sinh/14630823-hutech-cong-bo-chinh-sach-hoc-bong-tuyen-sinh-khoa-2026',
  },
  HCMCONS: {
    program: 'https://hcmcons.vn/',
    title: 'Nhạc viện Thành phố Hồ Chí Minh — thông tin đào tạo và tuyển sinh 2026',
    tuition: 'https://gf.edu.vn/',
  },
  VLUTE: {
    program: 'https://vlute.edu.vn/danh-muc/dai-hoc-chinh-quy',
    title: 'Trường Đại học Công nghệ Kỹ thuật Vĩnh Long — ngành/chương trình đào tạo',
    scores: 'https://tuyensinh.vlute.edu.vn/',
    tuition: 'https://vietjack.com/',
  },
  STU: {
    program: 'https://stu.edu.vn/',
    title: 'Trường Đại học Công nghệ Sài Gòn — thông tin đào tạo và tuyển sinh',
    scores: 'https://stu.edu.vn/truong-dh-cong-nghe-sai-gon-cong-bo-diem-chuan-nam-2026-cao-nhat-24-diem.html',
    tuition: 'https://stu.edu.vn/',
  },
};

function makeScore(method, value, scale, source, note, extra = {}) {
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
    combinations: [],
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

function buildHutechMajor(index, spec) {
  const [code, name, field, years, tuitionValue, tuitionNote, thpt, hb, vsat, dgnl, combos, extraReqs = []] = spec;
  const fieldData = fields[field];
  if (!fieldData) throw new Error(`Invalid field ${field} for HUTECH ${name}`);
  const id = `HUTECH-EXP-${String(index + 1).padStart(3, '0')}`;
  const src = SOURCES.HUTECH;

  const requirements = [
    'Các ngành chung nhận hồ sơ từ 15,0/30 (THPT); xét học bạ 6 học kỳ theo tổ hợp 3 môn từ 18,0/30 trở lên.',
    'Khối Sức khỏe (Dược ≥ học lực lớp 12 Giỏi/Tốt hoặc ĐXTN ≥ 8,0–8,5; Điều dưỡng/Xét nghiệm ≥ Khá hoặc ≥ 6,5) và Luật/Luật kinh tế tuân thủ ngưỡng Bộ GD&ĐT.',
    'Ngành có môn Năng khiếu Vẽ (Kiến trúc, Thiết kế đồ họa) kết hợp điểm thi Vẽ mỹ thuật tại HUTECH hoặc kết quả hợp lệ từ trường khác.',
    ...extraReqs,
  ];

  return {
    id,
    universityId: 'HUTECH',
    name,
    code,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: 'Xem chương trình tại nguồn',
    admissionYear: 2026,
    tuition: {
      value: tuitionValue,
      period: 'đợt',
      year: 'Khóa 2026',
      source: src.tuition,
      note: tuitionNote,
    },
    combinations: combos,
    combinationsSource: src.program,
    cutoff: null,
    admissionScores: [
      makeScore('thpt', thpt, 30, src.scores, 'Điểm chuẩn công bố năm 2026; kiểm tra thêm tổ hợp và điều kiện phụ tại cổng tuyển sinh của trường.'),
      makeScore('transcript', hb, 30, src.scores, 'Xét học bạ 6 học kỳ năm 2026 theo tổ hợp 3 môn.'),
      makeScore('vsat', vsat, 450, src.scores, 'Điểm chuẩn kỳ thi V-SAT 2026 (thang 450).'),
      makeScore('dgnl', dgnl, 1200, src.scores, 'Điểm chuẩn ĐGNL ĐHQG-HCM 2026 (thang 1200).'),
    ],
    source: { url: src.program, title: src.title, kind: 'official', checkedAt },
    verified: true,
    duration: makeDuration('HUTECH', id, code, years, src.program, `Chương trình đại học chính quy ngành ${name} tại HUTECH (${years.toLocaleString('vi-VN')} năm).`),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'HUTECH',
      programCode: code,
      source: src.program,
      combinationSource: src.scores,
      checkedAt,
      summary: 'Xét độc lập 04 phương thức chính năm 2026: THPT (/30), Học bạ 6 học kỳ (/30), V-SAT (/450) và ĐGNL ĐHQG-HCM (/1200).',
      formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB 6 học kỳ lớp 10–12) + Điểm ưu tiên; V-SAT xét thang 450; ĐGNL xét thang 1200.',
      requirements,
      needs: ['Điểm học bạ 6 học kỳ, điểm V-SAT hoặc ĐGNL ĐHQG-HCM 2026 nếu xét ngoài phương thức THPT'],
      combinations: combos,
    },
  };
}

function buildHcmconsMajor(index, spec) {
  const [code, name, extraNote, extraReq] = spec;
  const fieldData = fields.media;
  const id = `HCMCONS-EXP-${String(index + 1).padStart(3, '0')}`;
  const src = SOURCES.HCMCONS;

  return {
    id,
    universityId: 'HCMCONS',
    name,
    code,
    field: 'media',
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: 'Đại học chính quy · thi tuyển năng khiếu âm nhạc',
    admissionYear: 2026,
    tuition: {
      value: 15_200_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: src.tuition,
      note: extraNote || 'Khung học phí tham khảo công bố của trường (15,2 triệu/năm bậc ĐH chính quy); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    combinations: ['N00'],
    combinationsSource: src.program,
    cutoff: null,
    admissionScores: [],
    source: { url: src.program, title: src.title, kind: 'official', checkedAt },
    verified: true,
    admissionsNote: 'Nhạc viện TP.HCM xét tuyển kết hợp thi tuyển môn Năng khiếu (tổ hợp N00, không quy đổi điểm chuẩn THPT /30); không đồng nhất lớp năng khiếu ngắn hạn với bậc đại học.',
    duration: makeDuration('HCMCONS', id, code, 4, src.program, `Chương trình đại học chính quy ngành ${name} tại Nhạc viện TP.HCM (4 năm).`),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'HCMCONS',
      programCode: code,
      source: src.program,
      combinationSource: src.program,
      checkedAt,
      summary: 'Kết hợp xét tuyển môn Ngữ văn THPT và thi tuyển các môn Năng khiếu âm nhạc chuyên ngành theo tổ hợp N00 (không xét điểm THPT /30 đơn thuần).',
      formula: 'ĐXT = Năng khiếu 1 (Chuyên môn, hệ số 2) + Năng khiếu 2 (Kiến thức âm nhạc tổng hợp/Xướng âm, hệ số 1) kết hợp điều kiện ĐTB Ngữ văn 6 học kỳ ≥ 3,5.',
      requirements: [
        'Tốt nghiệp THPT (hoặc tương đương) và đạt điểm trung bình chung môn Ngữ văn 6 học kỳ cấp THPT từ 3,5 trở lên.',
        'Bắt buộc dự thi trực tiếp các môn Năng khiếu âm nhạc (Chuyên môn hệ số 2 và Kiến thức âm nhạc tổng hợp/Xướng âm hệ số 1) tại Nhạc viện TP.HCM.',
        'Đạt ngưỡng điểm tối thiểu từng môn thi năng khiếu theo Đề án tuyển sinh đại học chính quy năm 2026 của Nhạc viện.',
        ...(extraReq ? [extraReq] : []),
      ],
      needs: ['Học bạ THPT môn Ngữ văn (6 học kỳ) và kết quả dự thi trực tiếp kỳ thi Năng khiếu Nhạc viện TP.HCM 2026'],
      combinations: ['N00'],
    },
  };
}

function buildVluteMajor(index, spec) {
  const [code, name, field, years, thpt, hb, combos, options = {}] = spec;
  const fieldData = fields[field];
  if (!fieldData) throw new Error(`Invalid field ${field} for VLUTE ${name}`);
  const id = `VLUTE-EXP-${String(index + 1).padStart(3, '0')}`;
  const src = SOURCES.VLUTE;

  const scores = [
    makeScore('thpt', thpt, 30, src.scores, options.thptNote || 'Điểm chuẩn THPT đợt 1 năm 2026 (chương trình tiêu chuẩn).'),
  ];
  if (hb !== null) {
    scores.push(makeScore('transcript', hb, 30, src.scores, options.hbNote || 'Điểm chuẩn học bạ THPT đợt 1 năm 2026 (chương trình tiêu chuẩn).'));
  }

  return {
    id,
    universityId: 'VLUTE',
    name,
    code,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: 'Ngành đại học chính quy tại VLUTE · tuyển sinh năm 2026',
    admissionYear: 2026,
    tuition: options.tuition || {
      value: 20_000_000,
      maxValue: 24_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: src.tuition,
      note: 'Khung học phí tham khảo công bố của trường (20 – 24 triệu/năm (CT đại trà)); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    combinations: combos,
    combinationsSource: src.program,
    cutoff: null,
    admissionScores: scores,
    source: { url: src.program, title: src.title, kind: 'official', checkedAt },
    verified: true,
    duration: makeDuration('VLUTE', id, code, years, src.program, options.durationNote || `Chương trình đại học chính quy ngành ${name} tại ĐH Công nghệ Kỹ thuật Vĩnh Long (${years.toLocaleString('vi-VN')} năm).`),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'VLUTE',
      programCode: code,
      source: src.scores,
      combinationSource: src.scores,
      checkedAt,
      summary: 'Xét THPT và Học bạ THPT (hệ thống tự lọc tổ hợp điểm cao nhất); riêng Sư phạm Công nghệ xét điểm thi THPT theo ngưỡng Bộ GD&ĐT.',
      formula: 'ĐXT /30 = Tổng 3 môn tổ hợp cao nhất (THPT hoặc Học bạ THPT) + Điểm ưu tiên theo quy chế.',
      requirements: [
        'Điểm sàn thi THPT 2026: các ngành kỹ thuật – CNTT – kinh tế ≥ 15,0/30; riêng Sư phạm Công nghệ (23,85) và Luật (20,00) áp dụng ngưỡng Bộ GD&ĐT.',
        'Xét học bạ yêu cầu tổng 3 môn ≥ 18,0/30 (chưa ưu tiên); hệ thống trực tuyến tự động chọn tổ hợp có điểm cao nhất (không áp dụng học bạ cho ngành Sư phạm).',
        'Ngành Luật xét học bạ yêu cầu thêm học lực lớp 12 xếp loại Giỏi hoặc điểm xét tốt nghiệp ≥ 8,5.',
        ...(options.extraReq ? [options.extraReq] : []),
      ],
      needs: ['Điểm thi THPT hoặc học bạ THPT để hệ thống lọc tổ hợp tối ưu; kiểm tra điều kiện học lực nếu xét ngành Sư phạm/Luật'],
      combinations: combos,
    },
  };
}

function buildStuMajor(index, spec) {
  const [code, name, field, thpt, hb, dgnl, pt04, combos] = spec;
  const fieldData = fields[field];
  if (!fieldData) throw new Error(`Invalid field ${field} for STU ${name}`);
  const id = `STU-EXP-${String(index + 1).padStart(3, '0')}`;
  const src = SOURCES.STU;

  return {
    id,
    universityId: 'STU',
    name,
    code,
    field,
    holland: fieldData.holland,
    description: fieldData.description,
    careers: fieldData.careers,
    editorial: true,
    program: 'Ngành đại học chính quy tại STU · tuyển sinh năm 2026',
    admissionYear: 2026,
    tuition: {
      value: 34_000_000,
      maxValue: 42_000_000,
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: src.tuition,
      note: 'Khung học phí tham khảo công bố của trường (34 – 42 triệu/năm (tham khảo)); thực thu phụ thuộc tín chỉ và chương trình cụ thể.',
    },
    combinations: combos,
    combinationsSource: src.program,
    cutoff: null,
    admissionScores: [
      makeScore('thpt', thpt, 30, src.scores, 'Điểm chuẩn theo bảng công bố 2026, không phải điểm sàn.'),
      makeScore('transcript-average', hb, 30, src.scores, 'Điểm chuẩn theo bảng công bố 2026, không phải điểm sàn.', { methodLabel: 'Học bạ · PT01.01, trung bình 3 năm' }),
      makeScore('transcript', hb, 30, src.scores, 'Điểm chuẩn theo bảng công bố 2026, không phải điểm sàn.', { methodLabel: 'Học bạ · PT01.02, tổ hợp 3 môn' }),
      makeScore('dgnl', dgnl, 1200, src.scores, 'Điểm chuẩn theo bảng công bố 2026, không phải điểm sàn.'),
      makeScore('combined', pt04, null, src.scores, 'Chưa xác minh thang điểm tối đa và công thức PT04; không đưa vào xếp điểm THPT.', { methodLabel: 'Học bạ kết hợp thi THPT · PT04' }),
    ],
    source: { url: src.program, title: src.title, kind: 'official', checkedAt },
    verified: true,
    admissionsNote: 'Đối chiếu từ bảng điểm chuẩn 20 ngành đại học chính quy năm 2026 của Trường ĐH Công nghệ Sài Gòn (DSG).',
    duration: makeDuration('STU', id, code, 4, src.program, `Chương trình đại học chính quy ngành ${name} tại ĐH Công nghệ Sài Gòn (4 năm).`),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'STU',
      programCode: code,
      source: src.scores,
      combinationSource: src.program,
      checkedAt,
      summary: 'Áp dụng 04 phương thức chính năm 2026: Học bạ THPT (PT01), Điểm thi THPT (PT02), ĐGNL ĐHQG-HCM quy đổi /30 (PT03) và Xét tuyển kết hợp (PT04).',
      formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (PT01 3 năm hoặc PT02 THPT hoặc PT04 kết hợp học bạ + THPT; PT03 quy đổi ĐGNL /1200 sang /30) + Ưu tiên.',
      requirements: [
        'PT01 hỗ trợ 2 nhánh: xét điểm trung bình cả năm 3 năm học (lớp 10, 11, 12) hoặc điểm trung bình 3 năm của tổ hợp 3 môn.',
        'Nhóm Kỹ thuật – Công nghệ bắt buộc có môn Toán trong tổ hợp; nhóm Kinh tế, Luật kinh tế, Thiết kế công nghiệp dùng môn trục Toán hoặc Ngữ văn.',
        'Ngành Luật kinh tế (7380107) có mức điểm chuẩn riêng cao nhất trường (THPT 20,0; Học bạ 21,0; ĐGNL 720; PT04 24,0).',
      ],
      needs: ['Điểm học bạ 3 năm THPT hoặc kết quả ĐGNL ĐHQG-HCM 2026'],
      combinations: combos,
    },
  };
}

// 1. HUTECH — 21 missing real 2026 undergraduate majors
const hutechRows = [
  ['7720201', 'Dược học', 'health', 5, 18_000_000, 'Khối Dược học: 306 triệu đồng/17 đợt toàn khóa (18 triệu/đợt gốc, chưa trừ học bổng 30–35%).', 20, 20, 270, 720, ['A00', 'B00', 'B03', 'D07'], ['Thí sinh nộp hồ sơ khối Sức khỏe phải bảo đảm tiêu chuẩn sức khỏe thực hành lâm sàng theo quy định.']],
  ['7720301', 'Điều dưỡng', 'health', 3.5, 17_000_000, 'Khối Điều dưỡng: 238 triệu đồng/14 đợt toàn khóa (17 triệu/đợt gốc, chưa trừ học bổng 30–35%).', 18, 18, 250, 650, ['A00', 'B00', 'B03', 'D07'], ['Thí sinh nộp hồ sơ khối Sức khỏe phải bảo đảm tiêu chuẩn sức khỏe thực hành lâm sàng theo quy định.']],
  ['7720601', 'Kỹ thuật xét nghiệm y học', 'health', 3.5, 18_000_000, 'Khối Kỹ thuật xét nghiệm y học: 252 triệu đồng/14 đợt toàn khóa (18 triệu/đợt gốc, chưa trừ học bổng 30–35%).', 18, 18, 250, 650, ['A00', 'B00', 'B03', 'D07'], ['Thí sinh nộp hồ sơ khối Sức khỏe phải bảo đảm tiêu chuẩn sức khỏe thực hành lâm sàng theo quy định.']],
  ['7640101', 'Thú y', 'bio', 4.5, 17_000_000, 'Ngành Thú y (4,5 năm): 289 triệu đồng/17 đợt toàn khóa (17 triệu/đợt gốc, chưa trừ học bổng).', 15, 18, 225, 600, ['A00', 'A01', 'B00', 'D07']],
  ['7380101', 'Luật', 'law', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 20, 20, 270, 720, ['A00', 'A01', 'C00', 'D01']],
  ['7380107', 'Luật kinh tế', 'law', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 20, 20, 270, 720, ['A00', 'A01', 'C00', 'D01']],
  ['7510605', 'Logistics và Quản lý chuỗi cung ứng', 'business', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C01', 'D01']],
  ['7340201', 'Tài chính – Ngân hàng', 'business', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C00', 'D01']],
  ['7340114', 'Digital Marketing', 'business', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C00', 'D01']],
  ['7320104', 'Truyền thông đa phương tiện', 'media', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C00', 'D01']],
  ['7210403', 'Thiết kế đồ họa', 'media', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['V00', 'V02', 'H01', 'D01']],
  ['7580101', 'Kiến trúc', 'media', 4.5, 17_000_000, 'Ngành Kiến trúc (4,5 năm): 289 triệu đồng/17 đợt toàn khóa (17 triệu/đợt gốc, chưa trừ học bổng).', 15, 18, 225, 600, ['V00', 'V02', 'H01', 'V06']],
  ['7220201', 'Ngôn ngữ Anh', 'language', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A01', 'D01', 'D14', 'D15']],
  ['7220209', 'Ngôn ngữ Nhật', 'language', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A01', 'D01', 'D06', 'D14', 'D15']],
  ['7220210', 'Ngôn ngữ Hàn Quốc', 'language', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A01', 'D01', 'DD2', 'D14', 'D15']],
  ['7220204', 'Ngôn ngữ Trung Quốc', 'language', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A01', 'D01', 'D04', 'D14', 'D15']],
  ['7810201', 'Quản trị khách sạn', 'tourism', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C00', 'D01']],
  ['7810202', 'Quản trị nhà hàng và dịch vụ ăn uống', 'tourism', 3.5, 17_000_000, 'Nhóm 3: 238 triệu đồng/14 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C00', 'D01']],
  ['7510209', 'Robot và trí tuệ nhân tạo', 'engineering', 4, 16_500_000, 'Nhóm 4: 247,5 triệu đồng/15 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C01', 'D01']],
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 4, 16_500_000, 'Nhóm 4: 247,5 triệu đồng/15 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C01', 'D01']],
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', 4, 16_500_000, 'Nhóm 4: 247,5 triệu đồng/15 đợt toàn khóa. Trường thu khoảng 4 đợt/năm; đây là giá gốc theo đợt, chưa trừ học bổng.', 15, 18, 225, 600, ['A00', 'A01', 'C01', 'D01']],
];

// 2. HCMCONS — 7 missing official music conservatory majors
const hcmconsRows = [
  ['7210208', 'Piano'],
  ['7210207', 'Biểu diễn nhạc cụ phương Tây'],
  [
    '7210210',
    'Biểu diễn nhạc cụ truyền thống',
    'Khung học phí gốc ~15,2 triệu/năm (bậc ĐH chính quy); thuộc nhóm nghệ thuật truyền thống/đặc thù được GIẢM 70% học phí theo Nghị định 238/2025/NĐ-CP (Điều 16).',
    'Chính sách ưu đãi: Ngành Biểu diễn nhạc cụ truyền thống được giảm 70% học phí theo Nghị định 238/2025/NĐ-CP (Điều 16).',
  ],
  ['7210203', 'Sáng tác âm nhạc', null, 'Ngoài Nhạc lý – Xướng âm và chuyên môn sáng tác, thí sinh cần hoàn thành phần thi ghi âm/Piano phổ thông theo đề án của Nhạc viện.'],
  ['7210204', 'Chỉ huy âm nhạc', null, 'Bao gồm các chuyên ngành Chỉ huy dàn nhạc và Chỉ huy hợp xướng; yêu cầu kiểm tra năng khiếu chỉ huy và Piano phổ thông.'],
  ['7210201', 'Âm nhạc học', null, 'Yêu cầu bài thi chuyên ngành Âm nhạc học, Kiến thức âm nhạc tổng hợp và kiểm tra Piano phổ thông theo quy chế Nhạc viện.'],
  ['7210209', 'Nhạc Jazz'],
];

// 3. VLUTE — 12 missing real 2026 majors
const vluteRows = [
  ['7140246', 'Sư phạm Công nghệ', 'education', 4, 23.85, null, ['C03', 'C04', 'D01', 'X01', 'X02', 'X03', 'X04', 'X78'], {
    thptNote: 'Điểm chuẩn THPT đợt 1 năm 2026; khối Sư phạm tại VLUTE xét kết quả thi tốt nghiệp THPT theo ngưỡng Bộ GD&ĐT.',
    tuition: {
      value: 0,
      period: 'năm học',
      year: '2026–2027',
      approximate: false,
      source: SOURCES.VLUTE.scores,
      note: 'Hỗ trợ 100% học phí & 3,63 tr/tháng sinh hoạt phí theo đặt hàng (NĐ 116 & NĐ 60/2025).',
    },
    extraReq: 'Chính sách khối Sư phạm theo NĐ 116/2020 & NĐ 60/2025/NĐ-CP: miễn 100% học phí và hỗ trợ sinh hoạt phí 3,63 triệu đồng/tháng (kèm cam kết công tác).',
  }],
  ['7480103', 'Kỹ thuật phần mềm', 'it', 4, 15, 18, ['A00', 'A01', 'C01', 'D01', 'D07', 'X02', 'X06', 'X26']],
  ['7480107', 'Trí tuệ nhân tạo', 'it', 4, 15, 18, ['A00', 'A01', 'C01', 'D01', 'D07', 'X02', 'X06', 'X26']],
  ['7460108', 'Khoa học dữ liệu', 'it', 4, 15, 18, ['A00', 'A01', 'C03', 'C04', 'D07', 'D15', 'X01', 'X03', 'X07', 'X26']],
  ['7520107', 'Kỹ thuật Robot', 'engineering', 4, 15, 18, ['A00', 'A01', 'A03', 'A04', 'C03', 'D01', 'D09', 'D10', 'X02', 'X03', 'X06', 'X07']],
  ['7640101', 'Thú y', 'bio', 5, 15, 18, ['A01', 'A02', 'B00', 'B08', 'C04', 'D01', 'X10', 'X12', 'X14', 'X15', 'X16'], {
    durationNote: 'Chương trình Bác sĩ Thú y chính quy tại VLUTE (5 năm / 166 tín chỉ).',
  }],
  ['7540101', 'Công nghệ thực phẩm', 'bio', 4, 15, 18, ['A00', 'A01', 'A02', 'B00', 'B03', 'C02', 'C04', 'D01', 'D08', 'X04', 'X12', 'X16']],
  ['7510605', 'Logistics và Quản lý chuỗi cung ứng', 'business', 4, 15, 18, ['A01', 'C04', 'D01', 'D10', 'X01', 'X02', 'X23', 'X25']],
  ['7810103', 'Quản trị dịch vụ du lịch và lữ hành', 'tourism', 4, 15, 18, ['C00', 'C03', 'C04', 'D01', 'D15', 'X01', 'X02', 'X70', 'X78']],
  ['7380101', 'Luật', 'law', 4, 20, 18, ['C00', 'C03', 'D01', 'X01', 'X03', 'X53', 'X70', 'X74', 'X78'], {
    thptNote: 'Điểm chuẩn THPT đợt 1 năm 2026 ngành Luật tại VLUTE (20,00 điểm).',
    hbNote: 'Điểm chuẩn học bạ THPT đợt 1 năm 2026 (18,00 điểm kèm điều kiện học lực lớp 12 loại Giỏi hoặc ĐXTN ≥ 8,5).',
  }],
  ['7510102', 'Công nghệ kỹ thuật công trình xây dựng', 'engineering', 4, 15, 18, ['A00', 'A01', 'A03', 'A04', 'C03', 'D01', 'D09', 'D10', 'X02', 'X03', 'X06', 'X07', 'X23']],
  ['7310101', 'Kinh tế', 'business', 4, 15, 18, ['A01', 'A04', 'C03', 'C04', 'D01', 'D10', 'X01', 'X02', 'X25', 'X53']],
];

// 4. STU — 9 missing real 2026 majors (preserving STU-001..004 without duplicating Công nghệ thực phẩm)
const stuRows = [
  ['7580201', 'Kỹ thuật xây dựng', 'engineering', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7510301', 'Công nghệ kỹ thuật điện, điện tử', 'engineering', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7510302', 'Công nghệ kỹ thuật điện tử – viễn thông', 'engineering', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7510203', 'Công nghệ kỹ thuật cơ điện tử', 'engineering', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7210402', 'Thiết kế công nghiệp', 'media', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7340115', 'Marketing', 'business', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7380107', 'Luật kinh tế', 'law', 20, 21, 720, 24, ['A00', 'A01', 'C00', 'D01']],
  ['7510605', 'Logistics và Quản lý chuỗi cung ứng', 'business', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
  ['7480106', 'Kỹ thuật máy tính', 'engineering', 15, 17, 550, 19, ['A00', 'A01', 'C01', 'D01']],
];

export const privateExpansionMajors = [
  ...hutechRows.map((row, i) => buildHutechMajor(i, row)),
  ...hcmconsRows.map((row, i) => buildHcmconsMajor(i, row)),
  ...vluteRows.map((row, i) => buildVluteMajor(i, row)),
  ...stuRows.map((row, i) => buildStuMajor(i, row)),
];
