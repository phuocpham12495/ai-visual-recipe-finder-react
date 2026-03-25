# 03. Hướng Dẫn Cài Đặt và Khởi Động (DevOps Setup)

## Yêu Cầu Tiên Quyết
*   **Node.js**: Phiên bản 18.x trở lên (khuyến nghị dùng Node v20 LTS).
*   **NPM**: Phiên bản 9.x trở lên.
*   **Google Gemini API Key**: Yêu cầu để AI có thể phân tích hình ảnh nguyên liệu. Lấy key tại Google AI Studio.

## Các Biến Môi Trường (.env)
Dự án yêu cầu file `.env` được đặt bên trong thư mục `backend/`.

| Biến Môi Trường | Mô tả | Giá trị Mẫu |
| --------------- | ----- | ----------- |
| `GEMINI_API_KEY` | API Key kết nối với Google Gemini | `AIzaSyB...` |
| `PORT` | Cổng cho Backend chạy cục bộ | `3001` |

## Kiến trúc thư mục
*   `frontend/`: Ứng dụng React sinh bởi Vite
*   `backend/`: Máy chủ Express.js kết nối DB SQLite

## Bước Cài Đặt & Khởi Động

### Bước 1: Khởi động Backend
```bash
# 1. Di chuyển vào thư mục backend
cd backend

# 2. Cài đặt các gói phụ thuộc
npm install

# 3. Tạo file .env và điền GEMINI_API_KEY
echo "GEMINI_API_KEY=YOUR_KEY_HERE" > .env
# Chỉnh sửa file .env với key thật của bạn

# 4. Chạy server phát triển
npm start 
# Hoặc `node server.js`
```
*Lưu ý: Mặc định server chạy ở `http://localhost:3001` và sẽ tự động sinh file SQLite `recipes.db` cùng dữ liệu mẫu tại lần chạy đầu tiên.*

### Bước 2: Khởi động Frontend
Mở một cửa sổ Terminal mới:
```bash
# 1. Di chuyển vào thư mục frontend
cd frontend

# 2. Cài đặt các gói phụ thuộc
npm install 
# (Yêu cầu có react-router-dom, axios, lucide-react)

# 3. Khởi chạy Vite Server
npm run dev
```
*Frontend sẽ tự khởi chạy ở `http://localhost:5173`.*

## Khắc Phục Lỗi (Troubleshoot)
- **Lỗi hiển thị "Mạng không khả dụng" hoặc CORS**: Đảm bảo Backend đã được mở ở port 3001 (`localhost:3001`).
- **Lỗi 500 khi upload ảnh**: Chắc chắn bạn đã điền chính xác `GEMINI_API_KEY` trong file `backend/.env` và khởi động lại Server.
