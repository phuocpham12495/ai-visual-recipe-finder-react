# Kế hoạch Kiểm Thử chất lượng (QA)
Dự án: AI Visual Recipe Finder

## 1. Mục tiêu
Đảm bảo tính năng CRUD, tích hợp AI và khả năng chịu lỗi của server (File System I/O) chạy mượt mà mà không có Fatal Crash.

## 2. Các Kịch Bản Kiểm Thử E2E (Mức độ Người Dùng)

### Kịch bản 1: Sinh công thức bằng AI từ Ảnh (Vui vẻ)
- **Bước 1:** Chuẩn bị một bức ảnh chứa trứng, mì tôm, và hành lá.
- **Bước 2:** Truy cập Trang Chủ, bấm "Upload Image" và chọn bức ảnh.
- **Hi vọng:** Hệ thống hiện thông báo loading "AI is analyzing...". Sau 10-15s, một công thức liên quan đến "Mì tôm trứng" hiện ra kèm theo bức ảnh AI xịn xò vẽ lại đĩa mì.
- **Thực tế:** Đạt yêu cầu.

### Kịch bản 2: Vượt qua giới hạn file không phải ảnh (Nạn nhân)
- **Bước 1:** Chuẩn bị file `.pdf` hoặc `.exe`.
- **Bước 2:** Cố tình đưa vào luồng `POST /api/upload-image`.
- **Hi vọng:** Server trả về 400 Bad Request, "Invalid image format". Server không bị Crash.
- **Thực tế:** Đạt yêu cầu (Multer được cấu hình filter ở Frontend hiện thông báo lỗi `ErrorMessage`).

### Kịch bản 3: Sinh hình ảnh phụ (Manual Generation)
- **Bước 1:** Tab sang "Manage Recipes". Bấm "Create New Recipe".
- **Bước 2:** Gõ tên "Phở Gà" rồi bấm biểu tượng "✨ Generate AI Image".
- **Hi vọng:** Trường Image URL sẽ load Loading, sau 5s nháy lên đường link Local File và hiện Preview Món Phở Gà.
- **Thực tế:** Đạt yêu cầu.

### Kịch bản 4: Xóa công thức dọn rác (Delete cascading)
- **Bước 1:** Lấy Recipe "Phở Gà" vừa tạo, bấm nút Thùng rác (Delete).
- **Bước 2:** Check thư mục `backend/uploads/` xem file `*.jpg` của phở gà có còn lưu giữ không.
- **Hi vọng:** File vật lý `.jpg` bay màu cùng bản ghi SQL.
- **Thực tế:** Đạt yêu cầu. FS module đã dò theo chuỗi tĩnh và unlink thành công.
