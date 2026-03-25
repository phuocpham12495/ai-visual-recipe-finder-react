# Kiến trúc và Quyết định Thiết kế (ADR)
Dự án: AI Visual Recipe Finder

## 1. Trạng thái và Bối cảnh
- **Trạng thái:** Đã hoàn thành MVP (Minimum Viable Product).
- **Ngữ cảnh:** Ứng dụng cần xử lý ảnh tải lên, phân tích thành phần bằng AI, và tạo công thức nấu ăn tự động, đồng thời sinh ảnh minh họa.

## 2. Quyết định (Decision)
- **Frontend:** Sử dụng **React.js (Vite)** để có tốc độ build cực nhanh và HMR tĩnh.
- **Backend:** Sử dụng **Node.js + Express** để xử lý luồng API một cách bất đồng bộ mượt mà, phù hợp với kiến trúc I/O nặng (tải ảnh, lưu ảnh, gọi API AI).
- **Database:** Sử dụng **SQLite**. Trọng số nhẹ, không cần server cấu hình phức tạp, lý tưởng cho dự án cá nhân hoặc prototype.
- **AI Core:** Tích hợp **Google GenAI (Gemini 3.1 Pro Preview & Imagen 4.0 Fast)** để xử lý đa phương thức (hình ảnh, văn bản) trực tiếp nhằm giảm phụ thuộc vào các AI bên thứ ba.
- **Lưu trữ ảnh:** Thay vì lưu base64, sử dụng file system của backend (`/uploads/`) để giảm chi phí băng thông, tăng tốc độ load danh sách.

## 3. Nhật ký Xây dựng
- **Giai đoạn 1:** Khởi tạo backend, cấu hình multer để upload ảnh. Tích hợp Gemini-1.5-flash ban đầu.
- **Giai đoạn 2:** Xây dựng React Vite frontend, kết nối CORS, gọi API render nguyên liệu và công thức.
- **Giai đoạn 3:** Bổ sung giao diện Quản lý Công thức (CRUD). Nâng cấp AI model lên `gemini-3.1-pro-preview` và thêm tính năng sinh ảnh bằng `imagen-4.0-fast-generate-001` và lưu thẳng thành file tĩnh `.jpg` nội bộ. Bổ sung Front-end Pagination chức năng.

## 4. Đánh đổi (Consequences)
- **Điểm mạnh:** Tốc độ phát triển nhanh, dễ dàng deploy do không có phụ thuộc DB phức tạp.
- **Điểm yếu:** SQLite có thể gặp bottleneck (nghẽn cổ chai) khi ứng dụng được đưa lên quy mô quá lớn hoặc thực hiện Write Data đồng thời (Concurrent Writes). Sẽ cần đổi sang PostgreSQL trong tương lai.
