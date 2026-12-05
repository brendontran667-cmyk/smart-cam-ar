# Smart Cam AR · 3DARCHTECH

Giao diện theo nhận diện thương hiệu 3DARCHTECH (logo trong `assets/`, dải màu cam #E3B173 → #DC6330, chữ kem #F7E7CE). Màn hình mở đầu hiển thị logo công ty.

Trang web một file (`index.html`) dùng camera của thiết bị để theo dõi khuôn mặt bằng Google MediaPipe Face Landmarker (478 điểm mốc, tối đa 2 khuôn mặt). Mọi xử lý chạy trong trình duyệt, hình ảnh không gửi đi đâu.

## Tính năng
- Nhận biết nét mặt, 30 trạng thái cảm xúc (Bình thản, Mỉm cười, Vui vẻ, Hạnh phúc, Phấn khích, Thích thú, Hài lòng, Tự tin, Ngạc nhiên, Sốc, Sợ hãi, Lo lắng, Căng thẳng, Buồn, Thất vọng, Chán nản, Tức giận, Khó chịu, Ghê tởm, Khinh thường, Bối rối, Tập trung, Suy nghĩ, Nghi ngờ, Buồn ngủ, Mệt mỏi, Ngại ngùng, Tinh nghịch, Chu môi, Phụng phịu). Ước lượng theo luật từ 52 chỉ số nét mặt của MediaPipe và tư thế đầu, làm mượt theo thời gian; không phải mô hình học sâu chuyên về cảm xúc. Nói "cảm xúc của tôi" để nghe đọc to.
- Phóng to / thu nhỏ panel: chụm cả hai tay trên panel rồi kéo hai tay ra xa hoặc lại gần; hoặc nói "phóng to", "thu nhỏ". Tỉ lệ được nhớ.
- Lệnh giọng nói chung: "đăng xuất", "đăng nhập", "đóng" (khi đang nghe nhạc). Khi đăng nhập, trang nói "Xin chào + biệt danh".
- Tài khoản bằng khuôn mặt (face-api, chạy trong trình duyệt):
  - Lần đầu: 1) đăng kí họ và tên, biệt danh, ngày sinh, số điện thoại, giới tính, quốc gia (nhập chữ hoặc nói, có chế độ hỏi lần lượt bằng giọng nói); 2) quét khuôn mặt (5 mẫu); 3) xác nhận khuôn mặt; 4) đồng ý chia sẻ thông tin cho nhà phát triển; 5) dùng website.
  - Lần sau: quét khuôn mặt để đăng nhập ngay (ngưỡng khớp 0,5).
  - "Tài khoản của tôi" (chip tên ở góc trên hoặc trong Menu): xem thông tin, đăng xuất, xoá tài khoản.
  - Tài khoản lưu trong trình duyệt (localStorage) để đăng nhập, và được gửi lên Firebase Firestore (project smartcamar-9397e, collection `accounts`) qua REST sau khi người dùng đồng ý. Quy tắc trong `firestore.rules` chỉ cho website tạo mới và đánh dấu xoá (bằng deleteKey), không cho đọc; nhà phát triển xem trong Firebase Console. Xoá tài khoản sẽ ghi đè tài liệu trên máy chủ, chỉ còn dấu đã xoá. Nhận diện bằng ảnh tĩnh có thể bị đánh lừa bằng ảnh chụp, chưa có kiểm tra người thật.
- Bộ lọc AR được thu gọn: mặc định không hiệu ứng; mở bằng nút lấp lánh ở thanh dưới hoặc mục "E. Bộ lọc AR" trong Menu, hoặc nói "bộ lọc".
- Hiệu ứng AR: Lưới 3D, Đường nét (mắt, môi, mày, mống mắt), Kính râm, Tai mèo, Mặt nạ neon, Không hiệu ứng
- Chỉ số thời gian thực: cười, há mồm, nháy mắt trái/phải, nhướn mày, góc quay/gật/nghiêng đầu, FPS
- Đổi camera trước/sau, bật/tắt điểm mốc, chụp ảnh (lưu PNG kèm hiệu ứng)
- Theo dõi 2 bàn tay (21 điểm mỗi tay) bằng MediaPipe Gesture Recognizer: phân biệt tay trái/phải, nhận cử chỉ Like, Dislike, Chữ V, Xoè tay, Nắm tay, Chỉ lên, I love you. Giữ chữ V khoảng 1 giây để tự chụp ảnh. Nút "Theo dõi tay" để bật/tắt.
- Nút nổi "Menu" điều khiển bằng cử chỉ: chụm ngón cái và ngón trỏ gần nút để kéo nó đi từ xa, thả tay ra để đặt; chỉ một ngón trỏ vào nút khoảng 0,8 giây để mở danh sách tính năng A. Nói chuyện với trợ lí AI, B. Kết nối màn hình, C. Nghe nhạc, D. Tạo bảng trắng. A và C hiện chỉ là nút tượng trưng, chưa thực thi. Chuột/cảm ứng cũng kéo và bấm được.
- D. Tạo bảng trắng (khi không kết nối màn hình) và bảng ở màn hình 2: không vẽ tay; thêm Ghi chú, Lịch làm việc (tự sắp theo giờ), Việc cần làm (đánh dấu xong). Điều khiển và nhập chữ bằng giọng nói qua nút "Nói lệnh": "thêm ghi chú …", "thêm lịch … lúc 9 giờ 30 ngày mai", "thêm việc …", "hoàn thành việc 1", "chọn ghi chú 2" rồi "viết …", "xoá ghi chú 2", "xoá hết", "đưa thanh công cụ xuống dưới", "đóng bảng". Nút "Lệnh?" hiện danh sách lệnh.
- Kéo thả bố cục: thanh công cụ bảng (dấu ⠿), các panel, ô chỉ số, chip tài khoản, ô camera nhỏ, thanh kết nối đều kéo được bằng chụm tay hoặc chuột/cảm ứng; vị trí được nhớ cho lần sau.
- C. Nghe nhạc: panel YouTube nổi (kéo được). Tìm bằng chữ hoặc micro; chụm tay trên danh sách để lướt, chỉ ngón trỏ giữ 0,8 giây để phát. Nút/lệnh giọng nói: "tìm …", "mở bài …", "phát bài 3", "tạm dừng", "tiếp tục", "bài tiếp", "bài trước", "to lên", "nhỏ xuống", "lướt xuống", "đóng nhạc". Tìm kiếm dùng YouTube Data API v3 với API key của project Firebase (cần bật API này trong Google Cloud), hoặc dán key khác trong panel.
- Kết nối màn hình (nút B): mở rộng sang màn hình thứ 2 như PC gắn 2 màn hình. Chỉ cần 1 trong 2 máy có camera.
  1. Màn hình 1 chọn B (hoặc nút "Kết nối màn hình 2" trên bảng nếu máy không dùng camera): hiện mã QR và link mời.
  2. Màn hình 2 mở link, bấm "Kết nối làm màn hình 2". Máy này không bị xin quyền camera.
  3. Màn hình 1 xác nhận Chấp nhận / Từ chối (chỉ ngón trỏ giữ 0,8 giây, hoặc bấm).
  4. Máy có camera hiện camera AR; máy kia hiện bảng thông minh (vẽ tay 4 màu, tẩy, thêm ghi chú và panel, kéo thả, hoàn tác, xoá hết). Nếu màn hình 1 không dùng camera, màn hình 2 được nhắc bật camera của nó.
  5. Chiều ngang khung camera trải trên cả 2 màn hình (nửa trái là màn hình 1, nửa phải là màn hình 2). Trên bảng: chụm ngón cái và ngón trỏ để vẽ hoặc kéo ghi chú, chỉ ngón trỏ giữ 0,8 giây để bấm nút.
  5b. Nút "Vẽ toàn khung" (trên bảng hoặc trên máy camera): cả vùng vẽ trên camera (khung viền cam, cùng tỉ lệ với màn hình bảng, khoảng 80% khung hình) được ánh xạ vào toàn bộ bảng, nên viết dễ hơn dù hai màn hình khác kích cỡ. Xoè bàn tay khoảng 1 giây hoặc bấm "Thoát vẽ" để quay lại. Con trỏ được làm mượt bằng bộ lọc One Euro, và cử chỉ chụm có độ trễ để nét vẽ không bị đứt.
  6. Nếu cả 2 máy có camera: nút "Chuyển camera" / "Dùng camera này" chuyển vai trò camera sang máy kia, máy còn lại thành bảng.
  7. Mỗi bên có ô nhỏ hiển thị màn hình bên kia. Nút "Ngắt" để ngắt kết nối.
  Có thể mở trang không cần camera bằng nút "Dùng không cần camera (bảng thông minh)" ở màn hình đầu.
  Hai trình duyệt nối trực tiếp với nhau qua WebRTC (thư viện PeerJS). Máy chủ miễn phí của PeerJS chỉ giúp hai bên tìm thấy nhau; nếu mạng chặn kết nối trực tiếp thì hình được chuyển tiếp qua máy chủ TURN của PeerJS.
- Nhận diện giọng nói tiếng Việt (nút micro): hiện phụ đề trực tiếp và nhận lệnh giọng nói như "chụp ảnh", "kính râm", "tai mèo", "lưới", "đường nét", "mặt nạ", "tắt hiệu ứng", "đổi camera", "hiện điểm"/"ẩn điểm", "xoá phụ đề". Nút "?" hiện danh sách lệnh.
  Dùng Web Speech API của trình duyệt: chạy trên Chrome (máy tính, Android) và Safari (iPhone, Mac); Firefox chưa hỗ trợ. Âm thanh được trình duyệt gửi tới dịch vụ nhận dạng của nó (Google hoặc Apple), nên cần có mạng.

### Bản cập nhật 5/12/2026 (giao diện Glass)
- **Micro chung luôn nghe**: tự bật sau khi đăng nhập; mọi lệnh (kể cả "tìm bài …", "phát bài 2", "bài tiếp", "thu gọn") dùng được ở bất cứ đâu. Nói "tắt micro" hoặc bấm nút micro để tắt; lựa chọn được ghi nhớ.
- **Cử chỉ mới**: chụm nhanh rồi nhả = bấm; chụm giữ hoặc kéo = di chuyển; chỉ ngón trỏ giữ 0,65 giây = bấm; con trỏ hút về nút gần nhất; có hiệu ứng gợn sóng khi bấm.
- **Bố cục tự do**: mọi nút trên thanh dưới, thanh công cụ bảng và mọi panel đều kéo được (tay hoặc chuột) và phóng to/thu nhỏ (hai tay chụm, Ctrl + lăn chuột, hoặc nói "phóng to"). Menu "Bố cục mặc định" hoặc lệnh "bố cục mặc định" để đặt lại.
- **Giao diện Liquid Glass** kiểu Apple; nhận diện khuôn mặt chạy cách khung khi đang dùng tay và chữ trên màn hình cập nhật 10 lần/giây để mượt hơn.
- **Giọng AI**: dùng Google Cloud Text-to-Speech (giọng Chirp 3 HD / Neural2 tiếng Việt) nếu project đã bật API này; nếu không, tự chọn giọng tiếng Việt tự nhiên nhất có trên máy. Lời chào thay đổi theo buổi.
- **100 trạng thái cảm xúc**: 7 cảm xúc gốc lấy từ mô hình đã huấn luyện (face-api faceExpressionNet), kết hợp 52 chỉ số nét mặt và chuyển động đầu → 21 mức độ, 21 cảm xúc pha trộn, 58 trạng thái chi tiết.
- **Trình nghe nhạc mới**: lưới kết quả đánh số, thanh tiến trình, tự chuyển bài khi hết, chế độ thu gọn.

### Thú cưng 3D (menu F)
- Nặn bằng Three.js: khối đất sét 3D, chụm vào chỗ trống để xoay khối, chụm hai tay vào chỗ trống để to/nhỏ; chuột kéo chỗ trống để xoay, lăn chuột để to/nhỏ. Thú cưng 2D đã nặn trước đây cần nặn lại.
- Nhận một khối đất sét, nặn bằng một hoặc hai tay qua 3 bước: đầu → thân (thêm đôi cánh nếu là loài bay) → chân và bộ phận (tai, đuôi, sừng…).
- Cử chỉ khi nặn: chụm gần mép để kéo ra/đẩy vào, chỉ ngón trỏ ấn để tạo vết lõm, xoè tay để làm mịn, chụm hai tay ngoài khối để to/nhỏ. Chuột kéo cũng nặn được. Trong lúc nặn, mọi giao diện khác bị khoá cho tới khi bấm "Tắt chế độ nặn".
- Kĩ năng: Có thể bay (lơ lửng khắp màn hình) và/hoặc Leo trèo (cạnh màn hình, tay, vai, đầu người dùng). Thú cưng được lưu trong trình duyệt theo từng tài khoản; chụm tay vào nó để nhấc lên và thả.

### Online & trò chuyện
- Nút bong bóng chat trên thanh công cụ: xem ai đang online (chỉ hiện biệt danh), Sảnh chung cho mọi người và nhắn riêng 1–1. Lệnh giọng nói: "trò chuyện", "sảnh chung", "nhắn …".
- Dùng Firebase Authentication (ẩn danh) + Firestore. Cần: bật Anonymous sign-in trong Firebase Console và dán quy tắc mới trong `firestore.rules`.

### Cử chỉ tay (bản cải tiến)
- Độ chụm đo bằng toạ độ 3D (world landmarks), có độ trễ thời gian khi nhấn/nhả; con trỏ bám khớp gốc ngón trỏ (không trượt khi chụm); 80% giữa khung hình phủ toàn màn hình; giữ thao tác kéo khi mất dấu tay dưới 0,3 giây; không đổi tay giữa chừng.

### Bản cập nhật 5/12/2026 (thanh công cụ trái, click mới, nghe cùng nhau)
- **Thanh công cụ cố định bên trái**, không kéo đi được; có ảnh đại diện + biệt danh ở trên cùng; mũi tên dưới cùng để thu gọn / bật ra (ghi nhớ lựa chọn, chấm đỏ khi có tin chưa đọc lúc thu gọn).
- Cử chỉ tay giữ như bản trước (chụm nhanh cái + trỏ = bấm, trỏ giữ yên = bấm, chụm giữ = kéo). Kiểu chụm cái + giữa đã thử rồi bỏ vì khó bấm.
- Bỏ bảng cảm xúc khuôn mặt và mọi kiểu phóng to/thu nhỏ panel (thanh − / +, hai tay, Ctrl + lăn chuột, lệnh giọng nói).
- **Điện thoại**: panel thành tấm trượt từ dưới lên, chừa chỗ cho thanh công cụ; nút to hơn; hỗ trợ màn hình ngang; có thể "Thêm vào màn hình chính" (manifest.webmanifest).
- **Thông báo tin nhắn mới** (nút chuông trong khung trò chuyện): tin nhắn riêng luôn báo; Sảnh chung chỉ báo khi trang đang ở nền; bấm thông báo mở đúng cuộc trò chuyện (sw.js). Giới hạn: trang phải còn mở (tab nền/thu nhỏ được). Muốn báo cả khi đã đóng trang cần Firebase Cloud Messaging + Cloud Functions (gói Blaze) để máy chủ gửi; sw.js đã có sẵn phần nhận "push". Trên iPhone chỉ có thông báo khi đã thêm trang vào màn hình chính (iOS 16.4+).
- **Nghe nhạc cùng nhau**: nút hai người trong panel nhạc (hoặc nói "nghe cùng"). Tạo phòng jams/{id} trên Firestore và gửi lời mời vào cuộc trò chuyện đang mở (hoặc Sảnh chung); bạn bè bấm "Tham gia nghe cùng". Ai trong phòng cũng chọn bài / dừng / phát được; các máy đọc lại mỗi 2 giây và tự tua khớp theo giờ máy chủ (lệch dưới 1,5 giây). Nói "rời nghe cùng" để ra. Cần dán `firestore.rules` mới.

### Bản cập nhật 6/12/2026 (bạn bè, bản đồ, nghe cùng do chủ phòng điều khiển)
- **Nghe cùng nhau**: chỉ chủ phòng chọn bài / phát / dừng; khi chủ phòng mở bài, cả phòng được hẹn bắt đầu cùng lúc sau 2 giây (theo giờ máy chủ), người nghe đọc trạng thái mỗi giây và tự tua nếu lệch quá 0,8 giây.
- **Kết bạn**: trong Trò chuyện, người đang online có nút "+ Kết bạn"; người nhận "Đồng ý" / "Từ chối"; nút ✕ để huỷ kết bạn. Chỉ bạn bè mới nhắn riêng được (quy tắc Firestore cũng chặn). Bạn bè gắn với lần đăng nhập ẩn danh của trình duyệt: xoá dữ liệu trình duyệt hoặc đổi máy sẽ thành người mới.
- **Nhắn tin**: chấm online / "Hoạt động x phút trước", "đang nhập…", trạng thái Đang gửi → Đã gửi → Đã xem.
- **Bản đồ bạn bè** (nút ghim trên thanh công cụ): Leaflet + OpenStreetMap; chọn từng bạn để chia sẻ vị trí, ảnh đại diện hiện trên bản đồ. Vị trí cập nhật mỗi ~20 giây khi di chuyển, chỉ bạn được chọn mới đọc được; đăng xuất là xoá vị trí trên máy chủ.

### Bản cập nhật 6/12/2026 (3D Room, tách Tin nhắn / Bạn bè)
- **Trò chuyện** có 2 tab: *Tin nhắn* (Sảnh chung + các cuộc trò chuyện riêng, tin cuối, giờ, số tin chưa đọc, "đang nhập…") và *Bạn bè* (lời mời, danh sách bạn bè có nút Nhắn tin, người đang online để kết bạn).
- **3D Room** (nút khối lập phương trên thanh công cụ, menu G, hoặc nói "vào phòng 3D"): căn phòng 3D bằng Three.js; mỗi người là một avatar người 3D có tên; bấm chuột hoặc chụm nhanh vào sàn để đi tới đó (tay chân vung khi đi). Vị trí lưu ở Firestore `room3d/{uid}`.
- **Màn hình lớn** trên tường phát nhạc YouTube chung cho cả phòng ("Chọn nhạc"); ai cũng chọn bài được, người chọn gần nhất là DJ, mọi người bắt đầu cùng lúc và tự tua khớp (phòng nghe `jams/room3d`).

### Bản cập nhật 6/12/2026 (2 chế độ khi vào trang)
- Màn hình đầu có 2 lựa chọn: **Chế độ AR** (máy có camera: khuôn mặt, cử chỉ tay, bộ lọc, đăng nhập bằng khuôn mặt) và **Chế độ không camera** (trò chuyện, bạn bè, bản đồ, nhạc, 3D Room, thú cưng bằng chuột/cảm ứng). Máy không có camera được tự gợi ý chế độ không camera.
- Chế độ không camera đăng nhập bằng **biệt danh + mã PIN 4–6 số**, lưu trên máy này (PIN chỉ lưu dạng băm SHA-256). Có màn hình chính với các ô tính năng. Nút "Làm màn hình 2 (bảng thông minh)" vẫn giữ cho tính năng kết nối màn hình.

## Cách chạy
Trình duyệt chỉ cho dùng camera trên `https://` hoặc `localhost`.

- Trên máy tính: trong thư mục này chạy `python3 -m http.server 8000` rồi mở http://localhost:8000
- Trên điện thoại: đưa file lên host có HTTPS, ví dụ GitHub Pages, Netlify Drop (kéo thả thư mục vào app.netlify.com/drop) hoặc Vercel.

Cần mạng ở lần mở đầu để tải thư viện (cdn.jsdelivr.net) và mô hình khoảng 12 MB (khuôn mặt 4 MB, bàn tay 8 MB) (storage.googleapis.com).

## Nhân vật 3D trong 3D Room
- 5 nhân vật low-poly tự thiết kế, dựng hoàn toàn bằng code (không cần file): Nông dân, Bác sĩ, Kỹ sư, Nhân viên văn phòng, Vũ công (`AVS` + `buildAvatar` trong index.html). Ảnh nhỏ trong bảng chọn được vẽ ngay trên máy.
- Code hỗ trợ 6 nhân vật tách từ `Characters.fbx` (bộ POLYGON Farm của Synty): farmer, farmerf, oldfarmer, farmgirl, farmboy, scarecrow.
- Các file nhân vật (`*.glb`, ảnh nhỏ `*.png`, bảng màu `atlas.png`) là tài sản trả phí nên KHÔNG nằm trong kho này (`assets/chars/` bị .gitignore). Khi thư mục đó không có file, 3D Room dùng người 3D mặc định và ẩn nút 🧍 Nhân vật.
- Muốn bật: chép các file vào `assets/chars/` trên nơi lưu trữ riêng (không công khai mã nguồn).
- Có file thì lần đầu vào phòng bảng "Chọn nhân vật" tự mở; lựa chọn lưu ở localStorage `smartcam.char.<id>` và trường `c` của `room3d/{uid}`.
