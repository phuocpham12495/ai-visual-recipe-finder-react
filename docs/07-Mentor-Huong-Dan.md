# Hướng dẫn Kỹ thuật từ Senior
Dự án: AI Visual Recipe Finder

## 1. Điểm Khởi Đầu (Entry Point)
Ứng dụng chia làm 2 mảnh ghép độc lập.
- Backend: `server.js` lắng nghe cấu hình express và import API logic trực tiếp tại `routes.js`.
- Frontend: `src/main.jsx` render App shell và CSS toàn cục trong khi `App.jsx` lo việc routing (Header, chuyển tab bằng hook đơn giản).

## 2. Quản Lý State & Data Caching
Ứng dụng không sử dụng Redux hay Zustand vì quy mô state chia sẻ không cao. Thay vào đó, state được lưu cục bộ trên giao diện `RecipesPage` (danh sách công thức, mode mở Form).
- Tính năng **Pagination (Phân trang Frontend)** là một điểm thú vị: Data chỉ được `fetch()` đúng 1 lần với Array khổng lồ. Việc hiển thị sẽ dùng `Array.slice()` để mổ array ra và chỉ render những mảng cần thiết, tiết kiệm số lần gọi API một cách chóng mặt so với Pagination qua SQL `LIMIT/OFFSET`.

## 3. Các Luồng Bất Đồng Bộ Điển Hình (Async/Await)
Vấn đề lớn nhất của thao tác AI đó chính là **Race Condition** và **Timeout**. Bằng cách bọc Call của `GoogleGenAI` trong Try-Catch và để `await`, luồng Express đứng chờ 1 lúc đến khi HTTP Response từ Google gửi lại và decode Base64 File System một cách đồng bộ (`fs.writeFileSync`).

## 4. Bảo mật và Thói quen xấu cần tránh
Việc ném thẳng Base64 vào chuỗi JSON để Database (kể cả NoSQL hay SQL) hấp thụ là hành động tự sát về băng thông. Luôn parse ra File Vật Lý và lưu URL vào DB, như cách mà chúng ta đã tái cấu trúc ở giai đoạn P3! Dữ liệu DB sẽ tinh khiết nhẹ nhàng.
