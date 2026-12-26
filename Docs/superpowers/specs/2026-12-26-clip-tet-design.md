# Clip mở app dịp Tết 2027: panda xông đất

Trạng thái: huynh duyệt 26/12/2026, ra ở 1.47.0. Nối tiếp `2026-10-25-mo-cua-video-design.md`, phần clip theo dịp lễ.

## Mục đích

Từ 31/12/2026 tới hết 20/2/2027, mở app là gặp panda mặc áo dài đỏ, vẫy cành mai cho cửa thư viện mở, bước vào rồi quay lại vẫy chào. Xông đất là người đầu tiên bước qua cửa ngày đầu năm, khớp với khung chuyện mở cửa có sẵn. Vẫn là bất ngờ: không có tuỳ chọn trong Cài đặt.

## Hướng đã xét

- **A. Xông đất, hoa mai (huynh chọn 26/12):** giữ được mặt và tóc giả của panda, chuyện khớp với cửa.
- B. Múa lân: động hơn, nhưng đầu lân che tóc giả, dễ lẫn với Trung thu, dễ vẽ hỏng.
- C. Ông đồ: hợp sách vở, nhưng cảnh cần chữ và Grok hay tự vẽ chữ sai.

## Hình

- **Panda:** áo dài gấm đỏ viền vàng, khăn đóng đỏ đặt trên bộ tóc giả (lọn tóc vẫn lộ), cành mai vàng ở tay giơ, xấp bao lì xì đỏ trơn thay quyển sách.
- **Mở cửa:** vẫy cành mai, cánh hoa vàng bay xoáy, hai cánh cửa tự xoay vào trong quanh bản lề.
- **Bên trong:** kệ sách, cây mai lớn, lồng đèn đỏ, bàn có bánh chưng và dưa hấu, dê gốm nhỏ (năm Đinh Mùi), nắng sáng ngoài cửa sổ.
- **Tránh:** chữ dưới mọi dạng, pháo, lân, nhân vật khác, tiền thật.
- Làm bằng Grok Imagine theo hai bước như Halloween và Noel. Ảnh gốc và prompt nằm ngoài repo; prompt nguyên văn của clip được duyệt chép vào ops doc §8.1.

## Luật ngày

- `OpeningClip.forDate` nhận thêm năm: `forDate(year, month, day)`. `MainActivity` truyền năm trên máy.
- `TET`: 31/12/2026 tới hết 20/2/2027. Khoảng ngày gắn với năm vì Tết theo âm lịch; Tết 2028 cần thêm khoảng ngày riêng.
- `NOEL`: 1/11 tới hết 31/12 như cũ, riêng năm 2026 dừng sau 30/12 vì Tết được xét trước.
- Halloween, clip mặc định và công tắc "Hiệu ứng mở cửa" không đổi.

## Phần app

- `OpeningClip`: thêm `TET` với `opening_tet.mp4`, `opening_tet_first.webp`, `opening_tet_last.webp`.
- `scripts/make-opening-video.sh`: thêm `tet`, cắt còn khoảng 4,2 s. Nhịp cắt chọn sau khi xem clip gốc.
- Không đổi `OpeningGate`, `OpeningFlow`, `OpeningOverlay`, không đụng nhánh `feat/holiday-theme`.

## Kiểm

- JUnit, đỏ trước rồi mới viết code: 30/12/2026 Noel; 31/12/2026, 1/1, 6/2 và 20/2/2027 Tết; 21/2/2027 mặc định; 31/12/2027 Noel; 1/1/2028 và 6/2/2028 mặc định; Halloween như cũ ở cả hai năm; `TET` trỏ đúng ba tài nguyên.
- Clip: xem từng khung (cửa xoay đúng bản lề, không chữ, trang phục giữ nguyên từ đầu tới cuối), dài 4,1 đến 4,3 s, không tiếng.
- Máy thật theo quy trình phát hành trong `CLAUDE.md`. Máy test chưa tới 31/12 thì phát clip Noel, nên clip Tết kiểm bằng JUnit và xem thẳng file; đổi ngày trên máy chỉ khi huynh cho phép.

## Phát hành

- Bản 1.47.0. APK thêm khoảng 2 MB; clip Halloween giữ lại, chưa bỏ ở bản này.
- Gú cần cài trước 31/12/2026. Cài trễ thì 1.46.0 phát Noel hết 31/12 rồi về clip mặc định cho tới khi cập nhật.
- Ghi chú nháp, chờ huynh duyệt câu chữ: "Năm mới tới rồi nè: từ 31/12 tới hết 20/2, bạn panda mặc áo dài đỏ, vẫy cành mai xông đất thư viện cho Pé."

## Ngoài phạm vi

Theme Tết cho cả app, công tắc riêng cho dịp lễ, clip cho Tết 2028.
