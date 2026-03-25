# 01. Bản Ghi Quyết Định Kiến Trúc (Architecture Decision Record - ADR)

## Bối cảnh và Tóm tắt
Dự án "AI Visual Recipe Finder" yêu cầu xây dựng một ứng dụng web kết nối AI nhận diện hình ảnh nguyên liệu, đồng thời giao tiếp với cơ sở dữ liệu để tìm kiếm công thức. Cần đảm bảo tách biệt rõ ràng giữa logic backend và giao diện điều khiển.

## Các quyết định kiến trúc chính

### 1. Kiến trúc Client-Server
- **Quyết định:** Tách biệt Frontend (ReactJS) và Backend (Node.js/Express).
- **Lý do:** Cho phép Frontend và Backend hoạt động, phát triển và scale độc lập. Dễ dàng đổi mới giao diện mà không ảnh hưởng đến logic xử lý ảnh và cơ sở dữ liệu. API được sinh ra có thể được dùng lại cho Mobile App sau này.

### 2. Quản lý trạng thái (State Management)
- **Quyết định:** Sử dụng React Hooks (`useState`, `useEffect`) quản lý state cục bộ.
- **Lý do:** Ứng dụng MVP không có logic luồng dữ liệu toàn cục phức tạp. Việc dùng Redux hay Context API là quá mức cần thiết (over-engineering).

### 3. Trình Quản Lý Gói & Công Cụ Build (Frontend)
- **Quyết định:** Sử dụng Vite.
- **Lý do:** Vite cho tốc độ khởi động server phát triển cực nhanh nhờ esbuild và HMR (Hot Module Replacement) hiệu quả, vượt trội so với Create React App (CRA).

### 4. Cơ sở dữ liệu
- **Quyết định:** Sử dụng SQLite (`sqlite3`).
- **Lý do:** Khởi tạo tức thì, không cần server cài đặt, file-based dễ dàng chia sẻ, hoàn hảo cho giai đoạn MVP và test. 
- **Đánh đổi:** Không phù hợp cho lượng truy cập đồng thời lớn. Cần migrate lên PostgreSQL/MySQL khi scale.

### 5. Dịch vụ AI (AI AI)
- **Quyết định:** Sử dụng `@google/genai` (Gemini 2.5 Flash).
- **Lý do:** API mạnh mẽ trong việc phân tích hình ảnh và trả về JSON/Text struct. Dễ dàng tích hợp qua Node.js SDK. Tốc độ xử lý của model `flash` đáp ứng yêu cầu UI mượt mà.
