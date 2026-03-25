# Chi tiết Đặc tả Các API (OpenAPI Specs)
Dự án: AI Visual Recipe Finder

## Endpoint List

### 1. Phân tích nguyên liệu (AI)
**`POST /api/upload-image`**
- **Nhiệm vụ:** Nhận một hình ảnh, dùng Gemini nhận diện nguyên liệu, query CSDL xem có món ăn phù hợp không, nếu không thì tự sinh công thức.
- **Payload:** `multipart/form-data` chứa `image` (tệp hình ảnh).
- **Response `200`:**
  ```json
  {
     "ingredients": ["apple", "milk", "sugar"],
     "recipes": [
        {
          "name": "Apple Smoothie",
          "description": "Sweet drink",
          "instructions": "Blend all...",
          "image_url": "/uploads/recipe_1.jpg",
          "match_count": 3
        }
     ]
  }
  ```

### 2. Sinh ảnh bằng AI (Manual)
**`POST /api/generate-image`**
- **Nhiệm vụ:** Sinh ảnh cho công thức nấu ăn cụ thể dựa vào tên món.
- **Payload:** `application/json`
  ```json
  { "prompt": "Phở Bò" }
  ```
- **Response `200`:**
  ```json
  { "imageUrl": "http://localhost:3001/uploads/manual_123.jpg" }
  ```

### 3. Các API Quản lý (CRUD)
- **`GET /api/recipes`**: Lấy danh sách toàn bộ công thức mới nhất. (Response Array objects).
- **`POST /api/recipes`**: Thêm mới một công thức (Yêu cầu `name`, `description`, `instructions`, `image_url`).
- **`PUT /api/recipes/:id`**: Cập nhật công thức theo ID.
- **`DELETE /api/recipes/:id`**: Xóa công thức. Tự động kiểm tra file local tại `/uploads/` và unlink file ảnh nếu có. Trả về `{ "success": true }`.

### 4. Mã lỗi phổ biến
- **`400 Bad Request`**: Dữ liệu gửi lên không đúng định dạng.
- **`500 Internal Server Error`**: Lỗi khi Gemini quá tải hoặc Server dính ngoại lệ trong xử lý File. Mọi tiến trình WriteFile được bọc trong trycatch chặn sập Server.
