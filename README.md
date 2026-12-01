# Phòng thí nghiệm KHTN 9 ảo – Sinh · Lý · Hoá

Trang web học Khoa học tự nhiên 9 gồm **30 chủ đề**: 10 Sinh học, 10 Vật lý, 10 Hoá học. Mỗi chủ đề có:

- **Học**: mô phỏng trực quan để học sinh tự tay thao tác.
- **Thử thách trong mô phỏng** (2–4 mỗi chủ đề, tổng cộng 92): không có đáp án để chọn, học sinh phải tự điều khiển mô phỏng đạt mục tiêu, máy chấm theo trạng thái thật của mô phỏng. Trong buổi luyện tập, câu 4 và câu 8 là thử thách.
- **Luyện tập cá nhân hoá**: chương trình theo dõi điểm thành thạo từng kỹ năng và lỗi sai hay gặp, chọn câu hỏi phù hợp. Câu hỏi do **Gemini (gói miễn phí)** soạn và được **code tự kiểm chứng** trước khi hiển thị. Khi không có AI, chương trình dùng ngân hàng câu có sẵn và bộ sinh câu tự động.

## 1. Chạy chương trình

Chỉ dùng HTML, CSS, JavaScript thuần, không cần cài đặt gì.

- **Cách nhanh nhất:** mở `index.html` bằng Chrome hoặc Edge. Mọi chức năng đều chạy, riêng phần gọi AI có thể bị trình duyệt chặn khi mở file trực tiếp.
- **Khuyên dùng:** mở thư mục bằng **VS Code**, cài tiện ích **Live Server**, chuột phải vào `index.html` rồi chọn *Open with Live Server*.
- **Đăng lên mạng:** đưa cả thư mục lên **GitHub Pages** (miễn phí), sau đó dùng được trên mọi máy, kể cả điện thoại.

## 2. Bật AI (Gemini miễn phí)

1. Vào https://aistudio.google.com, đăng nhập rồi chọn **Get API key** → **Create API key**.
2. Trong chương trình, bấm ⚙ **Cài đặt**, dán API key, bấm **Lưu** rồi **Kiểm tra kết nối**.
3. Tên model mặc định là `gemini-flash-lite-latest`. Nếu báo lỗi model, vào AI Studio xem tên model Flash đang miễn phí và sửa lại.

API key chỉ lưu trong trình duyệt của máy đang dùng, không nằm trong code. Không chia sẻ key cho người khác.

## 3. Cấu trúc thư mục

```
index.html                 khung trang, nạp các file theo thứ tự
css/giao-dien.css          giao diện chung
js/tien-ich.js             hàm dùng chung (hộp thoại, lưu trữ, tạo câu hỏi, so khớp đáp án)
js/danh-muc.js             3 môn và danh mục 30 chủ đề
js/dang-ky.js              PTN.dangKyChuDe(): kiểm tra "hợp đồng" của mỗi chủ đề
js/ho-so.js                hồ sơ năng lực, điểm, huy hiệu, xuất/nhập, chế độ trình diễn
js/gemini.js               gọi Gemini: hàng đợi, giãn cách, xử lý lỗi 429…
js/luyen-tap.js            bộ máy luyện tập: chọn kỹ năng, kế hoạch lô, kiểm chứng, giao diện
js/thu-thach.js            bộ máy thử thách trong mô phỏng (thanh nổi Kiểm tra / Gợi ý / Làm lại)
js/hoa-hoc.js              tiện ích Hoá học: công thức, khối lượng mol, cân bằng phương trình, dãy hoạt động
js/tien-bo.js              trang "Tiến bộ của em" (biểu đồ SVG tự vẽ)
js/cai-dat.js              trang Cài đặt
js/kiem-thu.js             PTN.chayKiemThu()
js/khoi-dong.js            điều hướng, trang chủ, khởi động
chu-de/01-…js … 10-…js     10 chủ đề Sinh học
chu-de/ly-01-…js … ly-10   10 chủ đề Vật lý
chu-de/hoa-01-…js … hoa-10 10 chủ đề Hoá học
```

## 4. Cách cá nhân hoá hoạt động

- Mỗi kỹ năng có điểm từ 0 đến 100, bắt đầu từ 30. Chương trình chọn mức câu hỏi theo điểm: **Nhận biết** (dưới 40), **Thông hiểu** (40–70), **Vận dụng** (trên 70).
- Cộng/trừ điểm sau mỗi câu: đúng +8 / +12 / +16, sai −10 / −8 / −6 (theo mức 1 / 2 / 3). Dùng gợi ý thì điểm cộng giảm một nửa.
- Mỗi lần xin AI 5 câu: 3 câu cho kỹ năng yếu nhất, 1 câu cho kỹ năng yếu thứ hai, 1 câu ôn kỹ năng đã vững. Lỗi em hay mắc được gửi kèm để AI cài vào đáp án nhiễu.
- **Kiểm chứng 2 lớp:**
  1. Kiểm tra định dạng (đủ 4 lựa chọn, không trùng, mã lỗi hợp lệ…).
  2. Mỗi chủ đề **tự tính lại đáp án** (lai giống, dịch mã, định luật Ohm, khúc xạ, khối lượng mol, cân bằng phương trình, dãy hoạt động…). Câu nào sai hoặc có 2 đáp án đúng thì bị loại.
- Khi không có AI, các chủ đề Lý, Hoá dùng **bộ sinh câu** tạo số liệu mới mỗi lần, kèm ngân hàng câu khái niệm.

## 5. Kiểm thử

- Mở trang với `?kiemthu=1` (ví dụ `index.html?kiemthu=1`), hoặc vào **Cài đặt → Chạy kiểm thử tự động**, hoặc gõ `PTN.chayKiemThu()` trong Console.
- Phiên bản hiện tại đạt **208/208** trường hợp.

## 6. Thêm chủ đề mới

1. Thêm một dòng vào `js/danh-muc.js` (số, id, tên, mô tả, màu, biểu tượng).
2. Sao chép một file cùng môn làm mẫu (`chu-de/01-mendel-mot-cap.js`, `chu-de/ly-07-dinh-luat-ohm.js` hoặc `chu-de/hoa-01-tinh-chat-kim-loai.js`), đổi nội dung, giữ đúng các trường trong `PTN.dangKyChuDe({...})`.
3. Thêm 1 dòng `<script src="chu-de/….js"></script>` vào `index.html`, trước `js/khoi-dong.js`.
4. Chạy kiểm thử để chắc chắn mọi câu hỏi của chủ đề mới đều qua kiểm chứng.

## 7. Mẹo khi trình diễn

Vào **Cài đặt → Bật chế độ trình diễn** để nạp hồ sơ "Bạn Demo" (có kỹ năng yếu và lỗi hay mắc rõ ràng), nhờ đó giám khảo thấy ngay tính cá nhân hoá. Tắt chế độ này thì hồ sơ thật được khôi phục.

## 8. Ghi chú kiến thức

- Thể tích mol khí ở điều kiện chuẩn (25 °C, 1 bar): 24,79 L/mol.
- Năng suất toả nhiệt của nhiên liệu (Hoá 8) và giá điện 2 500 đ/kWh (Lý 9) là giá trị gần đúng dùng cho mô phỏng.
- Một số đại lượng được đơn giản hoá (bỏ qua hao hụt thể tích khi pha rượu; coi than là carbon, xăng là octane, gas là butane khi ước tính CO₂). Các chỗ này đều có ghi chú trong giao diện.
