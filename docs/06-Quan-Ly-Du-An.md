# Kế hoạch Hoạt động & Quản lý Dự án
Dự án: AI Visual Recipe Finder

Dưới đây là tóm tắt lịch trình dựa theo độ ưu tiên (P) và sự kiện Sprint Agile.

## Giai đoạn 1: Prototype (P0)
- Thiết lập Backend cơ sở (Express + CORS).
- Kết nối SQLite, gieo mầm dữ liệu (Seed Data) tối thiểu.
- Tích hợp Google Gemini Text AI cơ bản chạy qua multer form upload.

## Giai đoạn 2: User Interface & MVP (P1)
- Xây dựng layout React bằng `lucide-react`.
- Trạng thái loading, Error UI Message.
- Thực hiện Flow Nhận diện: Chụp màn hình -> Upload -> Trả kết quả công thức nấu ăn.

## Giai đoạn 3: Tính năng nâng cao AI và CRUD (P2)
- Thay model Text sang bản `3.1-pro-preview`.
- Tích hợp model Image `imagen-4.0-fast` làm ảnh Cover độc quyền.
- API Quản lý CRUD ở cả trang Quản lý Admin.
- Tích hợp Local Storage cho ảnh, ngăn chặn spam tài nguyên.

## Giai đoạn 4: Tối ưu UI/UX & Refactor (P3)
- Phân trang Recipes (Pagination) bằng thuật toán Frontend.
- Nút Sinh hình ảnh AI thủ công (✨ Generate AI Image) cho các Recipe cũ.
- Deep Cleanup Hook trên database (khi ấn Delete Recipe, server xóa bay rác ảnh Local để dọn dẹp dung lượng).

*Chi tiết máy móc hơn nằm trong file JSON.*
