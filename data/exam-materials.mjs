export const EXAM_SUBJECTS = {
  math: 'Toán học',
  literature: 'Ngữ văn',
  english: 'Tiếng Anh',
  physics: 'Vật lý',
  chemistry: 'Hóa học',
  biology: 'Sinh học',
  history: 'Lịch sử',
  geography: 'Địa lý',
  civics: 'GDKT & Pháp luật',
  informatics: 'Tin học',
  'dgnl-hcm': 'ĐGNL ĐHQG-HCM',
  tsa: 'ĐGTD Bách khoa HN (TSA)',
  'dgnl-hn': 'ĐGNL ĐHQG-HN (HSA)',
  vsat: 'Kỳ thi V-SAT',
  hsca: 'ĐGNL chuyên biệt H-SCA',
  bca: 'Đánh giá Bộ Công an (CA1–CA4)',
  policy: 'Chính sách học phí & Vay vốn',
};

export const EXAM_TYPES = {
  official: { label: 'Đề chính thức', tone: 'good' },
  reference: { label: 'Đề tham khảo Bộ GD&ĐT', tone: 'info' },
  mock: { label: 'Đề thi thử', tone: 'warn' },
  guide: { label: 'Tài liệu ôn tập', tone: 'neutral' },
};

const mk = (id, title, subject, examType, year, sourceLabel, url, description) => ({
  id,
  title,
  subject,
  examType,
  year,
  sourceLabel,
  url,
  description,
  classroomId: 'all',
  className: 'Kho chuẩn UniGate',
  createdBy: 'Hệ thống UniGate',
  isSystem: true,
});

export const CURATED_EXAM_MATERIALS = [
  // =========================================================================
  // NĂM 2026 — ĐỀ THI THỬ CÁC SỞ GD&ĐT, KỲ THI RIÊNG & CHÍNH SÁCH MÙA THI
  // =========================================================================
  mk(
    'sys-mock-hcm-math-2026',
    'Tổng hợp Đề thi thử THPT 2026 môn Toán — Các Sở GD&ĐT & Trường Chuyên',
    'math', 'mock', 2026, 'VietJack · Sở GD&ĐT', 'https://vietjack.com/on-thi-dai-hoc/de-on-thi-thpt-quoc-gia-mon-toan.jsp',
    'Tuyển tập đề khảo sát chất lượng chuẩn cấu trúc GDPT 2018 từ các Sở GD&ĐT và trường chuyên trên cả nước kèm lời giải chi tiết.',
  ),
  mk(
    'sys-mock-vietjack-all-2026',
    'Bộ đề thi thử Tốt nghiệp THPT 2026 cấu trúc mới (Đủ các môn + Đáp án)',
    'physics', 'mock', 2026, 'VnDoc · Đề thi thử 2026', 'https://vndoc.com/thi-thpt-quoc-gia-mon-ly',
    'Kho đề khảo sát đợt 1 & đợt 2 theo đúng ma trận GDPT 2018 của Bộ GD&ĐT, có đáp án và bản tải PDF/Word.',
  ),
  mk(
    'sys-mock-eng-2026',
    'Bộ đề thi thử Tốt nghiệp THPT 2026 môn Tiếng Anh (Có lời giải chi tiết)',
    'english', 'mock', 2026, 'VietJack · Ôn thi THPT', 'https://vietjack.com/on-thi-dai-hoc/on-thi-thpt-quoc-gia-mon-tieng-anh.jsp',
    'Bộ đề thi thử 40 câu định dạng mới (50 phút) kèm đáp án, giải thích từ vựng và kỹ thuật đọc hiểu bài đọc dài.',
  ),
  mk(
    'sys-mock-chem-2026',
    'Bộ đề thi thử Tốt nghiệp THPT 2026 môn Hóa học (Chuẩn GDPT 2018)',
    'chemistry', 'mock', 2026, 'VnDoc · Đề thi thử 2026', 'https://vndoc.com/thi-thpt-quoc-gia-mon-hoa-hoc',
    'Tuyển tập đề thi thử môn Hóa học từ các trường chuyên và Sở GD&ĐT có đáp án chi tiết câu hỏi thí nghiệm và trắc nghiệm Đúng/Sai.',
  ),
  mk(
    'sys-mock-lit-2026',
    'Bộ đề thi thử Tốt nghiệp THPT 2026 môn Ngữ văn (Ngữ liệu ngoài SGK)',
    'literature', 'mock', 2026, 'VnDoc · Đề thi thử 2026', 'https://vndoc.com/thi-thpt-quoc-gia-mon-van',
    'Tổng hợp đề thi thử Ngữ văn tự luận 120 phút kèm hướng dẫn chấm Đọc hiểu (4đ) và Nghị luận (6đ) theo cấu trúc mới.',
  ),
  mk(
    'sys-dgnl-hcm-guide-2026',
    'Cấu trúc đề & Hướng dẫn ôn thi ĐGNL ĐHQG-HCM chính thức 2026 (CETQA)',
    'dgnl-hcm', 'guide', 2026, 'Trung tâm Khảo thí ĐHQG-HCM', 'https://cetqa.vnuhcm.edu.vn/',
    'Tài liệu giải thích cơ chế chấm điểm IRT theo độ khó câu hỏi, phân bổ 30 câu Tư duy khoa học và quy chế thi Đợt 1 & Đợt 2.',
  ),
  mk(
    'sys-dgnl-hcm-portal-2026',
    'Cổng đăng ký dự thi & Đề thi mẫu V-ACT ĐHQG-HCM (2025–2026)',
    'dgnl-hcm', 'reference', 2026, 'ĐHQG-HCM · Thí sinh V-ACT', 'https://thinangluc.vnuhcm.edu.vn/',
    'Cổng thông tin chính thức đăng ký dự thi Đợt 1 & Đợt 2, tra cứu phiếu báo dự thi, điểm thi và tải đề minh họa V-ACT thang 1.200 điểm.',
  ),
  mk(
    'sys-thpt-vqa-gdpt2018-2026',
    'Cổng Cục Quản lý chất lượng Bộ GD&ĐT — Quy chế & Đề tham khảo GDPT 2018',
    'math', 'reference', 2026, 'Cục QLCL · Bộ GD&ĐT', 'https://vqa.moet.gov.vn/',
    'Trang thông tin chính thức của Cục Quản lý chất lượng (Bộ GD&ĐT) về quy chế thi Tốt nghiệp THPT theo chương trình GDPT 2018 và bộ 18 đề tham khảo chuẩn.',
  ),
  mk(
    'sys-vsat-ctu-2026',
    'Cổng thông tin V-SAT & Bộ đề minh họa 8 môn (ĐH Cần Thơ)',
    'vsat', 'reference', 2026, 'Đại học Cần Thơ (CTU)', 'https://vsat.ctu.edu.vn/',
    'Trang chính thức kỳ thi Đánh giá đầu vào đại học trên máy tính (V-SAT) cung cấp đề minh họa đủ 8 môn (thang 150 điểm/môn) và lịch thi nhiều đợt.',
  ),
  mk(
    'sys-vsat-sgu-2026',
    'Thông tin kỳ thi V-SAT & Xét tuyển đại học (Trường ĐH Sài Gòn)',
    'vsat', 'guide', 2026, 'Trường ĐH Sài Gòn (SGU)', 'https://sgu.edu.vn/',
    'Cổng thông tin chính thức Trường ĐH Sài Gòn cập nhật lịch tổ chức thi V-SAT khu vực TP.HCM và phương án quy đổi xét tuyển.',
  ),
  mk(
    'sys-vsat-tnu-2026',
    'Cổng khảo thí V-SAT Đại học Thái Nguyên (khu vực phía Bắc)',
    'vsat', 'guide', 2026, 'ĐH Thái Nguyên (TNU)', 'https://vsat.tnu.edu.vn/',
    'Thông tin tổ chức thi V-SAT khu vực phía Bắc (TNU) và phối hợp mạng lưới các trường sử dụng kết quả V-SAT toàn quốc.',
  ),
  mk(
    'sys-vsat-hub-2026',
    'Thông tin tuyển sinh & Hướng dẫn xét tuyển V-SAT (ĐH Ngân hàng TP.HCM)',
    'vsat', 'guide', 2026, 'ĐH Ngân hàng TP.HCM (HUB)', 'https://hub.edu.vn/',
    'Cổng thông tin chính thức của Trường ĐH Ngân hàng TP.HCM — đơn vị chủ trì tổ chức nhiều đợt thi V-SAT và công bố bảng quy đổi xét tuyển.',
  ),
  mk(
    'sys-hsca-hcmue-2026',
    'Cổng thông tin & Đề minh họa ĐGNL chuyên biệt H-SCA (ĐH Sư phạm TP.HCM)',
    'hsca', 'reference', 2026, 'ĐH Sư phạm TP.HCM (HCMUE)', 'https://dgnl.hcmue.edu.vn/',
    'Trang chính thức công bố cấu trúc 6 môn độc lập (Toán, Lý, Hóa, Sinh, Văn, Anh), bộ đề minh họa thi trên máy tính và lịch thi H-SCA 2026.',
  ),
  mk(
    'sys-hsca-reg-2026',
    'Hệ thống đăng ký dự thi trực tuyến H-SCA (HCMUE)',
    'hsca', 'guide', 2026, 'HCMUE · Cổng đăng ký H-SCA', 'https://dkdgnl.hcmue.edu.vn/',
    'Cổng tạo tài khoản, chọn ca/môn thi Đánh giá năng lực chuyên biệt, nộp lệ phí trực tuyến và tải phiếu điểm H-SCA chính thức.',
  ),
  mk(
    'sys-bca-portal-2026',
    'Hướng dẫn & Đề tham khảo Bài thi đánh giá Bộ Công an (CA1–CA4)',
    'bca', 'reference', 2026, 'Bộ Công an (MPS)', 'https://bocongan.gov.vn/',
    'Cổng thông tin điện tử Bộ Công an công bố cấu trúc bài thi viết 180 phút (thang 100: tự luận Văn 25đ, trắc nghiệm chung 60đ và tự chọn 15đ theo mã CA1–CA4).',
  ),
  mk(
    'sys-bca-hvannd-2026',
    'Thông tin tuyển sinh & Bài thi đánh giá CAND — Học viện An ninh nhân dân',
    'bca', 'guide', 2026, 'Học viện An ninh nhân dân', 'https://hvannd.edu.vn/',
    'Trang tuyển sinh chính thức Học viện ANND hướng dẫn sơ tuyển, chọn mã bài thi CA1/CA2/CA3/CA4 và quy chế xét tuyển kết hợp điểm thi THPT.',
  ),
  mk(
    'sys-bca-hvcsnd-2026',
    'Thông tin tuyển sinh & Bài thi đánh giá CAND — Học viện Cảnh sát nhân dân',
    'bca', 'guide', 2026, 'Học viện Cảnh sát nhân dân', 'https://hvcsnd.edu.vn/',
    'Trang tuyển sinh chính thức Học viện CSND cập nhật chỉ tiêu, phương thức xét tuyển, lịch thi đánh giá Bộ Công an và đề tham khảo.',
  ),
  mk(
    'sys-policy-chinhphu-2025',
    'Chính sách miễn, giảm học phí (NĐ 238/2025) & Hỗ trợ Sư phạm (NĐ 116/2020, NĐ 60/2025)',
    'policy', 'guide', 2026, 'Cổng TTĐT Chính phủ', 'https://chinhphu.vn/',
    'Tra cứu văn bản chính thức về hỗ trợ học phí và 3,63 tr/tháng sinh viên Sư phạm (NĐ 60/2025), cùng chính sách miễn 100% và giảm 70% học phí tại Điều 15–16 NĐ 238/2025/NĐ-CP.',
  ),
  mk(
    'sys-policy-vbsp-stem-2025',
    'Chương trình vay vốn ưu đãi ngành STEM lãi suất 4,8%/năm (QĐ 29/2025/QĐ-TTg)',
    'policy', 'guide', 2026, 'Ngân hàng Chính sách xã hội', 'https://vbsp.org.vn/',
    'Hướng dẫn vay vốn dành cho HSSV, học viên thạc sĩ, nghiên cứu sinh ngành STEM (học phí thực tế + tối đa 5 tr/tháng sinh hoạt phí, lãi suất 4,8%/năm) tại NHCSXH.',
  ),
  mk(
    'sys-policy-baochinhphu-2025',
    'Tổng hợp hướng dẫn thực hiện QĐ 29/2025/QĐ-TTg & NĐ 60/2025/NĐ-CP',
    'policy', 'guide', 2026, 'Báo Điện tử Chính phủ', 'https://baochinhphu.vn/',
    'Thông tin chính thống về điều kiện học lực vay vốn STEM (năm 1 khá THPT hoặc TB lớp 12 Toán–Lý–Hóa–Sinh ≥ 8,0; năm 2+ đạt giỏi) và quy trình chi trả hỗ trợ Sư phạm.',
  ),

  // =========================================================================
  // NĂM 2025 — NĂM ĐẦU TIÊN THI GDPT 2018 (ĐỀ CHÍNH THỨC + ĐỀ THAM KHẢO)
  // =========================================================================
  mk(
    'sys-off-math-2025',
    'Đề thi chính thức & Lời giải chi tiết Tốt nghiệp THPT 2025 môn Toán',
    'math', 'official', 2025, 'Bộ GD&ĐT · TOANMATH', 'https://toanmath.com/2025/06/huong-dan-giai-de-chinh-thuc-tot-nghiep-thpt-nam-2025-mon-toan.html',
    'Kỳ thi chính thức ngày 26/06/2025 — năm đầu tiên thi theo chương trình GDPT 2018 (3 phần: 12 nhiều lựa chọn, 4 Đúng/Sai, 6 trả lời ngắn) kèm lời giải chi tiết.',
  ),
  mk(
    'sys-off-lit-2025',
    'Đề thi chính thức & Đáp án Bộ GD&ĐT môn Ngữ văn THPT 2025',
    'literature', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-van-thi-tot-nghiep-nam-2025.jsp',
    'Đề thi chính thức 120 phút tự luận dùng ngữ liệu ngoài SGK kèm hướng dẫn chấm chuẩn của Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-eng-2025',
    'Bộ mã đề chính thức Tốt nghiệp THPT 2025 môn Tiếng Anh (+ Đáp án)',
    'english', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-tieng-anh-thi-tot-nghiep-nam-2025.jsp',
    'Trọn bộ mã đề thi chính thức môn Tiếng Anh 2025 theo định dạng 40 câu (50 phút) kèm bảng đáp án chuẩn của Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-phys-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Vật lý (+ Đáp án)',
    'physics', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-vat-li-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức 2025 cấu trúc 3 phần mới (18 nhiều lựa chọn, 4 Đúng/Sai, 6 trả lời ngắn), trọng tâm Vật lý nhiệt, Khí lý tưởng, Từ trường, Hạt nhân.',
  ),
  mk(
    'sys-off-chem-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Hóa học (+ Đáp án)',
    'chemistry', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-hoa-hoc-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức môn Hóa học 2025 có đáp án Bộ GD&ĐT, tăng mạnh câu hỏi thí nghiệm thực hành và danh pháp IUPAC.',
  ),
  mk(
    'sys-off-bio-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Sinh học (+ Đáp án)',
    'biology', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-sinh-hoc-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức Sinh học 2025 chuẩn GDPT 2018 gồm 28 lệnh hỏi trong 50 phút về Di truyền phân tử, Tiến hóa và Sinh thái.',
  ),
  mk(
    'sys-off-hist-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Lịch sử (+ Đáp án)',
    'history', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-lich-su-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức 2025 gồm 24 câu nhiều lựa chọn và 4 câu Đúng/Sai phân tích đoạn tư liệu lịch sử Việt Nam & Thế giới.',
  ),
  mk(
    'sys-off-geo-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Địa lý (+ Đáp án)',
    'geography', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-dia-li-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức 2025 không dùng Atlat trong phòng thi, gồm 18 câu nhiều lựa chọn, 4 Đúng/Sai và 6 câu tính toán số liệu trả lời ngắn.',
  ),
  mk(
    'sys-off-civics-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn GDKT & Pháp luật (+ Đáp án)',
    'civics', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-ktpl-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức năm 2025 môn Giáo dục Kinh tế và Pháp luật kèm đáp án chi tiết theo chương trình GDPT 2018.',
  ),
  mk(
    'sys-off-info-2025',
    'Đề thi chính thức Tốt nghiệp THPT 2025 môn Tin học (+ Đáp án)',
    'informatics', 'official', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-chinh-thuc-mon-tin-hoc-thi-tot-nghiep-nam-2025.jsp',
    'Đề chính thức môn Tin học 2025 có phần chung (mạng, CSDL, HTML/CSS, AI) và phần tự chọn Khoa học máy tính (CS) / Tin học ứng dụng (ICT).',
  ),
  mk(
    'sys-ref-math-2025',
    'Đề tham khảo Bộ GD&ĐT môn Toán (Định dạng mới GDPT 2018 + Giải chi tiết)',
    'math', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-toan-nam-2025.jsp',
    'Đề minh họa mẫu chuẩn Bộ GD&ĐT công bố cho chương trình GDPT 2018: 90 phút, 3 dạng câu hỏi, tăng bài toán thực tế và xác suất.',
  ),
  mk(
    'sys-ref-lit-2025',
    'Đề tham khảo Bộ GD&ĐT môn Ngữ văn (Định dạng mới GDPT 2018 + Đáp án)',
    'literature', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-ngu-van-nam-2025.jsp',
    'Đề minh họa chuẩn ngữ liệu ngoài sách giáo khoa: Đọc hiểu (4đ) và Làm văn (6đ gồm nghị luận văn học & nghị luận xã hội).',
  ),
  mk(
    'sys-ref-eng-2025',
    'Đề tham khảo Bộ GD&ĐT môn Tiếng Anh (Định dạng mới 40 câu + Đáp án)',
    'english', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-tieng-anh-nam-2025.jsp',
    'Đề minh họa 40 câu (50 phút) kèm lời giải chi tiết dạng bài điền tờ rơi, sắp xếp hội thoại và đọc hiểu 10 câu.',
  ),
  mk(
    'sys-ref-phys-2025',
    'Đề tham khảo Bộ GD&ĐT môn Vật lý (GDPT 2018 + Lời giải)',
    'physics', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-vat-li-nam-2025.jsp',
    'Đề minh họa 28 lệnh hỏi (50 phút) chuẩn cấu trúc 3 phần: nhiều lựa chọn, Đúng/Sai và trả lời ngắn.',
  ),
  mk(
    'sys-ref-chem-2025',
    'Đề tham khảo Bộ GD&ĐT môn Hóa học (GDPT 2018 + Lời giải)',
    'chemistry', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-hoa-hoc-nam-2025.jsp',
    'Đề minh họa chuẩn Bộ GD&ĐT kèm lời giải chi tiết phần hóa hữu cơ, pin điện, phức chất và thực hành thí nghiệm.',
  ),
  mk(
    'sys-ref-bio-2025',
    'Đề tham khảo Bộ GD&ĐT môn Sinh học (GDPT 2018 + Lời giải)',
    'biology', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-sinh-hoc-nam-2025.jsp',
    'Đề minh họa môn Sinh học 28 lệnh hỏi (50 phút) kèm giải thích chi tiết từng mệnh đề Đúng/Sai.',
  ),
  mk(
    'sys-ref-hist-2025',
    'Đề tham khảo Bộ GD&ĐT môn Lịch sử (GDPT 2018 + Đáp án)',
    'history', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-lich-su-nam-2025.jsp',
    'Đề minh họa 24 câu nhiều lựa chọn và 4 câu Đúng/Sai dựa trên ngữ liệu lịch sử hiện đại Việt Nam & Thế giới.',
  ),
  mk(
    'sys-ref-geo-2025',
    'Đề tham khảo Bộ GD&ĐT môn Địa lý (GDPT 2018 + Đáp án)',
    'geography', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-dia-li-nam-2025.jsp',
    'Đề minh họa môn Địa lý không sử dụng Atlat, có 6 câu tính toán số liệu kinh tế – xã hội dạng trả lời ngắn.',
  ),
  mk(
    'sys-ref-civics-2025',
    'Đề tham khảo Bộ GD&ĐT môn GDKT & Pháp luật (GDPT 2018 + Đáp án)',
    'civics', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-ktpl-nam-2025.jsp',
    '50 phút · 24 câu nhiều lựa chọn + 4 câu Đúng/Sai gắn tình huống kinh tế, tài chính cá nhân và pháp luật kinh doanh.',
  ),
  mk(
    'sys-ref-info-2025',
    'Đề tham khảo Bộ GD&ĐT môn Tin học (Chuẩn GDPT 2018 + Đáp án)',
    'informatics', 'reference', 2025, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-tin-hoc-nam-2025.jsp',
    '50 phút · Phần chung (CSDL, mạng, HTML/CSS, AI) và phần tự chọn theo định hướng Khoa học máy tính (CS) hoặc Tin học ứng dụng (ICT).',
  ),
  mk(
    'sys-dgnl-hcm-2025',
    'Bộ đề thi mẫu & Ôn luyện Đánh giá năng lực ĐHQG-HCM (Có đáp án)',
    'dgnl-hcm', 'reference', 2025, 'ĐHQG-HCM · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-danh-gia-nang-luc-dh-quoc-gia-ho-chi-minh.jsp',
    '150 phút · 120 câu · Thang 1.200 điểm: Sử dụng ngôn ngữ (30 TV + 30 TA), Toán học (30 câu) và Tư duy khoa học (30 câu) có đáp án chi tiết.',
  ),
  mk(
    'sys-tsa-hust-2025',
    'Đề minh họa & Dạng câu hỏi Đánh giá tư duy (TSA) ĐH Bách khoa HN',
    'tsa', 'reference', 2025, 'ĐH Bách khoa Hà Nội (HUST)', 'https://hust.edu.vn/vi/tuyen-sinh/dai-hoc/bai-thi-danh-gia-tu-duy-2023-muc-do-danh-gia-tu-duy-dang-cau-hoi-va-cac-vi-du-mau-651869.html',
    '150 phút trên máy tính: Tư duy Toán học (60 phút), Tư duy Đọc hiểu (30 phút), Tư duy Khoa học / Giải quyết vấn đề (60 phút).',
  ),
  mk(
    'sys-tsa-practice-2025',
    'Bộ đề luyện thi Đánh giá tư duy Bách khoa Hà Nội (TSA) có đáp án',
    'tsa', 'mock', 2025, 'VietJack · Ôn thi TSA', 'https://vietjack.com/on-thi-dai-hoc/de-thi-danh-gia-nang-luc-dh-bach-khoa-ha-noi.jsp',
    'Tuyển tập đề thi mẫu và đề luyện tập 3 phần Tư duy Toán học – Đọc hiểu – Khoa học kèm lời giải chi tiết.',
  ),
  mk(
    'sys-hsa-vnu-2025',
    'Cổng Khảo thí & Đề tham khảo Đánh giá năng lực ĐHQG Hà Nội (HSA)',
    'dgnl-hn', 'reference', 2025, 'Trung tâm Khảo thí ĐHQG-HN', 'https://khaothi.vnu.edu.vn/',
    '195 phút trên máy tính · Thang 150 điểm gồm Toán & Xử lý số liệu (50 câu), Văn học - Ngôn ngữ (50 câu) và Khoa học / Tiếng Anh (50 câu).',
  ),
  mk(
    'sys-hsa-practice-2025',
    'Bộ đề thi thử Đánh giá năng lực ĐHQG Hà Nội (HSA) kèm lời giải',
    'dgnl-hn', 'mock', 2025, 'VietJack · Ôn thi HSA', 'https://vietjack.com/on-thi-dai-hoc/de-thi-danh-gia-nang-luc-dh-quoc-gia-ha-noi.jsp',
    'Tổng hợp đề thi mẫu và đề luyện tập chuẩn cấu trúc 150 câu HSA có đáp án chi tiết để tự luyện tại nhà.',
  ),

  // =========================================================================
  // NĂM 2024 — ĐỀ CHÍNH THỨC (2K6)
  // =========================================================================
  mk(
    'sys-off-math-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Toán (24 mã đề + Lời giải)',
    'math', 'official', 2024, 'Bộ GD&ĐT · TOANMATH', 'https://toanmath.com/2024/06/de-chinh-thuc-ky-thi-tot-nghiep-thpt-nam-2024-mon-toan.html',
    'Kỳ thi ngày 27/06/2024 (50 câu trắc nghiệm, 90 phút). Rất tốt để rèn tốc độ hàm số, mũ-logarit, tích phân, số phức và hình học Oxyz.',
  ),
  mk(
    'sys-off-lit-2024',
    'Đề thi chính thức & Đáp án môn Ngữ văn Tốt nghiệp THPT 2024',
    'literature', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-ngu-van-2024.jsp',
    'Đề chính thức năm 2024 (tác phẩm "Đất Nước" — Nguyễn Khoa Điềm & nghị luận xã hội về tôn trọng cá tính), kèm đáp án Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-eng-2024',
    'Bộ 24 mã đề chính thức Tốt nghiệp THPT 2024 môn Tiếng Anh (+ Đáp án)',
    'english', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-tieng-anh-2024.jsp',
    '50 câu trắc nghiệm (60 phút) đầy đủ ngữ âm, ngữ pháp, đọc điền, đọc hiểu 5 câu và 7 câu — hữu ích để luyện từ vựng và đọc hiểu B1–B2.',
  ),
  mk(
    'sys-off-phys-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Vật lý (+ Đáp án)',
    'physics', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-vat-li-2024.jsp',
    '40 câu trắc nghiệm (50 phút) kèm đáp án chuẩn 24 mã đề — luyện chắc phần cơ học, dao động, sóng và điện từ.',
  ),
  mk(
    'sys-off-chem-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Hóa học (+ Đáp án)',
    'chemistry', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-hoa-hoc-2024.jsp',
    '40 câu trắc nghiệm (50 phút) kèm lời giải chi tiết câu este-lipit, kim loại và thí nghiệm hóa học.',
  ),
  mk(
    'sys-off-bio-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Sinh học (+ Đáp án)',
    'biology', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-sinh-hoc-2024.jsp',
    'Đề chính thức 40 câu kèm đáp án — nguồn luyện tập chuẩn kiến thức Di truyền, Phả hệ và Sinh thái cho thí sinh khối B00.',
  ),
  mk(
    'sys-off-hist-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Lịch sử (+ Đáp án)',
    'history', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-lich-su-2024.jsp',
    '40 câu trắc nghiệm chuẩn 24 mã đề về Lịch sử Việt Nam 1919–2000 và Lịch sử Thế giới hiện đại.',
  ),
  mk(
    'sys-off-geo-2024',
    'Đề thi chính thức Tốt nghiệp THPT 2024 môn Địa lý (+ Đáp án)',
    'geography', 'official', 2024, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-dia-li-2024.jsp',
    '40 câu trắc nghiệm về Địa lý tự nhiên, dân cư, ngành kinh tế và các vùng kinh tế trọng điểm Việt Nam.',
  ),
  mk(
    'sys-dgnl-hcm-2024',
    'Đề thi tham khảo & Tổng hợp đề ĐGNL ĐHQG-HCM năm 2024 (Đợt 1 & 2)',
    'dgnl-hcm', 'official', 2024, 'ĐHQG-HCM · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-danh-gia-nang-luc-dh-quoc-gia-ho-chi-minh.jsp',
    '120 câu (150 phút) kèm phân tích phần Logic - Phân tích số liệu và Giải quyết vấn đề, rất sát với bài thi tư duy hiện hành.',
  ),

  // =========================================================================
  // NĂM 2023 — ĐỀ CHÍNH THỨC (2K5)
  // =========================================================================
  mk(
    'sys-off-math-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Toán (Full mã đề + Giải chi tiết)',
    'math', 'official', 2023, 'Bộ GD&ĐT · TOANMATH', 'https://toanmath.com/2023/06/de-chinh-thuc-ky-thi-tot-nghiep-thpt-nam-2023-mon-toan.html',
    'Đề thi chính thức tháng 6/2023 (50 câu) được đánh giá có độ phân hóa câu 40–50 rất cao, kèm lời giải chi tiết các câu vận dụng cao.',
  ),
  mk(
    'sys-off-lit-2023',
    'Đề thi chính thức & Đáp án môn Ngữ văn Tốt nghiệp THPT 2023',
    'literature', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-ngu-van-2023.jsp',
    'Đề chính thức năm 2023 (tác phẩm "Vợ nhặt" — Kim Lân & nghị luận về sự cần thiết biết cân bằng cảm xúc trong cuộc sống).',
  ),
  mk(
    'sys-off-eng-2023',
    'Bộ 24 mã đề chính thức Tốt nghiệp THPT 2023 môn Tiếng Anh (+ Đáp án)',
    'english', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-tieng-anh-2023.jsp',
    'Đủ các mã đề 401–424 kèm đáp án và phân tích cấu trúc bài đọc hiểu, từ vựng học thuật.',
  ),
  mk(
    'sys-off-phys-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Vật lý (+ Đáp án 24 mã đề)',
    'physics', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-vat-li-2023.jsp',
    '40 câu trắc nghiệm chuẩn Bộ GD&ĐT, có nhiều câu đồ thị và bài toán thực nghiệm hay để học sinh khối A00/A01 luyện tư duy.',
  ),
  mk(
    'sys-off-chem-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Hóa học (+ Đáp án 24 mã đề)',
    'chemistry', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-hoa-hoc-2023.jsp',
    'Trọn bộ 24 mã đề Hóa học 2023 kèm hướng dẫn giải chi tiết các câu bài tập hỗn hợp hữu cơ & vô cơ.',
  ),
  mk(
    'sys-off-bio-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Sinh học (+ Đáp án)',
    'biology', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-sinh-hoc-2023.jsp',
    'Đề chính thức môn Sinh học 2023 có lời giải chi tiết bài toán quy luật di truyền, quần thể và tiến hóa.',
  ),
  mk(
    'sys-off-hist-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Lịch sử (+ Đáp án)',
    'history', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-lich-su-2023.jsp',
    'Đề chính thức Lịch sử năm 2023 kèm đáp án 24 mã đề chuẩn của Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-geo-2023',
    'Đề thi chính thức Tốt nghiệp THPT 2023 môn Địa lý (+ Đáp án)',
    'geography', 'official', 2023, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-chinh-thuc-thptqg-dia-li-2023.jsp',
    'Đề chính thức Địa lý năm 2023 kèm bảng đáp án chuẩn 24 mã đề của Bộ GD&ĐT.',
  ),
  mk(
    'sys-dgnl-hcm-2023',
    'Đề thi mẫu & Ôn luyện ĐGNL ĐHQG-HCM năm 2023',
    'dgnl-hcm', 'reference', 2023, 'ĐHQG-HCM · CETQA', 'https://cetqa.vnuhcm.edu.vn/',
    'Bộ đề mẫu 120 câu năm 2023 giúp học sinh làm quen áp lực thời gian 150 phút và phần đọc hiểu Tiếng Việt / Tiếng Anh.',
  ),

  // =========================================================================
  // NĂM 2022 — ĐỀ CHÍNH THỨC (2K4)
  // =========================================================================
  mk(
    'sys-off-math-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Toán (Mã đề 101–104 + Giải chi tiết)',
    'math', 'official', 2022, 'Bộ GD&ĐT · TOANMATH', 'https://toanmath.com/2022/07/de-thi-chinh-thuc-ky-thi-tot-nghiep-thpt-nam-2022-mon-toan.html',
    'Đề thi chính thức tháng 7/2022 với lời giải chi tiết tất cả các mã đề gốc 101, 102, 103, 104.',
  ),
  mk(
    'sys-off-lit-2022',
    'Đề thi chính thức & Đáp án môn Ngữ văn Tốt nghiệp THPT 2022',
    'literature', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-van-nam-2022.jsp',
    'Đề chính thức năm 2022 (tác phẩm "Chiếc thuyền ngoài xa" — Nguyễn Minh Châu & nghị luận trách nhiệm của thế hệ trẻ).',
  ),
  mk(
    'sys-off-eng-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Tiếng Anh (+ Đáp án)',
    'english', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-tieng-anh-nam-2022.jsp',
    'Đủ 24 mã đề chính thức Tiếng Anh 2022 kèm đáp án và giải thích các câu thành ngữ, cụm động từ dễ nhầm.',
  ),
  mk(
    'sys-off-phys-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Vật lý (+ Đáp án)',
    'physics', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-vat-li-nam-2022.jsp',
    '40 câu trắc nghiệm chính thức năm 2022 kèm lời giải chi tiết từng câu vận dụng.',
  ),
  mk(
    'sys-off-chem-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Hóa học (+ Đáp án)',
    'chemistry', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-hoa-hoc-nam-2022.jsp',
    '40 câu trắc nghiệm Hóa học 2022 có đáp án chuẩn Bộ GD&ĐT và bài giải mẫu.',
  ),
  mk(
    'sys-off-bio-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Sinh học (+ Đáp án)',
    'biology', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-sinh-nam-2022.jsp',
    'Đề chính thức Sinh học 2022 kèm đáp án 24 mã đề cho học sinh ôn khối B00.',
  ),
  mk(
    'sys-off-hist-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Lịch sử (+ Đáp án)',
    'history', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-lich-su-nam-2022.jsp',
    'Đề thi chính thức Lịch sử năm 2022 kèm bảng đáp án chuẩn 24 mã đề Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-geo-2022',
    'Đề thi chính thức Tốt nghiệp THPT 2022 môn Địa lý (+ Đáp án)',
    'geography', 'official', 2022, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-thi-thpt-quoc-gia-mon-dia-li-nam-2022.jsp',
    'Đề thi chính thức Địa lý năm 2022 kèm bảng đáp án chuẩn 24 mã đề Bộ GD&ĐT.',
  ),

  // =========================================================================
  // NĂM 2021 — ĐỀ CHÍNH THỨC ĐỢT 1 & ĐỢT 2 (2K3)
  // =========================================================================
  mk(
    'sys-off-math-2021',
    'Đề thi chính thức Tốt nghiệp THPT 2021 môn Toán (Đợt 1 & Đợt 2 + Giải chi tiết)',
    'math', 'official', 2021, 'Bộ GD&ĐT · TOANMATH', 'https://toanmath.com/2021/07/dap-an-va-loi-giai-chi-tiet-de-thi-chinh-thuc-tot-nghiep-thpt-2021-mon-toan.html',
    'Đủ cả 2 đợt thi chính thức năm 2021 (Đợt 1 & Đợt 2) với đáp án và hướng dẫn giải chi tiết của giáo viên.',
  ),
  mk(
    'sys-off-lit-2021',
    'Đề thi chính thức & Đáp án Bộ GD&ĐT THPT 2021 (Ngữ văn & Các môn)',
    'literature', 'official', 2021, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/dap-an-chinh-thuc-cua-bo-nam-2021-thi-thpt-cac-mon-hoc.jsp',
    'Đề thi & đáp án chính thức năm 2021 của Bộ GD&ĐT (Ngữ văn "Sóng" — Xuân Quỳnh và toàn bộ bảng đáp án các môn).',
  ),
  mk(
    'sys-off-eng-2021',
    'Đề thi chính thức Tốt nghiệp THPT 2021 môn Tiếng Anh (+ Đáp án)',
    'english', 'official', 2021, 'Bộ GD&ĐT · VnDoc', 'https://vndoc.com/dap-an-de-thi-thpt-quoc-gia-2021-mon-anh-237426',
    'Trọn bộ mã đề chính thức môn Tiếng Anh năm 2021 kèm bảng đáp án chuẩn Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-phys-2021',
    'Đề thi chính thức & Bộ đề ôn Tốt nghiệp THPT môn Vật lý',
    'physics', 'official', 2021, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-on-thi-thpt-quoc-gia-mon-vat-li.jsp',
    'Tổng hợp đề chính thức các năm và bộ đề luyện thi Vật lý 40 câu có lời giải chi tiết.',
  ),
  mk(
    'sys-off-chem-2021',
    'Đề thi chính thức & Bộ đề ôn Tốt nghiệp THPT môn Hóa học',
    'chemistry', 'official', 2021, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/de-on-thi-thpt-quoc-gia-mon-hoa.jsp',
    'Tổng hợp đề chính thức các năm và bộ đề luyện thi Hóa học có đáp án chuẩn Bộ GD&ĐT.',
  ),
  mk(
    'sys-off-bio-2021',
    'Đề thi chính thức & Bộ đề ôn Tốt nghiệp THPT môn Sinh học',
    'biology', 'official', 2021, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/on-thi-thpt-quoc-gia-mon-sinh-hoc.jsp',
    'Tổng hợp đề chính thức các năm và bộ đề ôn Sinh học có lời giải chi tiết các câu di truyền học.',
  ),
  mk(
    'sys-off-hist-2021',
    'Đề thi chính thức & Bộ đề ôn Tốt nghiệp THPT môn Lịch sử',
    'history', 'official', 2021, 'Bộ GD&ĐT · VietJack', 'https://vietjack.com/on-thi-dai-hoc/on-thi-thpt-quoc-gia-mon-lich-su.jsp',
    'Tổng hợp đề chính thức các năm và bộ đề ôn Lịch sử kèm đáp án chuẩn Bộ GD&ĐT.',
  ),
];
