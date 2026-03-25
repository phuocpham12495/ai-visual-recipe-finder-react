# 06. Quản Lý Dự Án (Project Management Plan)

Tài liệu này tổng hợp lại file `project-plan.json` thành dạng dễ đọc cho con người.

## 1. Phân Tích Tính Năng Theo Mức Ưu Tiên
- **Ưu tiên P0 (Cốt lõi - Không thể thiếu):** Hệ thống API nhận diện AI, chức năng tải ảnh (Image Upload) và quản lý cơ sở dữ liệu lưu công thức (SQLite). 
- **Ưu tiên P1 (UI Quan Trọng):** Cấu trúc React Component (`IdentifiedIngredients`, `RecipeSuggestions`, `RecipeCard`), và React Router. Hệ thống matching AI logic ra recipes.
- **Ưu tiên P2 (Trải nghiệm - Nâng Cấp):** Responsive design trên điện thoại, document files bằng tiếng Việt, Loading Indicator.

## 2. Phân Rã Nhiệm Vụ (Sprints)
- **Sprint 1 (Hoàn thành):** Tạo nền móng kiến trúc Backend Express và Frontend Vite. Seed dữ liệu mẫu vào `.db`. 
- **Sprint 2 (Hoàn thành):** Phát triển logic AI. Viết logic nhận diện Gemini và map nguyên liệu với danh sách công thức. Tách riêng các model SQLite.
- **Sprint 3 (Hoàn thành):** Lắp ghép UI Frontend vào các endpoint Backend. Cấu trúc Component rõ ràng (Loading, Error riêng biệt) hiển thị UI mượt mà, viết đầy đủ Markdown document.

## 3. Quản Lý Rủi Ro
| Rủi ro (R) | Độ nguy hiểm | Giải pháp giảm thiểu |
| ---------- | ----------- | -------------------- |
| Thiếu cấu hình `GEMINI_API_KEY` | Cao | Hệ thống đã bắt `try-catch`, in Log Warning và trả `500` có báo lỗi rõ ràng nếu API Key bị bỏ quên, thay vì crash cục bộ Node.js (Uncaught Exception). |
| Tràn RAM khi Upload file ảnh quá lớn | Cao | Multer lưu tạm file ra ổ địa (thư mục `/uploads`), hạn chế RAM buffer cấp phát quá mức. Xoá file lập tức sau khi gửi đi Google API thành công/thất bại để tránh đầy đĩa tĩnh. Giới hạn trên FE là 5MB chặn ngay từ client. |
| SQL Injection | Trung bình | Sử dụng prepared statements (ký tự `?`) của thư viện báo `sqlite3` giúp sanitize câu lệnh. Hàm `.run` và `.get` đều bảo mật. |
