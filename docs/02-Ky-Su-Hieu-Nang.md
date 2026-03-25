# 02. Đánh Giá Hiệu Năng Ứng Dụng (Performance Metrics)

Dưới đây là các chỉ số đánh giá hiệu năng mục tiêu cho dự án "AI Visual Recipe Finder".

## 1. Thời gian Build
| Chỉ số | Mục tiêu | Ghi chú |
| ------ | -------- | ------- |
| **Vite Cold Start** | < 1 giây | Thời gian khởi động dev server lần đầu từ thư mục `frontend` |
| **Vite HMR** | < 100ms | Cập nhật component thay đổi trên màn hình |
| **Production Build** | < 15 giây | Thời gian chạy lệnh `npm run build` |

## 2. Kích thước Bundle (Frontend)
| Chỉ số | Mục tiêu (Gzipped) |
| ------ | ------------------ |
| **Vendor (React, Router, Axios)** | < 150 KB |
| **Application CSS** | < 10 KB |
| **Application Logic** | < 50 KB |

## 3. Mục Tiêu Google Lighthouse (Desktop)
| Hạng mục | Điểm mục tiêu | Kế hoạch Tối ưu hoá |
| -------- | ------------ | ------------------ |
| **Performance** | >= 90 | Tránh sử dụng quá nhiều thư viện UI nặng, nén ảnh tải lên bằng WebP hoặc nén tại Client. Lười tải (Lazy load) trang chi tiết bằng React.lazy. |
| **Accessibility** | >= 95 | Thêm `alt` đầy đủ cho mọi ảnh (đặc biệt là ảnh công thức & preview). Đảm bảo contrast chữ và nền. |
| **Best Practices** | 100 | Tránh các thẻ lỗi thời, dùng kết nối HTTPS ổn định (khi deploy). |
| **SEO** | 100 | Sử dụng thẻ `<title>` rõ ràng trong file HTML. |

## 4. Dấu Chân Bộ Nhớ (Memory Footprint) Runtime
- **Frontend:** Giới hạn tải ảnh kích cỡ gốc, hiển thị preview với Object URL (`URL.createObjectURL`) và huỷ chúng rác khi component unmount để tránh rò rỉ bộ nhớ.
- **Backend:** Thư viện `multer` được cấu hình lưu vào thư mục temp `uploads/` và file luôn bị xoá (`fs.unlinkSync()`) ngay sau khi Gemini API xử lý xong để tránh full ổ cứng và rò rỉ RAM/Disk.
