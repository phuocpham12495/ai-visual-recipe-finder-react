# 04. Tài Liệu Kế Hoạch Kiểm Thử (QA Test Plan)

## 1. Mẫu Unit Test (Sử dụng Jest/React Testing Library)
### Khối Component `ImageUploadComponent.jsx`
- **Mục tiêu**: Đảm bảo việc chọn file và điều kiện validate file hoạt động chính xác.
```javascript
// Ví dụ mã giả cho unit test
test('Chặn ảnh có kích thước lớn hơn 5MB', () => {
   const file = new File(['(binary)'], 'huge.jpg', { type: 'image/jpeg' });
   Object.defineProperty(file, 'size', { value: 6 * 1024 * 1024 }); 
   // Expect alert() được gọi và hàm validate từ chối.
});
test('Chặn file không phải là dạng image hợp lệ', () => {
   const file = new File(['text content'], 'doc.pdf', { type: 'application/pdf' });
   // Expect thông báo lỗi được ném ra.
});
```

### Khối Logic Backend `/api/upload-image`
- **Mục tiêu**: Đảm bảo không ném ngoại lệ khi có lỗi Google API mà xử lý thành status HTTP 500.

## 2. Kịch bản Integration Test
- **Luồng 1**: Gửi Upload request `/api/upload-image` với 1 ảnh gà và súp lơ
  - *Mục tiêu*: Chắc chắn hệ thống ghi nhận đúng file bằng Multer, chuyển hoá ra Base64 chính xác, gọi API tới Gemini. Gemini trả ra `chicken breast, broccoli`, sau đó thực thi truy vấn SQLite lấy được Recipe `R2` (Chicken Broccoli Stir-fry), cuối cùng file ảnh gốc bị dọn dẹp khỏi ổ cứng.

## 3. Luồng E2E Test (User Stories) Cùng Cypress hoặc Playwright
- **User Story 1: Upload Ảnh**
  - Mở trang chủ -> Bấm 'Upload Image' -> Tải ảnh cà chua lên.
  - Phải thấy vòng quay xoay (Loading spinner).
- **User Story 2: Hiển thị nguyên liệu**
  - Sau tải ảnh (Mock API thành công), danh sách [Tomato, Onion, Garlic] xuất hiện trên màn hình.
- **User Story 3: Hiển thị công thức**
  - Danh sách xuất hiện các thẻ Card Recipe trong đó có chứa "Tomato Soup".
- **User Story 4: Xem trang chi tiết**
  - Click vào thẻ "Tomato Soup".
  - Chuyển hướng thành công sang url `/recipes/R3`. Thấy hinh ảnh cà chua, số lượng nguyên liệu (3 quả, 2 nhánh tỏi...) và các bước chuẩn bị món ăn.

## 4. Cấu hình quy trình CI / CD (Pipeline Configuration)
- **Tích hợp Github Actions**: 
  - Khởi tạo file `.github/workflows/ci.yml`.
  - Có 2 actions: Một action để check `npm test` với backend, một cho frontend (chạy ESLint và chạy Jest Test).
  - Yêu cầu vượt qua hết các Integration Tests mới được phép Merge Pull Request.
