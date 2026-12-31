# Theme Tết 2027: kệ sách ngày Tết

Trạng thái: huynh duyệt hướng, mockup v2 và luật nhường chỗ ngày 26/12/2026, bản thiết kế này cùng ngày. Dự kiến ra ở 1.48.0, giữa tháng 1/2027, kịp mùng 1 (6/2/2027). Thay cho theme Noel đã gác (`2026-11-09-holiday-theme-design.md`, chỉ có trên nhánh `feat/holiday-theme`), dùng lại phần lịch và công tắc của nhánh đó.

## 1. Mục đích

Từ 31/12/2026 tới hết 20/2/2027, cùng những ngày có clip panda xông đất, thư viện của Gú có đồ Tết bày trên kệ và quanh các màn. Hết 20/2 app tự về như cũ, không cần cập nhật.

Đạt khi:

1. Trang chủ, Tìm, Thêm, Cài đặt có đồ Tết như mockup v2. Màn môn và thư mục, Viewer, màn In, sheet, hộp thoại, thanh tab không đổi.
2. Sách trên kệ nằm y chỗ cũ dù trang trí bật hay tắt. Đồ Tết không che chữ, số hay nút nào.
3. Công tắc "Trang trí dịp lễ" trong Cài đặt, mặc định bật; tắt thì mất cả đồ trang trí lẫn clip lễ.
4. Đồ trang trí không nhận cú chạm và TalkBack không đọc tới.
5. Không có chuyển động chạy liên tục; mở lạnh và cuộn Trang chủ không kém 1.47.0 quá sai số đo; APK nặng thêm không quá 1 MB.
6. Không thêm thư viện nào (npm lẫn Gradle).

## 2. Hướng đã xét

- **Kệ sách ngày Tết (huynh chọn):** đồ Tết là vật thể nằm trong khung cảnh sẵn có: đứng trên kệ, treo dưới ô tìm, đứng cạnh nút. Hợp với tủ sách của app và chỉ hiện ở chỗ trống.
- Mỗi màn một tranh nền: đã bác từ thời Noel, vì tranh giành chỗ với chữ, dễ lệch kiểu và làm APK nặng.
- Chỉ đổi chi tiết nhỏ (cánh mai, viền): nhẹ nhất nhưng không ra không khí Tết.

Phần code: chép các file mùa lễ còn hợp từ nhánh cũ sang nhánh mới tách từ `main`. Không merge nhánh cũ, vì nó mang theo ảnh Noel và luật ngày chưa có năm.

## 3. Từng màn

Số đo là CSS px ở bề rộng màn 360, lấy từ mockup v2.

### Trang chủ

- **Cành mai:** mọc từ sau nóc kệ, giữa chữ "Môn học" và nút +, rộng 150, xoay 14 độ. Gốc cành nằm dưới mép trên khung tủ và bị cắt đúng ở mép đó, nên không che nơ báo số file chờ ở đầu gáy sách. Chỉ hiện khi có kệ (có ít nhất một môn, kho đọc được). Sửa ngày 1/1/2027: bản đầu đặt cành trọn trên nóc kệ, gốc cụt giữa khoảng trống nên trông lơ lửng.
- **Miếng "Tết":** 26 px, treo ở đuôi ruy băng đỏ của thẻ "Đang đọc dở". Miếng này lấn khoảng 12 px vào vùng chữ, nên khi có nó thì tên tài liệu và dòng vị trí chừa thêm 14 px bên phải. Tên dài có thể xuống dòng sớm hơn ngày thường.
- **Đồ trên kệ:** theo luật nhường chỗ ở mục 4.

### Tìm

- **Hai đèn lồng** (rộng 62 và 37) treo dưới ô tìm, sát bên phải.
- **Chồng sách và khay trà mứt** (rộng 135 và 165) ở đáy màn.
- Cả hai chỉ hiện khi chỉ mục đã sẵn sàng và ô tìm trống. Gõ chữ đầu tiên là ẩn, để danh sách kết quả có đủ chỗ.
- Khi đèn lồng hiện, dòng trạng thái ("đã đọc N tài liệu...") chừa 118 px bên phải và được phép xuống dòng.
- Đồ ở đáy nằm trong luồng nội dung, không đè lên chữ. Khung nhìn thấp hơn 600 px (bàn phím đang mở, máy màn ngắn) thì ẩn.

### Thêm

- **Panda** áo dài đỏ ôm chồng sách, rộng 192, đứng giữa, dưới dòng nhắc chia sẻ. **Hai câu đối** "Chúc Mừng Năm Mới" (trái) và "Vạn Sự Như Ý" (phải) treo hai bên. Vài cánh mai rơi quanh chân.
- Cả cụm co theo bề rộng màn. Khung nhìn thấp hơn 600 px thì ẩn.
- Khi chọn file, sheet chọn môn phủ lên trên nên cụm này đứng yên. Mockup từng ghi "ẩn khi đã chọn file"; đọc code thì không cần.
- Câu hướng dẫn trên màn đang có em dash, đề xuất đổi thành: "Chọn file từ máy (PDF / Word / PowerPoint), rồi chọn môn và thư mục để lưu."

### Cài đặt

- Hàng mới "Trang trí dịp lễ" ngay dưới "Hiệu ứng mở cửa", có quanh năm.
- Đang có theme Tết thì biểu tượng là bao lì xì; ngoài mùa hoặc khi đã tắt thì dùng icon thường.
- Dòng phụ đề xuất: "Đồ trang trí và clip mở app theo dịp lễ". Khác câu trong mockup, vì công tắc tắt cả clip lễ nên câu phải nói ra điều đó.

## 4. Luật nhường chỗ trên kệ

`packShelves` xếp sách trước và không biết gì về đồ Tết. Sau đó, khoảng trống của mỗi tầng bằng bề rộng kệ trừ sách, khe giữa sách, máy ép "Chưa phân loại" và thanh chặn sách nếu có.

| Món | Khoảng trống cần có | Bề rộng món |
|---|---|---|
| Cảnh lớn: bình mai và dưa hấu | 165 | 158 |
| Dưa hấu một mình | 70 | 64 |
| Dây pháo treo trên chú dê đứng trên bánh chưng | 45 | 37 |

Chọn chỗ theo thứ tự, mỗi món một lần trên cả kệ, mỗi tầng tối đa một món:

1. Cảnh lớn vào tầng thấp nhất còn đủ 165.
2. Không tầng nào đủ cho cảnh lớn thì dưa hấu một mình vào tầng thấp nhất còn đủ 70.
3. Pháo và dê vào tầng cao nhất còn đủ 45 mà chưa có món nào.
4. Không còn tầng nào đủ chỗ thì thôi, không ép.

Ví dụ với kho QA (kệ rộng 290): ba tầng còn trống 45, 23 và 171, nên pháo và dê ở tầng một, tầng hai để trống, cảnh lớn ở tầng ba, đúng như mockup. Thêm một môn vào tầng ba thì còn tối đa 144: bình mai nhường chỗ, còn dưa hấu.

Kệ kín hết thì Trang chủ vẫn có cành mai và miếng "Tết" (nếu có tài liệu đọc dở).

Đồ Tết đặt bằng vị trí tuyệt đối trong tầng, ngoài hàng xếp sách, nên không thể đẩy sách. Kệ chỉ bày đồ khi đã đo được bề rộng và đã đếm xong số tài liệu: trước lúc đó mọi gáy đều mỏng nhất, bày sớm thì đồ sẽ hiện rồi biến mất. Gáy sách đang được rút lên (nhấn giữ) nằm trên đồ Tết.

## 5. Phần code

### Lịch, dùng chung hai phía

- `src/season/season.ts`: `seasonForDate(year, month, day)` trả `none`, `halloween`, `noel` hoặc `tet`, khớp `OpeningClip.forDate` đang có trên `main`. Chỉ `tet` có bộ trang trí; các mùa khác app hiện như thường.
- `src/season/season-cases.txt`: mỗi dòng `YYYY-MM-DD mùa`, vitest và JUnit cùng đọc để hai phía không lệch nhau.
- Tết theo âm lịch nên khoảng ngày gắn với năm 2027. Tết 2028 cần thêm khoảng mới ở cả hai phía.

### Công tắc

- `src/season/holidayPref.ts`: key `holiday_decor`, không có giá trị là bật, `'off'` là tắt, đọc lỗi thì coi như tắt. Gạt là đồ trang trí đổi ngay.
- `OpeningClip.pick(year, month, day, holidaySwitch)`: công tắc tắt thì luôn là clip thường. `MainActivity` đọc `holiday_decor` cùng chỗ với `opening_doors`; clip đổi từ lần mở lạnh kế tiếp. "Hiệu ứng mở cửa" giữ nghĩa cũ.
- Việc này sửa quyết định "clip lễ không có tuỳ chọn" của spec `2026-12-26-clip-tet-design.md`: vẫn là bất ngờ vì công tắc mặc định bật.

### Trang trí

- `src/season/seasonTheme.ts`: mùa đang bật, tính từ ngày trên máy và công tắc. Tính lại khi app mở, khi quay lại từ nền và khi gạt công tắc. Ngày biết ngay từ đầu nên đồ có từ khung hình đầu.
- `src/season/SeasonDecor.tsx`: vẽ một mảnh theo tên chỗ đặt. Ngoài mùa trả `null`, và ảnh chỉ nạp khi được vẽ. Mọi mảnh có `aria-hidden="true"` và `pointer-events: none`.
- `src/home/shelfDecor.ts`: hàm thuần cho luật ở mục 4, nhận khoảng trống từng tầng, trả món cho từng tầng. `MonShelf` chỉ tính khoảng trống và vẽ.
- `SettingsRow` nhận thêm ảnh tuỳ chọn thay cho icon.
- Không chép: ảnh và CSS Noel, tuyết, dây đèn, thay đổi về `.env` và e2e của nhánh cũ.

## 6. Ảnh

- Nguồn: bảng ảnh huynh gửi 26/12 (cành mai, đèn lồng, pháo, câu đối, miếng "Tết", bao lì xì, dưa hấu, bình mai, khay trà, chồng sách, panda, cánh mai) và chú dê trên bánh chưng của mockup v1. Ảnh gốc cất ngoài repo; repo chỉ có bản WebP đã cắt ở `src/assets/season/tet/`.
- Xuất ở 3 lần cỡ hiển thị, hoặc bằng cỡ gốc nếu gốc nhỏ hơn. Tổng dưới 1 MB.
- Sửa trước khi gắn: đuôi tua đèn lồng lớn bị cụt, viền các mảnh nhìn sạch trên cả nền gỗ tối lẫn nền giấy sáng.
- Bình mai không có đế gỗ, vì đế trong ảnh gốc dính dấu mờ. Bánh chưng lớn của huynh để dành, chưa dùng.
- Huynh duyệt bộ ảnh đã cắt trước khi gắn vào app.

## 7. Kiểm

**Test tự động, đỏ trước rồi mới viết code:**

- Lịch: cả hai phía qua bộ ca chung, gồm 30/12/2026, 31/12/2026, 1/1, 6/2, 20/2 và 21/2/2027, 31/12/2027, 6/2/2028, Halloween.
- Công tắc: đọc, ghi, đọc lỗi; tắt thì clip thường kể cả giữa Tết.
- Theme: bật và tắt theo ngày, theo công tắc, khi quay lại từ nền sau nửa đêm 20/2.
- Luật kệ: kho QA; đúng ngưỡng và thiếu 1 px ở cả ba mức; kệ kín; vừa sang tầng mới; một tầng duy nhất; có và không có máy ép, thanh chặn sách.
- Kệ: vị trí và bề rộng từng gáy giống nhau khi bật và tắt; chưa đếm xong tài liệu thì chưa bày đồ.
- Tìm: có chữ trong ô, hoặc đang dựng chỉ mục, thì không có đồ. Cài đặt: gạt là đổi ngay.
- Mọi mảnh có `aria-hidden` và không nhận chạm.
- `npm test`, `npx tsc -b`, `npm run lint`, `npm run build`, JUnit đều đạt.

**Trình duyệt, đặt ngày giả 6/2/2027:** chụp bốn màn ở bề rộng 360 và 393, tên tài liệu dài, kệ ít sách, kệ kín, nơ báo file chờ ngay dưới cành mai. Tắt công tắc thì giống 1.47.0, trừ hàng công tắc mới và câu hướng dẫn ở màn Thêm.

**Máy thật, UBS1 và Redmi Note 9S, từ 31/12 trở đi:** trước ngày đó theme và clip Tết không tự hiện, và đổi ngày trên máy chỉ khi huynh cho phép. Chụp bốn màn; mở bàn phím ở màn Tìm; bật và tắt công tắc rồi mở lạnh; e2e 10/10 trên UBS1; đo mở lạnh, độ giật khi cuộn và cỡ APK so với 1.47.0.

## 8. Thứ tự làm

1. Lịch, công tắc và phần Android.
2. Luật nhường chỗ trên kệ.
3. Cắt và làm sạch ảnh; huynh duyệt.
4. Gắn vào bốn màn, chụp trên trình duyệt; huynh xem.
5. Kiểm máy thật từ 31/12, rồi phát hành 1.48.0 theo quy trình trong `CLAUDE.md`. Ghi chú "Có gì mới" do huynh duyệt.

## 9. Ngoài phạm vi

- Theme Noel và Halloween.
- Hoa rơi, đèn nhấp nháy, chạm vào đồ Tết để hiện lời chúc.
- Trang trí màn môn, thư mục và Viewer: chỗ Gú tập trung học.
- Theme Tết 2028.
