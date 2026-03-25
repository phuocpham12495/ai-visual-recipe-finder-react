# Nhật Ký Tiến Độ Và Gap Kiến Thức Học Tập
Dự án: AI Visual Recipe Finder

## 1. Thành Tựu Giải Thoát
Học viên đã trải nghiệm thực tế cảm giác "ghép Lego" trong phát triển Fullstack:
Từ Client UI (React) -> Gửi Form Data -> Multer bắt Data -> Gửi Google Server qua SDK AI -> Decode Payload (JSON & Base64) -> Chép File System -> SQLite Data persistence -> Trả lại Client (Fetch).

Đây là một vòng cung hoàn chỉnh tuyệt đối và bao quát toàn diện sự vận hành của một Data-driven Web Application lai AI.

## 2. Khoảng trống cần bồi lắp (Knowledge Gap)
- Giới hạn hiện tại: Form chỉ có phân quyền hời hợt, tức là CỨ AI VÀO được trang thì cũng rảnh tay Xóa/Sửa được món ăn.
- Lời giải: Học viên cần học cách thiết lập **Authentication** cơ bản bằng `jsonwebtoken` (JWT) ở Backend và lưu Token qua localStorage ở Frontend.

- Giới hạn hiện tại: Gọi API AI rất chậm và người dùng phải "nhìn vòng xoay Loading mòn mỏi".
- Lời giải: Hiểu biết về WebSockets (`socket.io`) hoặc Server-sent Events (SSE). Server khi nhận ảnh sẽ trả lời Client 200 OK ngay, sau đó chạy ngầm AI process. Bao giờ AI làm xong bắn tin nhắn Socket lên để Frontend lật UI (Luồng hướng sự kiện).

## 3. Kiến Nghị Chặng Sau
Hãy biến Recipe Finder này thành một bản MVP hoàn chỉnh hơn bằng cách bổ sung một **Social Login** (Đăng nhập bằng Google) sử dụng Supabase! Lúc đó từng User sẽ chỉ thấy Recipe của cá nhân mình.
