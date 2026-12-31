// Official 2026 admission criteria enrichment for Southern Vietnam universities.
// Preserves all existing major.admissionCriteria records (UIT, HCMUS, HCMUT, TVU),
// never overwrites existing major.combinations, and leaves admissionMethods/admissionScores intact.

export const enrichedCriteriaCheckedAt = '2026-12-27';

// Verified 7-digit MOET or school admission codes for programmes that had code: null in catalog.mjs.
const VERIFIED_CODES = {
  UEL: { 'UEL-001': '401', 'UEL-002': '402', 'UEL-003': '413', 'UEL-014': '503', 'UEL-015': '501' },
  UEH: { 'UEH-002': '734030101', 'UEH-003': '734020101' },
  ULAW: {
    'ULAW-001': '7380101', 'ULAW-002': '7380109', 'ULAW-003': '7340102',
    'ULAW-004': '7340101', 'ULAW-005': '7220201',
  },
  NLU: { 'NLU-010': '7510201' },
  UFM: {
    'UFM-001': '7340115', 'UFM-002': '7340201', 'UFM-003': '7340301', 'UFM-004': '7340120',
    'UFM-005': '7340101', 'UFM-006': '7340116', 'UFM-007': '7220201', 'UFM-008': '7380107',
    'UFM-010': '7340205',
  },
  TDTU: { 'TDTU-011': '7340302', 'TDTU-018': '7810101' },
  UTH: { 'UTH-001': 'GSA08', 'UTH-002': 'GSA01' },
  VAA: { 'VAA-004': '7810103', 'VAA-005': '7510302' },
  PVU: { 'PVU-001': '7520604', 'PVU-002': '7520301', 'PVU-003': '7520501' },
  AGU: {
    'AGU-001': '7140201', 'AGU-002': '7140202', 'AGU-004': '7140209', 'AGU-005': '7140211',
    'AGU-006': '7140212', 'AGU-007': '7140213', 'AGU-008': '7140217', 'AGU-009': '7140218',
    'AGU-010': '7140219', 'AGU-011': '7140231', 'AGU-012': '7140247', 'AGU-013': '7140249',
    'AGU-014': '7220201', 'AGU-016': '7229030', 'AGU-017': '7310106', 'AGU-019': '7310630',
    'AGU-020': '7340101', 'AGU-021': '7340115', 'AGU-022': '7340122', 'AGU-023': '7340201',
    'AGU-024': '7340301', 'AGU-025': '7380101', 'AGU-026': '7420201', 'AGU-027': '7460108',
    'AGU-028': '7480103', 'AGU-029': '7480201', 'AGU-030': '7510401', 'AGU-031': '7510406',
    'AGU-032': '7540101', 'AGU-033': '7540104', 'AGU-034': '7540301', 'AGU-035': '7620105',
    'AGU-036': '7620110', 'AGU-037': '7620112', 'AGU-038': '7620116', 'AGU-039': '7620190',
    'AGU-040': '7620191', 'AGU-041': '7620301', 'AGU-042': '7640101', 'AGU-043': '7850101',
  },
  VLU: {
    'VLU-001': '7480201', 'VLU-002': '7460108', 'VLU-003': '7480104', 'VLU-004': '7480103',
    'VLU-005': '7480102', 'VLU-006': '7420201', 'VLU-007': '7720301', 'VLU-008': '7720201',
    'VLU-009': '7720601', 'VLU-010': '7720501', 'VLU-011': '7340301', 'VLU-012': '7340120',
    'VLU-013': '7340121', 'VLU-014': '7310106', 'VLU-015': '7340115', 'VLU-016': '7340101',
    'VLU-017': '7340201', 'VLU-018': '7380101', 'VLU-019': '7380107', 'VLU-020': '7310401',
    'VLU-021': '7210403', 'VLU-022': '7580101',
  },
  VNUF2: {
    'VNUF2-001': '7640101', 'VNUF2-002': '7620105', 'VNUF2-003': '7620110', 'VNUF2-004': '7620112',
    'VNUF2-005': '7620205', 'VNUF2-006': '7620211', 'VNUF2-007': '7850101', 'VNUF2-008': '7850103',
    'VNUF2-009': '7580108', 'VNUF2-010': '7480104', 'VNUF2-011': '7510605', 'VNUF2-012': '7340301',
    'VNUF2-013': '7340101', 'VNUF2-014': '7340201', 'VNUF2-015': '7810103',
  },
  LHU: {
    'LHU-001': '7480201', 'LHU-002': '7510301', 'LHU-003': '7510205', 'LHU-004': '7510303',
    'LHU-005': '7510102', 'LHU-006': '7540101', 'LHU-007': '7720201', 'LHU-008': '7340301',
    'LHU-009': '7340201', 'LHU-010': '7340101', 'LHU-011': '7220201', 'LHU-012': '7220204',
    'LHU-013': '7310608', 'LHU-014': '7810103',
  },
  MKU: {
    'MKU-001': '7310603', 'MKU-002': '7310109', 'MKU-003': '7320108', 'MKU-004': '7320104',
    'MKU-005': '7720603', 'MKU-006': '7720501', 'MKU-007': '7720115', 'MKU-008': '7720101',
    'MKU-009': '7520212', 'MKU-010': '7720302', 'MKU-011': '7720602', 'MKU-012': '7340115',
    'MKU-013': '7640101', 'MKU-014': '7210403',
  },
  SIU: {
    'SIU-001': '7320104', 'SIU-002': '7480201', 'SIU-003': '7140103', 'SIU-004': '7340101',
    'SIU-005': '7510605', 'SIU-006': '7310608', 'SIU-007': '7310608', 'SIU-008': '7320108',
    'SIU-009': '7480201', 'SIU-010': '7810201', 'SIU-011': '7340122', 'SIU-012': '7310401',
  },
  BETU: {
    'BETU-001': '7720201', 'BETU-002': '7220201', 'BETU-003': '7220210', 'BETU-004': '7220204',
    'BETU-005': '7320108', 'BETU-006': '7320104', 'BETU-007': '7810202', 'BETU-008': '7380101',
    'BETU-009': '7380107', 'BETU-010': '7510205', 'BETU-011': '7510301', 'BETU-012': '7480103',
  },
  VGU: {
    'VGU-001': '7480101', 'VGU-002': '7520103', 'VGU-003': '7520208', 'VGU-004': '7520114',
    'VGU-005': '7520212', 'VGU-006': '7580201', 'VGU-007': '7580101', 'VGU-008': '7310101',
    'VGU-009': '7340101', 'VGU-010': '7340202',
  },
  DNU: {
    'DNU-001': '7140209', 'DNU-002': '7140211', 'DNU-003': '7140212', 'DNU-004': '7140213',
    'DNU-005': '7140217', 'DNU-006': '7140218', 'DNU-007': '7140231', 'DNU-008': '7140202',
    'DNU-009': '7140201', 'DNU-010': '7340101', 'DNU-011': '7340301', 'DNU-012': '7220201',
    'DNU-013': '7510301', 'DNU-014': '7520103',
  },
  TGU: {
    'TGU-001': '7340301', 'TGU-002': '7340101', 'TGU-003': '7340201', 'TGU-004': '7310101',
    'TGU-005': '7380101', 'TGU-006': '7810101', 'TGU-007': '7640101', 'TGU-008': '7540101',
    'TGU-009': '7620301', 'TGU-010': '7620112', 'TGU-011': '7420201', 'TGU-012': '7480201',
    'TGU-013': '7510103', 'TGU-014': '7510201', 'TGU-015': '7510203', 'TGU-016': '7510303',
    'TGU-017': '7510205', 'TGU-018': '7520201', 'TGU-019': '7229040',
  },
  TLUS: {
    'TLUS-001': 'TLS106', 'TLUS-002': 'TLS403', 'TLUS-004': 'TLS407', 'TLUS-005': 'TLS402',
    'TLUS-006': 'TLS405', 'TLUS-007': 'TLS301', 'TLUS-008': 'TLS302', 'TLUS-010': 'TLS101',
    'TLUS-014': 'TLS107',
  },
  'FPT-HCM': { 'FPT-HCM-001': '7480201', 'FPT-HCM-002': '7340101', 'FPT-HCM-003': '7320106' },
};

const COMBOS = {
  stemIt: ['A00', 'A01', 'D01', 'D07', 'X06', 'X26'],
  stemEng: ['A00', 'A01', 'C01', 'D01', 'D07', 'X06'],
  bioMed: ['A00', 'A02', 'B00', 'B03', 'B08', 'D07'],
  bioAgri: ['A00', 'A02', 'B00', 'B03', 'B08', 'D01', 'D07'],
  bizStd: ['A00', 'A01', 'D01', 'D07', 'D09', 'D10'],
  lawStd: ['A00', 'A01', 'C00', 'D01', 'D14', 'D15', 'X25', 'X78'],
  socialStd: ['C00', 'C03', 'C04', 'D01', 'D14', 'D15'],
  langStd: ['A01', 'D01', 'D09', 'D10', 'D14', 'D15'],
  mediaStd: ['A01', 'C00', 'D01', 'D14', 'D15'],
  eduMath: ['A00', 'A01', 'C01', 'D01', 'D07'],
  eduLit: ['C00', 'C03', 'D01', 'D14', 'D15'],
  eduEng: ['A01', 'D01', 'D09', 'D14', 'D15'],
  archV: ['V00', 'V01', 'V02'],
  designH: ['H00', 'H01', 'H02', 'H04', 'H06'],
  preschool: ['M00', 'M01', 'M05'],
  sportsT: ['T00', 'T01', 'T06'],
};

const split = (s) => s.split(',');

// Default field -> combination mapper when a university shares standard MOET triples across fields.
function defaultFieldCombos(major, overrides = {}) {
  const n = major.name.toLowerCase();
  if (overrides.exact?.[major.id]) return overrides.exact[major.id];
  if (overrides.byName) {
    for (const [kw, list] of overrides.byName) {
      if (n.includes(kw)) return list;
    }
  }
  if (n.includes('kiến trúc') || n.includes('quy hoạch')) return overrides.arch || COMBOS.archV;
  if (n.includes('thiết kế')) return overrides.design || COMBOS.designH;
  if (n.includes('mầm non')) return overrides.preschool || COMBOS.preschool;
  if (n.includes('thể chất') || n.includes('thể thao')) return overrides.sports || COMBOS.sportsT;
  if (n.includes('thanh nhạc') || n.includes('piano')) return overrides.music || ['N00', 'M20'];
  if (n.includes('đạo diễn')) return ['M20', 'M21'];
  if (n.includes('sư phạm ngữ văn') || n.includes('sư phạm lịch sử') || n.includes('sư phạm địa lý') || n.includes('chính trị')) {
    return overrides.eduSocial || COMBOS.eduLit;
  }
  if (n.includes('sư phạm tiếng anh')) return overrides.eduEng || COMBOS.eduEng;
  if (n.includes('sư phạm sinh') || n.includes('sư phạm hóa')) return COMBOS.bioMed;
  if (n.includes('tiếng trung')) return ['D01', 'D04', 'D14', 'D15'];
  if (n.includes('tiếng nhật') || n.includes('nhật bản')) return ['D01', 'D06', 'D14', 'D15'];
  if (n.includes('tiếng hàn') || n.includes('hàn quốc')) return ['D01', 'DD2', 'D14', 'D15'];
  if (n.includes('tiếng pháp')) return ['D01', 'D03', 'D14', 'D15'];
  if (n.includes('tiếng đức')) return ['D01', 'D05', 'D14', 'D15'];
  if (n.includes('tiếng nga')) return ['D01', 'D02', 'D14', 'D15'];
  const map = {
    it: overrides.it || COMBOS.stemIt,
    engineering: overrides.engineering || COMBOS.stemEng,
    science: overrides.science || COMBOS.stemEng,
    bio: overrides.bio || COMBOS.bioAgri,
    environment: overrides.environment || ['A00', 'A01', 'B00', 'D01', 'D07'],
    health: overrides.health || COMBOS.bioMed,
    business: overrides.business || COMBOS.bizStd,
    law: overrides.law || COMBOS.lawStd,
    social: overrides.social || COMBOS.socialStd,
    language: overrides.language || COMBOS.langStd,
    media: overrides.media || COMBOS.mediaStd,
    tourism: overrides.tourism || ['A01', 'C00', 'D01', 'D14', 'D15'],
    education: overrides.education || COMBOS.eduMath,
    sports: overrides.sports || COMBOS.sportsT,
  };
  return map[major.field] || COMBOS.bizStd;
}

const SCHOOL_SPECS = {
  // === ĐHQG-HCM ===
  USSH: {
    source: 'https://hcmussh.edu.vn/bai-viet/truong-dh-khxh-nv-dhqg-hcm-cong-bo-diem-chuan-xet-tuyen-dai-hoc-chinh-quy-nam-2026-45197',
    combinationSource: 'https://hcmussh.edu.vn/tuyensinh',
    summary: 'PT500 xét tuyển tổng hợp theo 3 nhóm đối tượng (ĐT01/ĐT02/ĐT03) cho Chương trình Chuẩn; điểm công bố trên thang 100.',
    formula: 'ĐT01: 45% THPT + 45% ĐGNL + 10% HB; ĐT02: 90% THPT + 10% HB; ĐT03: 90% ĐGNL + 10% HB (+ điểm cộng, ưu tiên).',
    requirements: [
      'Hệ thống tự động chọn tổ hợp điểm thi THPT và học bạ 3 năm cao nhất trong danh mục hợp lệ của từng ngành (hai thành phần không bắt buộc trùng tổ hợp).',
      'Xét đủ thí sinh theo 3 nhóm ĐT01 (có cả THPT và ĐGNL ĐHQG-HCM), ĐT02 (chỉ có THPT) và ĐT03 (chỉ có ĐGNL ĐHQG-HCM).',
      'Áp dụng cho Chương trình Chuẩn; chương trình Chuẩn quốc tế và liên kết 2+2 có điều kiện ngoại ngữ riêng.',
    ],
    needs: ['Điểm học bạ 3 năm THPT của các môn trong tổ hợp', 'Điểm ĐGNL ĐHQG-HCM (nếu dự tuyển nhóm ĐT01/ĐT03) và chứng chỉ ngoại ngữ/ưu tiên'],
    combos: (m) => defaultFieldCombos(m, {
      byName: [
        ['báo chí', ['C00', 'D01', 'D14', 'D15']],
        ['tâm lý học', ['B00', 'C00', 'D01', 'D14']],
        ['đô thị học', ['A01', 'C00', 'D01', 'D14']],
        ['địa lý', ['A00', 'C00', 'D01', 'D15']],
        ['quản trị', ['A01', 'C00', 'D01', 'D14']],
        ['du lịch', ['C00', 'D01', 'D14', 'D15']],
      ],
    }),
  },
  UEL: {
    source: 'https://tuyensinh.uel.edu.vn/truong-dai-hoc-kinh-te-luat-cong-bo-ket-qua-tuyen-sinh-dai-hoc-chinh-quy-nam-2026/',
    combinationSource: 'https://tuyensinh.uel.edu.vn/dao-tao/dai-hoc-chinh-quy/',
    summary: 'Phương thức xét tuyển tổng hợp năm 2026 theo chủ trương ĐHQG-HCM, áp dụng chung 6 tổ hợp môn kinh tế – luật.',
    formula: 'Điểm học lực /100 = 55% × ĐGNL ĐHQG-HCM quy đổi + 35% × THPT quy đổi + 10% × Học bạ 3 năm quy đổi (+ điểm cộng, ưu tiên).',
    requirements: [
      'Áp dụng chung 06 tổ hợp: A00, A01, D01, D07, X25, X26 cho cả chương trình tiếng Việt và chương trình tiếng Anh.',
      'Các thành phần ĐGNL, THPT và học bạ 3 năm đều được chuẩn hóa về thang 100 trước khi nhân trọng số 55%–35%–10%.',
      'Chứng chỉ tiếng Anh quốc tế, giải học sinh giỏi và diện ưu tiên ĐHQG-HCM được tính vào điểm cộng theo đề án UEL 2026.',
    ],
    needs: ['Điểm ĐGNL ĐHQG-HCM 2026, điểm thi THPT 2026 và học bạ 3 năm THPT', 'Minh chứng chứng chỉ ngoại ngữ quốc tế hoặc giải thưởng (nếu có)'],
    combos: () => ['A00', 'A01', 'D01', 'D07', 'X25', 'X26'],
  },
  IU: {
    source: 'https://tuyensinh.hcmiu.edu.vn/tuyen-sinh/thong-bao-muc-diem-trung-tuyen-vao-cac-nganh-theo-phuong-thuc-xet-tuyen-tong-hop-nam-2026-phuong-thuc-2/',
    combinationSource: 'https://tuyensinh.hcmiu.edu.vn/',
    summary: 'Xét tuyển tổng hợp (~99% chỉ tiêu) thang 100 cho chương trình do IU cấp bằng; giảng dạy hoàn toàn bằng tiếng Anh.',
    formula: 'ĐXT /100 = k1 × THPT + k2 × ĐGNL ĐHQG-HCM + k3 × Học bạ 3 năm + Điểm cộng + Điểm ưu tiên (quy đổi về thang 100).',
    requirements: [
      'Ngưỡng nhận hồ sơ chung đối với các chương trình do Trường ĐH Quốc tế cấp bằng là từ 50/100 điểm trở lên.',
      'Chứng chỉ tiếng Anh quốc tế (IELTS, TOEFL iBT...) được quy đổi điểm tiếng Anh trong tổ hợp (ví dụ IELTS ≥ 7.0 đạt tối đa 10) hoặc tính điểm cộng.',
      'Chương trình giảng dạy bằng tiếng Anh; chương trình liên kết đối tác nước ngoài yêu cầu tối thiểu IELTS 5.5 hoặc hoàn thành chuẩn tiếng Anh trong 12 tháng.',
    ],
    needs: ['Điểm học bạ 3 năm THPT và điểm ĐGNL ĐHQG-HCM 2026 (nếu có)', 'Chứng chỉ tiếng Anh quốc tế (IELTS/TOEFL) để xét quy đổi/điểm cộng'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'X06', 'X26', 'D01'],
      engineering: ['A00', 'A01', 'D01', 'D07'],
      business: ['A00', 'A01', 'D01', 'D07', 'X25'],
      bio: ['A00', 'A02', 'B00', 'B08', 'D07'],
      language: ['D01', 'A01', 'D14', 'D15'],
    }),
  },
  UHS: {
    source: 'https://www.uhsvnu.edu.vn/vi/search/diem-trung-tuyen-dai-hoc-nam-2026-10082026',
    combinationSource: 'https://www.uhsvnu.edu.vn/vi/tuyen-sinh-dao-tao/dai-hoc/chuong-trinh-dao-tao',
    summary: 'Phương thức 500 xét tuyển tổng hợp thang 100 khối Khoa học Sức khỏe ĐHQG-HCM (50% ĐGNL – 30% THPT – 20% Học bạ).',
    formula: 'ĐXT /100 = 50% × ĐGNL ĐHQG-HCM + 30% × THPT + 20% × Học bạ 3 năm + Điểm cộng + Điểm ưu tiên.',
    requirements: [
      'Ngưỡng nhận hồ sơ thi THPT 2026 (KV3, không nhân hệ số): Y khoa & Răng–Hàm–Mặt ≥ 22,0; Dược học & Y học cổ truyền ≥ 20,0; Điều dưỡng ≥ 18,0.',
      'Các thành phần ĐGNL, THPT và học bạ 3 năm lớp 10–12 được quy đổi về thang 100 theo đề án UHS.',
      'Áp dụng điểm cộng cho chứng chỉ tiếng Anh quốc tế, SAT và học sinh trường chuyên/năng khiếu theo danh sách ĐHQG-HCM.',
    ],
    needs: ['Điểm ĐGNL ĐHQG-HCM 2026 và điểm học bạ 3 năm theo tổ hợp', 'Đối chiếu ngưỡng ĐBCL đầu vào khối sức khỏe và minh chứng ưu tiên/IELTS/SAT'],
    combos: (m) => m.code === '7720201' ? ['A00', 'B00', 'D07'] : ['B00', 'B08', 'A02'],
  },
  AGU: {
    source: 'https://tuyensinh.agu.edu.vn/',
    combinationSource: 'https://tuyensinh.agu.edu.vn/',
    summary: 'Xét tuyển tổng hợp ĐHQG-HCM thang 100 (THPT, ĐGNL ĐHQG-HCM, Học bạ) kết hợp xét tuyển thẳng; giữ lưu ý nguồn thứ cấp cho các mã chưa công bố đủ.',
    formula: 'ĐXT /100 = w1 × THPT + w2 × ĐGNL ĐHQG-HCM + w3 × Học bạ 3 năm (+ điểm cộng, ưu tiên theo nhóm ngành; phổ biến 40%–40%–20% hoặc 45%–45%–10%).',
    requirements: [
      'Áp dụng 02 phương thức chính năm 2026: Xét tuyển thẳng theo quy chế Bộ GD&ĐT và Xét tuyển tổng hợp thang 100.',
      'Tổ hợp môn được xác định theo từng nhóm ngành Sư phạm, Nông nghiệp – Thủy sản, Kinh tế – Luật và Công nghệ.',
      'Các ngành ngoài nhóm Triết học/Chính trị học/Giáo dục chính trị cần đối chiếu thêm đề án gốc tại tuyensinh.agu.edu.vn khi xác nhận điểm chuẩn.',
    ],
    needs: ['Điểm học bạ 3 năm THPT và điểm ĐGNL ĐHQG-HCM 2026 (nếu có)', 'Đối chiếu cổng tuyensinh.agu.edu.vn cho trọng số và tổ hợp từng ngành'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A01', 'D01', 'D07', 'X01', 'X25', 'X26'],
      it: ['A00', 'A01', 'C01', 'D01'],
      eduEng: ['A01', 'D01', 'D09', 'D10', 'D14', 'X26', 'X27', 'X28'],
    }),
  },

  // === TRỌNG ĐIỂM MIỀN NAM ===
  CTU: {
    source: 'https://tuyensinh.ctu.edu.vn/chuong-trinh-dai-tra/177-thong-tin/1163-thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-nam-2026.html',
    combinationSource: 'https://tuyensinh.ctu.edu.vn/chuong-trinh-dai-tra/177-thong-tin/841-danh-muc-nganh-va-chi-tieu-tuyen-sinh-dhcq.html',
    summary: 'Quy đổi tương đương theo bách phân vị (TB 2156/TB-ĐHCT-ĐT) giữa THPT, V-SAT và Học bạ về chung mặt bằng xét tuyển thang 30.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn THPT (hoặc điểm V-SAT nội suy bách phân vị sang THPT: y = c + (x − a)/(b − a) × (d − c)) + Điểm ưu tiên.',
    requirements: [
      'Danh mục tổ hợp THPT và tổ hợp V-SAT khác nhau ở một số mã ngành; V-SAT phải thi đủ 3 môn thuộc tổ hợp hợp lệ.',
      'Các mã hậu tố H học tại khu Hòa An (Hậu Giang), mã hậu tố S học tại khu Sóc Trăng theo thông báo tuyển sinh 2026.',
      'Các ngành Kiến trúc/Giáo dục Mầm non/Giáo dục Thể chất yêu cầu thi thêm môn năng khiếu theo tổ hợp V/M/T.',
    ],
    needs: ['Xác định cơ sở đào tạo (Cần Thơ, Hậu Giang hay Sóc Trăng) và tổ hợp đúng phương thức THPT/V-SAT'],
  },
  CTUMP: {
    source: 'https://www.ctump.edu.vn/Default.aspx?tabid=1085',
    combinationSource: 'https://www.ctump.edu.vn/Default.aspx?tabid=1085',
    summary: 'Xét kết quả thi tốt nghiệp THPT 2026 và V-SAT cho khối Khoa học Sức khỏe ĐBSCL; tuân thủ ngưỡng đảm bảo chất lượng đầu vào 2026.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn theo tổ hợp quy định (không nhân hệ số) + Điểm ưu tiên khu vực/đối tượng.',
    requirements: [
      'Ngưỡng ĐBCL đầu vào 2026 (đã gồm ưu tiên): Y khoa & Răng–Hàm–Mặt 22,0; Dược học & Y học cổ truyền 20,0; Điều dưỡng, Hộ sinh, YHDP, Xét nghiệm, Hình ảnh, PHCN 18,0; Dinh dưỡng, YTCC, Kỹ thuật Y sinh, Tâm lý học 15,0.',
      'Thí sinh phải có đủ sức khỏe để học tập theo quy định hiện hành đối với khối ngành sức khỏe.',
      'Y khoa, Răng–Hàm–Mặt và Y học cổ truyền chỉ xét duy nhất tổ hợp B00.',
    ],
    needs: ['Đối chiếu ngưỡng điểm sàn từng ngành và hồ sơ sức khỏe theo quy định của CTUMP'],
  },
  UMP: {
    source: 'https://ump.edu.vn/tuyen-sinh-dao-tao/dai-hoc/tuyen-sinh/10836/thong-bao-diem-trung-tuyen-dai-hoc-he-chinh-quy-nam-2026',
    combinationSource: 'https://ump.edu.vn/tuyen-sinh-dao-tao/dai-hoc/tuyen-sinh/10836/thong-bao-diem-trung-tuyen-dai-hoc-he-chinh-quy-nam-2026',
    summary: 'Năm 2026 UMP chỉ xét duy nhất điểm thi tốt nghiệp THPT tổ hợp B00; bỏ phương thức kết hợp IELTS/SAT, chuyển sang cộng điểm khuyến khích.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn thi tốt nghiệp THPT (tổ hợp B00) + Điểm khuyến khích IELTS/SAT (tối đa 1,5) + Điểm ưu tiên.',
    requirements: [
      'Không sử dụng phương thức xét học bạ, ĐGNL hay xét tuyển kết hợp độc lập; thí sinh bắt buộc dự thi tốt nghiệp THPT tổ hợp B00 (Toán, Hóa, Sinh).',
      'IELTS ≥ 6.0 hoặc SAT ≥ 1340/1600 được cộng điểm khuyến khích tối đa 1,5/30 điểm; không quy đổi chứng chỉ thay thế môn thi THPT.',
      'Đạt ngưỡng đảm bảo chất lượng đầu vào khối ngành sức khỏe năm 2026 do Bộ GD&ĐT và UMP công bố.',
    ],
    needs: ['Điểm thi THPT tổ hợp B00 năm 2026 và chứng chỉ IELTS/SAT (nếu xét điểm khuyến khích)'],
  },
  PNTU: {
    source: 'https://pnt.edu.vn/',
    combinationSource: 'https://pnt.edu.vn/',
    summary: 'Chỉ xét điểm thi tốt nghiệp THPT 2026 (thang 30, không xét học bạ hay ĐGNL); áp dụng ngưỡng ĐBCL 2026 nghiêm ngặt và tiêu chí phụ môn Toán.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn thi tốt nghiệp THPT theo tổ hợp + Điểm ưu tiên; xét tiêu chí phụ điểm Toán khi đồng điểm.',
    requirements: [
      'Ngưỡng nhận hồ sơ 2026 (KV3, không nhân hệ số, không ưu tiên): Y khoa & Răng–Hàm–Mặt 22,50; Dược học 20,50; Điều dưỡng 18,00.',
      'Hạnh kiểm lớp 12 xếp loại Khá trở lên, tốt nghiệp THPT và đủ sức khỏe học tập khối ngành sức khỏe.',
      'Không phân biệt chương trình GDPT 2006 và 2018; sử dụng tiêu chí phụ môn Toán (Y khoa ≥ 7,75; RHM ≥ 8,25; Dược ≥ 7,25; Điều dưỡng ≥ 6,00).',
    ],
    needs: ['Điểm thi tốt nghiệp THPT 2026 đạt ngưỡng sàn và kết quả hạnh kiểm lớp 12'],
  },
  UEH: {
    source: 'https://tuyensinh.ueh.edu.vn/bai-viet/ueh-cong-bo-ket-qua-xet-tuyen-khoa-52-dai-hoc-chinh-quy-nam-2026-gia-tang-co-hoi-hoc-tap-quoc-te/',
    combinationSource: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
    summary: 'Phương thức xét tuyển tích hợp (95% chỉ tiêu) thang 100 tại cơ sở TP.HCM (KSA): 60% điểm thi + 40% GPA THPT có trọng số.',
    formula: 'ĐXT /100 = 60% × Điểm thi (max THPT quy đổi / ĐGNL ĐHQG-HCM) + 40% × [(ĐTB10×1 + ĐTB11×2 + ĐTB12×3)/6 quy đổi] + Điểm cộng (≤10%) + Ưu tiên.',
    requirements: [
      'Ngưỡng nhận hồ sơ tại cơ sở TP.HCM (KSA) là 65/100 điểm (chưa tính điểm cộng và ưu tiên; cơ sở UEH Mekong KSV là 60/100).',
      'Thành phần điểm thi cho phép chọn phương án có lợi nhất giữa thi tốt nghiệp THPT (Toán hệ số 2 ở đa số ngành) và ĐGNL ĐHQG-HCM.',
      'Điểm cộng tối đa 10% dành cho IELTS ≥ 6.0, TOEFL iBT ≥ 73, TOEIC 4 kỹ năng ≥ 785, giải HSG cấp tỉnh hoặc học sinh trường chuyên.',
    ],
    needs: ['Điểm trung bình cả năm lớp 10, 11, 12 để tính 40% GPA có trọng số', 'Chứng chỉ tiếng Anh quốc tế / HSG (nếu xét điểm cộng tối đa 10%)'],
    combos: (m) => m.field === 'it' ? ['A00', 'A01', 'D01', 'D07', 'X26'] : ['A00', 'A01', 'D01', 'D07', 'D09'],
  },
  HCMUE: {
    source: 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27828&lang=vi&site=183',
    combinationSource: 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27820&lang=vi&site=183',
    summary: 'Xét tuyển theo tổ hợp gốc THPT và phương thức kết hợp học bạ với ĐGNL chuyên biệt H-SCA tại trụ sở chính SPS.',
    formula: 'PT THPT /30 = Tổng 3 môn tổ hợp gốc + Ưu tiên (tổ hợp khác áp độ lệch); PT H-SCA /30 = Điểm bài thi H-SCA môn chính (≥5,0) kết hợp 2 môn học bạ.',
    requirements: [
      'Thí sinh dự tuyển bằng H-SCA phải đạt điểm bài thi chuyên biệt môn chính từ 5,0/10 trở lên.',
      'Điểm chuẩn công bố theo tổ hợp gốc tại trụ sở chính TP.HCM (SPS); các tổ hợp khác áp dụng bảng độ lệch riêng của trường.',
      'Học sinh các ngành đào tạo giáo viên phải đáp ứng ngưỡng học lực lớp 12 loại Tốt/Giỏi hoặc điểm xét tốt nghiệp ≥ 8,5 khi xét học bạ/kết hợp.',
    ],
    needs: ['Điểm bài thi H-SCA 2026 (nếu dùng phương thức ĐGNL chuyên biệt) và học lực lớp 12', 'Đối chiếu bảng độ lệch tổ hợp nếu không dùng tổ hợp gốc'],
  },
  HCMUTE: {
    source: 'https://tuyensinh.hcmute.edu.vn/#/dh-chinh-quy/thong-tin-tuyen-sinh-dh-chinh-quy/HCM-UTE-CONG-BO-DIEM-CHUAN-TRUNG-TUYEN-CAC-NGANH-DAI-HOC-CHINH-QUY-NAM-2026-1786270438230',
    combinationSource: 'https://tuyensinh.hcmute.edu.vn/',
    summary: 'Xét tuyển kết hợp đa tiêu chí (THPT, Học bạ, ĐGNL ĐHQG-HCM) cho chương trình tiếng Việt mã hậu tố V.',
    formula: 'ĐXT /30 = max(THPT; 0,8 × Học bạ; 0,8 × ĐGNL ĐHQG-HCM quy đổi) + Điểm cộng (≤3) + Điểm ưu tiên (tối đa 30).',
    requirements: [
      'Áp dụng cho chương trình đào tạo tiếng Việt (mã hậu tố V theo QĐ 76/QĐ-HĐTSĐHCQ ngày 09/08/2026).',
      'Ngưỡng nhận hồ sơ thi THPT 2026: Sư phạm và Luật ≥ 20,0; các ngành khác ≥ 15,0 (ngành Vi mạch bán dẫn yêu cầu top 20% Toán & top 25% tổ hợp).',
      'Điểm cộng tối đa 3,0/30 cho giải HSG cấp tỉnh/quốc gia, trường chuyên/năng khiếu; chứng chỉ IELTS được quy đổi điểm Tiếng Anh trong tổ hợp.',
    ],
    needs: ['Điểm học bạ và ĐGNL ĐHQG-HCM để xét nhánh hệ số tương quan 0,8', 'Minh chứng học sinh trường chuyên/HSG/IELTS (nếu có)'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A01', 'C00', 'D01', 'D14', 'D15'],
      education: ['A00', 'A01', 'D01', 'X07'],
    }),
  },
  ULAW: {
    source: 'https://tuyensinh.hcmulaw.edu.vn/thong-tin-tuyen-sinh-dai-hoc/cong-bo-diem-xet-trung-tuyen-trinh-do-dai-hoc-hinh-thuc-dao-tao-chinh-quy-nam-2026-776.html',
    combinationSource: 'https://hcmulaw.edu.vn/vi/chuong-trinh-dao-tao-534/cac-chuong-trinh-dao-tao-he-cu-nhan',
    summary: 'Áp dụng 05 phương thức (THPT, Học bạ kết hợp IELTS/SAT, Học bạ trường ưu tiên ĐHQG, V-SAT, Xét thẳng) quy đổi tương đương thang 30.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn quy đổi (hoặc V-SAT/Học bạ + quy đổi IELTS ≥ 5.5 / SAT) + Điểm cộng + Điểm ưu tiên.',
    requirements: [
      'Phương thức xét tuyển kết hợp chấp nhận IELTS ≥ 5.5 (hoặc SAT) kết hợp điểm học bạ THPT theo bảng quy đổi của ULAW.',
      'Các phương thức học bạ diện ưu tiên xét tuyển áp dụng cho học sinh thuộc danh sách trường THPT của ĐHQG-HCM.',
      'Lưu ý trọng số và ngưỡng riêng đối với các tổ hợp C00 và nhóm ngành Luật theo thông báo tuyển sinh chính thức 2026.',
    ],
    needs: ['Chứng chỉ IELTS/SAT hoặc kết quả V-SAT 2026 (nếu xét tuyển kết hợp)', 'Kiểm tra trọng số môn Toán/Ngữ văn theo từng tổ hợp xét tuyển của ULAW'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A00', 'A01', 'C00', 'D01', 'D03', 'D04', 'D06', 'D07', 'X25', 'X78'],
      business: ['A00', 'A01', 'C01', 'C03', 'C04', 'D01', 'D07', 'X25', 'X78'],
      language: ['D01', 'D09', 'D10', 'D14', 'D15', 'X25', 'X78'],
    }),
  },
  NLU: {
    source: 'https://ts.hcmuaf.edu.vn/vn/tin-tuc/span-style-color-red-diem-trung-tuyen-diem-chuan-cac-nganh-dao-tao-trinh-do-dai-hoc-va-nganh-giao-duc-mam-non-trinh-do-c-60570',
    combinationSource: 'https://ts.hcmuaf.edu.vn/vn/tin-tuc/nganh-dao-tao-60362',
    summary: 'Xét độc lập THPT 2026, THPT kết hợp học bạ/IELTS, Học bạ 6 học kỳ và ĐGNL ĐHQG-HCM tại cơ sở chính TP.HCM.',
    formula: 'PT THPT /30 = Tổng 3 môn tổ hợp + Ưu tiên; PT Học bạ /30 = Tổng ĐTB 6 học kỳ (lớp 10, 11, 12) của 3 môn + Ưu tiên; PT ĐGNL /1200 = Tổng ĐGNL + Ưu tiên.',
    requirements: [
      'Phương thức xét học bạ tính điểm trung bình cả 6 học kỳ (lớp 10, 11, 12) cho từng môn trong tổ hợp, làm tròn 2 chữ số thập phân.',
      'Phương thức THPT kết hợp cho phép thay thế 1 môn trong tổ hợp (không phải Toán hoặc Ngữ văn) bằng học bạ hoặc quy đổi IELTS/TOEFL ITP.',
      'Áp dụng cho cơ sở chính tại TP.HCM (không tính phân hiệu Gia Lai, Ninh Thuận).',
    ],
    needs: ['Điểm trung bình 6 học kỳ THPT của 3 môn trong tổ hợp hoặc điểm ĐGNL ĐHQG-HCM 2026'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'D01', 'X06'],
      engineering: ['A00', 'A01', 'C01', 'D01'],
    }),
  },
  OU: {
    source: 'https://tuyensinh.ou.edu.vn/thong-bao-diem-chuan-trung-tuyen-va-ket-qua-trung-tuyen-vao-dai-hoc-chinh-quy-nam-2026',
    combinationSource: 'https://tuyensinh.ou.edu.vn/thong-tin-nganh-khoa-1581036727',
    summary: 'Áp dụng 06 phương thức (THPT, Học bạ ĐTBMCN 3 năm, ĐGNL ĐHQG-HCM, V-SAT, Chứng chỉ quốc tế IB/A-Level/SAT, Xét thẳng) quy đổi chung về thang 30.',
    formula: 'ĐXT /30 = Tổng 3 môn (THPT / V-SAT / ĐTBMCN 3 năm quy đổi tương đương) + Điểm xét thưởng (0,5–1,0) + Điểm ưu tiên giảm tuyến tính từ 22,5.',
    requirements: [
      'Các phương thức Học bạ, ĐGNL ĐHQG-HCM, V-SAT, SAT (≥1100), IB (≥26), A-Level (≥C) được quy đổi về thang 30 chung của kỳ thi THPT.',
      'Thí sinh trường chuyên/năng khiếu hoặc HSG cấp tỉnh được cộng điểm xét thưởng 0,5–1,0; chứng chỉ ngoại ngữ quốc tế được quy đổi/cộng thưởng.',
      'Không sử dụng kết quả thi tốt nghiệp THPT bảo lưu từ các năm trước; điểm chuẩn công bố chung cho mọi tổ hợp của ngành.',
    ],
    needs: ['Điểm trung bình môn cả năm lớp 10–12 (nếu xét học bạ) hoặc điểm ĐGNL/V-SAT/SAT 2026'],
    combos: (m) => defaultFieldCombos(m),
  },
  SGU: {
    source: 'https://tuyensinh.sgu.edu.vn/index.php/tuyen-sinh/diem-san-diem-trung-tuyen/nam-2026/thong-bao-diem-trung-tuyen-dot-1-ki-tuyen-sinh-dai-hoc-he-chinh-quy-nam-2026',
    combinationSource: 'https://tuyensinh.sgu.edu.vn/index.php/tuyen-sinh/thong-tin-de-an-tuyen-sinh/nam-2026/thong-tin-tuyen-sinh-nam-2026-chinh-thuc',
    summary: 'Quy đổi bách phân vị các phương thức (THPT, V-SAT, ĐGNL ĐHQG-HCM) về thang 30 theo Thông báo 1098/TB-HĐTS; kiểm soát chặt ngưỡng Sư phạm & Luật.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn quy đổi tương đương (THPT hoặc V-SAT/ĐGNL quy đổi bách phân vị) + Điểm ưu tiên.',
    requirements: [
      'Điểm chuẩn đợt 1 năm 2026 được công bố ở trạng thái đã quy đổi về thang 30 (thpt-equivalent) cho tất cả phương thức xét tuyển.',
      'Các ngành Sư phạm áp dụng điểm sàn riêng (Quản lý giáo dục 16,0; đa số Sư phạm 20,0; Sư phạm Toán 23,0) và ngưỡng môn chính theo quy chế.',
      'Ngành Luật áp dụng chuẩn đầu vào theo QĐ 678/QĐ-BGDĐT (Toán/Văn ≥ 60% thang điểm tối đa, tức ≥ 90/150 điểm V-SAT).',
    ],
    needs: ['Điểm thi THPT 2026 hoặc điểm V-SAT/ĐGNL 2026 và đối chiếu bảng quy đổi bách phân vị tại tuyensinh.sgu.edu.vn'],
    combos: (m) => defaultFieldCombos(m, {
      byName: [['lịch sử', ['C00', 'C03', 'D14']], ['địa lý', ['A07', 'C00', 'C04', 'D15']]],
    }),
  },
  HUB: {
    source: 'https://tuyensinh.hub.edu.vn/tin-tuyen-sinh/thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-nam-2026',
    combinationSource: 'https://tuyensinh.hub.edu.vn/tin-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026-truong-dai-hoc-ngan-hang-tp-hcm-ma-truong-nhs',
    summary: 'Kết hợp THPT, V-SAT và Tổng hợp (Học bạ + thành tích/chứng chỉ) quy đổi bách phân vị về chung một thang 30.',
    formula: 'ĐXT /30 = Điểm quy đổi bách phân vị (THPT / Tổng hợp học bạ + IELTS/HSG / V-SAT 3 môn thi nhiều đợt lấy cao nhất) + Điểm ưu tiên.',
    requirements: [
      'Phương thức V-SAT cho phép thi nhiều đợt (tháng 3–5/2026) và chọn kết quả cao nhất của 3 môn theo tổ hợp xét tuyển.',
      'Phương thức tổng hợp yêu cầu kết quả học tập cả năm lớp 10, 11, 12 đạt từ Khá trở lên và quy đổi IELTS/HSG/trường chuyên.',
      'Ngưỡng nhận hồ sơ tương đương từ 15,0/30 trở lên; các chương trình Đặc biệt/Elite có yêu cầu tiếng Anh (IELTS ≥ 5.5) riêng.',
    ],
    needs: ['Điểm học bạ lớp 10–12, kết quả V-SAT (nếu có) và chứng chỉ IELTS/HSG để tính thành phần tổng hợp'],
    combos: () => ['A00', 'A01', 'D01', 'D07', 'D09', 'D10'],
  },
  UFM: {
    source: 'https://tuyensinh.ufm.edu.vn/',
    combinationSource: 'https://tuyensinh.ufm.edu.vn/',
    summary: 'Xét tuyển 05 phương thức độc lập (THPT, Học bạ, ĐGNL ĐHQG-HCM, V-SAT, Xét thẳng) quy đổi tương đương về thang 30; bắt buộc có môn Toán trong tổ hợp.',
    formula: 'ĐXT /30 = Điểm quy đổi tương đương phương thức (THPT / ĐGNL / Học bạ / V-SAT) + Điểm cộng + Điểm ưu tiên (chương trình tiếng Anh nhân hệ số 2 Toán).',
    requirements: [
      'Mọi tổ hợp xét tuyển tại UFM bắt buộc có môn Toán; chương trình Tiếng Anh toàn phần/định hướng quốc tế nhân hệ số 2 môn Toán rồi quy về thang 30.',
      'Ngưỡng nhận hồ sơ chung từ 16,0/30 điểm cho tất cả các phương thức (trừ ngành Luật kinh tế áp dụng ngưỡng riêng của khối Pháp luật).',
      'Tách biệt mã/ngưỡng điểm chuẩn giữa Chương trình Chuẩn và Chương trình Tích hợp.',
    ],
    needs: ['Điểm môn Toán và 2 môn tổ hợp theo phương thức THPT/Học bạ/ĐGNL/V-SAT; xác định rõ hệ Chuẩn hay Tích hợp'],
    combos: (m) => m.field === 'language'
      ? ['D01', 'D09', 'D10', 'D14', 'D15']
      : m.field === 'law'
        ? ['A00', 'A01', 'D01', 'D07', 'X25']
        : ['A00', 'A01', 'D01', 'D07', 'X01', 'X25'],
  },
  UAH: {
    source: 'https://www.uah.edu.vn/diem-chuan-trung-tuyen-cac-chuong-trinh-dao-tao-trinh-do-dai-hoc-hinh-thuc-dao-tao-chinh-quy-nam-2026',
    combinationSource: 'https://www.uah.edu.vn/tuyen-sinh-dai-hoc-chinh-quy-nam-2026',
    summary: 'Kết hợp điểm văn hóa (THPT / ĐGNL ĐHQG-HCM quy đổi / Học bạ trường chuyên) với kỳ thi môn Năng khiếu vẽ do UAH tổ chức.',
    formula: 'ĐXT /30 = Điểm văn hóa (THPT hoặc ĐGNL quy đổi /30 hoặc học bạ chuyên) + Điểm thi năng khiếu Vẽ Mỹ thuật / Vẽ Trang trí màu (theo hệ số tổ hợp V/H) + Ưu tiên.',
    requirements: [
      'Các ngành Kiến trúc, Quy hoạch vùng và đô thị xét khối V (môn Vẽ Mỹ thuật); Nội thất, Đồ họa, Thời trang xét khối H (môn Vẽ Trang trí màu).',
      'Năm 2026 UAH tổ chức 01 đợt thi năng khiếu duy nhất ngày 30–31/05/2026 tại TP.HCM.',
      'Phương thức xét học bạ chỉ áp dụng cho học sinh tốt nghiệp tại các trường THPT chuyên/năng khiếu toàn quốc kết hợp điểm thi vẽ.',
    ],
    needs: ['Kết quả thi môn Năng khiếu Vẽ Mỹ thuật / Vẽ Trang trí màu tại UAH (đối với các ngành khối V, H)'],
    combos: (m) => defaultFieldCombos(m, {
      engineering: ['A00', 'A01', 'C01', 'D01'],
      exact: { 'UAH-002': ['V00', 'V01', 'V02'] },
    }),
  },
  TDTU: {
    source: 'https://admission.tdtu.edu.vn/dai-hoc/diem-trung-tuyen-va-thu-tuc-nhap-hoc-trinh-do-dai-hoc-nam-2026',
    combinationSource: 'https://admission.tdtu.edu.vn/dai-hoc/nganh-hoc',
    summary: 'PT1 xét tuyển tổng hợp thang 100 (75% THPT + 25% Học bạ 6 học kỳ) và PT2 ĐGNL ĐHQG-HCM tại cơ sở Tân Hưng.',
    formula: 'PT1 /100 = (75% × THPT quy đổi + 25% × Học bạ 6 HK quy đổi) + Điểm cộng (≤10) + Điểm ưu tiên (giảm dần từ ngưỡng 75/100).',
    requirements: [
      'Điểm chuẩn PT1 công bố cho tổ hợp gốc (thường nhân hệ số 2 môn Toán hoặc Ngữ văn); các tổ hợp khác có mức chênh lệch riêng trong Phụ lục 1.',
      'Ngành có môn Năng khiếu (như Thiết kế đồ họa) bắt buộc dự thi môn Vẽ HHMT do chính TDTU tổ chức, không dùng điểm của trường khác.',
      'PT2 xét ĐGNL ĐHQG-HCM kèm điều kiện điểm thành phần/môn học theo Phụ lục 2; áp dụng cho chương trình tiêu chuẩn tại Tân Hưng.',
    ],
    needs: ['Điểm học bạ 6 học kỳ của 3 môn trong tổ hợp gốc và kiểm tra chênh lệch tổ hợp tại Phụ lục 1', 'Điểm thi Vẽ năng khiếu do TDTU tổ chức (nếu chọn ngành Thiết kế đồ họa)'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'C01', 'D01', 'D07', 'X26'],
      business: ['A00', 'A01', 'C01', 'C02', 'D01', 'D07'],
      law: ['C00', 'C01', 'C03', 'C04', 'D01', 'D14', 'D15'],
      tourism: ['C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'D14'],
    }),
  },
  HUIT: {
    source: 'https://ts.huit.edu.vn/tin-tuyen-sinh/diem-chuan-truong-dai-hoc-cong-thuong-tp-hcm-nam-2026',
    combinationSource: 'https://ts.huit.edu.vn/thong-bao/thong-tin-tuyen-sinh-dai-hoc-nam-2026',
    summary: 'Xét tuyển 05 phương thức độc lập (THPT, Học bạ 3 năm, ĐGNL ĐHQG-HCM, H-SCA kết hợp học bạ, Xét thẳng); không tổ chức xét tuyển sớm.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp (THPT hoặc trung bình 3 năm lớp 10–12) + Điểm ưu tiên (+ độ lệch tổ hợp nếu ngành quy định).',
    requirements: [
      'Không xét tuyển sớm; toàn bộ nguyện vọng đăng ký trên Hệ thống chung của Bộ GD&ĐT với mã trường DCT.',
      'Một số ngành đặc thù có quy định mức chênh lệch điểm chuẩn (từ 0,25 điểm) giữa các tổ hợp xét tuyển.',
      'Phương thức 5 kết hợp kết quả thi đánh giá năng lực chuyên biệt H-SCA của ĐH Sư phạm TP.HCM với học bạ THPT.',
    ],
    needs: ['Điểm học bạ 3 năm THPT (nếu xét PT2/PT5) hoặc điểm ĐGNL ĐHQG-HCM / H-SCA 2026'],
  },
  IUH: {
    source: 'https://iuh.edu.vn/vi/thong-bao/thong-bao-diem-trung-tuyen-bac-dai-hoc-he-chinh-quy-nam-2026-2236.html',
    combinationSource: 'https://tuyensinh.iuh.edu.vn/',
    summary: 'Phương thức 500 xét tuyển kết hợp (70% điểm max THPT/ĐGNL + 30% học bạ lớp 12) theo Thông báo 971/TB-ĐHCN; không dùng điểm TCTA.',
    formula: 'ĐXT /30 = max(0,7 × max(Đ_THPT; Đ_ĐGNL×30/Đ_TK) + 0,3 × Đ_HB12; Đ_THPT; Đ_ĐGNL×30/Đ_TK) + Điểm ưu tiên + Điểm cộng.',
    requirements: [
      'Áp dụng cho chương trình đại trà tại trụ sở chính TP.HCM (không gộp mức điểm thấp hơn của chương trình Tăng cường tiếng Anh TCTA).',
      'Ngưỡng nhận hồ sơ nguồn tuyển yêu cầu tổng điểm 3 môn thi tốt nghiệp THPT theo tổ hợp đạt tối thiểu 15,0/30.',
      'ĐGNL ĐHQG-HCM quy đổi theo tỷ lệ với điểm thủ khoa kỳ thi (Đ_TK) năm 2026; học bạ lấy trung bình 3 môn lớp 12.',
    ],
    needs: ['Điểm trung bình 3 môn lớp 12 và điểm ĐGNL ĐHQG-HCM 2026 (nếu có) để tính hàm max(XT1, XT2, XT3)'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'D01', 'X06', 'X26'],
      health: ['A00', 'B00', 'C08', 'D07'],
      design: ['H01', 'H02', 'D01', 'C04'],
    }),
  },
  'PTIT-HCM': {
    source: 'https://tuyensinh.ptit.edu.vn/thong-bao-diem-chuan-trung-tuyen-vao-dai-hoc-he-chinh-quy-nam-2026/',
    combinationSource: 'https://tuyensinh.ptit.edu.vn/de-an-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026/',
    summary: 'Áp dụng 05 phương thức (Xét tuyển tài năng/HSNL, SAT/ACT, ĐGNL/ĐGTD, IELTS+HB, THPT) với 05 tổ hợp không nhân hệ số.',
    formula: 'PT THPT /30 = M1 + M2 + M3 + Điểm cộng + Ưu tiên (giảm tuyến tính từ 22,5); PT HSNL /100 = Điểm học lực (≤60) + Điểm thành tích (≤40).',
    requirements: [
      'Sử dụng thống nhất 05 tổ hợp không nhân hệ số: A00, A01, D01, X06, X26 tùy ngành đào tạo.',
      'Chấp nhận đa dạng kỳ thi đánh giá năng lực/tư duy: ĐGNL ĐHQG-HCM, HSA ĐHQG-HN, TSA ĐHBK-HN, SPT ĐHSP-HN và SAT/ACT.',
      'Phương thức xét tuyển kết hợp yêu cầu chứng chỉ tiếng Anh quốc tế (IELTS/TOEFL) cùng kết quả học tập THPT.',
    ],
    needs: ['Điểm ĐGNL/HSA/TSA/SAT hoặc IELTS kết hợp học bạ 3 năm nếu không chỉ xét THPT'],
    combos: (m) => m.field === 'business' || m.field === 'media'
      ? ['A00', 'A01', 'D01', 'X26']
      : ['A00', 'A01', 'D01', 'X06', 'X26'],
  },
  UTC2: {
    source: 'https://tuyensinh.utc2.edu.vn/vi/thong-bao-ve-viec-cong-bo-diem-chuan-dai-hoc-chinh-quy-nam-2026-2460',
    combinationSource: 'https://tuyensinh.utc.edu.vn/',
    summary: 'Xét THPT (Toán hệ số 2 ở đa số ngành), Xét kết hợp học bạ 3 năm và ĐGNL ĐHQG-HCM tại Phân hiệu TP.HCM (mã GSA).',
    formula: 'PT1 /30 = [(Toán×2 + M2 + M3) × 3/4] + Điểm cộng + Ưu tiên (ngành Ngôn ngữ Anh không nhân hệ số Toán).',
    requirements: [
      'Đa số các ngành kỹ thuật – kinh tế nhân hệ số 2 môn Toán và quy về thang 30 theo công thức nhân 3/4.',
      'PT2 xét tuyển kết hợp học bạ 3 năm yêu cầu điểm thi THPT môn chủ trì ≥ 5,0 (Toán ứng dụng ≥ 6,0) và ĐTB mỗi môn từng năm ≥ 5,5.',
      'PT3 quy đổi điểm ĐGNL ĐHQG-HCM về thang 30 theo bảng quy đổi tương đương của nhà trường.',
    ],
    needs: ['Điểm học bạ 3 năm (mỗi môn ≥ 5,5) và kiểm tra điều kiện môn Toán thi THPT ≥ 5,0 nếu xét kết hợp'],
    combos: () => ['A00', 'A01', 'C01', 'D01', 'D07'],
  },
  UTH: {
    source: 'https://tuyensinh.ut.edu.vn/',
    combinationSource: 'https://tuyensinh.ut.edu.vn/',
    summary: 'Phương thức xét tuyển kết hợp UTH120 thang 1.200 điểm, tích hợp ĐGNL (hoặc điểm thay thế), Học bạ lớp 12 và thi tốt nghiệp THPT.',
    formula: 'UTH120 /1200 = 0,4 × max(k1×ĐGNL; k2×HB12; k3×THPT) + 0,3 × HB12 + 0,3 × THPT + Điểm ưu tiên.',
    requirements: [
      'Điểm sàn nhận hồ sơ thang UTH120 từ 600/1200 trở lên cho đa số ngành (một số chương trình đặc thù như Luật hàng hải yêu cầu từ 800/1200).',
      'Tách biệt mã và ngưỡng điểm chuẩn giữa Chương trình Tiên tiến (trụ sở chính) và Chương trình hoàn toàn bằng tiếng Anh (hậu tố E).',
      'Thí sinh chưa có ĐGNL ĐHQG-HCM/HN vẫn dự tuyển được bằng điểm thay thế từ học bạ lớp 12 và thi THPT theo hệ số quy đổi k2, k3.',
    ],
    needs: ['Điểm trung bình lớp 12 theo tổ hợp và điểm ĐGNL (nếu có) để tính công thức UTH120'],
    combos: (m) => m.field === 'language' ? ['D01', 'D09', 'D10', 'D14', 'D15'] : ['A00', 'A01', 'D01', 'D07', 'X26'],
  },
  VAA: {
    source: 'https://tuyensinh.vaa.edu.vn/',
    combinationSource: 'https://tuyensinh.vaa.edu.vn/',
    summary: 'Xét tuyển 05 phương thức (THPT, Học bạ 3 năm, ĐGNL ĐHQG-HCM/HN, SAT/ACT/IB, Xét thẳng); lưu ý mã chuyên ngành tách riêng khi đăng ký.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn theo tổ hợp (hoặc công thức trọng số (M1×3 + M2×2 + M3×1)/2 cho nhóm tổ hợp mới DT02) + Ưu tiên.',
    requirements: [
      'Các ngành Du lịch (7810103) và Điện tử – Viễn thông (7510302) chia nhiều chuyên ngành với mã xét tuyển hậu tố riêng.',
      'Thí sinh xét bằng Học bạ, ĐGNL hoặc chứng chỉ quốc tế cần đạt ngưỡng nguồn tuyển THPT từ 15,0/30 trở lên theo đề án VAA.',
      'Nhóm tổ hợp mới áp dụng trọng số 3–2–1 theo môn chính của từng chuyên ngành hàng không.',
    ],
    needs: ['Xác định đúng mã chuyên ngành cụ thể tại tuyensinh.vaa.edu.vn và điểm học bạ 3 năm (nếu xét học bạ)'],
    combos: (m) => defaultFieldCombos(m, {
      engineering: ['A00', 'A01', 'C01', 'D01', 'D07'],
      tourism: ['A01', 'C00', 'D01', 'D14', 'D15'],
    }),
  },
  HCMUNRE: {
    source: 'https://tuyensinh.hcmunre.edu.vn/quyet-dinh-ve-diem-trung-tuyen-dai-hoc-chinh-quy-dot-1-nam-2026.html',
    combinationSource: 'https://tuyensinh.hcmunre.edu.vn/nganh-tuyen-sinh',
    summary: 'Xét tuyển độc lập THPT (PT1), Học bạ theo tổ hợp và theo ĐTB năm (PT2), ĐGNL ĐHQG-HCM (PT3) và Xét thẳng (PT4).',
    formula: 'PT1 /30 = M1 + M2 + M3 + Ưu tiên; PT2 /30 = Tổng ĐTB 3 môn theo tổ hợp (hoặc ĐTB 3 năm THPT); PT3 /1200 = ĐGNL + Ưu tiên.',
    requirements: [
      'Hạnh kiểm các năm lớp 10, 11, 12 đạt từ Khá trở lên khi xét tuyển bằng học bạ THPT (PT2).',
      'Ngưỡng nhận hồ sơ thi THPT 2026 từ 15,0/30 trở lên; tổ hợp D01 cho phép quy đổi chứng chỉ tiếng Anh quốc tế theo quy định trường.',
      'PT2 có bảng điểm chuẩn riêng theo từng tổ hợp môn (B03/C01/C02/D01 so với X01/X02/X03/X04).',
    ],
    needs: ['Điểm học bạ lớp 10–12, hạnh kiểm 3 năm THPT và đối chiếu bảng điểm chuẩn PT2 theo đúng tổ hợp'],
  },
  TDMU: {
    source: 'https://tuyensinh.tdmu.edu.vn/',
    combinationSource: 'https://tuyensinh.tdmu.edu.vn/',
    summary: 'Xét THPT, Học bạ 3 năm (cả năm lớp 10–12) và ĐGNL ĐHQG-HCM/ĐHSP-HN; riêng khối Sư phạm chỉ xét điểm thi THPT 2026.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn không nhân hệ số (THPT hoặc ĐTB cả năm lớp 10, 11, 12) + Điểm cộng + Điểm ưu tiên.',
    requirements: [
      'Điểm sàn 2026: Nhóm Sư phạm & Luật ≥ 20,0 THPT (Luật xét học bạ ≥ 21,5, ĐGNL ĐHQG-HCM ≥ 750); các ngành khác ≥ 15,0 THPT / 16,5 học bạ / 600 ĐGNL.',
      'Các ngành đào tạo giáo viên (như Sư phạm Toán học) chỉ xét duy nhất phương thức thi tốt nghiệp THPT 2026, không xét học bạ hay ĐGNL.',
      'Phương thức xét học bạ tính trung bình cộng điểm cả năm của cả 3 năm lớp 10, 11 và 12 theo tổ hợp môn.',
    ],
    needs: ['Điểm trung bình cả năm lớp 10, 11, 12 (với ngành ngoài Sư phạm) hoặc điểm ĐGNL ĐHQG-HCM / ĐHSP-HN'],
    combos: (m) => defaultFieldCombos(m),
  },
  DTHU: {
    source: 'https://tuyensinh.dthu.edu.vn/',
    combinationSource: 'https://tuyensinh.dthu.edu.vn/',
    summary: 'Áp dụng 05 phương thức (THPT PT100, Học bạ PT200, Xét thẳng PT301, V-SAT PT401, ĐGNL ĐHQG-HCM PT402) với ngưỡng sàn Sư phạm chặt chẽ.',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (THPT, Học bạ hoặc V-SAT quy đổi tương đương) + Điểm ưu tiên.',
    requirements: [
      'Ngưỡng ĐBCL thi THPT 2026 khối Sư phạm: 20,0/30 cho các ngành đào tạo giáo viên đại học; 19,0/30 cho Giáo dục Thể chất.',
      'Ngành Giáo dục Mầm non yêu cầu dự thi môn năng khiếu do trường tổ chức đạt từ 6,0/10 trở lên.',
      'Xét học bạ/kết hợp khối Sư phạm bắt buộc đáp ứng chuẩn học lực lớp 12 loại Giỏi/Tốt hoặc điểm xét tốt nghiệp theo quy chế Bộ GD&ĐT.',
    ],
    needs: ['Học lực lớp 12, điểm thi V-SAT/ĐGNL (nếu có) và lịch thi năng khiếu nếu chọn Giáo dục Mầm non'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'C01', 'D01', 'X26'],
    }),
  },
  BLU: {
    source: 'https://tuyensinh.blu.edu.vn/',
    combinationSource: 'https://tuyensinh.blu.edu.vn/',
    summary: 'Xét tuyển theo THPT (PT100), Học bạ (PT200), ĐGNL ĐHQG-HCM (PT402) và kết hợp năng khiếu (PT405/406) tại Bạc Liêu.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT/Học bạ + Điểm ưu tiên; PT402 xét theo tổng điểm ĐGNL ĐHQG-HCM thang 1200.',
    requirements: [
      'Ngưỡng nhận hồ sơ thi THPT 2026: Nhóm ngành Sư phạm ≥ 20,0/30; các ngành ngoài Sư phạm ≥ 15,0/30 (đã gồm ưu tiên).',
      'Ngưỡng ĐGNL ĐHQG-HCM cho khối Sư phạm: Giáo dục Tiểu học ≥ 545,45; Sư phạm Toán & Hóa ≥ 645,0; Sư phạm Sinh ≥ 660,0 kèm học lực lớp 12 Giỏi.',
      'Thí sinh xét học bạ khối Sư phạm phải đạt ngưỡng học lực lớp 12 Tốt/Giỏi hoặc điểm xét tốt nghiệp theo quy chế Bộ GD&ĐT.',
    ],
    needs: ['Điểm học bạ 3 năm, học lực lớp 12 và điểm ĐGNL ĐHQG-HCM 2026 (nếu xét PT402)'],
    combos: (m) => defaultFieldCombos(m),
  },
  CTUT: {
    source: 'https://tuyensinh.ctuet.edu.vn/tuyen-sinh-dai-hoc-2026/thong-bao-diem-trung-tuyen-dai-hoc-chinh-quy-nam-2026-2285.html',
    combinationSource: 'https://tuyensinh.ctuet.edu.vn/',
    summary: 'Xét THPT, Học bạ 3 năm, V-SAT quy đổi thang 30 và Xét kết hợp (70% Học bạ + 30% THPT); tổ hợp THPT bắt buộc có Toán hoặc Văn (trọng số ≥1/3).',
    formula: 'ĐXT /30 = Điểm quy đổi tương đương (THPT / ĐTB 3 năm lớp 10–12 / V-SAT quy đổi / 70% HB + 30% THPT) + Điểm ưu tiên.',
    requirements: [
      'Theo đề án CTUT, tổ hợp xét tuyển bắt buộc có môn Toán hoặc Ngữ văn với trọng số tối thiểu 1/3 tổng điểm.',
      'Ngưỡng đảm bảo chất lượng đầu vào thi THPT chung từ 15,0/30 trở lên (riêng ngành Luật tuân theo ngưỡng khối Pháp luật của Bộ GD&ĐT).',
      'Kết quả thi V-SAT từ các đơn vị tổ chức hợp lệ được quy đổi về thang 30 để xét cùng mặt bằng.',
    ],
    needs: ['Điểm học bạ lớp 10–12 hoặc kết quả V-SAT 2026 nếu xét tuyển ngoài phương thức THPT'],
    combos: (m) => defaultFieldCombos(m),
  },
  VNUF2: {
    source: 'https://vnuf2.edu.vn/vi/thong-tin-tuyen-sinh-dai-hoc/4291-vnuf2-cong-bo-diem-trung-tuyen-dai-hoc-chinh-quy-nam-2026.html',
    combinationSource: 'https://vnuf2.edu.vn/',
    summary: 'Phân hiệu ĐH Lâm nghiệp tại Đồng Nai (mã LNS): xét THPT (100), Học bạ 3 năm (200), ĐGNL ĐHQG-HCM (402) và kết hợp năng khiếu Thiết kế nội thất (405/406).',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (THPT hoặc Học bạ lớp 10–12) + Điểm ưu tiên; PT402 dùng thang 1200 ĐGNL ĐHQG-HCM.',
    requirements: [
      'Các ngành Lâm nghiệp, Nông nghiệp, Môi trường, Thú y và Kinh tế sử dụng các tổ hợp truyền thống (A00, B00, D01, C03, C04) và tổ hợp mới (X01–X04).',
      'Riêng ngành Thiết kế nội thất (7580108) áp dụng PT405/406 xét tổ hợp có môn thi năng khiếu vẽ (V01, V02, V06, H01, H04).',
      'Áp dụng cho cơ sở Trảng Bom, Đồng Nai; không gộp chỉ tiêu hay điểm chuẩn với cơ sở chính Hà Nội.',
    ],
    needs: ['Điểm học bạ 3 năm THPT hoặc ĐGNL ĐHQG-HCM; lịch thi năng khiếu vẽ nếu chọn Thiết kế nội thất'],
    combos: (m) => defaultFieldCombos(m, {
      bio: ['A00', 'B00', 'C03', 'C04', 'D01', 'X01', 'X02', 'X04'],
      environment: ['A00', 'B00', 'C03', 'C04', 'D01', 'X01', 'X02', 'X04'],
      business: ['A00', 'A07', 'C00', 'C03', 'C04', 'D01', 'X01', 'X02'],
      tourism: ['A00', 'A07', 'C00', 'C03', 'C04', 'D01', 'X01', 'X02'],
      it: ['A00', 'A01', 'C01', 'C02', 'D01', 'X01', 'X02', 'X03'],
      design: ['V01', 'V02', 'H01', 'H04'],
    }),
  },
  VLUTE: {
    source: 'https://tuyensinh.vlute.edu.vn/',
    combinationSource: 'https://tuyensinh.vlute.edu.vn/',
    summary: 'Xét THPT và Học bạ THPT (hệ thống tự lọc tổ hợp điểm cao nhất); có chương trình kỹ sư làm việc tại Nhật Bản/Hàn Quốc.',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp cao nhất (THPT hoặc Học bạ THPT) + Điểm ưu tiên theo quy chế.',
    requirements: [
      'Điểm sàn thi THPT 2026: các ngành kỹ thuật – CNTT ≥ 15,0/30; riêng Sư phạm công nghệ và Luật áp dụng ngưỡng Bộ GD&ĐT (≥ 18,0–20,0).',
      'Xét học bạ yêu cầu tổng 3 môn ≥ 18,0/30 (chưa ưu tiên); hệ thống trực tuyến tự động chọn tổ hợp có điểm cao nhất.',
      'Ngành Luật xét học bạ yêu cầu thêm học lực lớp 12 xếp loại Giỏi hoặc điểm xét tốt nghiệp ≥ 8,5.',
    ],
    needs: ['Điểm học bạ THPT để hệ thống lọc tổ hợp tối ưu; kiểm tra điều kiện học lực nếu xét ngành Sư phạm/Luật'],
    combos: (m) => defaultFieldCombos(m),
  },
  MTU: {
    source: 'https://mtu.edu.vn/',
    combinationSource: 'https://mtu.edu.vn/',
    summary: 'Xét THPT (100), Học bạ 3 năm (200), ĐGNL ĐHQG-HCM (402) và V-SAT ĐH Cần Thơ (417); tổ hợp xét tuyển bắt buộc có môn Toán (trọng số ≥1/3).',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (bắt buộc có Toán, trọng số ≥1/3) + Điểm ưu tiên; Kiến trúc kết hợp thi năng khiếu Vẽ mỹ thuật.',
    requirements: [
      'Ngưỡng nhận hồ sơ thi THPT và học bạ 2026 yêu cầu tối thiểu 15,0/30 điểm và bắt buộc có môn Toán trong tổ hợp.',
      'Ngành Kiến trúc (7580101) bắt buộc dự thi hoặc nộp kết quả môn năng khiếu Vẽ mỹ thuật hợp lệ.',
      'Chấp nhận kết quả kỳ thi V-SAT do Đại học Cần Thơ tổ chức và ĐGNL ĐHQG-HCM năm 2026.',
    ],
    needs: ['Điểm môn Toán và học bạ lớp 10–12 (hoặc V-SAT/ĐGNL); kết quả thi Vẽ mỹ thuật nếu chọn Kiến trúc'],
    combos: (m) => defaultFieldCombos(m, {
      arch: ['V00', 'V01', 'V02', 'A00', 'A01', 'D01'],
      engineering: ['A00', 'A01', 'A02', 'A03', 'C01', 'D01'],
      business: ['A00', 'A01', 'C03', 'D01'],
    }),
  },
  TGU: {
    source: 'https://tgu.edu.vn/',
    combinationSource: 'https://tgu.edu.vn/',
    summary: 'Xét tuyển 05 phương thức: THPT, Học bạ 6 học kỳ, ĐGNL ĐHQG-HCM/ĐHSP-HN, V-SAT và Xét thẳng cho 2.045 chỉ tiêu đại học chính quy.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp (THPT / Học bạ 6 học kỳ / ĐGNL hoặc V-SAT quy đổi) + Điểm ưu tiên.',
    requirements: [
      'Áp dụng nhiều tổ hợp linh hoạt gồm cả nhóm môn mới (X01–X07, X70–X78) phù hợp chương trình GDPT 2018.',
      'Ngành Luật (7380101) áp dụng ngưỡng đảm bảo chất lượng đầu vào và tiêu chuẩn điểm Toán/Ngữ văn theo quy định Bộ GD&ĐT.',
      'Ngành Thú y (7640101) có thời gian đào tạo Bác sĩ thú y chuẩn 5 năm và xét các tổ hợp khối B/A.',
    ],
    needs: ['Điểm học bạ 6 học kỳ hoặc kết quả V-SAT/ĐGNL năm 2026 nếu không chỉ xét THPT'],
    combos: (m) => defaultFieldCombos(m, {
      business: ['A00', 'A01', 'A07', 'C01', 'C02', 'C03', 'C04', 'D01', 'D10', 'X01'],
      law: ['A00', 'C00', 'C03', 'C04', 'D01', 'D11', 'D14', 'D15', 'X01', 'X70', 'X74', 'X78'],
      it: ['A00', 'A01', 'C01', 'X06', 'X07'],
      engineering: ['A00', 'A01', 'C01', 'C02', 'D01', 'X02', 'X03', 'X04', 'X06', 'X07'],
      bio: ['A00', 'B00', 'B03'],
      social: ['B03', 'C00', 'C01', 'C02', 'C03', 'C04', 'C05', 'D01', 'D15', 'X01', 'X02', 'X70', 'X74'],
    }),
  },
  DNU: {
    source: 'https://dnpu.edu.vn/',
    combinationSource: 'https://dnpu.edu.vn/',
    summary: 'Xét điểm thi THPT 2026, ĐGNL ĐHQG-HCM và thi tuyển năng khiếu (Giáo dục Mầm non); tập trung mạnh khối Sư phạm tỉnh Đồng Nai.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp xét tuyển + Điểm ưu tiên; Giáo dục Mầm non kết hợp điểm thi môn Năng khiếu.',
    requirements: [
      'Các ngành đào tạo giáo viên (9 ngành Sư phạm) tuân thủ nghiêm ngưỡng ĐBCL đầu vào của Bộ GD&ĐT năm 2026.',
      'Giáo dục Mầm non (7140201) bắt buộc dự thi năng khiếu theo các tổ hợp M05, M07, M08, M10, M13.',
      'Thí sinh xét tuyển khối Sư phạm cần đáp ứng tiêu chuẩn sức khỏe đứng lớp và chính sách hỗ trợ theo NĐ 116 & NĐ 60/2025.',
    ],
    needs: ['Điểm ĐGNL ĐHQG-HCM (nếu có) và lịch thi năng khiếu nếu đăng ký Giáo dục Mầm non'],
    combos: (m) => defaultFieldCombos(m, {
      preschool: ['M05', 'M07', 'M08', 'M10'],
    }),
  },
  VGU: {
    source: 'https://vgu.edu.vn/',
    combinationSource: 'https://vgu.edu.vn/',
    summary: 'Trường ĐH công lập Việt–Đức: 05 phương thức độc lập gồm Digital TestAS (40% Core + 60% chuyên ngành), Học bạ, THPT, Chứng chỉ quốc tế và Xét thẳng.',
    formula: 'PT TestAS: 40% Core Test + 60% Subject-Specific Module (sàn ≥ 75 điểm); PT Học bạ xét điểm 3 năm với Toán & tổng hợp ≥ 7,0.',
    requirements: [
      'Yêu cầu điều kiện tiếng Anh đầu vào bắt buộc (IELTS Academic ≥ 5.0, đạt ≥ 75/100 bài thi tiếng Anh VGU hoặc ĐTB tiếng Anh 3 năm ≥ 8,0).',
      'Kỳ thi Digital TestAS chia 3 nhóm module: Khoa học máy tính/Tự nhiên (CSE), Kỹ thuật (ECE/MEN/MEC/BME/BCE/ARC), Kinh tế (BSE/BBA/BFA).',
      'Chấp nhận văn bằng quốc tế (IBD, A-Level, WACE, SAT, ACT) song song với điểm thi tốt nghiệp THPT.',
    ],
    needs: ['Chứng chỉ tiếng Anh (IELTS ≥ 5.0) hoặc kết quả bài thi Digital TestAS / chứng chỉ quốc tế'],
    combos: (m) => defaultFieldCombos(m, {
      arch: ['V00', 'V01', 'A00', 'A01', 'D01'],
      engineering: ['A00', 'A01', 'D01', 'D07'],
    }),
  },
  TLUS: {
    source: 'https://tlus.edu.vn/',
    combinationSource: 'https://tlus.edu.vn/',
    summary: 'Phân hiệu ĐH Thủy lợi tại TP.HCM (mã trường TLS): xét tuyển thẳng, xét kết hợp học bạ + thành tích, điểm thi THPT và ĐGTD/ĐGNL.',
    formula: 'ĐXT /30 = Tổng điểm 3 môn theo tổ hợp xét tuyển (THPT hoặc Học bạ kết hợp) + Điểm ưu tiên.',
    requirements: [
      'Sử dụng mã trường riêng TLS tại Phân hiệu miền Nam (tách biệt với mã TLA tại Hà Nội).',
      'Ngưỡng đảm bảo chất lượng đầu vào thi THPT chung từ 15,0/30 trở lên (riêng ngành Luật & Luật kinh tế áp dụng ngưỡng riêng khối Pháp luật).',
      'Các ngành kỹ thuật xét phổ biến nhóm tổ hợp A00, A01, D07, C01, C02, X02, X06; khối kinh tế – luật xét D01, C00, C03, C04, D14, D15.',
    ],
    needs: ['Điểm học bạ và minh chứng HSG/trường chuyên/IELTS (nếu xét tuyển kết hợp)'],
    combos: (m) => defaultFieldCombos(m, {
      engineering: ['A00', 'A01', 'C01', 'C02', 'D07', 'X02', 'X06'],
      it: ['A00', 'A01', 'C01', 'D07', 'X02', 'X06'],
    }),
  },
  HVC: {
    source: 'https://hcmca.edu.vn/',
    combinationSource: 'https://hcmca.edu.vn/',
    summary: 'Học viện Cán bộ TP.HCM áp dụng 04 phương thức (THPT PT100, Học bạ 6 học kỳ PT200, Xét thẳng PT301, ĐGNL ĐHQG-HCM PT402) với 12 tổ hợp dùng chung.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp (THPT hoặc ĐTB 6 học kỳ lớp 10–12) + Điểm ưu tiên (không chênh lệch giữa các tổ hợp).',
    requirements: [
      'PT200 (Học bạ 6 học kỳ) yêu cầu xếp loại học lực cả năm lớp 10, 11, 12 từ Đạt trở lên, tổng 3 môn tổ hợp ≥ 18,0 (chưa ưu tiên) và không môn nào < 5,0.',
      'Thí sinh dự tuyển PT200 vẫn phải có kết quả thi tốt nghiệp THPT năm 2026 đạt ngưỡng chất lượng theo đề án của Học viện.',
      'Không có độ lệch điểm chuẩn giữa các tổ hợp xét tuyển trong cùng một ngành.',
    ],
    needs: ['Điểm học bạ 6 học kỳ (không môn nào < 5,0) và kết quả ĐGNL ĐHQG-HCM 2026 (nếu xét PT402)'],
  },
  PVU: {
    source: 'https://pvu.edu.vn/tuyen-sinh/tuyen-sinh-2026/thong-bao-diem-chuan-trung-tuyen-dot-1-trinh-do-dai-hoc-he-chinh-quy-va-he-lien-ket-nam-2026',
    combinationSource: 'https://pvu.edu.vn/',
    summary: 'Trường ĐH Dầu khí Việt Nam (mã PVU) xét THPT (100), Học bạ 6 học kỳ (200), ĐGNL ĐHQG-HCM/HN & TSA ĐHBK-HN (402) và Xét thẳng (301).',
    formula: 'ĐXT /30 = Tổng 3 môn trong 11 tổ hợp quy định (THPT hoặc ĐTB 6 học kỳ THPT) + Điểm ưu tiên.',
    requirements: [
      'Ngưỡng nhận hồ sơ thi THPT và học bạ 2026 từ 15,0/30 điểm trở lên cho chương trình chính quy (tách biệt với hệ liên kết).',
      'Sử dụng thống nhất 11 tổ hợp tự nhiên – công nghệ: A00, A01, A02, B00, C01, C02, D07, X06, X07, X10, X11.',
      'Áp dụng cho cả 3 kỳ thi đánh giá năng lực/tư duy lớn: ĐGNL ĐHQG-HCM, HSA ĐHQG-HN và TSA ĐHBK-HN.',
    ],
    needs: ['Điểm học bạ 6 học kỳ hoặc kết quả ĐGNL/HSA/TSA năm 2026; phân biệt đúng hệ chính quy chuẩn và hệ liên kết'],
  },

  // === TƯ THỤC LỚN ===
  HUTECH: {
    source: 'https://www.hutech.edu.vn/tuyensinh/tin-tuyen-sinh/14630721-hutech-cong-bo-phuong-an-tuyen-sinh-dai-hoc-chinh-quy-du-kien-nam-2026',
    combinationSource: 'https://www.hutech.edu.vn/',
    summary: 'Xét độc lập 04 phương thức chính năm 2026: THPT (/30), Học bạ 6 học kỳ (/30), V-SAT (/450) và ĐGNL ĐHQG-HCM (/1200).',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB 6 học kỳ lớp 10–12) + Điểm ưu tiên; V-SAT xét thang 450; ĐGNL xét thang 1200.',
    requirements: [
      'Các ngành chung nhận hồ sơ từ 15,0/30 (THPT); xét học bạ 6 học kỳ theo tổ hợp 3 môn từ 18,0/30 trở lên.',
      'Khối Sức khỏe (Y khoa/Dược ≥ học lực lớp 12 Giỏi/Tốt hoặc ĐXTN ≥ 8,0–8,5; Điều dưỡng/Xét nghiệm ≥ Khá hoặc ≥ 6,5) và Luật tuân thủ ngưỡng Bộ GD&ĐT.',
      'Thí sinh nộp hồ sơ nhập học khối Sức khỏe phải đảm bảo tiêu chuẩn sức khỏe thực hành lâm sàng theo quy định.',
    ],
    needs: ['Điểm học bạ 6 học kỳ, điểm V-SAT hoặc ĐGNL ĐHQG-HCM 2026 nếu xét ngoài phương thức THPT'],
    combos: (m) => defaultFieldCombos(m),
  },
  VLU: {
    source: 'https://www.vlu.edu.vn/news/truong-dai-hoc-van-lang-cong-bo-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-nam-2026',
    combinationSource: 'https://vlu.edu.vn/academics/majors/search?training_level_list=dai-hoc&training_program_list=tieu-chuan-dai-hoc',
    summary: 'Áp dụng 06 phương thức cho Chương trình Tiêu chuẩn (Standard): THPT, Học bạ, Kết hợp Học bạ + bài thi (V-ACT/HSA/TSA/V-SAT/SAT), Năng khiếu và Xét thẳng.',
    formula: 'ĐXT /30 = Tổng 3 môn (THPT hoặc Học bạ); phương thức kết hợp bắt buộc kết hợp học bạ với điểm bài thi (không xét đứng riêng một cột điểm thi).',
    requirements: [
      'Bảng điểm chuẩn công bố năm 2026 áp dụng cho Chương trình Tiêu chuẩn (không phải ngưỡng của chương trình Global Elite).',
      'Khối Sức khỏe (RHM, Dược yêu cầu học lực Giỏi; Điều dưỡng, Xét nghiệm yêu cầu Khá) và khối Luật (học lực Giỏi hoặc ĐXTN ≥ 8,5 khi xét học bạ/kết hợp).',
      'Ngành Thiết kế đồ họa và Kiến trúc bắt buộc bổ sung điểm thi môn Năng khiếu vẽ theo quy định tổ hợp H/V.',
    ],
    needs: ['Điểm học bạ THPT kèm điểm bài thi V-ACT/HSA/TSA/V-SAT/SAT (nếu xét kết hợp) và học lực lớp 12'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'C01', 'D01', 'X02', 'X06', 'X26'],
      business: ['A00', 'A01', 'C01', 'D01', 'D07', 'D10', 'X25'],
      law: ['C00', 'D01', 'D09', 'D10', 'D14', 'D15', 'X25'],
      health: ['A02', 'B00', 'B03', 'B08'],
      bio: ['A00', 'A01', 'A02', 'B00', 'B03', 'B08', 'C01', 'C02', 'D07'],
      social: ['B03', 'B08', 'C02', 'D01'],
    }),
  },
  UEF: {
    source: 'https://www.uef.edu.vn/tin-tuyen-sinh/uef-cong-bo-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-nam-2026-37621',
    combinationSource: 'https://www.uef.edu.vn/gioi-thieu/cac-nganh-dao-tao',
    summary: 'Xét tuyển 04 phương thức độc lập năm 2026: THPT (PT100), Học bạ 6 học kỳ (PT200), ĐGNL ĐHQG-HCM và V-SAT với 14 tổ hợp môn.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB 6 học kỳ lớp 10–12) + Điểm ưu tiên; ĐGNL (/1200) và V-SAT xét theo ngưỡng riêng.',
    requirements: [
      'Sử dụng hệ thống 14 tổ hợp môn (gồm các tổ hợp mới X01, X02 và X78, X79 cho ngành Ngôn ngữ Anh).',
      'Nhóm ngành Pháp luật (Luật, Luật kinh tế, Luật quốc tế, Luật thương mại quốc tế) yêu cầu điểm sàn THPT 20,0/30; học bạ 20,0/30; ĐGNL 650/1200; V-SAT 250 kèm học lực lớp 12 loại Tốt.',
      'Các ngành ngoài Luật có mức điểm chuẩn nền 15,0 (THPT), 18,0 (Học bạ), 600 (ĐGNL) và 225 (V-SAT).',
    ],
    needs: ['Điểm học bạ 6 học kỳ hoặc kết quả ĐGNL/V-SAT 2026 và xếp loại học lực lớp 12 (nếu xét khối Luật)'],
  },
  NTTU: {
    source: 'https://ntt.edu.vn/diem-chuan-cao-nhat-truong-dh-nguyen-tat-thanh-la-22-diem/',
    combinationSource: 'https://ntt.edu.vn/',
    summary: 'Áp dụng 05 phương thức (THPT, Học bạ, ĐGNL ĐHQG-HCM/HN/V-SAT/H-SCA, Xét tuyển tổng hợp 50%–40%–10% và Xét thẳng).',
    formula: 'PT Tổng hợp /30 = 50% × THPT + 40% × Học bạ + 10% × ĐGNL (+ điểm ưu tiên); các phương thức khác xét độc lập theo thang chuẩn.',
    requirements: [
      'Khối Y–Dược (Y khoa, RHM, Dược, YHCT) xét học bạ/ĐGNL yêu cầu học lực lớp 12 Tốt và tổng 3 môn THPT ≥ 20,0 hoặc ĐXTN ≥ 8,5.',
      'Điều dưỡng và Kỹ thuật xét nghiệm y học yêu cầu học lực lớp 12 Khá và tổng 3 môn THPT ≥ 16,5 hoặc ĐXTN ≥ 6,5.',
      'Ngành Luật và Luật kinh tế không xét ĐGNL; xét học bạ yêu cầu học lực Tốt và tổng 3 môn THPT ≥ 18,0 hoặc ĐXTN ≥ 8,5.',
    ],
    needs: ['Xếp loại học lực lớp 12, điểm xét tốt nghiệp và điểm học bạ/ĐGNL (nếu không chỉ xét THPT)'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A00', 'A01', 'C00', 'D01', 'X01'],
      health: ['A00', 'B00', 'B08', 'D07'],
      design: ['C04', 'D01', 'H01', 'V01'],
    }),
  },
  HSU: {
    source: 'https://www.hoasen.edu.vn/tuyensinh/diem-chuan-dai-hoc-hoa-sen-nam-2026/',
    combinationSource: 'https://tuyensinh.hoasen.edu.vn/',
    summary: 'Xét tuyển theo THPT, Học bạ (kết hợp quy chế mới), ĐGNL ĐHQG-HCM/HN, Phỏng vấn kết hợp và Xét tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB học bạ theo tổ hợp kết hợp) + Điểm ưu tiên; ĐGNL xét theo thang điểm kỳ thi.',
    requirements: [
      'Từ năm 2026, phương thức học bạ tại HSU áp dụng điều kiện kết hợp theo quy chế tuyển sinh mới, không xét học bạ thuần túy độc lập.',
      'Ngành Luật và Luật kinh tế áp dụng điểm sàn thi THPT từ 20,0/30 trở lên và ngưỡng đầu vào riêng đối với mọi phương thức.',
      'Các ngành khác tuân thủ ngưỡng nguồn tuyển tối thiểu 15,0/30 theo tổ hợp 3 môn thi THPT.',
    ],
    needs: ['Điểm học bạ THPT, ĐGNL hoặc hồ sơ phỏng vấn kết hợp (nếu chọn phương thức phỏng vấn)'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A00', 'A01', 'B03', 'C00', 'C01', 'C02', 'C03', 'C04', 'D01', 'X01', 'X02'],
    }),
  },
  HIU: {
    source: 'https://hiu.vn/tin-tuc/truong-dai-hoc-quoc-te-hong-bang-cong-bo-diem-chuan-2026/',
    combinationSource: 'https://hiu.vn/',
    summary: 'Xét tuyển 06 phương thức (THPT, Học bạ đa dạng hình thức, Xét kết hợp, Chứng chỉ quốc tế SAT/IB/A-Level, ĐGNL/V-SAT và Liên thông).',
    formula: 'ĐXT /30 = Tổng 3 môn (THPT / Học bạ / V-SAT / Kết hợp) + Điểm ưu tiên; SAT, IB, A-Level và ĐGNL ĐHQG-HCM xét theo thang chuẩn.',
    requirements: [
      'Hệ thống tự động chọn phương thức và tổ hợp có lợi nhất khi thí sinh đăng ký trên cổng Bộ GD&ĐT.',
      'Khối Sức khỏe cấp chứng chỉ hành nghề: Y khoa & RHM ≥ 22,0; Dược & YHCT ≥ 20,0; Điều dưỡng, Hộ sinh, Xét nghiệm, PHCN ≥ 18,0 (kèm điều kiện học lực Tốt/Khá khi xét học bạ).',
      'Ngành Luật và Luật kinh tế áp dụng mức sàn và điểm chuẩn thi THPT từ 20,0/30 trở lên.',
    ],
    needs: ['Học bạ THPT (nếu xét học bạ/GPA), chứng chỉ SAT/IB/A-Level hoặc ĐGNL/V-SAT 2026'],
    combos: (m) => defaultFieldCombos(m),
  },
  GDU: {
    source: 'https://giadinh.edu.vn/diem-chuan-truong-dai-hoc-gia-dinh-nam-2026',
    combinationSource: 'https://giadinh.edu.vn/chuong-trinh-dai-hoc-gia-dinh',
    summary: 'Áp dụng 05 phương thức (THPT, Học bạ 6 học kỳ, ĐGNL ĐHQG-HCM/HN, Kết hợp điểm thi + ĐXTN, Xét thẳng) với bảng điểm chuẩn minh bạch theo từng nhóm ngành.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB 6 học kỳ) + Điểm ưu tiên; ĐGNL ĐHQG-HCM xét trên thang 1200.',
    requirements: [
      'Nhóm Sức khỏe & Luật yêu cầu điều kiện học lực lớp 12 khi xét học bạ/ĐGNL: RHM & Luật (học lực Giỏi; sàn THPT 22,0 và 20,0); Điều dưỡng & PHCN (Khá; sàn THPT 18,0).',
      'Các ngành khối CNTT, Kinh doanh, Ngôn ngữ, Truyền thông lấy mức chuẩn đầu vào nền 15,0 (THPT), 15,0 (Học bạ) và 550 (ĐGNL).',
      'Tách riêng điều kiện kết hợp điểm thi với điểm xét tốt nghiệp THPT năm 2026 tại phương thức 4.',
    ],
    needs: ['Điểm trung bình 6 học kỳ, xếp loại học lực lớp 12 (nếu chọn Sức khỏe/Luật) hoặc ĐGNL 2026'],
    combos: (m) => defaultFieldCombos(m, {
      law: ['A01', 'C00', 'C01', 'C03', 'D01', 'D14', 'D15'],
    }),
  },
  HUFLIT: {
    source: 'https://huflit.edu.vn/vi/tin-tuc/diem-chuan-huflit-2026/',
    combinationSource: 'https://huflit.edu.vn/vi/tin-tuc/huflit-cong-bo-thong-tin-tuyen-sinh-nam-2026/',
    summary: 'Xét tuyển 04 phương thức độc lập: THPT 2026, Học bạ THPT, ĐGNL ĐHQG-HCM 2026 và Xét tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB học bạ theo tổ hợp) + Điểm ưu tiên; ĐGNL ĐHQG-HCM xét thang 1200.',
    requirements: [
      'Ngành Luật và Luật kinh tế có điểm sàn nhận hồ sơ riêng: THPT ≥ 20,0; Học bạ ≥ 21,0; ĐGNL ĐHQG-HCM ≥ 720.',
      'Các ngành Ngôn ngữ Anh, Ngôn ngữ Trung Quốc và Truyền thông đa phương tiện lấy mức điểm chuẩn 17,0 THPT / 19,5 Học bạ / 600 ĐGNL; các ngành còn lại 15,0 / 18,0 / 550.',
      'Đề án và bài điểm chuẩn quy định phạm vi học bạ (3 năm hoặc lớp 12) cần đối chiếu kỹ theo đợt xét.',
    ],
    needs: ['Điểm học bạ 3 năm/lớp 12 hoặc ĐGNL ĐHQG-HCM 2026 và điều kiện bổ sung của khối Luật (nếu chọn Luật)'],
  },
  VHU: {
    source: 'https://tuyensinh.vhu.edu.vn/',
    combinationSource: 'https://tuyensinh.vhu.edu.vn/',
    summary: 'Xét tuyển THPT, Học bạ, ĐGNL ĐHQG-HCM và Kết hợp thi Năng khiếu (PT4/PT5 cho Thanh nhạc, Piano, Đạo diễn); chấp nhận quy đổi chứng chỉ ngoại ngữ.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp (THPT hoặc Học bạ; ngành năng khiếu kết hợp điểm thi cơ sở + chuyên ngành do VHU tổ chức) + Ưu tiên.',
    requirements: [
      'Thí sinh thi tốt nghiệp từ 2026 cần đạt tổng 3 môn tổ hợp ≥ 15,0/30; ngành Điều dưỡng ≥ 16,5 (học lực Khá hoặc ĐXTN ≥ 6,5).',
      'Ngành Thanh nhạc và Piano yêu cầu ĐTB Ngữ văn cả năm lớp 10–12 ≥ 5,0 và dự thi năng khiếu tại VHU; Đạo diễn xét tổ hợp M20/M21 (2 môn văn hóa ≥ 12,0) + năng khiếu.',
      'Chứng chỉ ngoại ngữ quốc tế được quy đổi thay thế điểm môn Ngoại ngữ trong tổ hợp xét tuyển.',
    ],
    needs: ['Lịch thi và kết quả thi năng khiếu tại VHU (nếu chọn Thanh nhạc/Piano/Đạo diễn) hoặc học lực lớp 12 (nếu chọn Điều dưỡng)'],
    combos: (m) => defaultFieldCombos(m),
  },
  UMT: {
    source: 'https://www.umt.edu.vn/tin-tuc/truong-dai-hoc-quan-ly-va-cong-nghe-tp-hcm-umt-cong-bo-diem-trung-tuyen-dot-chinh-thuc-nam-2026',
    combinationSource: 'https://sdn.umt.edu.vn/TB_57_2026_Nguong_diem_DBCL_dau_vao_va_quy_doi_diem_TS_HDCQ_2026_d33eed919f.pdf',
    summary: 'Áp dụng 05 phương thức theo Thông báo 57/2026 và 71/2026: THPT (PT01), Học bạ (PT02), ĐGNL quy đổi /30 (PT03), V-SAT /450 (PT04) và TC01 (PT05).',
    formula: 'ĐXT /30 = Tổng 3 môn không nhân hệ số (THPT / Học bạ / ĐGNL quy đổi từ 1200 về 30) + Điểm cộng + Ưu tiên; V-SAT tính trên thang 450.',
    requirements: [
      'PT03 quy đổi ĐGNL ĐHQG-HCM từ thang 1200 về thang 30 (mức chuẩn công bố 15/30 theo quy tắc 57/2026, không phải 15/1200).',
      'PT02 xét học bạ lấy mức 18/30 kèm ngưỡng đảm bảo chất lượng 15/30 đối với thí sinh tốt nghiệp năm 2026.',
      'Ngành Thiết kế đồ họa sử dụng kết quả thi môn Vẽ hợp lệ; chứng chỉ IELTS được quy đổi thay thế môn Tiếng Anh trong tổ hợp.',
    ],
    needs: ['Điểm học bạ THPT, V-SAT (thang 450) hoặc ĐGNL ĐHQG-HCM quy đổi theo Thông báo 57/2026'],
    combos: (m) => defaultFieldCombos(m),
  },
  DHV: {
    source: 'https://dhv.edu.vn/truong-dai-hoc-hung-vuong-tp-ho-chi-minh-cong-bo-diem-trung-tuyen-dai-hoc-he-chinh-quy-dot-1-nam-2026/',
    combinationSource: 'https://dhv.edu.vn/dao-tao/',
    summary: 'Xét tuyển 05 phương thức (THPT, Học bạ, ĐGNL ĐHQG-HCM, H-SCA + Học bạ, Trung cấp cùng nhóm ngành) với cấu trúc tổ hợp mở quanh Toán hoặc Ngữ văn.',
    formula: 'ĐXT /30 = (Toán hoặc Ngữ văn) + 2 môn có điểm cao nhất trong tổ hợp quy định + Điểm ưu tiên.',
    requirements: [
      'Hệ thống DHV tự động chọn phương thức và tổ hợp có điểm cao nhất cho thí sinh.',
      'Ngành Luật và Luật kinh tế lấy chuẩn THPT 20,0/30; xét học bạ yêu cầu học lực lớp 12 loại Giỏi/Tốt, tổng 3 môn THPT ≥ 18,0 (Toán hoặc Văn ≥ 6,0).',
      'Quản lý bệnh viện thuộc khối Quản lý y tế áp dụng ngưỡng xét tuyển theo đề án DHV và điều kiện sức khỏe chung.',
    ],
    needs: ['Điểm các môn học bạ/THPT quanh môn trục Toán hoặc Ngữ văn và xếp loại học lực lớp 12 (nếu xét Luật)'],
    combos: (m) => defaultFieldCombos(m),
  },
  BDU: {
    source: 'https://tuyensinh.bdu.edu.vn/dai-hoc-chinh-quy/bdu-cong-bo-diem-trung-tuyen-va-huong-dan-thu-tuc-nhap-hoc-cho-tan-sinh-vien-khoa-29-751.html',
    combinationSource: 'https://tuyensinh.bdu.edu.vn/dai-hoc-chinh-quy/thong-bao-tuyen-sinh-dai-hoc-chinh-quy-nam-2026-568.html',
    summary: 'Xét tuyển THPT, Học bạ THPT (3 năm hoặc lớp 12) và ĐGNL ĐHQG-HCM cho 17 ngành tại Bình Dương; tách riêng điều kiện Dược/Hóa dược.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp quy định của từng ngành + Điểm ưu tiên; ĐGNL xét theo thang 1200.',
    requirements: [
      'Ngành Dược học (7720201) và Hóa dược (7720203) không xét điểm ĐGNL ĐHQG-HCM; phải đạt ngưỡng ĐBCL khối sức khỏe của Bộ GD&ĐT.',
      'Ngành Kiến trúc (7580101) xét các tổ hợp khối V (V00–V10) kết hợp môn năng khiếu Vẽ và tổ hợp A00.',
      'Ngành Luật và Luật kinh tế áp dụng ngưỡng đầu vào lĩnh vực pháp luật và điều kiện học lực khi xét học bạ.',
    ],
    needs: ['Điểm học bạ 3 năm/lớp 12; kết quả thi Vẽ (nếu chọn Kiến trúc) hoặc ĐGNL (ngoài Dược/Hóa dược)'],
  },
  BVU: {
    source: 'https://bvu.edu.vn/truong-dai-hoc-ba-ria-vung-tau-cong-bo-diem-trung-tuyen-dai-hoc-chinh-quy-va-xet-tuyen-bo-sung-nam-2026/',
    combinationSource: 'https://bvu.edu.vn/nganh-hoc-bvu/',
    summary: 'Áp dụng 05 phương thức độc lập năm 2026 (THPT, Học bạ, ĐGNL, Xét tổng hợp, Xét thẳng); bảng công bố tách riêng Điểm chuẩn và Ngưỡng ĐBCL.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT hoặc Học bạ theo tổ hợp + Điểm ưu tiên.',
    requirements: [
      'Ngành Dược học yêu cầu học lực lớp 12 Tốt và tổng 3 môn THPT ≥ 20,0 hoặc ĐXTN ≥ 8,5 khi xét học bạ.',
      'Ngành Điều dưỡng yêu cầu học lực lớp 12 Khá và tổng 3 môn THPT ≥ 16,5 hoặc ĐXTN ≥ 6,5.',
      'Ngành Luật xét học bạ yêu cầu học lực lớp 12 Tốt và tổng 3 môn THPT ≥ 18,0 hoặc ĐXTN ≥ 8,5; điểm sàn THPT đạt ngưỡng 20,0.',
    ],
    needs: ['Điểm học bạ THPT, xếp loại học lực lớp 12 và điểm xét tốt nghiệp (đặc biệt với Dược, Điều dưỡng, Luật)'],
    combos: (m) => defaultFieldCombos(m),
  },
  EIU: {
    source: 'https://eiu.edu.vn/tin-tuc/eiu-cong-bo-diem-chuan-trung-tuyen-nam-2026/',
    combinationSource: 'https://eiu.edu.vn/tuyen-sinh/tuyen-sinh-2026/de-an-tuyen-sinh/',
    summary: 'Trường ĐH Quốc tế Miền Đông xét THPT, Học bạ 3 năm THPT, ĐGNL ĐHQG-HCM và Xét tuyển thẳng với danh mục tổ hợp cụ thể theo khối ngành.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc Học bạ 3 năm) + Điểm ưu tiên; ĐGNL ĐHQG-HCM xét thang 1200.',
    requirements: [
      'Ngành Điều dưỡng (7720301) yêu cầu đạt ngưỡng ĐBCL khối sức khỏe (điểm chuẩn 2026: 18 THPT / 21 Học bạ / 667 ĐGNL) và điều kiện học lực lớp 12 Khá.',
      'Các ngành Kỹ thuật, CNTT và Kinh tế áp dụng tổ hợp rộng gồm cả X01, X02, X05, X06, X25, X26 (riêng Điều dưỡng không dùng X06).',
      'Thí sinh xét học bạ cần đáp ứng chuẩn 3 năm THPT (18,0 điểm với các ngành ngoài Điều dưỡng).',
    ],
    needs: ['Điểm học bạ 3 năm THPT hoặc ĐGNL ĐHQG-HCM 2026; học lực lớp 12 Khá nếu chọn Điều dưỡng'],
  },
  LHU: {
    source: 'https://lhu.edu.vn/',
    combinationSource: 'https://lhu.edu.vn/',
    summary: 'Áp dụng 05 phương thức: THPT, Học bạ lớp 10–12, ĐGNL ĐHQG-HCM (≥600) hoặc ĐGNL LHU (≥500), V-SAT (≥250) và Xét thẳng.',
    formula: 'ĐXT /30 = Tổng 3 môn THPT (hoặc ĐTB cả năm lớp 10, 11, 12) + Điểm ưu tiên; ĐGNL/V-SAT xét theo ngưỡng riêng từng kỳ thi.',
    requirements: [
      'Ngành Dược học (7720201) tuân thủ ngưỡng ĐBCL của Bộ GD&ĐT; xét học bạ bắt buộc học lực lớp 12 Tốt/Giỏi hoặc ĐXTN ≥ 8,5 (V-SAT sàn riêng).',
      'Các ngành Kỹ thuật, CNTT, Kinh tế, Ngôn ngữ xét học bạ từ 18,0/30 trở lên (THPT từ 15,0/30).',
      'Chấp nhận kết quả kỳ thi đánh giá năng lực do ĐHQG-HCM hoặc chính ĐH Lạc Hồng tổ chức và kỳ thi V-SAT.',
    ],
    needs: ['Điểm học bạ 3 năm hoặc điểm ĐGNL/V-SAT; xếp loại học lực lớp 12 nếu chọn Dược học'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A03', 'A04', 'C01', 'D01', 'X03', 'X04'],
      health: ['A00', 'B00', 'B03', 'C02', 'D01', 'D07', 'D08'],
      business: ['A00', 'A01', 'C01', 'C03', 'C04', 'D01', 'X01', 'X03', 'X04'],
    }),
  },
  MKU: {
    source: 'https://tuyensinh.mku.edu.vn/',
    combinationSource: 'https://tuyensinh.mku.edu.vn/cac-nganh-nghe',
    summary: 'ĐH Cửu Long (DCL) xét tuyển THPT, Học bạ THPT, ĐGNL ĐHQG, V-SAT và liên thông/thi riêng; trọng tâm nhóm ngành Khoa học Sức khỏe ĐBSCL.',
    formula: 'ĐXT /30 = Tổng 3 môn theo tổ hợp quy định (THPT hoặc Học bạ THPT) + Điểm ưu tiên.',
    requirements: [
      'Nhóm ngành Y khoa, Răng–Hàm–Mặt, Y học cổ truyền, Dược học yêu cầu học lực lớp 12 loại Giỏi và đạt ngưỡng sàn Bộ GD&ĐT (20–22/30).',
      'Nhóm Điều dưỡng, Hộ sinh, Kỹ thuật hình ảnh y học, Phục hồi chức năng yêu cầu học lực lớp 12 từ Khá trở lên và đạt ngưỡng sàn Bộ GD&ĐT.',
      'Các ngành khối sức khỏe dùng chung 09 tổ hợp (A00, A01, A02, B00, B03, B08, C01, C08, D07); ngành Thú y xét khối tự nhiên.',
    ],
    needs: ['Học bạ THPT, xếp loại học lực lớp 12 (đặc biệt cho 7 ngành sức khỏe) hoặc ĐGNL/V-SAT'],
    combos: (m) => defaultFieldCombos(m, {
      health: ['A00', 'A01', 'A02', 'B00', 'B03', 'B08', 'C01', 'C08', 'D07'],
      design: ['C00', 'D01', 'H01', 'V00', 'V01'],
    }),
  },
  SIU: {
    source: 'https://siu.edu.vn/',
    combinationSource: 'https://siu.edu.vn/nganh-chuyen-nganh-dao-tao/',
    summary: 'Áp dụng 03 phương thức độc lập năm 2026: THPT (sàn ≥15), Học bạ 3 năm lớp 10–12 (sàn ≥18) và ĐGNL ĐHQG-HCM (sàn ≥600).',
    formula: 'ĐXT /30 = Tổng 3 môn (THPT hoặc ĐTB cả năm lớp 10, 11, 12) + Điểm ưu tiên; ĐGNL xét thang 1200.',
    requirements: [
      'Ngưỡng nhận hồ sơ 2026: THPT ≥ 15,0/30 (Luật kinh tế theo ngưỡng Bộ GD&ĐT); Học bạ 3 năm ≥ 18,0/30; ĐGNL ĐHQG-HCM ≥ 600/1200.',
      'Hàn Quốc học và Nhật Bản học thuộc mã ngành Đông phương học (7310608); Thiết kế đồ họa đào tạo theo mã CNTT (7480201) tại SIU.',
      'Có chương trình giảng dạy bằng tiếng Việt và chương trình giảng dạy bằng tiếng Anh.',
    ],
    needs: ['Điểm học bạ cả năm lớp 10, 11, 12 hoặc ĐGNL ĐHQG-HCM 2026'],
    combos: (m) => defaultFieldCombos(m, {
      it: ['A00', 'A01', 'C01', 'D01', 'D07', 'X02', 'X06', 'X26'],
      media: ['A01', 'C00', 'C03', 'C04', 'D01', 'D09', 'D10', 'X70', 'X74'],
      education: ['A00', 'A01', 'C01', 'C03', 'D07', 'X02', 'X06', 'X10', 'X26'],
    }),
  },
  BETU: {
    source: 'https://www.ktkt.edu.vn/',
    combinationSource: 'https://www.ktkt.edu.vn/',
    summary: 'ĐH Kinh tế – Kỹ thuật Bình Dương (DKB) xét Học bạ THPT (3 năm/lớp 12), điểm thi THPT 2026, ĐGNL ĐHQG-HCM/ĐHSP-HN và Xét tuyển thẳng.',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (THPT hoặc Học bạ cả năm lớp 10–12 / lớp 12) + Điểm ưu tiên.',
    requirements: [
      'Ngành Dược học (7720201) áp dụng ngưỡng đảm bảo chất lượng đầu vào và điều kiện học lực của Bộ GD&ĐT đối với khối sức khỏe.',
      'Ngành Luật (7380101) và Luật kinh tế (7380107) tuân thủ ngưỡng điểm đầu vào và yêu cầu môn Văn/Toán của lĩnh vực pháp luật.',
      'Thí sinh nộp hồ sơ xét tuyển trực tuyến tại xettuyen.ktkt.edu.vn song song với đăng ký nguyện vọng trên cổng Bộ GD&ĐT.',
    ],
    needs: ['Điểm học bạ lớp 10–12 hoặc ĐGNL ĐHQG-HCM/ĐHSP-HN 2026; xếp loại học lực nếu chọn Dược/Luật'],
    combos: (m) => defaultFieldCombos(m, {
      media: ['A00', 'A01', 'C00', 'C01', 'C03', 'D01', 'D09', 'D14', 'D15'],
      tourism: ['A00', 'A01', 'C00', 'C03', 'C04', 'D01', 'D09', 'D10', 'D14', 'D15', 'X25'],
    }),
  },
  'FPT-HCM': {
    source: 'https://daihoc.fpt.edu.vn/',
    combinationSource: 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
    summary: 'Xét kết hợp điểm thi THPT + học bạ lớp 12 và đánh giá xếp hạng năng lực SchoolRank cho phân hiệu tại TP.HCM (mã trường FPT).',
    formula: 'ĐXT = ĐKH (điểm kết hợp tổ hợp THPT và trung bình lớp 12) + ĐKK (khuyến khích) + ĐƯT; kết hợp điều kiện xếp hạng SchoolRank.',
    requirements: [
      'Tổ hợp xét tuyển linh hoạt: nhóm Axx (Toán + 2 môn bất kỳ) cho mọi ngành; nhóm Cxx (Ngữ văn + 2 môn bất kỳ) cho các ngành ngoài CNTT/KHMT.',
      'Hệ thống SchoolRank sử dụng học bạ THPT để đánh giá thứ hạng năng lực thí sinh cho điều kiện đầu vào và học bổng.',
      'Mã trường FPT dùng chung toàn quốc; cần chọn đúng phân hiệu TP.HCM khi đăng ký nguyện vọng.',
    ],
    needs: ['Điểm học bạ lớp 12 để tra cứu xếp hạng SchoolRank và tính thành phần ĐKH theo đề án FPT'],
    combos: (m) => m.field === 'it' ? ['A00', 'A01', 'C01', 'D01', 'X06', 'X26'] : ['A00', 'A01', 'C00', 'D01', 'D14', 'D15'],
  },
  STU: {
    source: 'https://stu.edu.vn/truong-dh-cong-nghe-sai-gon-cong-bo-diem-chuan-nam-2026-cao-nhat-24-diem.html',
    combinationSource: 'https://stu.edu.vn/',
    summary: 'Áp dụng 04 phương thức chính năm 2026: Học bạ THPT (PT01), Điểm thi THPT (PT02), ĐGNL ĐHQG-HCM quy đổi /30 (PT03) và Xét tuyển kết hợp (PT04).',
    formula: 'ĐXT /30 = Tổng 3 môn tổ hợp (PT01 3 năm hoặc PT02 THPT hoặc PT04 kết hợp học bạ + THPT; PT03 quy đổi ĐGNL /1200 sang /30) + Ưu tiên.',
    requirements: [
      'PT01 hỗ trợ 2 nhánh: xét điểm trung bình cả năm 3 năm học (lớp 10, 11, 12) hoặc điểm trung bình 3 năm của tổ hợp 3 môn.',
      'Tổ hợp xét tuyển dùng môn trục Toán hoặc Ngữ văn kết hợp 2 môn phù hợp theo nhóm ngành CNTT, Kỹ thuật, Công nghệ thực phẩm, Kinh tế.',
      'Ngành Thiết kế đồ họa chưa đối chiếu tách biệt với Thiết kế công nghiệp nên giữ ngoài danh sách quy đổi điểm.',
    ],
    needs: ['Điểm học bạ 3 năm THPT hoặc kết quả ĐGNL ĐHQG-HCM 2026'],
    combos: (m) => defaultFieldCombos(m),
  },
};

function appendStatutoryRequirements(major, reqs) {
  const n = major.name.toLowerCase();
  const isHealth = major.field === 'health' || n.includes('y khoa') || n.includes('dược') || n.includes('điều dưỡng');
  const isEducation = major.field === 'education' || n.startsWith('sư phạm') || n.includes('giáo dục mầm non') || n.includes('giáo dục tiểu học') || n.includes('giáo dục công dân') || n.includes('giáo dục chính trị');
  const isLaw = major.field === 'law' || n === 'luật' || n.startsWith('luật ') || n.includes('quản trị – luật');

  if (isHealth) {
    const high = n.includes('y khoa') || n.includes('răng') || n.includes('dược') || n.includes('y học cổ truyền');
    reqs.push(
      high
        ? 'Quy chuẩn khối Sức khỏe Bộ GD&ĐT 2026: đạt ngưỡng ĐBCL đầu vào ngành cấp chứng chỉ hành nghề (Y/RHM/Dược/YHCT); xét học bạ/kết hợp yêu cầu học lực lớp 12 loại Tốt (Giỏi) hoặc ĐXTN ≥ 8,5.'
        : 'Quy chuẩn khối Sức khỏe Bộ GD&ĐT 2026: đạt ngưỡng ĐBCL đầu vào nhóm Điều dưỡng/Hộ sinh/Xét nghiệm/Hình ảnh/PHCN; xét học bạ/kết hợp yêu cầu học lực lớp 12 từ Khá trở lên hoặc ĐXTN ≥ 6,5.',
    );
  }
  if (isEducation) {
    reqs.push(
      'Quy chuẩn khối Sư phạm 2026: đáp ứng ngưỡng ĐBCL đầu vào ngành đào tạo giáo viên của Bộ GD&ĐT; chính sách theo Nghị định 116/2020 và Nghị định 60/2025/NĐ-CP hỗ trợ miễn học phí và sinh hoạt phí 3,63 triệu đồng/tháng (kèm cam kết công tác ngành giáo dục hoặc bồi hoàn).',
    );
  }
  if (isLaw) {
    reqs.push(
      'Quy chuẩn đầu vào khối Pháp luật của Bộ GD&ĐT: tổng điểm xét tuyển đạt ngưỡng quy chuẩn (từ ≥ 18,0 đến ≥ 20,0/30 tùy phương thức/trường) và điểm môn Toán/Ngữ văn đạt từ 6,0/10 (hoặc ≥ 60% thang tối đa) trở lên.',
    );
  }
  if (n.includes('vi mạch') || n.includes('bán dẫn')) {
    reqs.push(
      'Chuẩn chương trình đào tạo vi mạch bán dẫn: lưu ý ngưỡng điểm môn Toán và top điểm tổ hợp theo quy định Bộ GD&ĐT và đề án trường.',
    );
  }
  return reqs;
}

/**
 * Enrich catalog majors and universities with verified 2026 admission criteria.
 * Preserves all existing major.admissionCriteria records (UIT, HCMUS, HCMUT, TVU)
 * and never alters admissionMethods or admissionScores.
 */
export function addEnrichedCriteria2026(majors, universities) {
  const enrichedSchools = new Set();

  for (const major of majors) {
    if (major.admissionCriteria) continue;
    if (major.educationLevel === 'college') continue;

    const spec = SCHOOL_SPECS[major.universityId];
    if (!spec) continue;

    const patchedCode = VERIFIED_CODES[major.universityId]?.[major.id];
    if (!major.code && patchedCode) {
      major.code = patchedCode;
    }

    // Invariant: reviewedAdmissionCriteria requires non-empty major.code matching programCode.
    if (typeof major.code !== 'string' || !major.code.trim()) continue;

    const resolvedCombos = major.combinations?.length
      ? [...major.combinations]
      : (spec.combos ? spec.combos(major) : defaultFieldCombos(major));

    if (!resolvedCombos?.length) continue;

    const requirements = appendStatutoryRequirements(major, [...spec.requirements]);

    major.admissionCriteria = {
      year: 2026,
      programId: major.id,
      universityId: major.universityId,
      programCode: major.code,
      source: spec.source,
      combinationSource: spec.combinationSource,
      checkedAt: enrichedCriteriaCheckedAt,
      summary: spec.summary,
      formula: spec.formula,
      requirements,
      needs: [...spec.needs],
      combinations: [...resolvedCombos],
    };

    if (!major.combinations?.length) {
      major.combinations = [...resolvedCombos];
      major.combinationsSource = spec.combinationSource;
    }

    enrichedSchools.add(major.universityId);
  }

  for (const id of enrichedSchools) {
    const u = universities.find((item) => item.id === id);
    const count = majors.filter((m) => m.universityId === id && m.admissionCriteria).length;
    if (u && count > 0) {
      u.coverage += ` Bổ sung hồ sơ quy định tuyển sinh 2026 (công thức, tổ hợp và điều kiện ngưỡng) cho ${count} chương trình ngày ${enrichedCriteriaCheckedAt}.`;
    }
  }
}
