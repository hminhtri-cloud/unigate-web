import { fields } from '../shared/domain.mjs';

const checkedAt = '2026-12-27';

// Official URLs verified in catalog / 2026 admissions portals
const HCMUE_PROGRAM_URL = 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27820&lang=vi&site=183';
const HCMUE_SCORE_PDF = 'https://drive.google.com/file/d/1lANt8eWxrU94gXvWcs32j8Jyqy4k40xc/preview';
const HCMUE_ANNOUNCE_URL = 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27828&lang=vi&site=183';
const HCMUE_OFFSET_URL = 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27822&lang=vi&site=183';

const UMP_PROGRAM_URL = 'https://ump.edu.vn/tuyen-sinh-dao-tao/dai-hoc/tuyen-sinh';
const UMP_SCORE_URL = 'https://ump.edu.vn/tuyen-sinh-dao-tao/dai-hoc/tuyen-sinh/10836/thong-bao-diem-trung-tuyen-dai-hoc-he-chinh-quy-nam-2026';
const UMP_TUITION_URL = 'https://ump.edu.vn/uploads/ckeditor/files/Truong/DaoTaoDaiHoc/TuyenSinh/2026/1608_06042026_Thongtintuyensinh2026.pdf';

const PNTU_URL = 'https://pnt.edu.vn/';

function buildFieldMeta(field) {
  const f = fields[field];
  if (!f) throw new Error(`Invalid field key: ${field}`);
  return {
    field,
    holland: f.holland,
    description: f.description,
    careers: f.careers,
  };
}

function buildDuration(id, universityId, code, years, source, note) {
  return {
    years,
    programId: id,
    universityId,
    source,
    checkedAt,
    label: `${years} năm`,
    note,
    quote: `Thời gian đào tạo chuẩn: ${years} năm.`,
    educationLevel: 'university',
    code,
  };
}

// ---------------------------------------------------------------------------
// 1. HCMUE — Trường Đại học Sư phạm TP.HCM (mã SPS, trụ sở chính)
// ---------------------------------------------------------------------------
const hcmueSource = {
  url: HCMUE_PROGRAM_URL,
  title: 'ĐH Sư phạm TP.HCM — Ngành tuyển sinh 2026, mã SPS',
  kind: 'official',
  checkedAt,
};

const hcmueSpTuition = {
  value: 0,
  period: 'năm học',
  year: '2026–2027',
  approximate: false,
  source: 'https://hcmue.edu.vn/',
  note: 'Hỗ trợ 100% học phí & 3,63 tr/tháng sinh hoạt phí theo đặt hàng (NĐ 116 & NĐ 60/2025)',
};

const hcmueNonSpTuition = {
  value: 16_000_000,
  maxValue: 20_000_000,
  period: 'năm học',
  year: '2026–2027',
  approximate: true,
  source: 'https://hcmue.edu.vn/',
  note: 'Ngành ngoài sư phạm thu theo tín chỉ (tham khảo ~400.000–423.000 đ/tín chỉ, khoảng 16–20 triệu đồng/năm học tùy ngành và số tín chỉ đăng ký).',
};

function hcmueMajor({
  idx,
  code,
  name,
  field,
  isSuPham,
  combos,
  rootCombo,
  thptScore,
  thptMethod = 'thpt',
  hscaScore = null,
  hscaCombo = null,
  aptitudeNote = '',
}) {
  const id = `HCMUE-EXP-${String(idx).padStart(3, '0')}`;
  const scores = [
    {
      method: thptMethod,
      value: thptScore,
      scale: 30,
      year: 2026,
      scoreType: 'cutoff',
      round: 'Đợt 1',
      checkedAt,
      source: HCMUE_SCORE_PDF,
      announcementSource: HCMUE_ANNOUNCE_URL,
      combinations: [rootCombo],
      combinationScope: 'specific',
      ruleSource: HCMUE_OFFSET_URL,
      note: thptMethod === 'aptitude-thpt'
        ? `Điểm trúng tuyển 2026 tại trụ sở SPS theo tổ hợp gốc ${rootCombo} (kết hợp thi năng khiếu).${aptitudeNote ? ` ${aptitudeNote}` : ''}`
        : 'Điểm của TỔ HỢP GỐC tại trụ sở SPS. Tổ hợp khác phải theo độ lệch trường công bố; không gán điểm gốc cho mọi tổ hợp và không dùng điểm phân hiệu Long An SPT.',
    },
  ];

  if (hscaScore !== null) {
    scores.push({
      method: 'dgnl-special-hcmue',
      value: hscaScore,
      scale: 30,
      year: 2026,
      scoreType: 'cutoff',
      round: 'Đợt 1',
      checkedAt,
      source: HCMUE_SCORE_PDF,
      announcementSource: HCMUE_ANNOUNCE_URL,
      combinations: [],
      combinationExpression: hscaCombo
        ? `Tổ hợp gốc của phương thức kết hợp: ${hscaCombo}`
        : 'Kết hợp học bạ THPT và điểm thi ĐGNL chuyên biệt H-SCA tại trụ sở SPS',
      ruleSource: HCMUE_OFFSET_URL,
      note: 'Kết quả học tập THPT kết hợp thi ĐGNL chuyên biệt, không phải học bạ độc lập hay ĐGNL ĐHQG-HCM. Điểm tổ hợp gốc tại SPS; xem độ lệch và điều kiện bổ sung.',
    });
  }

  const requirements = [
    'Thí sinh dự tuyển bằng H-SCA phải đạt điểm bài thi chuyên biệt môn chính từ 5,0/10 trở lên.',
    'Điểm chuẩn công bố theo tổ hợp gốc tại trụ sở chính TP.HCM (SPS); các tổ hợp khác áp dụng bảng độ lệch riêng của trường.',
    isSuPham
      ? 'Học sinh các ngành đào tạo giáo viên phải đáp ứng ngưỡng học lực lớp 12 loại Tốt/Giỏi hoặc điểm xét tốt nghiệp ≥ 8,5 khi xét học bạ/kết hợp.'
      : 'Ngành cử nhân ngoài sư phạm áp dụng ngưỡng ĐBCL đầu vào theo công bố 2026 của HCMUE; không hưởng chính sách hỗ trợ NĐ 116.',
  ];

  if (isSuPham) {
    requirements.push(
      'Quy chuẩn khối Sư phạm 2026: đáp ứng ngưỡng ĐBCL đầu vào ngành đào tạo giáo viên của Bộ GD&ĐT; chính sách theo Nghị định 116/2020 và Nghị định 60/2025/NĐ-CP hỗ trợ miễn học phí và sinh hoạt phí 3,63 triệu đồng/tháng (kèm cam kết công tác ngành giáo dục hoặc bồi hoàn).',
    );
  }
  if (thptMethod === 'aptitude-thpt') {
    requirements.push(
      'Bắt buộc dự thi các môn năng khiếu do Trường ĐH Sư phạm TP.HCM tổ chức theo tổ hợp xét tuyển.',
    );
  }

  return {
    id,
    universityId: 'HCMUE',
    name,
    code,
    ...buildFieldMeta(field),
    editorial: true,
    program: 'Xem chương trình tại nguồn',
    admissionYear: 2026,
    tuition: { ...(isSuPham ? hcmueSpTuition : hcmueNonSpTuition) },
    combinations: [...combos],
    cutoff: null,
    source: hcmueSource,
    verified: true,
    admissionScores: scores,
    combinationsSource: HCMUE_SCORE_PDF,
    duration: buildDuration(
      id,
      'HCMUE',
      code,
      4,
      HCMUE_PROGRAM_URL,
      isSuPham
        ? 'Chương trình đào tạo sư phạm và giáo dục chính quy chuẩn tại ĐH Sư phạm TP.HCM (4 năm).'
        : 'Chương trình cử nhân đại học chính quy tại ĐH Sư phạm TP.HCM (4 năm).',
    ),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'HCMUE',
      programCode: code,
      source: HCMUE_ANNOUNCE_URL,
      combinationSource: HCMUE_PROGRAM_URL,
      checkedAt,
      summary: thptMethod === 'aptitude-thpt'
        ? 'Xét tuyển kết hợp kết quả học tập/thi THPT với thi năng khiếu chuyên biệt và phương thức H-SCA tại trụ sở chính SPS.'
        : 'Xét tuyển theo tổ hợp gốc THPT và phương thức kết hợp học bạ với ĐGNL chuyên biệt H-SCA tại trụ sở chính SPS.',
      formula: thptMethod === 'aptitude-thpt'
        ? 'ĐXT /30 = Điểm môn văn hóa (hoặc H-SCA) + Điểm các môn thi năng khiếu do HCMUE tổ chức + Điểm ưu tiên.'
        : 'PT THPT /30 = Tổng 3 môn tổ hợp gốc + Ưu tiên (tổ hợp khác áp độ lệch); PT H-SCA /30 = Điểm bài thi H-SCA môn chính (≥5,0) kết hợp 2 môn học bạ.',
      requirements,
      needs: [
        'Điểm bài thi H-SCA 2026 (nếu dùng phương thức ĐGNL chuyên biệt) và học lực lớp 12',
        thptMethod === 'aptitude-thpt'
          ? 'Đăng ký và dự thi kỳ thi năng khiếu tại HCMUE đúng lịch 2026'
          : 'Đối chiếu bảng độ lệch tổ hợp nếu không dùng tổ hợp gốc',
      ],
      combinations: [...combos],
    },
  };
}

const hcmueMajors = [
  // Nhóm Sư phạm (miễn 100% HP + 3,63 tr/tháng theo NĐ 116 & NĐ 60/2025)
  hcmueMajor({ idx: 1, code: '7140218', name: 'Sư phạm Lịch sử', field: 'education', isSuPham: true, combos: ['C00'], rootCombo: 'C00', thptScore: 29.8, hscaScore: 29.17, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 2, code: '7140219', name: 'Sư phạm Địa lý', field: 'education', isSuPham: true, combos: ['C00', 'C04', 'D15'], rootCombo: 'C00', thptScore: 27.44, hscaScore: 26.93, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 3, code: '7140247', name: 'Sư phạm Khoa học tự nhiên', field: 'education', isSuPham: true, combos: ['A00', 'A02', 'B00'], rootCombo: 'A00', thptScore: 28.15, hscaScore: 26.89, hscaCombo: 'A00TO' }),
  hcmueMajor({ idx: 4, code: '7140249', name: 'Sư phạm Lịch sử – Địa lý', field: 'education', isSuPham: true, combos: ['C00', 'X70', 'X74'], rootCombo: 'C00', thptScore: 25.88, hscaScore: 25.88, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 5, code: '7140246', name: 'Sư phạm Công nghệ', field: 'education', isSuPham: true, combos: ['A01', 'A02'], rootCombo: 'A01', thptScore: 24.33, hscaScore: 22.83, hscaCombo: 'A01LI' }),
  hcmueMajor({ idx: 6, code: '7140201', name: 'Giáo dục Mầm non', field: 'education', isSuPham: true, combos: ['M03'], rootCombo: 'M03', thptScore: 25.84, thptMethod: 'aptitude-thpt', hscaScore: 25.01, hscaCombo: 'M03VA', aptitudeNote: 'M03 gồm Ngữ văn và 2 môn năng khiếu mầm non.' }),
  hcmueMajor({ idx: 7, code: '7140202', name: 'Giáo dục Tiểu học', field: 'education', isSuPham: true, combos: ['D01', 'A00'], rootCombo: 'D01', thptScore: 26.04, hscaScore: 25.61, hscaCombo: 'D01TO' }),
  hcmueMajor({ idx: 8, code: '7140203', name: 'Giáo dục Đặc biệt', field: 'education', isSuPham: true, combos: ['C00', 'C03', 'D01'], rootCombo: 'C00', thptScore: 25.21, hscaScore: 25.21, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 9, code: '7140204', name: 'Giáo dục Công dân', field: 'education', isSuPham: true, combos: ['X70', 'X01'], rootCombo: 'X70', thptScore: 24.76, hscaScore: 24.76, hscaCombo: 'X70VA' }),
  hcmueMajor({ idx: 10, code: '7140205', name: 'Giáo dục Chính trị', field: 'education', isSuPham: true, combos: ['X70'], rootCombo: 'X70', thptScore: 25.79 }),
  hcmueMajor({ idx: 11, code: '7140208', name: 'Giáo dục Quốc phòng và An ninh', field: 'education', isSuPham: true, combos: ['Q02'], rootCombo: 'Q02', thptScore: 25.8, thptMethod: 'aptitude-thpt', hscaScore: 25.17, hscaCombo: 'Q02VA', aptitudeNote: 'Q02 gồm Ngữ văn và 2 môn năng khiếu TDTT1, GDQP-AN.' }),
  hcmueMajor({ idx: 12, code: '7140206', name: 'Giáo dục Thể chất', field: 'sports', isSuPham: true, combos: ['T01'], rootCombo: 'T01', thptScore: 26.67, thptMethod: 'aptitude-thpt', hscaScore: 26.24, hscaCombo: 'T01TO', aptitudeNote: 'T01 kết hợp thi năng khiếu thể dục thể thao.' }),
  hcmueMajor({ idx: 13, code: '7140234', name: 'Sư phạm Tiếng Trung Quốc', field: 'education', isSuPham: true, combos: ['D01', 'D04'], rootCombo: 'D01', thptScore: 26.87, hscaScore: 25.9, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 14, code: '7140233', name: 'Sư phạm Tiếng Pháp', field: 'education', isSuPham: true, combos: ['D01', 'D03'], rootCombo: 'D01', thptScore: 24.17, hscaScore: 23.34, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 15, code: '7140232', name: 'Sư phạm Tiếng Nga', field: 'education', isSuPham: true, combos: ['D01', 'D02', 'D14'], rootCombo: 'D01', thptScore: 23.26, hscaScore: 21.76, hscaCombo: 'D01TA' }),

  // Nhóm Khoa học giáo dục & Ngoài sư phạm
  hcmueMajor({ idx: 16, code: '7140114', name: 'Quản lý giáo dục', field: 'education', isSuPham: false, combos: ['A00', 'C03', 'D01'], rootCombo: 'A00', thptScore: 24.73, hscaScore: 23.71, hscaCombo: 'A00TO' }),
  hcmueMajor({ idx: 17, code: '7140103', name: 'Công nghệ giáo dục', field: 'education', isSuPham: false, combos: ['A01', 'B08', 'D07', 'X26'], rootCombo: 'A01', thptScore: 20.25, hscaScore: 18.75, hscaCombo: 'A01TO' }),
  hcmueMajor({ idx: 18, code: '7310401', name: 'Tâm lý học', field: 'social', isSuPham: false, combos: ['D01', 'C03', 'C04'], rootCombo: 'D01', thptScore: 24.2 }),
  hcmueMajor({ idx: 19, code: '7310403', name: 'Tâm lý học giáo dục', field: 'education', isSuPham: false, combos: ['D01'], rootCombo: 'D01', thptScore: 22.0, hscaScore: 20.5, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 20, code: '7480201', name: 'Công nghệ thông tin', field: 'it', isSuPham: false, combos: ['A01'], rootCombo: 'A01', thptScore: 18.0, hscaScore: 17.0, hscaCombo: 'A01TO' }),
  hcmueMajor({ idx: 21, code: '7220201', name: 'Ngôn ngữ Anh', field: 'language', isSuPham: false, combos: ['D01'], rootCombo: 'D01', thptScore: 25.5, hscaScore: 24.6, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 22, code: '7220204', name: 'Ngôn ngữ Trung Quốc', field: 'language', isSuPham: false, combos: ['D01', 'D04'], rootCombo: 'D01', thptScore: 23.5, hscaScore: 22.18, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 23, code: '7220209', name: 'Ngôn ngữ Nhật', field: 'language', isSuPham: false, combos: ['D01', 'D06'], rootCombo: 'D01', thptScore: 19.5, hscaScore: 18.0, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 24, code: '7220210', name: 'Ngôn ngữ Hàn Quốc', field: 'language', isSuPham: false, combos: ['D01', 'DD2', 'D14'], rootCombo: 'D01', thptScore: 22.0, hscaScore: 20.5, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 25, code: '7220203', name: 'Ngôn ngữ Pháp', field: 'language', isSuPham: false, combos: ['D01', 'D03'], rootCombo: 'D01', thptScore: 18.5, hscaScore: 17.04, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 26, code: '7220202', name: 'Ngôn ngữ Nga', field: 'language', isSuPham: false, combos: ['D01', 'D02', 'D14', 'X78'], rootCombo: 'D01', thptScore: 19.0, hscaScore: 17.5, hscaCombo: 'D01TA' }),
  hcmueMajor({ idx: 27, code: '7229030', name: 'Văn học', field: 'social', isSuPham: false, combos: ['C00', 'D01', 'D14'], rootCombo: 'C00', thptScore: 24.68, hscaScore: 24.68, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 28, code: '7310630', name: 'Việt Nam học', field: 'social', isSuPham: false, combos: ['C00'], rootCombo: 'C00', thptScore: 21.07, hscaScore: 21.07, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 29, code: '7310601', name: 'Quốc tế học', field: 'language', isSuPham: false, combos: ['D14'], rootCombo: 'D14', thptScore: 20.25, hscaScore: 19.07, hscaCombo: 'D14TA' }),
  hcmueMajor({ idx: 30, code: '7810101', name: 'Du lịch', field: 'tourism', isSuPham: false, combos: ['C00', 'D14'], rootCombo: 'C00', thptScore: 21.1, hscaScore: 21.1, hscaCombo: 'C00VA' }),
  hcmueMajor({ idx: 31, code: '7440112', name: 'Hóa học', field: 'science', isSuPham: false, combos: ['A00', 'B00', 'D07', 'X10'], rootCombo: 'A00', thptScore: 25.89 }),
  hcmueMajor({ idx: 32, code: '7440102', name: 'Vật lý học', field: 'science', isSuPham: false, combos: ['A00', 'A01', 'X07'], rootCombo: 'A00', thptScore: 25.05 }),
  hcmueMajor({ idx: 33, code: '7460112', name: 'Toán ứng dụng', field: 'science', isSuPham: false, combos: ['A00'], rootCombo: 'A00', thptScore: 26.44, hscaScore: 25.49 }),
  hcmueMajor({ idx: 34, code: '7310501', name: 'Địa lý học', field: 'social', isSuPham: false, combos: ['C00'], rootCombo: 'C00', thptScore: 24.45 }),
  hcmueMajor({ idx: 35, code: '7310201', name: 'Chính trị học', field: 'social', isSuPham: false, combos: ['X70'], rootCombo: 'X70', thptScore: 22.35, hscaScore: 22.35, hscaCombo: 'X70VA' }),
  hcmueMajor({ idx: 36, code: '7760101', name: 'Công tác xã hội', field: 'social', isSuPham: false, combos: ['C00', 'D14'], rootCombo: 'C00', thptScore: 22.1, hscaScore: 22.1, hscaCombo: 'C00VA' }),
];

// ---------------------------------------------------------------------------
// 2. UMP — Đại học Y Dược TP.HCM (mã YDS)
// ---------------------------------------------------------------------------
const umpSource = {
  url: UMP_PROGRAM_URL,
  title: 'Đại học Y Dược TP.HCM — Tuyển sinh đại học chính quy',
  kind: 'official',
  checkedAt,
};

function umpMajor({ idx, code, name, field, tuition, years, combos, scoreTiers }) {
  const id = `UMP-EXP-${String(idx).padStart(3, '0')}`;
  const isHealth = field === 'health';

  return {
    id,
    universityId: 'UMP',
    name,
    code,
    ...buildFieldMeta(field),
    editorial: true,
    program: 'Xem chương trình tại nguồn',
    admissionYear: 2026,
    tuition: {
      value: tuition,
      period: 'năm học',
      year: 'Khóa tuyển 2026',
      source: UMP_TUITION_URL,
      note: 'Học phí DỰ KIẾN theo đúng ngành cho khóa tuyển sinh hệ chính quy năm 2026 tại UMP. Lộ trình tăng tối đa 10%/năm.',
    },
    combinations: [...combos],
    cutoff: null,
    source: umpSource,
    verified: true,
    admissionScores: scoreTiers.map(([tierCombos, value]) => ({
      method: 'thpt',
      value,
      scale: 30,
      year: 2026,
      scoreType: 'cutoff',
      round: 'Đợt 1',
      checkedAt,
      source: UMP_SCORE_URL,
      announcementSource: UMP_SCORE_URL,
      combinations: tierCombos,
      combinationScope: 'specific',
      combinationSource: UMP_SCORE_URL,
      note: `Điểm trúng tuyển THPT 2026 chính thức tại UMP cho tổ hợp ${tierCombos.join(', ')}.`,
    })),
    combinationsSource: UMP_SCORE_URL,
    duration: buildDuration(
      id,
      'UMP',
      code,
      years,
      UMP_PROGRAM_URL,
      `Chương trình Cử nhân ${name} tại ĐH Y Dược TP.HCM (${years} năm).`,
    ),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'UMP',
      programCode: code,
      source: UMP_SCORE_URL,
      combinationSource: UMP_SCORE_URL,
      checkedAt,
      summary: `Năm 2026 UMP chỉ xét duy nhất điểm thi tốt nghiệp THPT theo các tổ hợp ${combos.join(', ')}; bỏ phương thức kết hợp IELTS/SAT, chuyển sang cộng điểm khuyến khích.`,
      formula: `ĐXT /30 = Tổng điểm 3 môn thi tốt nghiệp THPT (${combos.join('/')}) + Điểm khuyến khích IELTS/SAT (tối đa 1,5) + Điểm ưu tiên.`,
      requirements: [
        `Không sử dụng phương thức xét học bạ, ĐGNL hay xét tuyển kết hợp độc lập; thí sinh dự thi tốt nghiệp THPT theo tổ hợp ${combos.join(', ')}.`,
        'IELTS ≥ 6.0 hoặc SAT ≥ 1340/1600 được cộng điểm khuyến khích tối đa 1,5/30 điểm; không quy đổi chứng chỉ thay thế môn Tiếng Anh trong tổ hợp.',
        isHealth
          ? 'Đạt ngưỡng đảm bảo chất lượng đầu vào khối ngành sức khỏe năm 2026 do Bộ GD&ĐT và UMP công bố.'
          : 'Đạt ngưỡng đảm bảo chất lượng đầu vào đại học chính quy năm 2026 do UMP công bố.',
      ],
      needs: [
        `Điểm thi tốt nghiệp THPT năm 2026 theo tổ hợp ${combos.join(', ')}`,
        'Chứng chỉ IELTS/SAT nếu đăng ký xét cộng điểm khuyến khích',
      ],
      combinations: [...combos],
    },
  };
}

const umpMajors = [
  umpMajor({ idx: 1, code: '7720203', name: 'Hóa dược', field: 'health', tuition: 52_500_000, years: 4, combos: ['A00', 'B00', 'D07'], scoreTiers: [[['A00', 'B00'], 24.8], [['D07'], 23.5]] }),
  umpMajor({ idx: 2, code: '7720302', name: 'Hộ sinh', field: 'health', tuition: 48_000_000, years: 4, combos: ['A00', 'B00', 'D07'], scoreTiers: [[['A00', 'B00'], 20.6], [['D07'], 19.25]] }),
  umpMajor({ idx: 3, code: '7720603', name: 'Kỹ thuật phục hồi chức năng', field: 'health', tuition: 48_000_000, years: 4, combos: ['A00', 'B00', 'D07'], scoreTiers: [[['A00', 'B00'], 23.1], [['D07'], 21.6]] }),
  umpMajor({ idx: 4, code: '7720502', name: 'Kỹ thuật phục hình răng', field: 'health', tuition: 50_000_000, years: 4, combos: ['A00', 'B00'], scoreTiers: [[['A00', 'B00'], 22.75]] }),
  umpMajor({ idx: 5, code: '7720401', name: 'Dinh dưỡng', field: 'health', tuition: 48_000_000, years: 4, combos: ['A00', 'B00', 'D07'], scoreTiers: [[['A00', 'B00'], 21.7], [['D07'], 20.25]] }),
  umpMajor({ idx: 6, code: '7720701', name: 'Y tế công cộng', field: 'health', tuition: 46_000_000, years: 4, combos: ['A00', 'B00', 'B08'], scoreTiers: [[['A00', 'B00'], 19.0], [['B08'], 18.85]] }),
  umpMajor({ idx: 7, code: '7760101', name: 'Công tác xã hội', field: 'social', tuition: 30_000_000, years: 4, combos: ['A00', 'B00', 'D01'], scoreTiers: [[['A00'], 20.0], [['B00'], 19.75], [['D01'], 18.25]] }),
  umpMajor({ idx: 8, code: '7310401', name: 'Tâm lý học', field: 'social', tuition: 30_000_000, years: 4, combos: ['A00', 'B00', 'D01'], scoreTiers: [[['A00'], 25.25], [['B00'], 24.98], [['D01'], 23.48]] }),
];

// ---------------------------------------------------------------------------
// 3. PNTU — Trường Đại học Y khoa Phạm Ngọc Thạch (mã TYS)
// ---------------------------------------------------------------------------
const pntuSource = {
  url: PNTU_URL,
  title: 'Trường Đại học Y khoa Phạm Ngọc Thạch — danh mục ngành/chương trình 2026',
  kind: 'official',
  checkedAt,
};

function pntuMajor({ idx, code, name, field, tuition, years, combos, thptScore, mathTieBreak }) {
  const id = `PNTU-EXP-${String(idx).padStart(3, '0')}`;
  const isHealth = field === 'health';
  const degreeNote = years === 6
    ? `Chương trình Bác sĩ ${name} tại ĐH Y khoa Phạm Ngọc Thạch (6 năm).`
    : `Chương trình Cử nhân ${name} tại ĐH Y khoa Phạm Ngọc Thạch (4 năm).`;

  const requirements = [
    `Ngưỡng ĐBCL đầu vào 2026 của ngành và tiêu chí phụ môn Toán ≥ ${mathTieBreak.toLocaleString('vi-VN', { minimumFractionDigits: 2 })}.`,
    'Hạnh kiểm lớp 12 xếp loại Khá trở lên, tốt nghiệp THPT và đủ sức khỏe học tập khối ngành sức khỏe.',
    'Không xét học bạ hay ĐGNL; không quy đổi chứng chỉ ngoại ngữ thay thế môn Tiếng Anh trong tổ hợp.',
  ];
  if (years === 6 && isHealth) {
    requirements.push(
      'Quy chuẩn khối Sức khỏe Bộ GD&ĐT 2026: đạt ngưỡng ĐBCL đầu vào ngành cấp chứng chỉ hành nghề (Y/RHM/Dược/YHCT).',
    );
  }

  return {
    id,
    universityId: 'PNTU',
    name,
    code,
    ...buildFieldMeta(field),
    editorial: true,
    program: 'Chương trình tại TP.HCM · xem nguồn tuyển sinh',
    admissionYear: 2026,
    tuition: {
      value: tuition,
      period: 'năm học',
      year: '2026–2027',
      approximate: false,
      source: PNTU_URL,
      note: 'Học phí chính thức khóa tuyển sinh 2026–2027 theo công bố của Trường ĐH Y khoa Phạm Ngọc Thạch (lộ trình tăng tối đa 10%/năm).',
    },
    combinations: [...combos],
    cutoff: null,
    source: pntuSource,
    verified: true,
    admissionScores: [
      {
        method: 'thpt',
        value: thptScore,
        scale: 30,
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt,
        source: PNTU_URL,
        announcementSource: PNTU_URL,
        combinations: [...combos],
        combinationScope: 'programme-list',
        note: `Điểm chuẩn THPT 2026 chính thức (tiêu chí phụ: Toán ≥ ${mathTieBreak.toLocaleString('vi-VN', { minimumFractionDigits: 2 })}). PNTU không xét ĐGNL hoặc học bạ.`,
      },
    ],
    combinationsSource: PNTU_URL,
    duration: buildDuration(id, 'PNTU', code, years, PNTU_URL, degreeNote),
    admissionCriteria: {
      year: 2026,
      programId: id,
      universityId: 'PNTU',
      programCode: code,
      source: PNTU_URL,
      combinationSource: PNTU_URL,
      checkedAt,
      summary: 'Chỉ xét điểm thi tốt nghiệp THPT 2026 (thang 30, không xét học bạ hay ĐGNL); áp dụng ngưỡng ĐBCL 2026 và tiêu chí phụ môn Toán.',
      formula: 'ĐXT /30 = Tổng điểm 3 môn thi tốt nghiệp THPT theo tổ hợp + Điểm ưu tiên; xét tiêu chí phụ điểm Toán khi đồng điểm.',
      requirements,
      needs: ['Điểm thi tốt nghiệp THPT 2026 đạt ngưỡng sàn và kết quả hạnh kiểm lớp 12'],
      combinations: [...combos],
    },
  };
}

const pntuMajors = [
  pntuMajor({ idx: 1, code: '7720115', name: 'Y học cổ truyền', field: 'health', tuition: 68_000_000, years: 6, combos: ['A01', 'B00', 'B08', 'D01'], thptScore: 23.23, mathTieBreak: 6.75 }),
  pntuMajor({ idx: 2, code: '7720601', name: 'Kỹ thuật xét nghiệm y học', field: 'health', tuition: 47_000_000, years: 4, combos: ['B00'], thptScore: 22.5, mathTieBreak: 6.75 }),
  pntuMajor({ idx: 3, code: '7720602', name: 'Kỹ thuật hình ảnh y học', field: 'health', tuition: 47_000_000, years: 4, combos: ['A00', 'B00'], thptScore: 22.25, mathTieBreak: 6.25 }),
  pntuMajor({ idx: 4, code: '7720699', name: 'Khúc xạ nhãn khoa', field: 'health', tuition: 47_000_000, years: 4, combos: ['A00', 'A01', 'B00', 'D07'], thptScore: 22.35, mathTieBreak: 7.25 }),
  pntuMajor({ idx: 5, code: '7720401', name: 'Dinh dưỡng', field: 'health', tuition: 47_000_000, years: 4, combos: ['A00', 'B00'], thptScore: 20.35, mathTieBreak: 6.75 }),
  pntuMajor({ idx: 6, code: '7720701', name: 'Y tế công cộng', field: 'health', tuition: 47_000_000, years: 4, combos: ['A00', 'B00', 'B03', 'B08'], thptScore: 19.0, mathTieBreak: 4.75 }),
  pntuMajor({ idx: 7, code: '7720603', name: 'Kỹ thuật phục hồi chức năng', field: 'health', tuition: 47_000_000, years: 4, combos: ['A00', 'A01', 'B00'], thptScore: 22.85, mathTieBreak: 7.75 }),
  pntuMajor({ idx: 8, code: '7720610', name: 'Kỹ thuật Gây mê hồi sức', field: 'health', tuition: 47_000_000, years: 4, combos: ['B00', 'B03', 'B08'], thptScore: 22.6, mathTieBreak: 7.5 }),
  pntuMajor({ idx: 9, code: '7310401', name: 'Tâm lý học', field: 'social', tuition: 47_000_000, years: 4, combos: ['B00', 'B03', 'B08', 'D01'], thptScore: 22.6, mathTieBreak: 7.1 }),
  pntuMajor({ idx: 10, code: '7720302', name: 'Hộ sinh', field: 'health', tuition: 47_000_000, years: 4, combos: ['B00', 'B03', 'B08'], thptScore: 21.0, mathTieBreak: 5.75 }),
];

export const eduHealthExpansionMajors = [
  ...hcmueMajors,
  ...umpMajors,
  ...pntuMajors,
];
