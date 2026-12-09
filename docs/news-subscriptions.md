# Đăng ký nhận tin tuyển sinh qua Gmail

## Trạng thái

Tính năng được phát triển và kiểm thử ở **local**. Chưa commit/push, chưa đưa lên
production theo lựa chọn của chủ dự án. Gmail local đã được xác thực; một email
kiểm tra gửi về chính tài khoản gửi đã được Gmail SMTP chấp nhận. API local đã đọc
được cấu hình. Chưa chạy gửi bản tin hàng loạt và chưa kích hoạt lịch gửi online.

Trong Tin tuyển sinh, học sinh bấm **Đăng ký nhận tin qua email**:

- Nguồn: Tất cả nguồn / Bộ GD&ĐT / Các trường.
- Chủ đề: Tất cả / Quy chế & hướng dẫn / Kỳ thi / Học bổng / Tổng hợp tuyển sinh.
- Với nguồn Các trường: chọn tất cả hoặc một trường/cơ sở trong danh mục.
- Mặc định biểu mẫu nhận nguồn/chủ đề/trường đang lọc. Từ khóa tìm kiếm không phải
  điều kiện đăng ký. Sửa bộ lọc xem tin không tự thay đổi đăng ký đã lưu.
- Gửi đến email của tài khoản, không nhận địa chỉ email tùy ý từ client.
- Có thể đổi lựa chọn, hủy trong web, hoặc xác nhận hủy qua liên kết trong email.
- Đăng ký/đổi lựa chọn chỉ theo dõi bài xuất hiện sau thời điểm đó; không gửi lại
  toàn bộ kho bài cũ. Cập nhật nội dung của cùng ID không tạo email mới.

## Cấu hình Gmail tại local

1. Dùng Gmail dành cho UniGate, bật **Xác minh 2 bước**.
2. Vào <https://myaccount.google.com/apppasswords>, tạo **mật khẩu ứng dụng**.
   Google có thể không cho tạo với một số tài khoản/cấu hình tổ chức.
3. **Bổ sung** ba biến vào `.env` (file không theo dõi bởi Git), giữ nguyên toàn bộ
   biến `MYSQL_*`/`PORT` hiện có, rồi khởi động lại API:

```dotenv
NEWS_GMAIL_USER=dia-chi-gui@gmail.com
NEWS_GMAIL_APP_PASSWORD=
NEWS_DIGEST_TOKEN=
```

`NEWS_GMAIL_APP_PASSWORD` là mật khẩu ứng dụng, không phải mật khẩu đăng nhập Gmail.
`NEWS_DIGEST_TOKEN` là chuỗi bí mật ngẫu nhiên ít nhất 32 ký tự. Có thể tự sinh tại
terminal bằng `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
Không đưa các giá trị thật vào README, commit, ảnh chụp hay chat.

Thiếu biến: vẫn lưu được đăng ký, nhưng giao diện ghi **Chờ cấu hình email** và
không báo đã gửi thư. Không cần API key AI hay tên miền riêng.

Nếu lỡ thay cả `.env` bằng ba dòng Gmail và mất cấu hình MySQL, có thể chạy
`node scripts/repair-local-env.mjs` khi container `unigate-db-1` vẫn tồn tại. Script
chỉ khôi phục biến local còn thiếu từ đúng container UniGate, xác minh kết nối
trước khi ghi, giữ nguyên Gmail và tạo bản sao `.env.recovery-*.local` được Git bỏ
qua. Không tạo mật khẩu mới, không reset database. Khởi động lại API sau khi sửa.

## Khi chủ dự án muốn kích hoạt online

1. Chạy migration với đúng MySQL production trước khi triển khai tính năng:
   `node --env-file=.env.production.local server/migrate.mjs`.
   Migration chỉ tạo bảng còn thiếu; không seed lại danh mục hay xóa dữ liệu.
2. Đặt ba biến ở trên trong **Vercel → Environment Variables → Production**, rồi
   redeploy. Gmail và mật khẩu ứng dụng chỉ nằm ở backend Vercel.
3. Đặt **cùng giá trị** `NEWS_DIGEST_TOKEN` trong **GitHub → Settings → Secrets and
   variables → Actions → Repository secrets**. GitHub không cần mật khẩu Gmail/MySQL.
4. Commit/push các thay đổi tính năng sau khi được chủ dự án đồng ý. Kiểm tra đăng
   ký trên web và trạng thái cấu hình, rồi chạy workflow với `publish=true`.
5. Thử với tài khoản/email do chủ dự án kiểm soát và một bài mới hợp lệ thật; xem
   Gmail Đã gửi, hộp thư nhận và kết quả job. Không sửa ngày bài cũ hay xóa baseline
   người dùng để giả tạo một lần gửi thành công.

Gmail có giới hạn gửi và có thể yêu cầu xác minh đăng nhập mới từ máy chủ cloud;
xem lỗi `email_authentication_failed` và kiểm tra Google Account khi cần. Gmail
SMTP chấp nhận thư không đồng nghĩa thư chắc chắn đã vào Inbox (có thể vào Spam).

## Code và dữ liệu

| File | Chức năng |
|---|---|
| `src/NewsSubscription.jsx` | Nút đăng ký, modal chọn nguồn/chủ đề/trường, đổi/hủy và trạng thái cấu hình |
| `shared/news-subscriptions.mjs` | Danh sách lựa chọn và điều kiện khớp tin; dùng chung client/server |
| `server/news-subscriptions.mjs` | API cá nhân, lấy bài mới, hàng chờ gửi, khóa gửi và hủy qua chữ ký |
| `server/news-email.mjs` | Gmail SMTP TLS cổng 465, dựng HTML/text, Message-ID và chữ ký liên kết |
| `scripts/send-news-digests.mjs` | GitHub gọi tác vụ gửi trên Vercel theo từng trang; chỉ ghi số lượng, không ghi email/mật khẩu |
| `server/migrate.mjs` | Migration độc lập, không seed |
| `.github/workflows/admission-news.yml` | Gửi sau bước xác nhận triển khai tin; chỉ chạy ở schedule hoặc publish=true |

Bảng `news_subscriptions`: một đăng ký/tài khoản, điều kiện, ID bài đã biết,
phiên bản lựa chọn, khóa gửi tạm và lần gửi gần nhất. Bảng
`news_digest_deliveries`: ID lô, ID bài, trạng thái, Message-ID, mã lỗi và thời gian.
Tài khoản bị xóa thì đăng ký/lịch sử gửi của tài khoản đó cũng được xóa theo FK.

## Quy tắc vận hành

- Tối đa một email được SMTP chấp nhận mỗi ngày theo **Asia/Ho_Chi_Minh**; không có
  bài khớp thì không gửi. Mỗi email tối đa 30 bài; phần còn lại được giữ cho lượt sau.
- ID bài đã gửi và hàng chờ lưu MySQL, không phụ thuộc việc máy/Vercel khởi động lại.
  Khóa tạm tránh hai lượt đồng thời gửi cho cùng tài khoản. Ghi nhận SMTP trước khi
  cập nhật cursor; phục hồi cursor từ các lô đã ghi nhận nếu tiến trình bị gián đoạn.
- Lỗi gửi giữ nguyên bài chờ; retry ưu tiên lô cũ trước bài mới. Message-ID ổn định
  giúp đối chiếu, **không phải bảo đảm SMTP exactly-once**. Nếu kết nối mất sau khi
  Gmail đã nhận thư nhưng trước khi phản hồi, trạng thái là `email_delivery_uncertain`;
  đối chiếu Gmail Đã gửi trước khi chủ động chạy lại để tránh thư lặp.
- Tác vụ có giới hạn 500 trang/20 phút, một tài khoản/trang để giữ thời gian SMTP
  trong ngân sách function. Các đăng ký chưa xử lý vẫn còn trong database.
- Endpoint gửi cần Bearer token; không cho học sinh gọi gửi tùy ý. Phiên bản JSON
  của runner phải khớp backend, nếu chưa deploy đúng sẽ trả 409 thay vì gửi kho cũ.
- GET liên kết hủy chỉ mở trang xác nhận; POST mới hủy. Link gắn với user và phiên bản
  đăng ký, link cũ không hủy được lựa chọn đã thay đổi. Không cần đăng nhập để hủy.
- Chưa cấu hình secret GitHub: bước gửi ghi chưa kích hoạt và bỏ qua. Cấu hình lỗi
  hoặc có thư gửi thất bại: job báo lỗi; không báo sent giả. Báo cáo chỉ chứa số lượng.
- Các test tự động dùng SMTP giả lập và không gọi gửi email thật. Lần kiểm tra cấu
  hình Gmail thủ công chỉ gửi email thử về chính địa chỉ gửi đã được chủ dự án cung
  cấp; không đăng ký hộ hay gửi cho các tài khoản học sinh khác.

## Kiểm thử

```sh
npm run db:up
npm run db:migrate
npm test
npm run build
npm run test:e2e
```

Test bao phủ quyền riêng tư, kết hợp bộ lọc, giữ lựa chọn, baseline không gửi kho cũ,
retry, giới hạn một ngày, khóa gửi, phục hồi cursor, xác nhận hủy và link cũ, SMTP TLS,
lỗi xác thực/người nhận, secret/phiên bản runner và giao diện desktop/mobile 390/320px.
