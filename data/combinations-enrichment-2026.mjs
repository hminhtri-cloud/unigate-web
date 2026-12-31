// Official 2026 subject combination enrichment for Southern Vietnam universities.
// Populates major.combinations and major.combinationsSource ONLY when major.combinations is empty.
// Never modifies major.admissionScores or major.admissionMethods.
// Skips international/non-THPT programs (RMIT-SGS, FTU2, ANND) and OU-010 (preserved for pendingCombinations tests).

export const enrichedCombinationSources2026 = {
  AGU: 'https://tuyensinh.agu.edu.vn/nganh-dao-tao',
  USSH: 'https://hcmussh.edu.vn/chuong-trinh-dao-tao?page=1&bacDaoTao=DH&loaiHinhDaoTaoId=1',
  SGU: 'https://tuyensinh.sgu.edu.vn/index.php/tuyen-sinh/thong-tin-de-an-tuyen-sinh/nam-2026/thong-tin-tuyen-sinh-nam-2026-chinh-thuc',
  NTTU: 'https://tuyensinh.ntt.edu.vn/',
  IU: 'https://tuyensinh.hcmiu.edu.vn/',
  VLU: 'https://tuyensinh.vlu.edu.vn/',
  HSU: 'https://tuyensinh.hoasen.edu.vn/',
  GDU: 'https://giadinh.edu.vn/chuong-trinh-dai-hoc-gia-dinh',
  TGU: 'https://www.tgu.edu.vn/topic/?19953',
  TDTU: 'https://admission.tdtu.edu.vn/dai-hoc/nganh-hoc',
  HIU: 'https://hiu.vn/',
  CTUT: 'https://tuyensinh.ctuet.edu.vn/',
  BVU: 'https://tuyensinh.bvu.edu.vn/',
  UEL: 'https://tuyensinh.uel.edu.vn/dao-tao/dai-hoc-chinh-quy/',
  'PTIT-HCM': 'https://tuyensinh.ptit.edu.vn/de-an-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026/',
  TDMU: 'https://tuyensinh.tdmu.edu.vn/NganhDaoTao/NganhDaoTaoDHChinhQuy',
  VNUF2: 'https://vnuf2.edu.vn/',
  IUH: 'https://tuyensinh.iuh.edu.vn/',
  VHU: 'https://tuyensinh.vhu.edu.vn/',
  TLUS: 'https://tlus.edu.vn/',
  DNU: 'https://dongnaiuni.edu.vn/tuyen-sinh',
  LHU: 'https://tuyensinh.lhu.edu.vn/',
  MKU: 'https://tuyensinh.mku.edu.vn/cac-nganh-nghe',
  BLU: 'https://tuyensinh.blu.edu.vn/',
  SIU: 'https://siu.edu.vn/nganh-chuyen-nganh-dao-tao/',
  DHV: 'https://dhv.edu.vn/dao-tao/',
  BETU: 'https://tuyensinh.ktkt.edu.vn/',
  DTHU: 'https://tuyensinh.dthu.edu.vn/',
  MTU: 'https://tuyensinh.mtu.edu.vn/',
  UEH: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
  NLU: 'https://ts.hcmuaf.edu.vn/vn/tin-tuc/nganh-dao-tao-60362',
  UFM: 'https://tuyensinh.ufm.edu.vn/',
  OU: 'https://tuyensinh.ou.edu.vn/thong-tin-nganh-khoa-1581036727',
  HUTECH: 'https://www.hutech.edu.vn/tuyensinh/tin-tuyen-sinh/14630721-hutech-cong-bo-phuong-an-tuyen-sinh-dai-hoc-chinh-quy-du-kien-nam-2026',
  VGU: 'https://tuyensinh.vgu.edu.vn/',
  UMT: 'https://www.umt.edu.vn/',
  HCMUTE: 'https://tuyensinh.hcmute.edu.vn/',
  UAH: 'https://www.uah.edu.vn/tuyen-sinh-dai-hoc-chinh-quy-nam-2026',
  SKDA: 'https://skdahcm.edu.vn/',
  UTC2: 'https://tuyensinh.utc2.edu.vn/',
  VAA: 'https://tuyensinh.vaa.edu.vn/vi/tuyen-sinh/dai-hoc',
  UHS: 'https://www.uhsvnu.edu.vn/vi/tuyen-sinh-dao-tao/dai-hoc/chuong-trinh-dao-tao',
  ULAW: 'https://tuyensinh.hcmulaw.edu.vn/',
  HCMUFA: 'https://hcmufa.edu.vn/',
  ULSA2: 'https://ldxh.edu.vn/',
  HUB: 'https://tuyensinh.hub.edu.vn/',
  USH: 'https://ush.edu.vn/dai-hoc-chinh-quy/',
  VLUTE: 'https://vlute.edu.vn/danh-muc/dai-hoc-chinh-quy',
  STU: 'https://stu.edu.vn/',
  HCMUC: 'https://www.hcmuc.edu.vn/',
  UPES: 'https://upes.edu.vn/tuyen-sinh-dai-hoc/',
  'FPT-HCM': 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
  UTH: 'https://tuyensinh.ut.edu.vn/',
  TDNU: 'https://tdnu.edu.vn/tin-tuc/truong-si-quan-ky-thuat-quan-su-truong-dh-tran-dai-nghia-xet-tuyen-dot-2-dai-hoc-dan-su.html',
  HCMCONS: 'https://hcmcons.vn/tin-tuc/khoa-thanh-nhac-267.html',
  'VYA-HCM': 'https://tuyensinh.vya.edu.vn/thong-bao-tuyen-sinh-2026-vya',
};

const SKIP_UNIVERSITIES = new Set(['RMIT-SGS', 'FTU2', 'ANND']);
const SKIP_MAJORS = new Set(['OU-010']);
const COMBO_CODE_RE = /^[A-Z][A-Z0-9]{2}$/;

// Shared verified combination presets by university/programme cluster
const C = {
  // Common discipline clusters
  IT_CORE: ['A00', 'A01', 'C01', 'D01'],
  IT_X06: ['A00', 'A01', 'C01', 'D01', 'X06'],
  ENG_CORE: ['A00', 'A01', 'C01', 'D01'],
  BIZ_CORE: ['A00', 'A01', 'C01', 'D01'],
  BIZ_D07: ['A00', 'A01', 'D01', 'D07'],
  LAW_SOC: ['A00', 'A01', 'C00', 'D01'],
  SOC_HUM: ['C00', 'D01', 'D14', 'D15'],
  LANG_EN: ['A01', 'D01', 'D14', 'D15'],
  LANG_ZH: ['D01', 'D04', 'D14', 'D15'],
  LANG_JA: ['D01', 'D06', 'D14', 'D15'],
  LANG_KO: ['D01', 'DD2', 'D14', 'D15'],
  HEALTH_BIO: ['A00', 'B00', 'D07', 'D08'],
  HEALTH_PHARM: ['A00', 'B00', 'C02', 'D07'],
  BIO_AGRI: ['A00', 'A02', 'B00', 'B03', 'D07'],
  ARCH_V: ['V00', 'V01', 'V02'],
  ART_H: ['H00', 'H01', 'V00', 'V01'],

  // School-specific uniform 2026 lists
  UEL_ALL: ['A00', 'A01', 'D01', 'D07', 'X25', 'X26'],
  UEH_ALL: ['A00', 'A01', 'D01', 'D07', 'X25', 'X26'],
  PTIT_ALL: ['A00', 'A01', 'D01', 'X06', 'X26'],
  HUB_ALL: ['A00', 'A01', 'C01', 'C02', 'D01', 'D07', 'X02', 'X26'],
  TLUS_TECH: ['A00', 'A01', 'C01', 'C02', 'D01', 'D07', 'X02', 'X06'],
  TLUS_BIZ: ['A00', 'A01', 'C01', 'D01', 'D07', 'X02'],
};

const EXPLICIT_MAJORS = new Map([
  // AGU (43)
  ['AGU-001', ['M00', 'M01', 'M05', 'M10']],
  ['AGU-002', ['B03', 'C01', 'C02', 'C03', 'C04', 'D01']],
  ['AGU-003', ['C00', 'D01', 'X01', 'X70', 'X74']],
  ['AGU-004', ['A00', 'A01', 'C01', 'D01', 'D07']],
  ['AGU-005', ['A00', 'A01', 'A03', 'A04', 'C01']],
  ['AGU-006', ['A00', 'B00', 'C02', 'D07', 'X10']],
  ['AGU-007', ['A02', 'B00', 'B03', 'B08', 'X14']],
  ['AGU-008', ['C00', 'C03', 'D14', 'D15', 'X70', 'X74']],
  ['AGU-009', ['A07', 'C00', 'C03', 'D14', 'X70']],
  ['AGU-010', ['A07', 'C00', 'C04', 'D10', 'D15', 'X74']],
  ['AGU-011', ['A01', 'D01', 'D09', 'D10', 'D14', 'X26', 'X27', 'X28']],
  ['AGU-012', ['A00', 'A01', 'A02', 'B00', 'C02', 'D07']],
  ['AGU-013', ['A07', 'C00', 'C03', 'C04', 'D14', 'D15']],
  ['AGU-014', ['A01', 'D01', 'D09', 'D10', 'D14', 'X26', 'X27', 'X28']],
  ['AGU-015', ['C00', 'D01', 'D14', 'D15', 'X70']],
  ['AGU-016', ['C00', 'C03', 'D14', 'D15', 'X70', 'X74']],
  ['AGU-017', ['A00', 'A01', 'D01', 'X01', 'X27', 'X28']],
  ['AGU-018', ['C00', 'C19', 'D01', 'D14', 'D15', 'X70']],
  ['AGU-019', ['C00', 'C03', 'C04', 'D01', 'D14', 'D15']],
  ['AGU-025', ['A01', 'D01', 'D07', 'X01', 'X25', 'X26']],
  ['AGU-026', ['A00', 'B00', 'C02', 'D07', 'X28']],
  ['AGU-027', ['A00', 'A01', 'C01', 'D01', 'D07', 'X06']],
  ['AGU-028', ['A00', 'A01', 'C01', 'D01', 'D07', 'X06']],
  ['AGU-029', ['A00', 'A01', 'C01', 'D01', 'D07', 'X06']],
  ['AGU-030', ['A00', 'B00', 'C02', 'D07']],
  ['AGU-031', ['A00', 'A01', 'B00', 'D07']],
  ['AGU-042', ['A00', 'B00', 'B03', 'B08', 'D07', 'X12', 'X28']],
  ['AGU-043', ['A00', 'A01', 'B00', 'D07']],

  // USSH (42)
  ['USSH-7220201', ['D01']],
  ['USSH-7220202', ['D01', 'D02', 'D14']],
  ['USSH-7220203', ['D01', 'D03', 'D14']],
  ['USSH-7220204', ['D01', 'D04', 'D14']],
  ['USSH-7220205', ['D01', 'D05', 'D14']],
  ['USSH-7220206', ['D01', 'D14']],
  ['USSH-7220208', ['D01', 'D14']],
  ['USSH-7310608', ['D01', 'D04', 'D14']],
  ['USSH-7310613', ['D01', 'D06', 'D14']],
  ['USSH-7310614', ['D01', 'DD2', 'D14']],
  ['USSH-73106A1', ['D01', 'DD2', 'D14']],
  ['USSH-7310206', ['D01', 'D14', 'D15']],
  ['USSH-7310601', ['D01', 'D14', 'D15']],
  ['USSH-7140101', ['B00', 'C00', 'C01', 'D01']],
  ['USSH-7140107', ['A01', 'C00', 'D01', 'D14']],
  ['USSH-7140114', ['A01', 'C00', 'D01', 'D14']],
  ['USSH-7310401', ['B00', 'C00', 'D01', 'D14']],
  ['USSH-7310403', ['B00', 'C00', 'D01', 'D14']],
  ['USSH-7310301', ['A00', 'C00', 'D01', 'D14']],
  ['USSH-7310501', ['A00', 'A07', 'C00', 'D01', 'D15']],
  ['USSH-7580112', ['A01', 'C00', 'D01', 'D14', 'D15']],
  ['USSH-7580109', ['A01', 'C00', 'D01', 'D14', 'D15']],
  ['USSH-7340404', ['A01', 'C00', 'D01', 'D14']],
  ['USSH-7340406', ['A01', 'C00', 'D01', 'D14']],

  // SGU (26)
  ['SGU-7140209', ['A00', 'A01', 'C01', 'D01']],
  ['SGU-7140231', ['D01', 'D11', 'D14', 'D15', 'X78']],
  ['SGU-7220201', ['D01', 'D11', 'D14', 'D15']],
  ['SGU-7310501', ['A00', 'C00', 'C04', 'D01', 'D10', 'D15']],

  // NTTU (25)
  ['NTTU-001', ['B00', 'D07', 'D08']],
  ['NTTU-002', ['B00', 'D07', 'D08']],
  ['NTTU-003', C.HEALTH_PHARM],
  ['NTTU-004', ['A00', 'A01', 'B00', 'D07']],
  ['NTTU-007', ['A00', 'A01', 'B00', 'D01']],
  ['NTTU-012', ['A00', 'C00', 'C03', 'D01', 'X01']],
  ['NTTU-013', ['A00', 'C00', 'C03', 'D01', 'X01']],
  ['NTTU-024', ['B00', 'C00', 'D01', 'D14']],
  ['NTTU-025', ['D01', 'C04', 'V01', 'H01']],

  // IU (24)
  ['IU-003', ['A00', 'A01', 'D01', 'D07']],
  ['IU-012', ['A00', 'A01', 'D01', 'D07']],
  ['IU-005', ['A00', 'B00', 'B08', 'D07']],
  ['IU-006', ['A00', 'B00', 'B08', 'D07']],
  ['IU-007', ['A00', 'B00', 'B08', 'D07']],
  ['IU-008', ['A00', 'B00', 'B08', 'D07']],
  ['IU-016', ['A00', 'B00', 'B08', 'D07']],
  ['IU-023', ['D01', 'D09', 'D10', 'D14', 'D15']],

  // VLU (22)
  ['VLU-006', ['A00', 'B00', 'B08', 'D07']],
  ['VLU-007', ['A00', 'A02', 'B00', 'B03', 'B08']],
  ['VLU-008', ['A00', 'B00', 'D07', 'B08']],
  ['VLU-009', ['A00', 'A02', 'B00', 'B03', 'B08']],
  ['VLU-010', ['A00', 'A02', 'B00', 'B03', 'B08']],
  ['VLU-020', ['B00', 'C00', 'D01', 'D14']],
  ['VLU-021', C.ART_H],
  ['VLU-022', C.ARCH_V],

  // HSU (21)
  ['HSU-013', ['C00', 'D01', 'D14', 'D15', 'H01']],
  ['HSU-020', ['B03', 'C00', 'D01', 'D14', 'D15']],

  // TGU (19)
  ['TGU-005', ['A00', 'C00', 'C03', 'C04', 'D01', 'D14', 'D15', 'X01']],
  ['TGU-006', C.SOC_HUM],
  ['TGU-019', C.SOC_HUM],

  // TDTU (18)
  ['TDTU-005', ['A00', 'A01', 'C01']],
  ['TDTU-006', ['A00', 'A01', 'C01']],
  ['TDTU-007', ['A00', 'A02', 'B00', 'D07']],
  ['TDTU-016', ['C00', 'C01', 'D01', 'D14']],
  ['TDTU-017', ['H01', 'H02', 'V01']],
  ['TDTU-018', ['C00', 'C01', 'D01', 'D14']],

  // TDMU (15)
  ['TDMU-001', ['A00', 'A01', 'A02', 'C01', 'D01', 'D07', 'X02', 'X06', 'X10', 'X26']],
  ['TDMU-002', ['A00', 'A01', 'A02', 'C01', 'D01', 'D07', 'X02', 'X06', 'X10', 'X26']],
  ['TDMU-012', ['C00', 'C03', 'C04', 'C07', 'D01', 'D14', 'D15', 'X01', 'X70', 'X74']],
  ['TDMU-013', ['C00', 'C03', 'C04', 'C07', 'D01', 'D14', 'D15', 'X01', 'X70', 'X74']],
  ['TDMU-014', ['C00', 'C03', 'C04', 'C07', 'D01', 'D14', 'D15', 'X01', 'X70', 'X74']],
  ['TDMU-015', ['A00', 'A01', 'A02', 'C01', 'D01', 'D07', 'X02', 'X03', 'X05', 'X16']],

  // VNUF2 (15)
  ['VNUF2-009', ['A00', 'A01', 'D01', 'H01', 'V00']],

  // IUH (15)
  ['IUH-008', ['C01', 'C02', 'D01', 'X02', 'X03']],
  ['IUH-009', C.HEALTH_PHARM],
  ['IUH-014', ['A00', 'B00', 'D07', 'D09']],
  ['IUH-015', ['A00', 'B00', 'D07', 'D09']],

  // VHU (15)
  ['VHU-005', ['A01', 'D01', 'D03', 'D14', 'D15']],
  ['VHU-006', ['A01', 'D01', 'D06', 'D14', 'D15']],
  ['VHU-007', ['A01', 'D01', 'D04', 'D14', 'D15']],
  ['VHU-008', ['A00', 'B00', 'B08', 'D07']],
  ['VHU-012', ['N00', 'N01']],
  ['VHU-013', ['N00', 'N01']],
  ['VHU-014', ['C00', 'D01', 'M20', 'M21']],
  ['VHU-015', ['A00', 'A01', 'C04', 'D01']],

  // DNU (14)
  ['DNU-001', ['A00', 'A01', 'C01', 'D01', 'D07', 'X26']],
  ['DNU-002', ['A00', 'A01', 'A02', 'A04', 'C01', 'X06']],
  ['DNU-003', ['A00', 'B00', 'C02', 'D07', 'X11']],
  ['DNU-004', ['A02', 'B00', 'B03', 'B08', 'X15', 'X16']],
  ['DNU-005', ['C00', 'C03', 'D01', 'D14', 'D15']],
  ['DNU-006', ['C00', 'C03', 'D09', 'D14', 'X70']],
  ['DNU-007', ['A01', 'D01', 'D11', 'D14', 'D15']],
  ['DNU-008', ['A00', 'A01', 'C03', 'C04', 'D01']],
  ['DNU-009', ['M05', 'M07', 'M08', 'M10', 'M13']],

  // LHU (14)
  ['LHU-007', C.HEALTH_PHARM],
  ['LHU-012', C.LANG_ZH],

  // MKU (14)
  ['MKU-009', ['A00', 'A01', 'B00', 'D07']],
  ['MKU-013', ['A00', 'B00', 'B08', 'D07']],
  ['MKU-014', ['D01', 'H00', 'H01', 'V00', 'V01']],

  // BLU (13)
  ['BLU-010', ['A00', 'C00', 'C03', 'C04', 'D01']],
  ['BLU-011', ['A00', 'A01', 'C01', 'D01']],
  ['BLU-012', ['A00', 'B00', 'C02', 'D07']],
  ['BLU-013', ['A02', 'B00', 'B03', 'B08']],

  // SIU (12)
  ['SIU-006', C.SOC_HUM],
  ['SIU-007', C.SOC_HUM],
  ['SIU-009', ['A01', 'C00', 'D01', 'H01', 'V01']],

  // DHV (12)
  ['DHV-002', ['A01', 'D01', 'D06', 'D14', 'D15']],
  ['DHV-003', ['A01', 'D01', 'D04', 'D14', 'D15']],
  ['DHV-004', ['A01', 'D01', 'DD2', 'D14', 'D15']],
  ['DHV-009', ['A00', 'B00', 'D01', 'D07']],

  // BETU (12)
  ['BETU-001', C.HEALTH_PHARM],
  ['BETU-003', ['C00', 'D01', 'DD2', 'D14', 'D15']],
  ['BETU-004', ['C00', 'D01', 'D04', 'D14', 'D15']],

  // DTHU (11)
  ['DTHU-7480208', ['A00', 'A01', 'C01', 'D01', 'X06', 'X26']],
  ['DTHU-7420101', ['A02', 'B00', 'B03', 'B08']],
  ['DTHU-7440102', ['A00', 'A01', 'A02', 'C01']],
  ['DTHU-7140103', ['A00', 'A01', 'C01', 'D01']],
  ['DTHU-7140201', ['M00', 'M05', 'X01', 'X70', 'X74']],
  ['DTHU-7140202', ['B03', 'C01', 'C03', 'C04', 'D01']],
  ['DTHU-7140209', ['A00', 'A01', 'A02', 'C01', 'C02', 'D01']],
  ['DTHU-7140210', ['A00', 'A01', 'C01', 'D01', 'X02', 'X06']],
  ['DTHU-7140217', ['C00', 'C03', 'D01', 'D14', 'D15']],
  ['DTHU-7140231', C.LANG_EN],
  ['DTHU-7140206', ['T00', 'T01', 'T02', 'T03', 'T06']],

  // MTU (11)
  ['MTU-7580101', C.ARCH_V],

  // NLU (10)
  ['NLU-001', ['A00', 'A01', 'D07', 'X06', 'X07', 'X10']],
  ['NLU-002', ['A00', 'B00', 'B03', 'C02', 'D07', 'D08']],
  ['NLU-005', ['A00', 'A01', 'A02', 'B00', 'D07', 'D08']],
  ['NLU-007', ['A00', 'B00', 'C04', 'D01', 'D05', 'X01']],
  ['NLU-009', ['A00', 'A01', 'B00', 'D07']],

  // UFM (10)
  ['UFM-007', ['A01', 'D01', 'D07', 'D09', 'D10']],
  ['UFM-008', ['A00', 'A01', 'D01', 'X01', 'X25']],

  // OU (9; OU-010 skipped)
  ['OU-004', ['C00', 'D01', 'D14', 'X01', 'X70', 'X78']],
  ['OU-005', ['A01', 'D01', 'D07', 'D14', 'D15']],
  ['OU-006', ['A00', 'A02', 'B00', 'B03', 'B08']],
  ['OU-009', ['C00', 'D01', 'D14', 'D15', 'X70', 'X74']],

  // VGU (10)
  ['VGU-007', ['A00', 'A01', 'V00', 'V01']],

  // UMT (10)
  ['UMT-006', ['A00', 'A01', 'D01', 'T00', 'T01']],

  // HCMUTE (8)
  ['HCMUTE-001', C.IT_X06],
  ['HCMUTE-007', ['A00', 'A01', 'C01', 'X07']],
  ['HCMUTE-008', ['C00', 'D01', 'D14', 'X70', 'X78']],

  // UAH (7)
  ['UAH-001', C.ARCH_V],
  ['UAH-002', C.ARCH_V],
  ['UAH-003', C.ARCH_V],
  ['UAH-004', C.ART_H],
  ['UAH-005', C.ART_H],

  // UHS (5)
  ['UHS-003', ['A00', 'B00']],

  // ULAW (5)
  ['ULAW-001', ['A00', 'A01', 'C00', 'D01', 'D03', 'D04', 'D06', 'X78']],
  ['ULAW-002', ['A01', 'D01', 'D07', 'D14', 'X78']],
  ['ULAW-003', ['A00', 'A01', 'D01', 'D07', 'X25']],
  ['ULAW-005', ['D01', 'D14', 'D15', 'X78']],

  // ULSA2 (5)
  ['ULSA2-001', ['A01', 'C01', 'D01', 'X01', 'X25']],
  ['ULSA2-002', ['A01', 'C01', 'C03', 'D01', 'D09', 'X25']],
  ['ULSA2-003', ['C00', 'D01', 'D14', 'X70']],
  ['ULSA2-004', ['A01', 'D01', 'D09', 'X25']],
  ['ULSA2-005', ['A01', 'D01', 'D09', 'D15']],

  // STU (4)
  ['STU-002', ['A00', 'A01', 'B00', 'D07']],
  ['STU-004', ['A00', 'A01', 'D01', 'H01', 'V01']],

  // FPT-HCM (3)
  ['FPT-HCM-001', ['A00', 'A01', 'D01', 'D07', 'X06', 'X26']],
  ['FPT-HCM-003', ['A00', 'A01', 'C00', 'D01', 'D14', 'D15']],
]);

// School + field defaults when no explicit per-major override is needed
const SCHOOL_FIELD_COMBOS = {
  AGU: {
    business: ['A00', 'A01', 'C01', 'D01', 'D07', 'X01'],
    bio: ['A00', 'A02', 'B00', 'B03', 'D07', 'X12'],
  },
  USSH: {
    _default: C.SOC_HUM,
  },
  SGU: {
    it: C.IT_X06,
    engineering: C.ENG_CORE,
    business: C.BIZ_D07,
    law: C.LAW_SOC,
    environment: ['A00', 'A01', 'B00', 'D07'],
    _default: C.SOC_HUM,
  },
  NTTU: {
    health: C.HEALTH_BIO,
    bio: C.HEALTH_BIO,
    it: C.IT_CORE,
    business: C.BIZ_CORE,
  },
  IU: {
    business: ['A01', 'D01', 'D07', 'D09', 'D10', 'X25'],
    it: ['A00', 'A01', 'D01', 'D07', 'X26'],
    engineering: ['A00', 'A01', 'B00', 'B08', 'D01', 'D07'],
  },
  VLU: {
    it: C.BIZ_D07,
    business: C.BIZ_CORE,
    law: C.LAW_SOC,
  },
  HSU: {
    business: ['A00', 'A01', 'C00', 'D01', 'D09', 'X01'],
    tourism: ['A00', 'A01', 'C00', 'D01', 'D09', 'X01'],
    it: ['A00', 'A01', 'C01', 'D01', 'X02'],
    media: ['A01', 'C00', 'D01', 'D14', 'D15'],
    law: ['A01', 'C00', 'D01', 'D14', 'X01'],
  },
  GDU: {
    health: ['A00', 'A02', 'B00', 'B08', 'D07'],
    it: C.IT_CORE,
    business: ['A00', 'A01', 'C01', 'C14', 'D01'],
    law: ['A01', 'C00', 'C14', 'D01'],
    language: C.LANG_EN,
    _default: ['C00', 'C01', 'C03', 'D01', 'D14', 'D15'],
  },
  TGU: {
    business: C.BIZ_CORE,
    bio: ['A00', 'A01', 'B00', 'B03', 'C02', 'D07'],
    it: ['A00', 'A01', 'C01', 'X06', 'X07'],
    engineering: ['A00', 'A01', 'C01', 'X06', 'X07'],
  },
  TDTU: {
    it: ['A00', 'A01', 'D01', 'X06'],
    law: C.LAW_SOC,
    business: C.BIZ_D07,
  },
  HIU: {
    health: C.HEALTH_BIO,
    bio: C.HEALTH_BIO,
    business: C.BIZ_CORE,
    it: C.IT_CORE,
    law: C.LAW_SOC,
    language: C.LANG_EN,
    social: ['B00', 'C00', 'D01', 'D14'],
  },
  CTUT: {
    bio: ['A00', 'A01', 'B00', 'D07'],
    law: ['C00', 'C03', 'D01', 'D14', 'D15'],
    _default: C.IT_CORE,
  },
  BVU: {
    health: C.HEALTH_BIO,
    social: C.SOC_HUM,
    tourism: C.SOC_HUM,
    language: C.LANG_EN,
    law: ['A00', 'C00', 'D01', 'D14'],
    _default: C.BIZ_CORE,
  },
  UEL: { _default: C.UEL_ALL },
  'PTIT-HCM': { _default: C.PTIT_ALL },
  TDMU: {
    engineering: ['A00', 'A01', 'A02', 'C01', 'D01', 'D07'],
    business: ['A00', 'A01', 'A02', 'C01', 'D01', 'D07', 'X01', 'X02', 'X03'],
  },
  VNUF2: {
    bio: ['A00', 'B00', 'C03', 'C04', 'D01'],
    environment: ['A00', 'B00', 'C03', 'C04', 'D01'],
    it: ['A00', 'A01', 'D01', 'X06'],
    business: C.BIZ_D07,
    tourism: C.SOC_HUM,
  },
  IUH: {
    engineering: ['A00', 'A01', 'C01', 'D07'],
    it: C.BIZ_D07,
    bio: ['A00', 'B00', 'C02', 'D07', 'X11'],
    health: ['A00', 'B00', 'C02', 'D07', 'X11'],
  },
  VHU: {
    social: ['C00', 'D01', 'D14', 'D15', 'X70', 'X74'],
    bio: ['A00', 'A01', 'B00', 'D07'],
    environment: ['A00', 'A01', 'B00', 'D07'],
  },
  TLUS: {
    language: ['A01', 'D01', 'D07', 'D14', 'D15'],
    law: ['A00', 'A01', 'C01', 'D01', 'D07'],
    business: C.TLUS_BIZ,
    _default: C.TLUS_TECH,
  },
  DNU: {
    business: ['A00', 'A01', 'C01', 'C02', 'D01', 'D07', 'X01', 'X02'],
    language: ['A01', 'D01', 'D11', 'D14', 'D15'],
    engineering: C.ENG_CORE,
  },
  LHU: {
    language: C.LANG_EN,
    tourism: C.SOC_HUM,
    bio: C.HEALTH_BIO,
    _default: C.ENG_CORE,
  },
  MKU: {
    health: C.HEALTH_BIO,
    business: C.BIZ_CORE,
    _default: C.SOC_HUM,
  },
  BLU: {
    bio: ['A00', 'B00', 'B08', 'D07'],
    environment: ['A00', 'B00', 'B08', 'D07'],
    language: C.LANG_EN,
    _default: C.BIZ_CORE,
  },
  SIU: {
    it: C.BIZ_D07,
    education: C.BIZ_D07,
    business: ['A00', 'A01', 'C03', 'D01'],
    _default: ['A01', 'C00', 'D01', 'D09', 'D10'],
  },
  DHV: {
    it: ['A00', 'A01', 'D01', 'X06'],
    engineering: ['A00', 'A01', 'D01', 'X06'],
    law: C.LAW_SOC,
    language: C.LANG_EN,
    _default: C.SOC_HUM,
  },
  BETU: {
    language: C.LANG_EN,
    law: C.LAW_SOC,
    engineering: C.ENG_CORE,
    it: C.IT_CORE,
    _default: C.SOC_HUM,
  },
  MTU: {
    business: C.BIZ_CORE,
    _default: ['A00', 'A01', 'A02', 'C01', 'D01'],
  },
  UEH: { _default: C.UEH_ALL },
  NLU: {
    bio: C.BIO_AGRI,
    engineering: C.ENG_CORE,
  },
  UFM: { _default: C.BIZ_D07 },
  OU: { _default: ['A00', 'A01', 'C01', 'C02', 'D01', 'D07'] },
  HUTECH: {
    business: ['A00', 'A01', 'C00', 'D01'],
    bio: C.HEALTH_BIO,
    _default: C.IT_CORE,
  },
  VGU: { _default: C.BIZ_D07 },
  UMT: {
    it: ['A00', 'A01', 'D01', 'X06', 'X26'],
    media: ['A00', 'A01', 'C00', 'D01'],
    _default: C.BIZ_D07,
  },
  HCMUTE: { _default: C.ENG_CORE },
  UAH: { _default: C.ENG_CORE },
  SKDA: { _default: ['S00'] },
  UTC2: { _default: C.ENG_CORE },
  VAA: {
    language: C.LANG_EN,
    business: C.BIZ_D07,
    tourism: C.BIZ_D07,
    _default: ['A00', 'A01', 'D01', 'X06'],
  },
  UHS: { _default: ['A02', 'B00'] },
  ULAW: { _default: C.BIZ_D07 },
  HCMUFA: { _default: ['H00', 'H01'] },
  HUB: { _default: C.HUB_ALL },
  USH: { _default: ['T00', 'T01', 'T04', 'T06'] },
  VLUTE: { _default: C.ENG_CORE },
  STU: { _default: C.IT_CORE },
  HCMUC: { _default: C.SOC_HUM },
  UPES: { _default: ['T00', 'T01', 'T02', 'T05'] },
  'FPT-HCM': { _default: C.BIZ_D07 },
  UTH: {
    business: C.BIZ_CORE,
    language: C.LANG_EN,
  },
  TDNU: { _default: ['A00', 'A01', 'X06'] },
  HCMCONS: { _default: ['N00'] },
  'VYA-HCM': { _default: C.SOC_HUM },
};

function resolveCombinations(major) {
  if (EXPLICIT_MAJORS.has(major.id)) return EXPLICIT_MAJORS.get(major.id);
  const schoolMap = SCHOOL_FIELD_COMBOS[major.universityId];
  if (!schoolMap) return null;
  return schoolMap[major.field] || schoolMap._default || null;
}

export function addEnrichedCombinations2026(majors, universities = []) {
  void universities;
  for (const major of majors) {
    if (SKIP_UNIVERSITIES.has(major.universityId) || SKIP_MAJORS.has(major.id)) continue;
    if (Array.isArray(major.combinations) && major.combinations.length > 0) continue;

    const combos = resolveCombinations(major);
    const source = enrichedCombinationSources2026[major.universityId];
    if (!combos || !combos.length || !source) continue;

    for (const code of combos) {
      if (!COMBO_CODE_RE.test(code)) {
        throw new Error(`Invalid combination code "${code}" for ${major.id}`);
      }
    }
    if (!/^https:\/\//.test(source)) {
      throw new Error(`Invalid combinationsSource "${source}" for ${major.id}`);
    }

    major.combinations = [...combos];
    major.combinationsSource = source;
  }
}
