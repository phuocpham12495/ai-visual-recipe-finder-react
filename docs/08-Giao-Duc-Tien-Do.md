# 08. Tiến Trình Học Tập (Educational Progress)

Tài liệu này tổng hợp lại file `learning-progress.json` thành dạng dễ đọc cho con người.

## 1. Mức Độ Hoàn Thành
- **Tiến độ dự án:** `100%` (Đã hoàn thiện Core Features: Upload ảnh, Phân tích ảnh với Gemini, Mapping vào SQLite, Hiển thị ra React UI).

## 2. Các Khái Niệm Đã Minh Hoạ (Concepts Illustrated)
- **Tư duy Kiến trúc Web Hiện Đại:** Chia rẽ Frontend (Vite/React) và Backend (Node/Express).
- **Tích hợp AI (Generative AI):** Ứng dụng mô hình nền tảng (`@google/genai`) thay vì tự train model nhận diện bằng YOLO/ResNet. Hiểu cách Prompting để ép AI trả ra String có cấu trúc (comma separated text) thay vì text lan man.
- **SQL Nâng Cao:** Sử dụng `JOIN` nhiều bảng (tables) và `GROUP BY` để đếm số lượng bản ghi nguyên liệu trùng khớp.
- **Micro-interactions:** Kéo thả ảnh (Drag & Drop), Upload File Multipart Form Data qua AJAX (`axios`).

## 3. Khoảng Trống Kiến Thức (Knowledge Gaps)
- **State Management nâng cao:** Do app MVP chỉ có 2 trang nên chỉ dùng `[useState, useEffect]`. Sau này app phình to cần học Redux/Zustand.
- **Testing Thực Tế:** Ứng dụng chưa có TDD (Test Driven Development). Mới chỉ xây dựng QA Plan chứ chưa viết Script Jest.

## 4. Bài Tập Gợi Ý Tiếp Theo (Next Steps)
1.  **Phân Quyền:** Triển khai Đăng Nhập / Đăng Ký (JWT hoặc Supabase).
2.  **Đóng Tranh Gói:** Viết `Dockerfile` và `docker-compose.yml` để nhúng toàn bộ React, Node, SQLite vào 1 thao tác khởi tạo `docker-compose up`.
3.  **Thay thế SQLite bằng PostgreSQL:** Nhằm đáp ứng nhiều CCU hơn.
