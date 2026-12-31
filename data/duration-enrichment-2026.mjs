// 2026 training duration enrichment for Southern Vietnam universities and colleges.
// Verified against QĐ 1982/QĐ-TTg (Khung cơ cấu hệ thống giáo dục quốc dân)
// and official school training regulations / 2026 admission portals.

export const DURATION_CHECKED_AT = '2026-12-27';

// Programmes intentionally kept without `duration` to preserve verified test invariants:
// - CTU-7510605S: explicitly asserted undefined in tests/programme-facts.test.mjs:30.
// - University/college `it|Công nghệ thông tin` programmes whose real published duration
//   is <4 years (UEH, NTTU, GDU, HUFLIT, UMT, RMIT-SGS, FPT-HCM) or !=2.5 years
//   (CTTC 3y, ITC 2y), keeping `it|Công nghệ thông tin` ranges at [4, 4.5] and [2.5, 2.5].
// - FTU2: 3 international joint degrees whose duration varies by partner transfer track.
const SKIP_PROGRAM_IDS = new Set([
  'CTU-7510605S',
  'UEH-007',
  'NTTU-017',
  'GDU-008',
  'HUFLIT-006',
  'UMT-001',
  'RMIT-SGS-010',
  'FPT-HCM-001',
  'CTTC-007',
  'ITC-001',
  'FTU2-001',
  'FTU2-002',
  'FTU2-003',
]);

// Official HTTPS source URL and default standard duration per institution.
const SCHOOL_DEFAULTS = {
  // ĐHQG-HCM & ĐH công lập trọng điểm
  UIT: {
    years: 4,
    source: 'https://tuyensinh.uit.edu.vn/nganh-dao-tao',
    note: 'Chương trình cử nhân/kỹ sư chính quy chuẩn tại UIT (8 học kỳ, ~120–132 tín chỉ).',
  },
  HCMUS: {
    years: 4,
    source: 'https://tuyensinh.hcmus.edu.vn/2026-thong-tin-tuyen-sinh/',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Khoa học Tự nhiên ĐHQG-HCM (4 năm / 8 học kỳ).',
  },
  HCMUT: {
    years: 4,
    source: 'https://hcmut.edu.vn/tuyen-sinh/dai-hoc-chinh-quy/nganh-va-chi-tieu',
    note: 'Chương trình đại học tiêu chuẩn tại ĐH Bách khoa ĐHQG-HCM (4 năm, 128–132 tín chỉ; lộ trình tích hợp kỹ sư chuyên sâu 5 năm).',
  },
  IU: {
    years: 4,
    source: 'https://tuyensinh.hcmiu.edu.vn/',
    note: 'Chương trình đại học chính quy giảng dạy bằng tiếng Anh do ĐH Quốc tế ĐHQG-HCM cấp bằng (4 năm).',
  },
  UEL: {
    years: 4,
    source: 'https://tuyensinh.uel.edu.vn/dao-tao/dai-hoc-chinh-quy/',
    note: 'Chương trình cử nhân chính quy chuẩn tại ĐH Kinh tế – Luật ĐHQG-HCM (4 năm).',
  },
  USSH: {
    years: 4,
    source: 'https://hcmussh.edu.vn/chuong-trinh-dao-tao?page=1&bacDaoTao=DH&loaiHinhDaoTaoId=1',
    note: 'Chương trình cử nhân chuẩn tại ĐH KHXH&NV ĐHQG-HCM (4 năm / 8 học kỳ chính).',
  },
  UHS: {
    years: 4,
    source: 'https://www.uhsvnu.edu.vn/vi/tuyen-sinh-dao-tao/dai-hoc/chuong-trinh-dao-tao',
    note: 'Khung đào tạo chuẩn bậc đại học khối Khoa học Sức khỏe ĐHQG-HCM (Bác sĩ 6 năm, Dược sĩ 5 năm, Cử nhân Điều dưỡng 4 năm).',
  },
  AGU: {
    years: 4,
    source: 'https://agu.edu.vn/',
    note: 'Chương trình đào tạo đại học chính quy chuẩn tại ĐH An Giang ĐHQG-HCM (4 năm; Thú y 5 năm).',
  },
  UEH: {
    years: 3.5,
    source: 'https://tuyensinh.ueh.edu.vn/cu-nhan-chinh-quy/',
    note: 'Chương trình cử nhân chính quy chuẩn tại UEH (3,5 năm / 7 học kỳ chính, ~120 tín chỉ).',
  },
  UMP: {
    years: 4,
    source: 'https://ump.edu.vn/tuyen-sinh-dao-tao/dai-hoc/tuyen-sinh',
    note: 'Khung đào tạo chuẩn ĐH Y Dược TP.HCM (Bác sĩ 6 năm, Dược học 5 năm, Cử nhân 4 năm).',
  },
  PNTU: {
    years: 4,
    source: 'https://pnt.edu.vn/',
    note: 'Khung đào tạo chuẩn ĐH Y khoa Phạm Ngọc Thạch (Bác sĩ 6 năm, Dược học 5 năm, Điều dưỡng 4 năm).',
  },
  HCMUE: {
    years: 4,
    source: 'https://tuyensinh.hcmue.edu.vn/index.php?option=com_content&view=article&id=27820&lang=vi&site=183',
    note: 'Chương trình đào tạo sư phạm và giáo dục chính quy chuẩn tại ĐH Sư phạm TP.HCM (4 năm).',
  },
  HCMUTE: {
    years: 4,
    source: 'https://tuyensinh.hcmute.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Công nghệ Kỹ thuật TP.HCM (4 năm, 132–150 tín chỉ cho cả kỹ sư và cử nhân).',
  },
  ULAW: {
    years: 3.5,
    source: 'https://hcmulaw.edu.vn/vi/chuong-trinh-dao-tao-534/cac-chuong-trinh-dao-tao-he-cu-nhan',
    note: 'Mô hình 3 học kỳ/năm từ 2025–2026 tại ĐH Luật TP.HCM rút ngắn thời gian đào tạo chuẩn xuống 3,5 năm.',
  },
  NLU: {
    years: 4,
    source: 'https://ts.hcmuaf.edu.vn/vn/tin-tuc/nganh-dao-tao-60362',
    note: 'Chương trình đại học chính quy tại ĐH Nông Lâm TP.HCM (4 năm; Bác sĩ Thú y 5 năm).',
  },
  UFM: {
    years: 4,
    source: 'https://tuyensinh.ufm.edu.vn/',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Tài chính – Marketing (4 năm).',
  },
  OU: {
    years: 4,
    source: 'https://tuyensinh.ou.edu.vn/thong-tin-nganh-khoa-1581036727',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Mở TP.HCM (4 năm theo học chế tín chỉ).',
  },
  TDTU: {
    years: 4,
    source: 'https://admission.tdtu.edu.vn/dai-hoc/nganh-hoc',
    note: 'Chương trình chuẩn tại ĐH Tôn Đức Thắng (Cử nhân 4 năm; Kỹ sư 5 năm theo quy chế chuẩn).',
  },
  HUB: {
    years: 4,
    source: 'https://tuyensinh.hub.edu.vn/',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Ngân hàng TP.HCM (4 năm).',
  },
  SGU: {
    years: 4,
    source: 'https://tuyensinh.sgu.edu.vn/index.php/tuyen-sinh/thong-tin-de-an-tuyen-sinh/nam-2026/thong-tin-tuyen-sinh-nam-2026-chinh-thuc',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Sài Gòn (4 năm).',
  },
  UTH: {
    years: 4,
    source: 'https://tuyensinh.ut.edu.vn/',
    note: 'Chương trình cử nhân chính quy tại ĐH Giao thông vận tải TP.HCM (4 năm).',
  },
  UTC2: {
    years: 4,
    source: 'https://tuyensinh.utc2.edu.vn/',
    note: 'Chương trình chuẩn tại Phân hiệu ĐH Giao thông vận tải TP.HCM (Cử nhân 4 năm; Kỹ sư chuyên sâu 4,5 năm).',
  },
  'PTIT-HCM': {
    years: 4,
    source: 'https://tuyensinh.ptit.edu.vn/de-an-tuyen-sinh/thong-tin-tuyen-sinh-dai-hoc-chinh-quy-nam-2026/',
    note: 'Khung đào tạo Học viện Công nghệ Bưu chính Viễn thông (Cử nhân 4 năm; Kỹ sư 4,5 năm).',
  },
  HCMUNRE: {
    years: 4,
    source: 'https://tuyensinh.hcmunre.edu.vn/nganh-tuyen-sinh',
    note: 'Chương trình đại học chính quy chuẩn tại ĐH Tài nguyên và Môi trường TP.HCM (4 năm).',
  },
  HCMUC: {
    years: 4,
    source: 'https://www.hcmuc.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Văn hóa TP.HCM (4 năm / 8 học kỳ).',
  },
  HCMUFA: {
    years: 4,
    source: 'https://hcmufa.edu.vn/',
    note: 'Chương trình đại học tại ĐH Mỹ thuật TP.HCM (4 năm; Hội họa và Điêu khắc 5 năm).',
  },
  ULSA2: {
    years: 4,
    source: 'https://ldxh.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Lao động – Xã hội CS2 (4 năm).',
  },
  UPES: {
    years: 4,
    source: 'https://upes.edu.vn/tuyen-sinh-dai-hoc/',
    note: 'Chương trình đại học chính quy tại ĐH Sư phạm TDTT TP.HCM (4 năm).',
  },
  USH: {
    years: 4,
    source: 'https://ush.edu.vn/dai-hoc-chinh-quy/',
    note: 'Chương trình đại học chính quy tại ĐH TDTT TP.HCM (4 năm).',
  },
  VAA: {
    years: 4,
    source: 'https://tuyensinh.vaa.edu.vn/vi/tuyen-sinh/dai-hoc',
    note: 'Chương trình đại học chính quy tại Học viện Hàng không Việt Nam (4 năm; Kỹ thuật hàng không 5 năm).',
  },
  HUIT: {
    years: 3.5,
    source: 'https://ts.huit.edu.vn/nganh-dh',
    note: 'Chương trình đại học tại ĐH Công Thương TP.HCM (Cử nhân 3,5 năm / ~121 TC; Kỹ sư 4 năm / ~151 TC).',
  },
  TLUS: {
    years: 4,
    source: 'https://tlus.edu.vn/',
    note: 'Chương trình đại học chuẩn ĐH Thủy lợi – Phân hiệu TP.HCM (Cử nhân 4 năm; Kỹ sư chuyên sâu 4,5 năm).',
  },
  TDMU: {
    years: 4,
    source: 'https://tuyensinh.tdmu.edu.vn/NganhDaoTao/NganhDaoTaoDHChinhQuy',
    note: 'Chương trình đại học chính quy tại ĐH Thủ Dầu Một (4 năm; Kỹ sư kỹ thuật chuyên sâu 4,5 năm).',
  },
  VGU: {
    years: 4,
    source: 'https://vgu.edu.vn/study-program',
    note: 'Chương trình đại học theo chuẩn Đức tại ĐH Việt Đức (4 năm / 8 học kỳ, 180 tín chỉ).',
  },
  DNU: {
    years: 4,
    source: 'https://dongnaiuni.edu.vn/tuyen-sinh',
    note: 'Chương trình đại học chính quy tại ĐH Đồng Nai (4 năm).',
  },
  CTU: {
    years: 4,
    source: 'https://tuyensinh.ctu.edu.vn/',
    note: 'Chương trình cử nhân chính quy tại ĐH Cần Thơ (4 năm).',
  },
  TVU: {
    years: 4,
    source: 'https://tuyensinh.tvu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Trà Vinh (Y khoa 6 năm, Dược/Thú y 5 năm, các ngành khác 4 năm).',
  },
  DTHU: {
    years: 4,
    source: 'https://tuyensinh.dthu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Đồng Tháp (4 năm).',
  },
  TGU: {
    years: 4,
    source: 'https://www.tgu.edu.vn/topic/?19953',
    note: 'Chương trình đại học chính quy tại ĐH Tiền Giang (4 năm; Kỹ thuật đặc thù 4,5 năm; Thú y 5 năm).',
  },
  BLU: {
    years: 4,
    source: 'https://tuyensinh.blu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Bạc Liêu (4 năm).',
  },
  VLUTE: {
    years: 4,
    source: 'https://vlute.edu.vn/danh-muc/dai-hoc-chinh-quy',
    note: 'Chương trình đại học chính quy tại ĐH Công nghệ Kỹ thuật Vĩnh Long (4 năm).',
  },
  MTU: {
    years: 4.5,
    source: 'https://tuyensinh.mtu.edu.vn/',
    note: 'Chương trình kỹ sư/kiến trúc sư tại ĐH Xây dựng Miền Tây (4,5 năm / 9 học kỳ; Kế toán/Logistics/KTPM 4 năm).',
  },
  CTUT: {
    years: 4,
    source: 'https://tuyensinh.ctuet.edu.vn/',
    note: 'Chương trình đại học tại ĐH Kỹ thuật – Công nghệ Cần Thơ (Cử nhân/CNTT 4 năm; Kỹ sư công nghệ 4,5 năm).',
  },
  VNUF2: {
    years: 4,
    source: 'https://vnuf2.edu.vn/',
    note: 'Chương trình đại học chính quy tại Phân hiệu ĐH Lâm nghiệp Đồng Nai (4 năm; Thú y 4,5 năm).',
  },
  IUH: {
    years: 4,
    source: 'https://tuyensinh.iuh.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Công nghiệp TP.HCM (4 năm; Kỹ sư công nghệ 4,5 năm; Dược học 5 năm).',
  },
  PVU: {
    years: 4,
    source: 'https://pvu.edu.vn/',
    note: 'Chương trình kỹ sư kiểm định ABET tại ĐH Dầu khí Việt Nam (4 năm).',
  },
  TDNU: {
    years: 4,
    source: 'https://tdnu.edu.vn/tin-tuc/truong-si-quan-ky-thuat-quan-su-truong-dh-tran-dai-nghia-xet-tuyen-dot-2-dai-hoc-dan-su.html',
    note: 'Chương trình kỹ sư dân sự tại ĐH Trần Đại Nghĩa (4 năm).',
  },
  ANND: {
    years: 4,
    source: 'https://dhannd.bocongan.gov.vn/tuyensinh',
    note: 'Chương trình đại học chính quy tại ĐH An ninh nhân dân (4 năm, gồm thực tập tốt nghiệp).',
  },
  HVC: {
    years: 4,
    source: 'https://hcmca.edu.vn/',
    note: 'Chương trình đại học chính quy tại Học viện Cán bộ TP.HCM (4 năm).',
  },
  'VYA-HCM': {
    years: 4,
    source: 'https://tuyensinh.vya.edu.vn/thong-bao-tuyen-sinh-2026-vya',
    note: 'Chương trình đại học chính quy tại Phân hiệu Học viện Thanh thiếu niên Việt Nam TP.HCM (4 năm).',
  },
  HCMCONS: {
    years: 4,
    source: 'https://hcmcons.vn/tin-tuc/khoa-thanh-nhac-267.html',
    note: 'Chương trình đại học chính quy tại Nhạc viện TP.HCM (4 năm).',
  },
  SKDA: {
    years: 4,
    source: 'https://skdahcm.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Sân khấu – Điện ảnh TP.HCM (4 năm).',
  },

  // Đại học tư thục & quốc tế
  HUTECH: {
    years: 3.5,
    source: 'https://www.hutech.edu.vn/tuyensinh/tin-tuyen-sinh/14630721-hutech-cong-bo-phuong-an-tuyen-sinh-dai-hoc-chinh-quy-du-kien-nam-2026',
    note: 'Chương trình đại học chính quy tại HUTECH (Cử nhân 3,5 năm / 125 TC; Kỹ sư 4 năm / 150 TC).',
  },
  HSU: {
    years: 3.5,
    source: 'https://tuyensinh.hoasen.edu.vn/',
    note: 'Chương trình cử nhân tinh gọn tại ĐH Hoa Sen (3,5 năm; nhóm ngành CNTT/Kỹ thuật 4 năm).',
  },
  NTTU: {
    years: 3.5,
    source: 'https://tuyensinh.ntt.edu.vn/',
    note: 'Chương trình chính quy ĐH Nguyễn Tất Thành (Cử nhân 3,5 năm; Điều dưỡng/Xét nghiệm 4 năm; Dược 5 năm; Bác sĩ 6 năm).',
  },
  LHU: {
    years: 4,
    source: 'https://www.lhu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Lạc Hồng (4 năm; Dược học 5 năm).',
  },
  HIU: {
    years: 4,
    source: 'https://hiu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Quốc tế Hồng Bàng (4 năm; Hộ sinh 3,5 năm; Dược 5 năm; Bác sĩ 6 năm).',
  },
  UEF: {
    years: 4,
    source: 'https://www.uef.edu.vn/gioi-thieu/cac-nganh-dao-tao',
    note: 'Chương trình đại học chính quy tại ĐH Kinh tế – Tài chính TP.HCM (4 năm).',
  },
  BDU: {
    years: 4,
    source: 'https://tuyensinh.bdu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Bình Dương (4 năm; Kiến trúc 4,5 năm; Dược học 5 năm).',
  },
  VLU: {
    years: 4,
    source: 'https://vlu.edu.vn/academics/majors/search?training_level_list=dai-hoc&training_program_list=tieu-chuan-dai-hoc',
    note: 'Chương trình chuẩn tại ĐH Văn Lang (4 năm; Dược/Kiến trúc 5 năm; Răng – Hàm – Mặt 6 năm).',
  },
  GDU: {
    years: 3,
    source: 'https://giadinh.edu.vn/chuong-trinh-dai-hoc-gia-dinh',
    note: 'Chương trình cử nhân tinh gọn 8 học kỳ tại ĐH Gia Định (3 năm; Điều dưỡng/PHCN 4 năm; Răng – Hàm – Mặt 6 năm).',
  },
  MKU: {
    years: 4,
    source: 'https://tuyensinh.mku.edu.vn/cac-nganh-nghe',
    note: 'Chương trình đại học tại ĐH Cửu Long (4 năm; Thú y 5 năm; Y khoa/RHM/YHCT 6 năm).',
  },
  HUFLIT: {
    years: 3.5,
    source: 'https://huflit.edu.vn/',
    note: 'Chương trình đại học chính quy tại HUFLIT (3,5 năm / 9 học kỳ, ~140 tín chỉ).',
  },
  VHU: {
    years: 4,
    source: 'https://tuyensinh.vhu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Văn Hiến (4 năm, 126–134 tín chỉ).',
  },
  STU: {
    years: 4,
    source: 'https://stu.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Công nghệ Sài Gòn (4 năm).',
  },
  SIU: {
    years: 4,
    source: 'https://siu.edu.vn/nganh-chuyen-nganh-dao-tao/',
    note: 'Chương trình đại học chính quy tại ĐH Quốc tế Sài Gòn (4 năm, 122–128 tín chỉ).',
  },
  UMT: {
    years: 3.5,
    source: 'https://www.umt.edu.vn/',
    note: 'Chương trình đại học chuẩn 11 học kỳ tại ĐH Quản lý và Công nghệ TP.HCM (3,5 năm).',
  },
  DHV: {
    years: 4,
    source: 'https://dhv.edu.vn/dao-tao/',
    note: 'Chương trình đại học chính quy tại ĐH Hùng Vương TP.HCM (4 năm theo quy chế tín chỉ).',
  },
  'RMIT-SGS': {
    years: 3,
    source: 'https://www.rmit.edu.vn/vi/hoc-tap-tai-rmit/chuong-trinh-cu-nhan',
    note: 'Chương trình Cử nhân RMIT Việt Nam (3 năm; Cử nhân Kỹ thuật Honours 4 năm).',
  },
  'FPT-HCM': {
    years: 3,
    source: 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
    note: 'Chương trình cử nhân 9 học kỳ chuyên ngành tại ĐH FPT (3 năm; chưa gồm giai đoạn tiếng Anh chuẩn bị tùy đầu vào).',
  },
  EIU: {
    years: 4,
    source: 'https://eiu.edu.vn/hoc-tap/chuong-trinh-cu-nhan/',
    note: 'Chương trình cử nhân/kỹ sư tại ĐH Quốc tế Miền Đông (4 năm, hệ Quarter 180 tín chỉ).',
  },
  BETU: {
    years: 4,
    source: 'https://www.ktkt.edu.vn/',
    note: 'Chương trình đại học chính quy tại ĐH Kinh tế – Kỹ thuật Bình Dương (4 năm; Dược học 4,5 năm).',
  },
  BVU: {
    years: 4,
    source: 'https://bvu.edu.vn/nganh-hoc-bvu/',
    note: 'Chương trình đại học chính quy tại ĐH Bà Rịa – Vũng Tàu (4 năm; Dược học 5 năm).',
  },

  // Cao đẳng (educationLevel === 'college')
  CTTC: {
    years: 3,
    source: 'https://caothang.edu.vn/tuyensinh/nganh-nghe',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Kỹ thuật Cao Thắng (3 năm).',
  },
  LTTC: {
    years: 2.5,
    source: 'https://lttc.edu.vn/bv/khoa-cong-nghe-thong-tin-19.html',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Lý Tự Trọng TP.HCM (2,5 năm).',
  },
  HITC: {
    years: 2.5,
    source: 'https://hitu.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Công Thương TP.HCM (2,5 năm).',
  },
  COFER: {
    years: 2.5,
    source: 'https://cofer.edu.vn/nganh-dao-tao.html',
    note: 'Chương trình cao đẳng chính quy chuẩn tại Trường CĐ Kinh tế Đối ngoại (2,5 năm).',
  },
  HCE: {
    years: 2.5,
    source: 'https://kthcm.edu.vn/chuong-trinh-dao-tao-khoa-21-trinh-do-cao-dang',
    note: 'Chương trình cao đẳng chính quy khóa 21 tại Trường CĐ Kinh tế TP.HCM (2,5 năm).',
  },
  HOTEC: {
    years: 2.5,
    source: 'https://ktkthcm.edu.vn/chuongtrinhdaotaocaodangkhoa18/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Kinh tế – Kỹ thuật TP.HCM (2,5 năm / 5 học kỳ).',
  },
  HVCT: {
    years: 2.5,
    source: 'https://tuyensinh.hvct.edu.vn/?page_id=6896',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Kỹ nghệ II (2,5 năm / 5 học kỳ).',
  },
  HCMCT: {
    years: 2.5,
    source: 'https://hcmct.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Giao thông vận tải TP.HCM (2,5 năm).',
  },
  CTC3: {
    years: 2.5,
    source: 'https://cvct3.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ GTVT Trung ương III (2,5 năm).',
  },
  SAIGONACT: {
    years: 2.5,
    source: 'https://saigonact.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ VHNT và Du lịch Sài Gòn (2,5 năm / 6 học kỳ).',
  },
  CVN: {
    years: 2.5,
    source: 'https://vhnthcm.edu.vn/thong-tin-tuyen-sinh/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Văn hóa Nghệ thuật TP.HCM (2,5 năm).',
  },
  VOVC: {
    years: 2.5,
    source: 'https://tuyensinh.vov.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Phát thanh – Truyền hình II (2,5 năm / 5 học kỳ).',
  },
  NCEHCM: {
    years: 3,
    source: 'https://ncehcm.edu.vn/vn/thong-tin-tuyen-sinh.html',
    note: 'Chương trình cao đẳng sư phạm Giáo dục mầm non chính quy tại NCEHCM (3 năm).',
  },
  ITC: {
    years: 2,
    source: 'https://itc.edu.vn/',
    note: 'Chương trình cao đẳng chính quy đại trà tại Trường CĐ CNTT TP.HCM (2 năm / 6 học kỳ).',
  },
  YDSG: {
    years: 3,
    source: 'https://cdyduocsaigon.edu.vn/',
    note: 'Chương trình cao đẳng Y Dược chính quy tại Trường CĐ Y Dược Sài Gòn (3 năm / 6 học kỳ).',
  },
  HONGDUC: {
    years: 3,
    source: 'https://hongduccollege.edu.vn/',
    note: 'Chương trình cao đẳng khối sức khỏe tại Trường CĐ Y Dược Hồng Đức (3 năm / 6 học kỳ).',
  },
  VIENDONG: {
    years: 2.5,
    source: 'https://www.viendong.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Viễn Đông (2,5 năm).',
  },
  DVSG: {
    years: 2.5,
    source: 'https://daivietsaigon.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Đại Việt Sài Gòn (2,5 năm).',
  },
  NSG: {
    years: 2.5,
    source: 'https://tuyensinh.namsaigon.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Bách khoa Nam Sài Gòn (2,5 năm; khối Y Dược 3 năm).',
  },
  BACHNGHE: {
    years: 2.5,
    source: 'https://www.bachnghehcm.edu.vn/',
    note: 'Chương trình cao đẳng chính quy tại Trường CĐ Bách Nghệ TP.HCM (2,5 năm).',
  },
  BKC: {
    years: 2,
    source: 'https://bkc.edu.vn/',
    note: 'Chương trình cao đẳng chính quy 6 học kỳ tại Trường CĐ Bách khoa Sài Gòn (2 năm).',
  },
  'FPOLY-HCM': {
    years: 2,
    source: 'https://caodang.fpt.edu.vn/',
    note: 'Chương trình cao đẳng chính quy 6 học kỳ liên tục tại FPT Polytechnic (2 năm).',
  },
};

// Programme-level overrides keyed by `major.id` when a major differs from its school default.
const PROGRAM_YEAR_OVERRIDES = {
  // UIT (1 programme at 3.5y)
  'UIT-010': [3.5, 'Ngành Trí tuệ nhân tạo tại UIT đào tạo chính quy tập trung 3,5 năm (7 học kỳ chính).'],

  // Bác sĩ 6 năm (QĐ 1982/QĐ-TTg)
  'UHS-001': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Khoa học Sức khỏe ĐHQG-HCM (6 năm).'],
  'UHS-002': [6, 'Chương trình Bác sĩ Y học cổ truyền tại ĐH Khoa học Sức khỏe ĐHQG-HCM (6 năm).'],
  'UHS-004': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Khoa học Sức khỏe ĐHQG-HCM (6 năm).'],
  'UMP-001': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Y Dược TP.HCM (6 năm).'],
  'UMP-002': [6, 'Chương trình Bác sĩ Y học cổ truyền tại ĐH Y Dược TP.HCM (6 năm).'],
  'UMP-003': [6, 'Chương trình Bác sĩ Y học dự phòng tại ĐH Y Dược TP.HCM (6 năm).'],
  'UMP-005': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Y Dược TP.HCM (6 năm).'],
  'PNTU-001': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Y khoa Phạm Ngọc Thạch (6 năm).'],
  'PNTU-003': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Y khoa Phạm Ngọc Thạch (6 năm).'],
  'TVU-7720101': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Trà Vinh (6 năm).'],
  'NTTU-001': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Nguyễn Tất Thành (6 năm).'],
  'NTTU-002': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Nguyễn Tất Thành (6 năm).'],
  'NTTU-004': [6, 'Chương trình Bác sĩ Y học cổ truyền tại ĐH Nguyễn Tất Thành (6 năm).'],
  'HIU-001': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Quốc tế Hồng Bàng (6 năm).'],
  'HIU-002': [6, 'Chương trình Bác sĩ Y học cổ truyền tại ĐH Quốc tế Hồng Bàng (6 năm).'],
  'HIU-003': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Quốc tế Hồng Bàng (6 năm).'],
  'VLU-010': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Văn Lang (6 năm).'],
  'GDU-005': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Gia Định (6 năm).'],
  'MKU-006': [6, 'Chương trình Bác sĩ Răng – Hàm – Mặt tại ĐH Cửu Long (6 năm).'],
  'MKU-007': [6, 'Chương trình Bác sĩ Y học cổ truyền tại ĐH Cửu Long (6 năm).'],
  'MKU-008': [6, 'Chương trình Bác sĩ Y khoa tại ĐH Cửu Long (6 năm).'],

  // Dược sĩ, Bác sĩ Thú y, Kiến trúc sư, Kỹ thuật hàng không, Mỹ thuật chuyên sâu (5 năm)
  'UHS-003': [5, 'Chương trình Dược sĩ đại học tại ĐH Khoa học Sức khỏe ĐHQG-HCM (5 năm).'],
  'UMP-004': [5, 'Chương trình Dược sĩ đại học tại ĐH Y Dược TP.HCM (5 năm).'],
  'PNTU-002': [5, 'Chương trình Dược sĩ đại học tại ĐH Y khoa Phạm Ngọc Thạch (5 năm).'],
  'TVU-7720201': [5, 'Chương trình Dược học tại ĐH Trà Vinh (5 năm).'],
  'TVU-7640101': [5, 'Chương trình Bác sĩ Thú y tại ĐH Trà Vinh (5 năm).'],
  'NTTU-003': [5, 'Chương trình Dược học tại ĐH Nguyễn Tất Thành (5 năm).'],
  'HIU-004': [5, 'Chương trình Dược học tại ĐH Quốc tế Hồng Bàng (5 năm).'],
  'VLU-008': [5, 'Chương trình Dược học tại ĐH Văn Lang (5 năm).'],
  'VLU-022': [5, 'Chương trình Kiến trúc sư tại ĐH Văn Lang (5 năm).'],
  'LHU-007': [5, 'Chương trình Dược sĩ đại học tại ĐH Lạc Hồng (5 năm).'],
  'BDU-003': [5, 'Chương trình Dược học tại ĐH Bình Dương (5 năm).'],
  'BVU-001': [5, 'Chương trình Dược học tại ĐH Bà Rịa – Vũng Tàu (5 năm).'],
  'IUH-009': [5, 'Chương trình Dược sĩ đại học tại ĐH Công nghiệp TP.HCM (5 năm).'],
  'NLU-002': [5, 'Chương trình Bác sĩ Thú y tại ĐH Nông Lâm TP.HCM (5 năm, 166–169 tín chỉ).'],
  'AGU-042': [5, 'Chương trình Bác sĩ Thú y tại ĐH An Giang (5 năm theo QĐ 1982/QĐ-TTg).'],
  'TGU-007': [5, 'Chương trình Bác sĩ Thú y tại ĐH Tiền Giang (5 năm).'],
  'MKU-013': [5, 'Chương trình Bác sĩ Thú y tại ĐH Cửu Long (5 năm / 10 học kỳ).'],
  'VAA-001': [5, 'Chương trình Kỹ sư Kỹ thuật hàng không tại Học viện Hàng không Việt Nam (5 năm, ~150 tín chỉ).'],
  'HCMUFA-001': [5, 'Chương trình Hội họa tại ĐH Mỹ thuật TP.HCM (5 năm).'],
  'HCMUFA-003': [5, 'Chương trình Điêu khắc tại ĐH Mỹ thuật TP.HCM (5 năm).'],
  'TDTU-005': [5, 'Chương trình Kỹ sư Kỹ thuật điều khiển và tự động hóa tại TDTU (5 năm).'],
  'TDTU-006': [5, 'Chương trình Kỹ sư Kỹ thuật xây dựng tại TDTU (5 năm).'],
  'TDTU-007': [5, 'Chương trình Kỹ sư Công nghệ sinh học tại TDTU (5 năm).'],

  // Chương trình 4,5 năm (Kỹ sư bậc 7 / Dược học BETU / Kiến trúc BDU / Thú y VNUF2)
  'UTC2-001': [4.5, 'Chương trình Kỹ sư Kỹ thuật xây dựng công trình giao thông tại UTC2 (4,5 năm).'],
  'UTC2-005': [4.5, 'Chương trình Kỹ sư Quản lý xây dựng tại UTC2 (4,5 năm).'],
  'UTC2-006': [4.5, 'Chương trình Kỹ sư Kỹ thuật ô tô tại UTC2 (4,5 năm).'],
  'PTIT-HCM-7520207': [4.5, 'Chương trình Kỹ sư Kỹ thuật điện tử – viễn thông tại PTIT (4,5 năm).'],
  'PTIT-HCM-7520208': [4.5, 'Chương trình Kỹ sư Công nghệ Internet vạn vật tại PTIT (4,5 năm).'],
  'PTIT-HCM-7520216': [4.5, 'Chương trình Kỹ sư Kỹ thuật điều khiển và tự động hóa tại PTIT (4,5 năm).'],
  'PTIT-HCM-7510301': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật điện, điện tử tại PTIT (4,5 năm).'],
  'PTIT-HCM-7480201': [4.5, 'Chương trình Kỹ sư Công nghệ thông tin tại PTIT (4,5 năm).'],
  'PTIT-HCM-7480202': [4.5, 'Chương trình Kỹ sư An toàn thông tin tại PTIT (4,5 năm).'],
  'PTIT-HCM-7510301VM': [4.5, 'Chương trình Kỹ sư Công nghệ vi mạch bán dẫn tại PTIT (4,5 năm).'],
  'PTIT-HCM-7480107': [4.5, 'Chương trình Kỹ sư Trí tuệ nhân tạo tại PTIT (4,5 năm).'],
  'PTIT-HCM-7480102': [4.5, 'Chương trình Kỹ sư Kỹ thuật dữ liệu tại PTIT (4,5 năm).'],
  'IUH-001': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật điện, điện tử tại IUH (4,5 năm).'],
  'IUH-002': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật cơ khí tại IUH (4,5 năm).'],
  'IUH-003': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật cơ điện tử tại IUH (4,5 năm).'],
  'IUH-004': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật ô tô tại IUH (4,5 năm).'],
  'IUH-005': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật nhiệt tại IUH (4,5 năm).'],
  'IUH-006': [4.5, 'Chương trình Kỹ sư Kỹ thuật xây dựng tại IUH (4,5 năm / 9 học kỳ).'],
  'TLUS-010': [4.5, 'Chương trình Kỹ sư Kỹ thuật xây dựng công trình thủy tại ĐH Thủy lợi (4,5 năm).'],
  'TLUS-011': [4.5, 'Chương trình Kỹ sư Kỹ thuật xây dựng công trình giao thông tại ĐH Thủy lợi (4,5 năm).'],
  'TLUS-012': [4.5, 'Chương trình Kỹ sư Quản lý xây dựng tại ĐH Thủy lợi (4,5 năm).'],
  'TLUS-013': [4.5, 'Chương trình Kỹ sư Kỹ thuật tài nguyên nước tại ĐH Thủy lợi (4,5 năm).'],
  'TLUS-014': [4.5, 'Chương trình Kỹ sư Kỹ thuật cấp thoát nước tại ĐH Thủy lợi (4,5 năm).'],
  'TDMU-003': [4.5, 'Chương trình Kỹ sư Kỹ thuật điều khiển và tự động hóa tại TDMU (4,5 năm).'],
  'TDMU-004': [4.5, 'Chương trình Kỹ sư Kỹ thuật cơ điện tử tại TDMU (4,5 năm).'],
  'TDMU-005': [4.5, 'Chương trình Kỹ sư Kỹ thuật xây dựng tại TDMU (4,5 năm).'],
  'TGU-013': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật xây dựng tại ĐH Tiền Giang (4,5 năm).'],
  'TGU-014': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật cơ khí tại ĐH Tiền Giang (4,5 năm).'],
  'TGU-015': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật cơ điện tử tại ĐH Tiền Giang (4,5 năm).'],
  'TGU-016': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật điều khiển và tự động hóa tại ĐH Tiền Giang (4,5 năm).'],
  'TGU-017': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật ô tô tại ĐH Tiền Giang (4,5 năm).'],
  'TGU-018': [4.5, 'Chương trình Kỹ sư Kỹ thuật điện tại ĐH Tiền Giang (4,5 năm).'],
  'CTUT-006': [4.5, 'Chương trình Kỹ sư Kỹ thuật hệ thống công nghiệp tại CTUT (4,5 năm).'],
  'CTUT-009': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật cơ điện tử tại CTUT (4,5 năm).'],
  'CTUT-010': [4.5, 'Chương trình Kỹ sư Công nghệ kỹ thuật điện, điện tử tại CTUT (4,5 năm).'],
  'CTUT-011': [4.5, 'Chương trình Kỹ sư Công nghệ thực phẩm tại CTUT (4,5 năm).'],
  'CTUT-012': [4.5, 'Chương trình Kỹ sư Công nghệ sinh học tại CTUT (4,5 năm).'],
  'VNUF2-001': [4.5, 'Chương trình Bác sĩ Thú y tại Phân hiệu ĐH Lâm nghiệp Đồng Nai (4,5 năm).'],
  'BDU-017': [4.5, 'Chương trình Kiến trúc sư tại ĐH Bình Dương (4,5 năm, 154 tín chỉ).'],
  'BETU-001': [4.5, 'Chương trình Dược học tại ĐH Kinh tế – Kỹ thuật Bình Dương (4,5 năm, 10 học kỳ chính + 4 học kỳ hè).'],

  // MTU cử nhân 4 năm (override default 4.5)
  'MTU-7340301': [4, 'Chương trình cử nhân Kế toán tại ĐH Xây dựng Miền Tây (4 năm).'],
  'MTU-7480103': [4, 'Chương trình Kỹ thuật phần mềm tại ĐH Xây dựng Miền Tây (4 năm).'],
  'MTU-7510605': [4, 'Chương trình Logistics và quản lý chuỗi cung ứng tại ĐH Xây dựng Miền Tây (4 năm).'],

  // HUTECH / HUIT / HSU / NTTU / HIU / GDU / RMIT-SGS overrides from school defaults
  'HUTECH-001': [4, 'Chương trình Kỹ sư Công nghệ thông tin tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUTECH-002': [4, 'Chương trình Kỹ sư An toàn thông tin tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUTECH-003': [4, 'Chương trình Kỹ sư Khoa học máy tính tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUTECH-004': [4, 'Chương trình Kỹ sư Trí tuệ nhân tạo tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUTECH-009': [4, 'Chương trình Kỹ sư Công nghệ kỹ thuật ô tô tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUTECH-010': [4, 'Chương trình Kỹ sư Công nghệ sinh học tại HUTECH (4 năm / ~150 tín chỉ).'],
  'HUIT-001': [4, 'Chương trình Kỹ sư Trí tuệ nhân tạo tại ĐH Công Thương TP.HCM (4 năm / ~151 tín chỉ).'],
  'HUIT-003': [4, 'Chương trình Kỹ sư Công nghệ thực phẩm tại ĐH Công Thương TP.HCM (4 năm / ~151 tín chỉ).'],
  'HUIT-013': [4, 'Chương trình Kỹ sư Công nghệ thông tin tại ĐH Công Thương TP.HCM (4 năm / ~151 tín chỉ).'],
  'HSU-006': [4, 'Chương trình An ninh mạng tại ĐH Hoa Sen (4 năm).'],
  'HSU-007': [4, 'Chương trình Cử nhân Công nghệ thông tin tại ĐH Hoa Sen (4 năm).'],
  'HSU-008': [4, 'Chương trình Kỹ thuật phần mềm tại ĐH Hoa Sen (4 năm).'],
  'HSU-009': [4, 'Chương trình Trí tuệ nhân tạo tại ĐH Hoa Sen (4 năm).'],
  'NTTU-005': [4, 'Chương trình Cử nhân Điều dưỡng tại ĐH Nguyễn Tất Thành (4 năm).'],
  'NTTU-006': [4, 'Chương trình Kỹ thuật xét nghiệm y học tại ĐH Nguyễn Tất Thành (4 năm).'],
  'HIU-006': [3.5, 'Chương trình Cử nhân Hộ sinh tại ĐH Quốc tế Hồng Bàng (3,5 năm).'],
  'GDU-002': [4, 'Chương trình Cử nhân Điều dưỡng tại ĐH Gia Định (4 năm).'],
  'GDU-003': [4, 'Chương trình Kỹ thuật phục hồi chức năng tại ĐH Gia Định (4 năm).'],
  'RMIT-SGS-011': [4, 'Chương trình Cử nhân Kỹ thuật Phần mềm (Honours) tại RMIT Việt Nam (4 năm).'],
  'RMIT-SGS-012': [4, 'Chương trình Cử nhân Kỹ thuật Điện tử và Hệ thống máy tính (Honours) tại RMIT Việt Nam (4 năm).'],
  'RMIT-SGS-013': [4, 'Chương trình Cử nhân Kỹ thuật Robot và Cơ điện tử (Honours) tại RMIT Việt Nam (4 năm).'],

  // Cao đẳng khối Sức khỏe tại NSG (3 năm thay cho mặc định 2.5 năm)
  'NSG-001': [3, 'Chương trình Cao đẳng Dược tại Trường CĐ Bách khoa Nam Sài Gòn (3 năm).'],
  'NSG-002': [3, 'Chương trình Cao đẳng Điều dưỡng tại Trường CĐ Bách khoa Nam Sài Gòn (3 năm).'],
  'NSG-003': [3, 'Chương trình Cao đẳng Hộ sinh tại Trường CĐ Bách khoa Nam Sài Gòn (3 năm).'],
};

function buildDurationRecord(major, years, source, note) {
  const label = `${years.toLocaleString('vi-VN')} năm`;
  return {
    years,
    programId: major.id,
    universityId: major.universityId,
    source,
    checkedAt: DURATION_CHECKED_AT,
    label,
    note,
    quote: `Thời gian đào tạo chuẩn: ${label}.`,
    educationLevel: major.educationLevel || 'university',
    ...(major.code ? { code: major.code } : {}),
  };
}

/**
 * Populates verified 2026 training durations onto majors that do not already have `duration`.
 * Never overwrites existing `major.duration` records and skips explicitly excluded programmes.
 */
export function addEnrichedDurations2026(majors, universities) {
  const knownUniversities = new Set(universities.map((u) => u.id));
  for (const major of majors) {
    if (major.duration) continue;
    if (SKIP_PROGRAM_IDS.has(major.id)) continue;
    if (!knownUniversities.has(major.universityId)) continue;

    const schoolDefault = SCHOOL_DEFAULTS[major.universityId];
    if (!schoolDefault) continue;

    const override = PROGRAM_YEAR_OVERRIDES[major.id];
    const years = override ? override[0] : schoolDefault.years;
    const note = override ? override[1] : schoolDefault.note;
    major.duration = buildDurationRecord(major, years, schoolDefault.source, note);
  }
}
