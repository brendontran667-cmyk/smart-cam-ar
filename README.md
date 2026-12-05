# Smart Cam AR

Trang web một file (`index.html`) dùng camera của thiết bị để theo dõi khuôn mặt bằng Google MediaPipe Face Landmarker (478 điểm mốc, tối đa 2 khuôn mặt). Mọi xử lý chạy trong trình duyệt, hình ảnh không gửi đi đâu.

## Tính năng
- Hiệu ứng AR: Lưới 3D, Đường nét (mắt, môi, mày, mống mắt), Kính râm, Tai mèo, Mặt nạ neon, Không hiệu ứng
- Chỉ số thời gian thực: cười, há mồm, nháy mắt trái/phải, nhướn mày, góc quay/gật/nghiêng đầu, FPS
- Đổi camera trước/sau, bật/tắt điểm mốc, chụp ảnh (lưu PNG kèm hiệu ứng)
- Theo dõi 2 bàn tay (21 điểm mỗi tay) bằng MediaPipe Gesture Recognizer: phân biệt tay trái/phải, nhận cử chỉ Like, Dislike, Chữ V, Xoè tay, Nắm tay, Chỉ lên, I love you. Giữ chữ V khoảng 1 giây để tự chụp ảnh. Nút "Theo dõi tay" để bật/tắt.
- Nút nổi "Menu" điều khiển bằng cử chỉ: chụm ngón cái và ngón trỏ gần nút để kéo nó đi từ xa, thả tay ra để đặt; chỉ một ngón trỏ vào nút khoảng 0,8 giây để mở danh sách tính năng A. Nói chuyện với trợ lí AI, B. Kết nối màn hình, C. Nghe nhạc. A và C hiện chỉ là nút tượng trưng, chưa thực thi. Chuột/cảm ứng cũng kéo và bấm được.
- Kết nối màn hình (nút B): mở rộng sang màn hình thứ 2 như PC gắn 2 màn hình.
  1. Màn hình 1 chọn B: hiện mã QR và link mời.
  2. Màn hình 2 mở link, bấm "Bật camera và kết nối".
  3. Màn hình 1 xác nhận Chấp nhận / Từ chối (chỉ ngón trỏ giữ 0,8 giây, hoặc bấm).
  4. Sau khi nối: chiều ngang khung hình của mỗi camera trải trên cả 2 màn hình (nửa trái là màn hình 1, nửa phải là màn hình 2), nên con trỏ tay đi được sang màn hình kia. "Cửa sổ chung" kéo được qua lại bằng cử chỉ chụm tay. Mỗi bên có ô nhỏ hiển thị màn hình bên kia. Ngắt kết nối bằng cách chỉ ngón trỏ vào nút "Ngắt kết nối".
  Hai trình duyệt nối trực tiếp với nhau qua WebRTC (thư viện PeerJS). Máy chủ miễn phí của PeerJS chỉ giúp hai bên tìm thấy nhau; nếu mạng chặn kết nối trực tiếp thì hình được chuyển tiếp qua máy chủ TURN của PeerJS.
- Nhận diện giọng nói tiếng Việt (nút micro): hiện phụ đề trực tiếp và nhận lệnh giọng nói như "chụp ảnh", "kính râm", "tai mèo", "lưới", "đường nét", "mặt nạ", "tắt hiệu ứng", "đổi camera", "hiện điểm"/"ẩn điểm", "xoá phụ đề". Nút "?" hiện danh sách lệnh.
  Dùng Web Speech API của trình duyệt: chạy trên Chrome (máy tính, Android) và Safari (iPhone, Mac); Firefox chưa hỗ trợ. Âm thanh được trình duyệt gửi tới dịch vụ nhận dạng của nó (Google hoặc Apple), nên cần có mạng.

## Cách chạy
Trình duyệt chỉ cho dùng camera trên `https://` hoặc `localhost`.

- Trên máy tính: trong thư mục này chạy `python3 -m http.server 8000` rồi mở http://localhost:8000
- Trên điện thoại: đưa file lên host có HTTPS, ví dụ GitHub Pages, Netlify Drop (kéo thả thư mục vào app.netlify.com/drop) hoặc Vercel.

Cần mạng ở lần mở đầu để tải thư viện (cdn.jsdelivr.net) và mô hình khoảng 12 MB (khuôn mặt 4 MB, bàn tay 8 MB) (storage.googleapis.com).
