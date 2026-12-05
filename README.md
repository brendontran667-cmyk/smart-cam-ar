# Smart Cam AR

Trang web một file (`index.html`) dùng camera của thiết bị để theo dõi khuôn mặt bằng Google MediaPipe Face Landmarker (478 điểm mốc, tối đa 2 khuôn mặt). Mọi xử lý chạy trong trình duyệt, hình ảnh không gửi đi đâu.

## Tính năng
- Hiệu ứng AR: Lưới 3D, Đường nét (mắt, môi, mày, mống mắt), Kính râm, Tai mèo, Mặt nạ neon, Không hiệu ứng
- Chỉ số thời gian thực: cười, há mồm, nháy mắt trái/phải, nhướn mày, góc quay/gật/nghiêng đầu, FPS
- Đổi camera trước/sau, bật/tắt điểm mốc, chụp ảnh (lưu PNG kèm hiệu ứng)

## Cách chạy
Trình duyệt chỉ cho dùng camera trên `https://` hoặc `localhost`.

- Trên máy tính: trong thư mục này chạy `python3 -m http.server 8000` rồi mở http://localhost:8000
- Trên điện thoại: đưa file lên host có HTTPS, ví dụ GitHub Pages, Netlify Drop (kéo thả thư mục vào app.netlify.com/drop) hoặc Vercel.

Cần mạng ở lần mở đầu để tải thư viện (cdn.jsdelivr.net) và mô hình ~4 MB (storage.googleapis.com).
