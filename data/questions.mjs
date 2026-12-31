export const questionVersion = "unigate-riasec-v1";

export const questionNotice =
  "Bộ câu hỏi hướng nghiệp tiếng Việt dành cho học sinh THPT Việt Nam theo mô hình Holland (RIASEC) và cấu trúc O*NET Mini-IP (30 câu) / Short Form (60 câu). Kết quả giúp khám phá sở thích nghề nghiệp, không đánh giá năng lực học tập hay xác suất trúng tuyển.";

export const HOLLAND_MODES = {
  mini: {
    id: "mini",
    count: 30,
    itemsPerGroup: 5,
    minutes: "2–3 phút",
    title: "Nhanh · 30 câu",
    badge: "Khuyên dùng",
    summary: "5 câu/nhóm theo cấu trúc O*NET Mini-IP (tương quan r = 0,92–0,96 với bản 60 câu).",
  },
  full: {
    id: "full",
    count: 60,
    itemsPerGroup: 10,
    minutes: "5–6 phút",
    title: "Chuyên sâu · 60 câu",
    badge: "Đầy đủ",
    summary: "10 câu/nhóm theo cấu trúc O*NET Short Form — phân hóa chi tiết hơn khi sở thích gần nhau.",
  },
};

export const HOLLAND_METHODOLOGY = {
  model: "Mô hình Sở thích Nghề nghiệp Holland (RIASEC)",
  version: questionVersion,
  scale: {
    min: 1,
    max: 5,
    itemsPerGroup: 10,
    miniItemsPerGroup: 5,
    totalItems: 60,
    miniItems: 30,
    groupScoreRange: [10, 50],
    labels: [
      "Rất không thích",
      "Không thích",
      "Trung lập",
      "Thích",
      "Rất thích",
    ],
  },
  scoringSummary:
    "Hỗ trợ 2 chế độ: Nhanh 30 câu (5 câu/nhóm, chuẩn O*NET Mini-IP, quy đổi tỷ lệ ×2 về thang 10–50) và Chuyên sâu 60 câu (10 câu/nhóm, chuẩn O*NET Short Form, tổng trực tiếp 10–50). Mã Holland 3 ký tự phản ánh 3 nhóm sở thích nổi trội nhất.",
  fieldFitFormula:
    "Độ phù hợp 23 lĩnh vực đào tạo Bộ GD&ĐT (0–100%) được tính trên vector 6 chiều RIASEC trích xuất trực tiếp từ cơ sở dữ liệu mở O*NET 30.0 Occupational Interest Profiles (thang 1–7): kết hợp 55% cường độ quan tâm có trọng số và 45% tương quan hình dạng hồ sơ Pearson 6 chiều.",
  disclaimer:
    "Trả lời theo mức độ hứng thú tự nhiên (không phụ thuộc vào việc bạn đã từng thử hay học giỏi lĩnh vực đó chưa). Kết quả là gợi ý khám phá ngành học, không phải dự báo khả năng trúng tuyển.",
  references: [
    {
      id: "holland-1997",
      citation:
        "Holland, J. L. (1997). Making Vocational Choices: A Theory of Vocational Personalities and Work Environments (3rd ed.). Psychological Assessment Resources (PAR) — Self-Directed Search (SDS).",
      role: "Khung lý thuyết 6 nhóm tính cách nghề nghiệp RIASEC và mã 3 ký tự.",
    },
    {
      id: "onet-mini-ip",
      citation:
        "Rounds, J., Wee, C. J. M., Cao, M., Song, C., & Lewis, P. (2016). Development of an O*NET Mini Interest Profiler (Mini-IP) for Mobile Devices: Psychometric Characteristics. National Center for O*NET Development.",
      role: "Cơ sở rút gọn 30 câu (5 câu/nhóm) đạt tương quan r = 0,92–0,96 với bản 60 câu.",
    },
    {
      id: "onet-ip-sf",
      citation:
        "Rounds, J., Su, R., Lewis, P., & Rivkin, D. (2010). O*NET Interest Profiler Short Form Psychometric Characteristics: Summary. National Center for O*NET Development, U.S. Department of Labor.",
      role: "Cấu trúc 60 hoạt động (10 câu/nhóm) trên thang Likert 5 mức độ thích.",
    },
    {
      id: "onet-oip",
      citation:
        "Rounds, J., Smith, T., Hubert, L., Lewis, P., & Rivkin, D. (1999; cập nhật O*NET 30.0). Development of Occupational Interest Profiles (OIPs) for O*NET — kết hợp Thông tư 09/2022 & 74/2026/TT-BGDĐT.",
      role: "Cơ sở đối chiếu vector 6 chiều RIASEC giữa hồ sơ cá nhân và 23 lĩnh vực đào tạo chính thức của Bộ GD&ĐT.",
    },
  ],
};

// 5 câu đầu mỗi nhóm (id 1..30 sau khi xen kẽ) là lõi bản Nhanh 30 câu (O*NET Mini-IP);
// toàn bộ 10 câu mỗi nhóm (id 1..60) là bản Chuyên sâu 60 câu (O*NET Short Form).
// Nguyên tắc biên soạn: ngắn gọn 6–13 chữ, thuần hành động cụ thể, trung tính không từ khen, sát đời sống học sinh cấp 3 Việt Nam.
const bank = {
  R: [
    "Tự tháo lắp, sửa chữa đồ điện hoặc xe đạp bị hỏng.",
    "Chăm sóc cây trồng, vật nuôi hoặc làm vườn ngoài trời.",
    "Lắp ráp mô hình, máy tính hoặc thiết bị kỹ thuật.",
    "Nấu ăn, pha chế hoặc tự tay làm đồ thủ công.",
    "Đo đạc, khảo sát công trình hoặc địa hình thực tế.",
    "Tự hàn, cắt hoặc dùng dụng cụ xưởng để chế tạo đồ vật.",
    "Vận hành máy móc, drone hoặc thiết bị kỹ thuật chuyên dụng.",
    "Tập luyện thể thao cường độ cao hoặc hoạt động ngoài trời.",
    "Kiểm tra chất lượng, độ an toàn của máy móc trước khi dùng.",
    "Lắp mạch cảm biến, đèn thông minh hoặc mô hình robot.",
  ],
  I: [
    "Làm thí nghiệm Lý, Hóa, Sinh để kiểm chứng kết quả.",
    "Giải những bài toán khó đòi hỏi suy luận nhiều bước.",
    "Tìm hiểu cách cơ thể người hoạt động hoặc cơ chế của bệnh tật.",
    "Đọc bảng số liệu, biểu đồ để tìm ra quy luật ẩn bên trong.",
    "Viết đoạn code nhỏ để máy tính tự giải quyết một việc.",
    "Tìm hiểu nguyên nhân các hiện tượng tự nhiên như thời tiết, khí hậu.",
    "Đọc tài liệu khoa học hoặc xem video giải thích công nghệ mới.",
    "Đặt câu hỏi “vì sao” và tự tra cứu bằng chứng trước khi kết luận.",
    "Phân tích số liệu khảo sát để tìm hiểu thói quen của mọi người.",
    "Tự nghiên cứu sâu một chủ đề học thuật chưa học trên lớp.",
  ],
  A: [
    "Thiết kế poster, slide đẹp hoặc chỉnh sửa ảnh theo ý riêng.",
    "Viết truyện ngắn, kịch bản hoặc bài đăng theo phong cách cá nhân.",
    "Quay, dựng và chỉnh màu video ngắn.",
    "Vẽ tay, vẽ minh họa hoặc phác thảo nhân vật, thời trang.",
    "Chơi nhạc cụ, hát, sáng tác giai điệu hoặc phối nhạc.",
    "Chụp ảnh đời thường, phong cảnh hoặc chân dung.",
    "Sắp xếp, trang trí phòng ốc hoặc không gian cho hài hòa.",
    "Diễn xuất, dẫn chương trình hoặc thu âm podcast.",
    "Nghĩ ý tưởng hình ảnh, khẩu hiệu mới lạ cho sự kiện ở trường.",
    "Tìm hiểu điện ảnh, âm nhạc, mỹ thuật hoặc văn hóa các nước.",
  ],
  S: [
    "Giảng lại bài khó cho bạn cùng lớp hoặc em nhỏ dễ hiểu.",
    "Lắng nghe khi bạn bè gặp chuyện buồn và cùng tìm cách tháo gỡ.",
    "Tham gia hoạt động tình nguyện, thiện nguyện vì cộng đồng.",
    "Chăm sóc người ốm, sơ cứu hoặc tìm hiểu kỹ năng bảo vệ sức khỏe.",
    "Hướng dẫn thành viên mới làm quen với lớp hoặc câu lạc bộ.",
    "Đứng ra hòa giải khi các bạn trong nhóm bất đồng ý kiến.",
    "Làm việc ở nơi thường xuyên trò chuyện, hỗ trợ nhiều người.",
    "Tổ chức trò chơi tập thể, sinh hoạt lớp hoặc trại hè.",
    "Tìm hiểu tâm lý con người và lý do họ cư xử khác nhau.",
    "Góp sức cho các chiến dịch bảo vệ trẻ em, người già hoặc cộng đồng.",
  ],
  E: [
    "Đứng ra làm nhóm trưởng, phân việc và thúc đẩy tiến độ cả nhóm.",
    "Thử bán hàng online hoặc mở gian hàng nhỏ ở hội chợ trường.",
    "Thuyết trình bảo vệ ý tưởng trước lớp hoặc ban giám khảo.",
    "Lên kế hoạch quảng bá để nhiều người biết đến một sự kiện, sản phẩm.",
    "Thương lượng, thuyết phục người khác đồng ý với đề xuất của mình.",
    "Tham gia tranh biện hoặc tìm hiểu luật lệ, quyền lợi và tranh chấp.",
    "Tìm hiểu cách các thương hiệu lớn kiếm tiền và thu hút khách hàng.",
    "Xin tài trợ hoặc kết nối nhiều nhóm để tổ chức sự kiện lớn.",
    "Đặt mục tiêu cụ thể và tự chịu trách nhiệm với kết quả cuối cùng.",
    "Điều phối hậu cần, nhân sự trong các buổi lễ hoặc giải đấu.",
  ],
  C: [
    "Ghi chép thu chi, tính tiền quỹ lớp hoặc ngân sách bằng Excel.",
    "Sắp xếp tập vở, tệp trên máy tính theo thư mục gọn gàng, dễ tìm.",
    "Kiểm tra lại bài làm, số liệu hoặc văn bản để soát lỗi sai.",
    "Lập thời gian biểu, danh sách việc cần làm và đánh dấu từng mục.",
    "Làm việc theo các bước rõ ràng, có quy tắc và hướng dẫn cụ thể.",
    "Thống kê điểm số, danh sách tham gia hoặc chấm công cho CLB.",
    "Đọc kỹ thể lệ, giấy tờ, hồ sơ để đảm bảo điền đúng và đủ.",
    "Nhập liệu, tổng hợp thông tin từ nhiều nguồn vào cùng một bảng.",
    "Sắp xếp lịch học, lịch họp sao cho không bị trùng giờ.",
    "Quản lý đồ đạc, thiết bị mượn – trả của lớp cho khỏi thất lạc.",
  ],
};

// Interleave groups so the questionnaire does not prime the user with group labels.
// First 30 items (indices 0..29) contain exactly 5 items per group (O*NET Mini-IP).
export const questions = Array.from({ length: 10 }, (_, i) =>
  Object.entries(bank).map(([group, items], j) => ({
    id: i * 6 + j + 1,
    group,
    content: items[i],
  })),
).flat();
