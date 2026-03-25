# Định cấu hình DevOps & Cài đặt
Dự án: AI Visual Recipe Finder

## 1. Yêu cầu tiên quyết
- **Node.js:** Phiên bản `>= 18.x`
- **NPM:** Phiên bản `>= 9.x`

## 2. Bảng tham chiếu Biến Cấu hình (`.env`)
File `.env` phải được đặt trong thư mục `backend/` và tuyệt đối KHÔNG push lên Git.

| Tên biến | Kiểu dữ liệu | Mục đích |
|----------|-------------|----------|
| `PORT` | Number | Cổng chạy backend server (Mặc định: `3001`) |
| `GEMINI_API_KEY` | String | Khóa truy cập API của Google AI Studio (BẮT BUỘC) |

## 3. Hướng dẫn Cài đặt
Từ thư mục gốc của dự án, mở 2 cửa sổ dòng lệnh (Terminal).

**Bước 1: Chạy Backend**
```bash
cd backend
npm install
# Khởi tạo file .env và nhập cấu hình
node server.js
```
*(Server sẽ kết nối SQLite, tự động tạo CSDL `database.sqlite` và lắng nghe tại cổng `3001`)*

**Bước 2: Chạy Frontend**
```bash
cd frontend
npm install
npm run dev
```
*(Frontend Vite sẽ chạy và có thể truy cập qua trình duyệt ở cổng `5173`)*

## 4. Chú ý Dỡ bỏ Dữ Liệu
Thư mục lưu trữ hình ảnh gốc và sinh tự động nằm tại `backend/uploads/`.
Cơ sở dữ liệu cục bộ nằm tại `backend/database.sqlite`.
Gỡ bỏ ứng dụng hoàn toàn có thể đơn giản bằng việc xóa thư mục root dự án.
