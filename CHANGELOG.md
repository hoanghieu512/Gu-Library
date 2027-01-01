# Changelog

Theo [Semantic Versioning](https://semver.org/). Mỗi milestone Phase 1 = một minor; polish/sửa lỗi = patch.

## [1.49.0] (2027-01-01): Câu hỏi luật ngày Tết ở màn Tìm
### Added
- **Mỗi ngày một câu hỏi Tết, từ 31/12/2026 tới hết 20/2/2027:** lúc ô tìm trống, màn Tìm hiện một câu hỏi đời thường, câu luật trả lời được tô màu và tên điều luật; chạm vào là mở đúng trang. Có 32 câu, ba câu gắn với ngày riêng (30/1 ông Táo, 5/2 giao thừa, 6/2 mùng 1). Điều luật được tìm trong chỉ mục của kho theo nhãn và câu trích, nên chỉ hiện câu có luật trong kho; không câu nào có thì màn Tìm như cũ.
- Khối câu hỏi theo công tắc "Trang trí dịp lễ", biến mất khi gõ chữ đầu tiên, thu nhỏ khi mở bàn phím, và đứng yên khi chỉ mục được nhả rồi nạp lại. TalkBack đọc được như một nút.
### Notes
- APK 13 061 849 B, hơn 1.48.0 khoảng 3 KB.
- Kiểm (ngày 1/1/2027): APK cài đè UBS1 và Redmi Note 9S, bảng "Có gì mới" hiện mục 1.49.0 và chạm câu hỏi mở đúng trang trên cả hai. Mở màn Tìm trên UBS1 (bản build thử trước đó cùng ngày): 1.48.0 1,87 đến 1,96 s, bản thử 1,92 đến 1,97 s. Kho QA không có Bộ luật Lao động và Luật Thương mại nên 11 câu chưa thấy trên máy thật; các câu của ngày khác kiểm bằng test tự động. e2e 10/10 trên UBS1, 4 ph 51 s.

## [1.48.0] (2027-01-01): Theme Tết 2027
### Added
- **Theme Tết, hiện từ 31/12/2026 tới hết 20/2/2027:** cành mai mọc từ sau nóc kệ và miếng "Tết" trên thẻ đọc dở ở Trang chủ; đèn lồng, chồng sách và khay trà ở màn Tìm (chỉ khi ô tìm trống); panda áo dài ôm sách và câu đối ở màn Thêm; bao lì xì ở Cài đặt. Trên kệ, món Tết chỉ đứng ở khoảng trống cuối tầng (cảnh lớn 165 px, dưa 70 px, pháo và dê 45 px), kệ kín thì không bày. Mọi mảnh ẩn với TalkBack và không nhận chạm; màn thấp hơn 600 px thì ẩn các mảnh lớn.
- Công tắc **"Trang trí dịp lễ"** trong Cài đặt, mặc định bật: tắt cả đồ trang trí lẫn clip mở app dịp lễ (clip đổi từ lần mở lạnh kế tiếp). Ghi lỗi thì hàng công tắc hiện lại giá trị đang lưu.
### Changed
- Lịch dịp lễ dùng chung bộ ca `src/season/season-cases.txt` cho vitest và JUnit, để app và clip không lệch ngày nhau.
- Màn Thêm: câu hướng dẫn đổi thành "rồi chọn môn và thư mục để lưu."
### Notes
- APK 13 058 389 B, hơn 1.47.0 khoảng 0,42 MB.
- Kiểm (ngày 1/1/2027, clip và theme Tết tự hiện): APK cài đè UBS1 và Redmi Note 9S, bảng "Có gì mới" hiện mục 1.48.0 trên cả hai; tắt rồi bật công tắc và mở lạnh thử ở bản build trước cùng ngày. Đo liền nhau trên UBS1, mở lạnh tới Trang chủ gồm clip: 1.47.0 4,53 đến 4,55 s, 1.48.0 4,54 đến 4,59 s; cuộn Trang chủ 0,77% khung giật. e2e 10/10 trên UBS1, 5 ph 1 s.

## [1.47.0] (2026-12-26): Clip mở app dịp Tết 2027
### Added
- **Clip Tết, phát từ 31/12/2026 tới hết 20/2/2027:** panda xông đất, mặc áo dài gấm đỏ, khăn đóng đội trên bộ tóc giả, ôm xấp bao lì xì, vẫy cành mai cho hai cánh cửa tự mở vào thư viện có cây mai, lồng đèn đỏ, bánh chưng, dưa hấu và dê gốm (năm Đinh Mùi). Làm bằng Grok Imagine hai bước như clip Noel; cắt về 4,20 s (1,6 · 1,4 · 1,4 lần), 1,52 MB.
### Changed
- `OpeningClip.forDate` nhận thêm năm: Tết theo âm lịch nên khoảng ngày gắn với năm 2027. Riêng năm 2026 clip Noel dừng sau 30/12; các năm khác vẫn tới hết 31/12.
- `scripts/make-opening-video.sh` thêm lựa chọn `tet`.
### Fixed
- Android dọn tiến trình vẽ của WebView lúc app ở nền thì app không còn báo nhầm "Tài liệu quá nặng", không bỏ qua clip mở app, và không dựng lại liên tục ở nền; quay lại app thì mới dựng lại. Mất tiến trình khi đang trên màn vẫn phục hồi và báo như cũ. Luật ở `RendererLoss` (Java thuần, 4 JUnit).
### Notes
- APK 12 637 511 B, hơn 1.46.0 khoảng 1,75 MB.
- Kiểm (hai máy để ngày 26/12): APK cài đè UBS1 và Redmi Note 9S, clip Noel chạy và bảng "Có gì mới" hiện mục 1.47.0 trên cả hai (UBS1 xem bảng ở bản build đầu, cùng câu chữ). Lỗi báo nhầm tái hiện trên UBS1 bằng `adb shell am crash` rồi hết ở bản sửa; ca ở nền kiểm thêm trên Redmi. Clip Tết chưa phát trên máy vì chưa tới 31/12: kiểm bằng JUnit và xem thẳng file. e2e 10/10 trên UBS1, 5 ph 6 s.

## [1.46.0] (2026-11-01): Clip mở app mùa Noel
### Added
- **Clip Noel, phát từ 1/11 tới hết 31/12** (Gú muốn có không khí Noel ngay sau Halloween): panda hoá ông già Noel (mũ Noel đội trên bộ tóc giả, áo đỏ viền trắng, thắt lưng đen, không râu để lộ mặt), rung chuông vàng cho lấp lánh và bông tuyết bay ra, hai cánh cửa tự mở trên bản lề vào thư viện có cây thông đèn sao, quà, dây kim tuyến, tuyết rơi ngoài cửa sổ; quay lại vẫy chuông, tay ôm hộp quà. Làm bằng Grok Imagine hai bước như clip Halloween, đạt ngay lượt đầu; cắt về 4,20 s (1,5 · 1,45 · 1,4 lần), 2,08 MB.
- `OpeningClip.NOEL` cho tháng 11 và tháng 12; JUnit kiểm 23/10 (mặc định), 24/10 và 31/10 (Halloween), 1/11, 30/11, 1/12, 24/12, 31/12 (Noel), 1/1 (mặc định).
### Notes
- Ban đầu định phát từ 1/12 và để ghi chú cho Pé chỉ hé một bất ngờ; huynh đổi ý ngày 1/11 nên Noel phát ngay và ghi chú nói thẳng.
- APK 10 891 869 B, hơn 1.45.0 khoảng 2,35 MB. Clip Halloween giữ lại (sẽ tự phát lại từ 24/10 năm sau).
- Kiểm (hai máy để ngày 1/11): APK cài đè UBS1 và dGen1, mở bằng `monkey`, clip Noel chạy trên cả hai. Bảng "Có gì mới" đã hiện mục 1.46.0 trên cả hai ở bản build đầu (cùng version, câu chữ cũ); câu chữ mới kiểm trong Cài đặt > "Có gì mới" trên UBS1. Đo 3 lượt trên UBS1 (chạm icon ở launcher): Trang chủ đứng yên trung vị 4,57 s, ngang 1.44.1 và 1.45.0; trong thân clip khoảng dài nhất không có khung mới 0,16 đến 0,18 s, cuối đoạn vẫy có khoảng 0,26 đến 0,28 s như các bản trước; PSS app giây 13 khoảng 100,8 MB.

## [1.45.0] (2026-10-26): Clip mở app theo dịp lễ, bắt đầu với Halloween
### Added
- **Clip Halloween, phát từ 24 tới hết 31/10:** panda đội mũ phù thủy trên bộ tóc giả, khoác áo choàng có sao, gõ đũa phép cho hai cánh cửa thư viện tự mở, bên trong có bí ngô cười, nến, dơi nhỏ; quay lại vẫy đũa. Làm bằng Grok Imagine trong Grok chat (Grok mặc đồ phù thủy cho khung đầu clip 1.44.1, rồi làm video từ ảnh đó), cắt về 4,20 s (1,6 · 1,3 · 1,6 lần), 1,65 MB.
- `OpeningClip` (Java thuần, JUnit kiểm các ngày ở ranh giới) chọn clip theo ngày trên máy; `MainActivity` truyền ngày, `OpeningOverlay` phát clip được giao. Hết khoảng lễ tự về clip mặc định, không cần bản cập nhật. Không có tuỳ chọn trong Cài đặt để giữ bất ngờ; công tắc "Hiệu ứng mở cửa" vẫn tắt mọi clip.
### Changed
- `scripts/make-opening-video.sh <nguồn> [default|halloween]`: nhịp cắt của từng clip nằm cạnh tên clip; xoá cả file tạm của `mktemp` (Minor của review 25/10). Chạy lại cho clip mặc định ra đúng từng byte như bản 1.44.1.
### Notes
- APK 8 544 739 B, hơn 1.44.1 khoảng 1,86 MB (clip và hai ảnh Halloween).
- Kiểm (hai máy để ngày 26/10): APK cài đè UBS1 và dGen1, mở bằng `monkey`, clip Halloween chạy rồi bảng "Có gì mới" hiện mục 1.45.0 trên cả hai. Đo song song với 1.44.1 trên UBS1: Trang chủ đứng yên trung vị 4,58 s so với 4,56 s; trong clip không có lúc nào quá 0,2 s không có khung mới. e2e 10/10, 4 ph 59 s, $0.

## [1.44.1] (2026-10-25): Clip mở app làm lại bằng Grok Imagine
### Changed
- **Clip mở app mới**, cùng câu chuyện (panda thẩm phán ôm sách đi tới, đẩy hai cánh cửa thư viện, bước vào, quay lại vẫy): làm bằng Grok Imagine trong Grok chat (gói X Premium của huynh), ảnh bắt đầu là khung giây 1,05 của clip 1.44.0 cắt về 720 × 1280. Tóc giả gọn hơn, hình nét hơn, hai cánh cửa xoay vào trong trên bản lề. Nguồn 720 × 1280, 24 hình/giây, 6,04 s; huynh chọn lượt 3 trong 3 lượt đạt.
- `scripts/make-opening-video.sh` cắt lại cho nguồn mới: đoạn đi tới cửa tua 1,7 lần, cửa mở và bước vào 1,35 lần, quay lại vẫy 1,45 lần, ra 4,17 s. Hai ảnh tĩnh giờ 720 × 1280, bộ nhớ ngang bản cũ.
### Notes
- Prompt: lượt đầu (prompt ngắn) cả 2 clip mở cửa sai (cánh trượt ngang như cửa lùa rồi teo thành mảnh gỗ); lượt hai tả rõ bản lề (hai cánh cứng xoay vào trong quanh mép ngoài, không trượt, không gập, máy quay đứng yên ngoài cửa) thì 3 trên 3 clip đúng. Prompt ở ops doc §8.1.
- Đo trên UBS1, đo song song với 1.44.0 cùng ngày bằng cùng script (chạm icon ở launcher, 3 lượt mỗi bản): Trang chủ đứng yên trung vị 4,55 s so với 4,58 s; PSS app giây 13 trung vị 105,0 MB cả hai bản; trong clip không có lúc nào quá 0,2 s không có khung mới. Script mới tính từ khung đầu rời launcher nên số thấp hơn bảng ngày 25/10 sáng khoảng 0,5 s; chỉ so được giữa hai bản đo cùng lúc. APK 6 689 129 B (hơn 1.44.0 48 KB).
- APK nghiệm thu cài đè UBS1 và dGen1, mở bằng `monkey`: clip chạy rồi bảng "Có gì mới" hiện mục 1.44.1 trên cả hai. e2e 10/10, 5 ph 1 s, $0.

## [1.44.0] (2026-10-25): Mở app bằng video panda mở cửa thư viện
### Added
- **Video mở app** (spec `Docs/superpowers/specs/2026-10-25-mo-cua-video-design.md`, plan `Docs/superpowers/plans/2026-10-25-mo-cua-video.md`): mỗi lần mở lạnh, panda thẩm phán ôm sách đi tới đẩy hai cánh cửa thư viện, bước vào rồi quay lại vẫy; clip 4,2 s (`res/raw/opening.mp4`, 1,1 MB, không tiếng) phát bằng lớp Android nằm trên WebView, Trang chủ nạp phía sau; hết clip thì giữ khung cuối tới khi Trang chủ báo đã vẽ (tối đa 2 s) rồi mờ 300 ms. Chạm vào đâu hoặc bấm back là bỏ qua (mờ 200 ms). Không chạy khi: tắt công tắc, máy bật "Xoá hiệu ứng động", mở qua share, mở lại sau sự cố renderer, quay lại từ nền; share tới giữa clip thì bỏ qua clip.
- Kiến trúc: `OpeningGate` (quyết định phát, thuần Java), `OpeningFlow` (máy trạng thái, thuần Java), `OpeningOverlay` (`SurfaceView` + `MediaPlayer`, ảnh khung đầu che lúc bộ giải mã khởi động, ảnh khung cuối để giữ và mờ, thả cả hai khi xong), plugin `Opening` (`homeReady`, `whenDone`; bản web trả ngay). JS: `markHomeReady` ở Trang chủ, bảng "Có gì mới" và thông báo sự cố chờ `whenOpeningDone()`.
- Công tắc **"Hiệu ứng mở cửa"** trong Cài đặt (khoá `opening_doors` trong Preferences, mặc định bật); cả thẻ là nút, có trạng thái cho trình đọc màn hình.
- Asset: clip làm bằng Higgsfield Genjutsu (chuyển động từ một clip tham chiếu huynh quay, ảnh tham chiếu là panda P1, cặp cửa C4 và ảnh thư viện sinh bằng OpenRouter), cắt và nén bằng `scripts/make-opening-video.sh`; nguồn và prompt ở ops doc §8.1.
### Changed
- **Không còn khung trắng lúc mở app:** splash hệ thống, nền cửa sổ, nền WebView (`backgroundColor` của Capacitor) và `body` của `index.html` cùng màu kem `#E9E5CD`; `index.html` vẽ huy hiệu panda trong lúc bundle nạp (thấy khi tắt công tắc). Ảnh splash là WebP vẽ bằng `scripts/make-splash.py` (bộ PNG mặc định của Capacitor 1,3 MB xuống 116 KB); không dùng `@capacitor/assets` vì nó ghi đè icon thích ứng đã chỉnh tay. Tiêu đề trang thành "Gú's Library".
### Notes
- Đo trên UBS1 (chạm icon ở launcher, 3 lượt, so với 1.43.1): Trang chủ hiện ở trung vị 5,14 s so với 4,45 s (+0,69 s, huynh chấp nhận; thời gian do độ dài clip quyết định, Trang chủ đã sẵn sàng trước khi clip hết); clip không đứng hình; PSS app ở giây 13 là 98,5 MB so với 99,4 MB; APK 6,64 MB so với 5,34 MB. dGen1 (màn vuông): clip cắt giữa vẫn đủ đoạn, bảng "Có gì mới" hiện sau clip. Số đo đầy đủ ở `Docs/perf/2026-10-24-opening-doors.md`.
- Đã thử và bỏ trên cùng nhánh: cửa tủ vẽ bằng CSS có panda đứng chào (spec `2026-10-24-mo-cua-tu-sach-design.md`). Huynh và Gú thấy panda rời rạc; và vì WebView đứng 1,2 đến 1,9 s ngay sau khi Trang chủ vẽ lần đầu (chặn cả luồng giao diện của app), cửa phải chờ qua lúc đó mới mở được, Trang chủ chậm 1,9 s. Bản video đầu dùng `TextureView` cũng đứng 1,3 s giữa clip vì lý do đó; `SurfaceView` thì không.
- Hai lượt review độc lập (cửa CSS, rồi video). Đã sửa: hạn mở cửa của màn kem, chạm giữa lúc cửa mở, panda lệch tâm (bản CSS); hai ảnh tĩnh của video bị giữ suốt phiên, khoảng 7 MB (PSS app giây 13: 106,4 xuống 98,5 MB). Để lại: chưa kiểm "Xoá hiệu ứng động" trên máy; xoay máy giữa clip; hai ảnh tĩnh giải mã trên luồng chính; TalkBack vẫn với tới Trang chủ dưới lớp video; vài ca còn thiếu trong `OpeningFlowTest`.
- e2e: `toTab` chờ nút "Bỏ qua hiệu ứng mở cửa" (lớp video) biến mất trước khi bấm tab; 10/10, khoảng 5 ph.

## [1.43.1] (2026-10-24): Màn Tìm nhả chỉ mục khỏi RAM
### Changed
- **Màn Tìm nhả chỉ mục toàn kho khỏi RAM** (spec `Docs/superpowers/specs/2026-10-21-nha-chi-muc-ram-design.md`, plan `Docs/superpowers/plans/2026-10-21-nha-chi-muc-ram.md`): rời màn Tìm quá 3 phút (mở kết quả sang Viewer cũng tính) thì nhả, app vào nền (`pause`) thì nhả ngay kể cả khi đang ở màn Tìm; quay lại thì nạp lại dưới danh sách kết quả cũ (vẫn chạm được, giữ chỗ cuộn), dòng trạng thái dùng lại câu "đang cập nhật chỉ mục…". Trước đây Ionic giữ trang Tìm sống nên chỉ mục (khoảng 130 MB heap, đo 05/09) nằm trong RAM tới hết phiên.
- Kiến trúc: luật giữ hay nhả thuần ở `src/search/indexHold.ts` (`HOLD_MS` 3 phút); hook `src/search/useSearchIndex.ts` giữ chỉ mục, mỗi lượt nạp mang một số thứ tự (`release` làm lượt về muộn vô hiệu, `acquire` lúc đang nạp thì xếp hàng, không bao giờ hai bản chỉ mục cùng được dựng), `release` commit hai lần bằng `flushSync` để React không giữ chỉ mục trên fiber alternate; `SearchPage` chỉ nối `useIonViewWillEnter`/`useIonViewDidLeave`, `pause`/`resume` của `@capacitor/app` và `onIndexCleared`. Kết quả nhớ kèm câu tra: lúc đã nhả, danh sách cũ chỉ hiện khi khớp câu trong ô.
- Câu gợi ý khi không ra kết quả đổi em dash thành dấu hai chấm: "Thử bớt chữ, hoặc gõ không dấu cũng được: “to tung” ra “Tố tụng”." (huynh duyệt 21/10).
### Fixed
- **"Dựng lại chỉ mục" không có tác dụng nếu màn Tìm đã mở trong phiên**: màn Tìm giữ chỉ mục cũ trong state, không dựng lại cho tới khi khởi động lại app. Nay `clearIndex` phát `onIndexCleared` (kể cả khi xoá IndexedDB lỗi), màn Tìm bỏ chỉ mục đang giữ, lần vào sau dựng lại có tiến độ từ 0.
### Notes
- Đo trên UBS1 và dGen1 (PSS tiến trình chính cộng renderer đúng UID, so với 1.43.0): ở nền nhẹ hơn 90 đến 120 MB. UBS1 ở nền sau Viewer 60 s: 296 xuống 208 MB; dGen1: 362 xuống 269 MB. Lần đầu vào Tìm rồi chuyển sang app khác, sau 4 phút ở nền (UBS1): 260 xuống 166 MB, bản cũ còn bị đẩy thêm 122 MB sang zram.
- V8 chỉ trả bộ nhớ khi tự thu gom: ở nền trong 10 s đến 2 phút; ở tiền cảnh không có áp lực thì PSS chưa giảm (Viewer 3 phút 30 giây ngang bản cũ), có áp lực (`am send-trim-memory … RUNNING_CRITICAL`) thì giảm ngay (UBS1 299 xuống 210 MB).
- Quay lại màn Tìm sau khi đã nhả: WebView bận khoảng 1 s lúc nạp lại (bàn phím hiện sau 1,2 s so với 0,2 s khi chỉ mục còn giữ); "đang cập nhật chỉ mục…" tắt sau 3,3 s (UBS1) và 4,4 s (dGen1). Mở lại app khi đang ở màn Tìm: tỉ lệ khung giật thấp hơn bản cũ, nhưng p99 trên UBS1 là 77 ms so với 57 ms.
- Code ở phiên Claude cloud 21/10 (kèm review độc lập), kiểm trên máy ở phiên local 21-22/10, merge `185eefb`. Còn mở từ review: test trang "quay lại trong 3 phút" trả đồng hồ thật trước khi `enter`; chưa có test trang khoá việc giữ danh sách cũ trong 130 ms chờ gõ khi đang giữ chỉ mục.
- e2e: kho QA thêm môn "Hình sự" (23/10, xếp đầu) đẩy "Luật Công Chứng" trong bộ chọn của khung dưới xuống dưới thanh tab trên UBS1, test Mục lục chia đôi chạm trúng tab "Thêm". Test nay chờ từng hàng của bộ chọn và kéo nó lên khỏi thanh tab trước khi chạm (`revealAboveTabBar`).

## [1.43.0] (2026-10-21): Mục lục Điều trong Viewer
### Added
- **Mục lục Điều (bậc 1 của spec §8)**: bảng Chương và Điều của tài liệu đang mở, lấy từ sidecar (spec `Docs/superpowers/specs/2026-10-21-muc-luc-dieu-design.md`, plan `Docs/superpowers/plans/2026-10-21-muc-luc-dieu.md`). Chế độ đơn: nút `listOutline` cạnh 🔍 ở footer; split: chữ "Mục lục" trên vạch chia, áp cho pane dưới. Chạm một Điều là nhảy tới trang của nó; Điều đang đọc (các Điều bắt đầu trên trang hiện tại, không có thì Điều gần nhất phía trước) được đánh dấu "đang đọc" và tự cuộn tới khi mở sheet. Tài liệu không có unit `dieu` thì không có nút.
- Ô lọc theo số Điều (bàn phím số, không tự focus, không nhớ khi đóng): khớp đúng số trước rồi các số bắt đầu bằng chữ số đã gõ, như sheet tìm từ 1.42.2; "Điều 5", "dieu 5", "Ðiều 5" (Ð do OCR) và " 5." đều là 5. Ô lọc và dòng đếm ghim ở đầu sheet; gõ hay xoá thì danh sách cuộn về đầu.
- Kiến trúc: logic thuần `src/viewer/dieuToc.ts` (`buildToc`, `filterToc`, `readingEntries`), bộ nạp `src/viewer/loadToc.ts` (một sidecar qua snapshot kho đã cache, trả `null` khi thiếu sidecar, JSON hỏng hay kho bị giấu), hook `src/viewer/useDieuToc.ts` (không bao giờ trả mục lục của tài liệu trước), sheet `src/components/DieuTocSheet.tsx`. Sidecar chỉ đọc sau khi pane vẽ xong trang đầu (prop `onFirstPaint` mới của `PdfView`/`DocPane`), chỉ giữ danh sách Điều.
### Changed
- `findDoc` của `src/search/docIndex.ts` chuyển thành `findDocInKho` trong `src/storage/khoSnapshot.ts`, dùng chung cho chỉ mục một tài liệu và Mục lục (hành vi giữ nguyên).
### Notes
- Code ở phiên Claude cloud 21/10 (kèm review độc lập), kiểm trên máy ở phiên local cùng ngày. Đo trên dGen1: nút hiện chậm hơn trang đầu dưới 0,16 s với bộ luật (BLDS 689 Điều, sidecar 0,87 MB), dưới 0,85 s với sidecar nặng nhất kho (8,65 MB); `openDoc` và độ giật khi cuộn ngay sau khi mở không khác 1.42.4; cuộn sheet 689 hàng 0,95% khung giật.
- Kho QA: 72/182 tài liệu có `dieu`, 4.646 Điều; dòng đầu `text` luôn bắt đầu bằng "Điều N", 0 ca dính chữ "Điều 8Tên" hay "Điều 5 - Tên"; "CHƯƠNG" viết hoa trong `path` được nhận.
- Để lại: worker bắt các Điều được trích trong bài hội thảo thành unit `dieu` (8 tài liệu ở `Hình sự chung/Tài liệu tham khảo`), nên Mục lục của chúng là các Điều rời; trên màn 360 dp chữ gợi ý "Tới trang…" bị cắt khi có nút mới và tổng trang 3 chữ số; bốn Minor của review (gõ dở chữ "Điều", tên Điều OCR dính chữ, chuẩn hoá cả `text` trước khi cắt dòng đầu, `DocPane` chuyển tiếp `onFirstPaint` không có test đơn vị).
- Test phân trang của `DocSearchSheet` đếm hàng bằng selector thuộc tính thay cho truy vấn theo role (quá hạn 5 s khi cả bộ chạy song song trên máy bận), merge `15af40c`.

## [1.42.4] (2026-10-21): Dọn nốt review của bản kho bị giấu
### Fixed
- **Nhập lô dừng vì kho bị giấu thì mất số file đã vào** (review 18/10 #11): Gú gửi lại cả lô sau khi khởi động lại máy, mấy file đầu thành `[Môn] x (1).pdf`. Nay `importBatch` không ném lỗi mà trả số file đã vào cùng tên các file còn lại; màn kết báo "Đã nhập k/n file trước khi dừng" và kể tên tối đa 5 file cần gửi lại.
- **Lưu tiến độ lỗi một lần là trang đó không bao giờ được lưu lại** (review 20/10 #4): Viewer coi trang là đã lưu trước khi lưu xong. Nay `src/reading/progressSaver.ts` chỉ coi là đã lưu khi lưu thành công, chạy một lần lưu mỗi lúc (trang báo về trong lúc đó chỉ giữ trang mới nhất, vì `PdfView` báo trang ở mọi khung hình khi cuộn), và trang lưu lỗi chờ 2 giây mới thử lại để không liệt kê gốc kho mỗi khung hình lúc kho bị giấu.
- **`createDir` không xóa được bản trùng thì folder rỗng nằm lại mà không ai biết** (review 18/10 #10): nay trả `exists; could not remove the empty copy 'x'` (`SafNames.takenMessage`), "Thư mục mới" và sheet "Lưu vào…/Chuyển tới…" thêm câu "Còn sót một thư mục trống “x”, xoá giúp nha."
### Changed
- `KHO_HIDDEN` đổi thành `KhoUnreadableError` **một lần ở `src/plugins/saf.ts`** cho mọi lệnh gọi (bỏ `khoWrite` phải bọc từng chỗ; `migrate.ts` và `renameDir` trước đây sót). Plugin thô nằm ở `safNative.ts`; ESLint chặn app import `SafNative` (test được phép), và chặn `src/plugins` import `src/storage`. Lỗi giữ lỗi native làm `cause`. `KhoUnreadableError` chuyển sang `src/plugins/khoUnreadable.ts`.
- Lỗi lưu tiến độ khác lỗi kho bị giấu nay **ra logcat cả ở bản release** qua lệnh native mới `SafPlugin.logWarn` (tag `GuApp`, `adb logcat -s GuApp`). Không bật `loggingBehavior` của Capacitor: nó stringify và in nội dung mọi lệnh plugin.
- Nhập lô dò `_inbox` một lần cho cả lô (trước đây mỗi file một `ensureDir` và một lần liệt kê gốc); copy hỏng thì file sau dò lại. "Dựng lại chỉ mục" kiểm kho bị giấu bằng một lần liệt kê gốc (`assertKhoListed`) thay vì đi cả kho.
### Notes
- Test: kiểm `searchDocs` không sort danh sách chỗ khớp (theo dõi cả sort của typed array), và tỉ số thời gian so với một vòng lặp qua các đơn vị dưới 25 (đo 20/10: 7,6 lúc rảnh, 8,2 đến 9,4 khi chạy cả bộ, 79 với một `findIndex` theo tài liệu cho mỗi chỗ khớp); bỏ test so thời gian với `search` từng đỏ khoảng 1/3 lượt. Mock `@capacitor/preferences` gom về `src/test/fakePreferences.ts`; spy trả lại trong `afterEach`.
- Chưa kiểm trên máy: nhập lô (muốn thử phải nhập file thật vào kho QA), nhánh `createDir` không xóa được bản trùng.

## [1.42.3] (2026-10-18): Kho bị Android giấu thì báo khởi động lại máy, không chia đôi folder
### Fixed
- **Provider giấu cả kho thì app chia đôi folder** (dGen1 17/10, sau một lần boot lỗi; phát hiện ở Judexp, repo lấy plugin SAF từ đây). `com.android.externalstorage` không thấy `/storage/emulated` nên coi cả kho là ẩn: mọi folder liệt kê rỗng nhưng tạo folder vẫn được. Hệ quả ở bản cũ: `ensureDir("_inbox")` ra `_inbox (1)` (file share nằm ở chỗ worker không đọc), mỗi lần mở "Đi in" thêm một `_print (k)`, Trang chủ trống như mất hết môn, màn Tìm dựng lại chỉ mục từ kho rỗng, lưu tiến độ đọc đẻ `_reading-<id> (1).json`. Nay native (`ensureDir`, `createDir`, `writeFile`, `copyToDir`): provider trả bản mới tên `tên (k)` (hoặc không cho biết tên) mà danh sách đọc tươi không có `tên` thì xóa bản trùng rỗng, trả `KHO_HIDDEN`. JS đổi thành `KhoUnreadableError` (`src/storage/khoHidden.ts`); Trang chủ, "Đi in", modal Nhập file và nút "Dựng lại chỉ mục" báo "Khởi động lại máy rồi mở lại app", không ghi gì vào kho; chỉ mục tìm kiếm giữ nguyên.
- **"Thư mục mới" tên `slide` cạnh `Slide` ra `slide (1)` rồi chuyển tài liệu vào đó** (đĩa không phân biệt hoa thường như UBS1 và máy Samsung; sheet "Lưu vào…/Chuyển tới…" chỉ chặn trùng đúng hoa thường). Nay native xóa bản trùng, trả `exists`, sheet báo "Đã tồn tại". `writeFile` gặp file đã có khác hoa thường thì ghi vào file đó; `ensureDir` dùng lại `_Inbox` có sẵn thay vì coi là kho bị giấu.
### Notes
- Provider chỉ thay ký tự FAT không cho (vd `:` trong tên file share) thì không tính là trùng tên (`SafNames.mayBeRenamed`, có JUnit `SafNamesTest`).
- Lưu tiến độ đọc từ chối thẳng khi gốc kho rỗng (tài liệu đang đọc nằm trong kho), không dò bằng `ensureDir` vì mỗi lần dò tạo rồi xóa một folder thật.
- `renameDir` để nguyên: không với tới được khi kho bị giấu, `folderRepo` đã chặn trùng không phân biệt hoa thường.
- Chưa kiểm chứng được trạng thái provider giấu kho trên máy (không tái hiện được; dGen1 khỏi sau khi khởi động lại). Còn mở từ review: Cài đặt kiểm kho bằng cả lượt walk, `ensureKhoDir` chạy mỗi file khi nhập lô, `khoWrite` phải bọc từng chỗ gọi, `createDir` xóa bản trùng hỏng thì để lại folder mồ côi, số file đã nhập mất khi lô dừng giữa chừng, Viewer nuốt mọi lỗi lưu tiến độ, mock test lặp ở 11 file.

## [1.42.2] (2026-10-16): Tra "điều 3" ra đúng Điều 3 trước
### Fixed
- **Tra "điều 3" trong tài liệu, các Điều 30–39, 3xx đứng trên Điều 3 thật** (Gú bắt được trên Luật Thương mại 2005; tái hiện trên Luật Doanh nghiệp 2020 của kho QA: "Điều 3. Áp dụng Luật Doanh nghiệp…" đứng **thứ 11/18**). Nguyên nhân: chữ cuối của câu tra luôn khớp như tiền tố (người dùng có thể đang gõ dở), nên "3" khớp cả "34", "312"; sau đó xếp theo vị trí khớp rồi độ dài đoạn, mà Điều 3 kèm đoạn mở đầu nên dài hơn các Điều 3x chỉ có dòng tiêu đề. Nay xếp thành hai bậc: **chữ cuối khớp nguyên từ trước, khớp tiền tố sau**, trong mỗi bậc giữ thứ tự cũ (vị trí, độ ngắn, thứ tự trong kho). Áp dụng cả câu tra có ký hiệu ("15/5" xếp 15/5/2018 trên 15/52). Đoạn trích trên thẻ màn Tìm theo cùng thứ tự, nên vẫn trùng dòng đầu của sheet.
### Notes
- Không đổi chỉ mục, không đổi số đoạn khớp: chỉ đổi thứ tự.
- Luật DN 2020 bản VBHN có hai "Điều 3" (của luật sửa đổi ở tr.128 và của Luật DN ở tr.1); bản tr.128 ngắn hơn nên đứng #1, bản tr.1 #2. Giữ luật "đoạn ngắn trước" vì cả hai đều là Điều 3.

## [1.42.1] (2026-10-14): Slide cuộn tới cuối là đọc xong · "Có gì mới" gọn hơn
### Fixed
- **Cuộn tay tới cuối slide, chân trang dừng ở trang áp chót ("7 / 8")** nên slide đọc xong vẫn nằm mãi trong "Đang đọc dở" (thanh tiến độ không bao giờ đầy). Nguyên nhân: ở đáy, hai slide cuối cùng hiện trọn, bằng nhau thì luật "trang chiếm nhiều màn nhất" của 1.41.1 chọn trang trên. Nay **đã cuộn chạm đáy thì là trang cuối** (`pageInView`); trang vừa nhảy tới vẫn được giữ như 1.41.1 (nhảy tới 7 ở gần cuối vẫn là 7) cho tới khi người dùng kéo, và **một cú kéo nhả trang đang giữ thì đọc lại màn hình ngay**, kể cả khi ở đáy kéo không cuộn được (review bắt: deck 1.42.0 để lại ở "7 / 8" mở lại nằm sẵn ở đáy, vuốt mãi vẫn 7 / 8); tài liệu ngắn vừa trọn một khung (hoặc chỉ dư 1 px do làm tròn) không bị tính đọc xong khi mở. Tái hiện trên UBS1 với 1.42.0 trước khi sửa (cuộn lên 5 / 8, xuống đáy 7 / 8).
### Changed
- **Bảng "Có gì mới":** các nhãn Mới / Sửa lỗi / Cải thiện cùng một bề rộng (theo `em`, co giãn theo cỡ chữ hệ thống) → cột chữ ghi chú thẳng hàng.
- **Cài đặt → "Có gì mới"** thành một thẻ như các mục khác (icon, "Phiên bản X", chevron) thay cho dòng chữ xám ở cuối màn. Thẻ Cài đặt tách thành `SettingsRow` dùng chung (không đổi hình các thẻ cũ). Số phiên bản lấy một nguồn `__APP_VERSION__` (bỏ `App.getInfo()`; `versionName` Android vốn đọc cùng `package.json`).
### Notes
- Không đổi chỉ mục, không đổi dữ liệu đọc dở.
- Bộ e2e: bấm "Đã hiểu" tới khi hết (CrashNotice cũng có một nút "Đã hiểu", hai bảng có thể cùng hiện); test `WhatsNewNotice` chọn phiên bản theo vị trí trong `RELEASE_NOTES` nên không còn đỏ mỗi lần nâng version.
- UBS1: e2e 8/8 · 3 ph 18 s · $0 (không gọi model); lượt ngay sau cài (gặp bảng "Có gì mới") 8/8 · 3 ph 31 s.

## [1.42.0] — 2026-10-11 — "Có gì mới" ngay trong app
### Added
- **Bảng "Có gì mới"**: lần đầu mở app sau mỗi lần cập nhật, app tự hiện những gì thay đổi ở các bản Pé chưa xem (tối đa 3, mới nhất trước — bỏ qua bản nào cũng thấy). Đóng cách nào (Đã hiểu, Đóng, vuốt xuống, nút back) cũng tính là đã xem, lần sau không hiện lại.
- **Cài đặt → "Có gì mới · Phiên bản X"** (dòng phiên bản ở cuối màn nay bấm được): xem lại 3 bản gần nhất.
- Ghi chú viết tay bằng lời thường, giọng huynh nhắn cho Pé, nằm ở `src/whatsNew/notes.ts`; **test đỏ nếu phiên bản đang build chưa có ghi chú** — mỗi lần phát hành đệ viết nháp, huynh duyệt.
### Notes
- Không đổi chỉ mục, không đổi dữ liệu đọc dở. Máy chưa từng xem (lần đầu có tính năng) chỉ hiện ghi chú của bản đang chạy.
- Bộ e2e: lượt đầu sau khi cài bản mới, `toTab` tự bấm "Đã hiểu".
- Trước phát hành đã sửa 2 lỗi do review + kiểm trên máy bắt: đóng bảng bằng nút từng làm Trang chủ biến khỏi trình đọc màn hình (và làm đỏ lượt e2e đầu sau khi cài); kéo ngược để cuộn lên từng vô tình đóng bảng.
- UBS1: e2e 8/8 · 3 ph 19 s · $0 (không gọi model).

## [1.41.1] — 2026-10-10 — Đọc tiếp không còn trôi trang (slide) · trợ năng · lỗi nhỏ của 1.41.0
### Fixed
- **Slide trôi trang khi đọc tiếp.** Với tài liệu có trang thấp hơn nửa màn hình (slide 4:3, 16:9), mỗi lần rời đi rồi mở lại từ "Đang đọc dở" tài liệu nhảy thêm một trang (UBS1: 3 → 4 → 5 → 6). Nguyên nhân: Viewer đặt mép trên trang ở đầu màn hình nhưng lại lấy trang nằm ở GIỮA màn hình làm trang đang đọc và lưu nó. Nay trang đang đọc là **trang chiếm nhiều màn hình nhất** (bằng nhau thì trang trên), và sau khi nhảy/mở lại thì giữ đúng trang đó tới khi cuộn tay. Tài liệu khổ dọc (A4) đọc như cũ. Máy dính lỗi: màn dài như UBS1 (đo được) và — theo ước tính kích thước màn — S20 FE; màn vuông dGen1 không dính.
- **Nhảy tới trang cuối** (Tới trang, dòng trong sheet tìm-trong-tài-liệu) giờ ghi đúng số trang đó ở chân trang, kể cả khi trang cuối không cuộn lên được đầu màn hình, và kể cả khi bấm "Nhảy" lúc bàn phím còn mở (bản thử đầu của 1.41.1 ra "7 / 8" ở ca này — bắt được khi kiểm trên máy).
- **Dán một đoạn ≥ 256 chữ khác nhau** vào ô tìm không còn ra rỗng.
- **Xếp hạng màn Tìm** không còn bị tài liệu ảnh chưa OCR làm lệch (độ dài trung bình tính cả tài liệu không có chữ → tài liệu dày bị phạt quá tay, đủ để đảo hai thẻ).
### Changed
- **Thẻ kết quả màn Tìm hiện tên đã đổi** ("Đổi tên"), như Trang chủ và Viewer — trước vẫn là tên file.
- **Trợ năng** (trình đọc màn hình): dòng môn / thư mục / tài liệu trong bộ chọn khi chia đôi thành nút có nhãn ("Mở môn …", "Mở thư mục …", "Mở … ở khung dưới"); nút "Tìm"/"Đổi" trên thanh chia đôi hết bị giấu; thẻ "Đang đọc dở" thành nút "Đọc tiếp …, trang k / T"; nhãn thẻ kết quả có tên môn nên một file nằm ở hai môn không ra hai nhãn giống hệt. Nhìn bằng mắt không đổi gì.
### Notes
- Không đổi chỉ mục, không đổi dữ liệu đọc dở → **không máy nào phải dựng lại chỉ mục** vì bản này. (Máy đi từ 1.40.1 lên vẫn dựng lại một lần do 1.41.0.)
- Bộ e2e: 8 test (thêm test slide đọc tiếp và test nhảy trang cuối khi bàn phím mở), tất cả đi bằng nhãn — không gọi model, lượt lạnh cũng $0.

## [1.41.0] — 2026-10-06 — Tìm kiếm: gom kết quả theo tài liệu (hết lệch theo thứ tự môn)
### Changed
- **Màn Tìm toàn kho trả danh sách TÀI LIỆU thay vì 50 đoạn rời.** Trước đây tra một từ phổ biến chỉ ra môn đứng đầu A→Z: app gom tối đa 600 đoạn theo THỨ TỰ KHO rồi mới xếp hạng, mà kho QA có "Hình sự chung" chiếm 63% số đoạn — "dieu tra" không chạm tới Bộ luật TTHS, "hop dong" không chạm tới cả file "Hop_dong_Chuong_1_2_4" lẫn BLDS 2015 (đo 06/10: 17/30 câu chạm trần, 12 câu lệch nặng). Nay mọi đoạn khớp đều được đếm, dòng đầu ghi **"1.489 đoạn · 76 tài liệu"**.
- **Xếp tài liệu theo mật độ** (khớp nhiều so với độ dày của chính tài liệu — BM25), không theo đếm thô: tập tài liệu tham khảo dày cộp không còn chiếm đầu chỉ vì dày. "dieu tra" → Bộ luật TTHS, "hop dong" → Hop_dong_Chuong_1_2_4 rồi BLDS 2015, "vi pham hanh chinh" → Luật XLVPHC.
- **Mỗi thẻ một đoạn trích tiêu biểu** + "N đoạn"; chạm đoạn trích → mở đúng trang như cũ. **"Xem cả N đoạn ›"** → mở tài liệu ở trang đang đọc dở, sheet "Tìm trong tài liệu này" bật sẵn câu tra (bàn phím không bật). Số trên thẻ đúng bằng số trong sheet, đoạn trên thẻ là dòng đầu sheet. Hiện 20 tài liệu, nút "Hiện thêm tài liệu".
- **Sheet "Tìm trong tài liệu này" đếm chính xác** ("200 đoạn khớp", bỏ "50+") và vẽ 50 dòng mỗi lượt, nút "Hiện thêm 50 đoạn". Thứ tự giữ như cũ.
### Fixed
- **"Xem cả" vào một tài liệu đang mở sẵn ở tab khác** (vd đang đọc từ "Đang đọc dở" rồi sang tab Tìm): trước khi phát hành, sheet không bật và câu tra mất vì Ionic dùng lại trang Viewer đang sống. Nay link Viewer mang một mã dùng-một-lần, Viewer làm theo mỗi mã đúng một lần — chạm đoạn trích vào tài liệu đang mở cũng nhảy đúng trang; quay lại tab cũ không tự bật lại sheet.
- **Chạm một dòng trong sheet khi PDF dày chưa nạp xong** (dễ gặp vì sheet nay tự bật sẵn): trước rơi về trang đang đọc dở (UBS1: chạm "trang 69" ra trang 337). Nay lệnh nhảy được giữ tới khi PDF sẵn sàng.
- **Chạm lại đúng dòng/trang vừa nhảy** (sau khi đã cuộn đi chỗ khác) giờ nhảy lại được (lỗi có từ 1.39).
### Notes
- Chỉ mục `SCHEMA` 3 → 4: mỗi đoạn lưu thêm chuỗi chữ đã bỏ dấu để kiểm cụm liền nhau bằng một phép so chuỗi (nhanh ~50× cách tách từ từng đoạn) → **mọi máy tự dựng lại chỉ mục một lần** (UBS1 21,6 / 22,6 s, trước 18,8 s). Chỉ mục +~22 MB.
- UBS1: tra câu đủ từ ≤ 37 ms ("toi pham" 27–29 ms); gõ dở hai chữ cái như "th" (~99 nghìn đoạn khớp) 132–144 ms; bộ nhớ màn Tìm 263 → 304 MB (+41 MB, huynh duyệt); cuộn danh sách giật 0,41%, p95 11 ms. dGen1 (WebView 124): 269 → 347 MB (renderer +57 MB — WebView cũ tốn hơn ~1,5× như từ 1.38); bố cục thẻ trên màn vuông 720×720 ổn, "Xem cả" và nhảy trang đúng.
- Trần 400 từ cho tiền tố chỉ còn áp cho câu MỘT chữ đang gõ dở (1–2 chữ cái, ví dụ "d", "co"): ở các câu đó số trên thẻ có thể thấp hơn số trong sheet. Câu nhiều chữ như "dieu 2", "khoan 2" đếm đủ (bản đầu của nhánh còn cắt cả những câu này — review toàn nhánh bắt được, đã sửa trước khi phát hành).
- Đánh đổi đã chọn: tên trên thẻ vẫn là tên file (tên đổi bằng "Đổi tên" chưa hiện ở màn Tìm, như từ 1.38); một file nằm ở hai môn thì ra hai thẻ.

## [1.40.1] — 2026-10-05 — Tìm kiếm: ký hiệu dính vào chữ/số phải khớp đúng (huynh bắt được)
### Fixed
- **"35%" ra toàn "35".** Bộ tách từ vứt mọi ký hiệu → "35%" chỉ còn `35`, lại khớp kiểu tiền tố nên ra cả 35, 350, 135…; trong Luật doanh nghiệp 2020, 11 đoạn ra chỉ 6 đoạn có "35%" thật, bị xếp lẫn. Nay ký hiệu **dính vào chữ hoặc số** (`% / - + & ° §`, và `. , :` khi nằm GIỮA hai chữ/số) là **bắt buộc khớp đúng**: "35%" ra đúng 6 đoạn đó, "15/5" không còn lẫn "15.5"/"15,5cm", "15/" ra 15/5/2018, 15/2015… chứ không ra số 15 trơn.
- **Màn Tìm toàn kho không hiện tài liệu cuối kho** khi tra "35%": trần 600 ứng viên tính theo THỨ TỰ KHO, bị lấp đầy bởi các đoạn "35" trơn trước khi tới PLCTKD. Đoạn không chứa ký hiệu nay bị loại TRƯỚC khi tính vào trần.
### Notes
- **Không làm tràn kết quả khi gõ dấu câu:** "." hay "," đứng một mình vẫn ra rỗng; dấu câu cuối câu/đứng trước khoảng trắng ("điều 5.", "a, b") bị bỏ qua như cũ; ngoặc kép không tính.
- Văn bản viết "35 %" hay "15 / 5" (có dấu cách) vẫn khớp; `. , :` thì phải liền ("15.5").
- **Đánh đổi đã chọn:** nghiêm — "15/5" không khớp "15/05". Tô sáng đoạn trích vẫn chỉ tô phần chữ/số ("35", chưa tô "%").
- Kiểm bằng một lượt xác nhận trên ứng viên (như cụm liền nhau ở 1.39.2), **chỉ mục KHÔNG đổi** → không phải dựng lại. Trên sidecar thật: "35%" 6 đoạn trong ~5 ms.
- ~~Chưa sửa: tra số TRƠN rất phổ biến ("35") vẫn có thể bị trần 600 cắt theo thứ tự kho ở màn Tìm toàn kho~~ — đã sửa ở 1.41.0 (bỏ trần, gom theo tài liệu).

## [1.40.0] — 2026-10-04 — Tìm kiếm: nhãn mang Điều + sheet tìm-trong-tài-liệu giữ câu tra
### Changed
- **Nhãn kết quả mang Điều chứa nó:** "Khoản 2 · trang 38" → **"Khoản 2 · Điều 2 · trang 38"** (trong một luật Điều nào cũng có Khoản 2). Ghép từ `path` của sidecar, đi lên tới Điều gần nhất; không có Điều phía trên thì giữ nguyên nhãn (không kéo "Chương" vào). Áp cho cả màn Tìm toàn kho lẫn sheet "Tìm trong tài liệu này".
- **Sheet "Tìm trong tài liệu này" giữ câu tra:** chạm một kết quả → nhảy trang → mở lại sheet thì câu tra và kết quả vẫn còn (trước phải gõ lại). Nhớ theo từng tài liệu, trong lần mở Viewer đó; mở lại với câu cũ thì KHÔNG bật bàn phím để kết quả hiện ngay.
### Notes
- Chỉ mục tìm kiếm `SCHEMA` 2 → 3: nhãn ghép lúc dựng chỉ mục nên lần đầu vào màn Tìm sau khi cập nhật, **mọi máy tự dựng lại chỉ mục một lần** (dGen1 ~19,5 s / 180 tài liệu, có thanh tiến độ).
- Màn Tìm toàn kho (tab dưới) vốn đã giữ câu tra vì Ionic giữ trang sống — không đổi.

## [1.39.2] — 2026-09-07 — Tra nhiều chữ BẮT BUỘC liền nhau (Gú báo)
### Fixed
- **Tra nhiều chữ nay phải khớp NGUYÊN CỤM liền nhau.** Gú tra "là công dân" ra cả *"Lỗi kỹ thuật **là** lỗi… **đánh** máy… văn bản **công** chứng"*. Hai lỗi chồng nhau: (1) `search()` là AND thuần — đủ chữ ở bất kỳ đâu là khớp, cụm liền chỉ được ưu tiên khi xếp hạng; (2) gõ có dấu không thu hẹp được gì vì chỉ mục chỉ lưu dạng bỏ dấu (`công`/`cộng` cùng ra `cong`). Sửa (1) thì (2) tự hết phần lớn.
- **Tô sáng nguyên cụm thành một vệt** thay vì tô rời từng chữ.
### Notes
- **Không phình chỉ mục:** bảng token vẫn lọc thô, rồi `phraseAt()` xác nhận liền-nhau trên tập ứng viên. So theo TOKEN chứ không phải chuỗi con, nên "là,\ncông dân" (phẩy + xuống dòng) vẫn tính là liền. Lưu vị trí token vào chỉ mục bị loại vì phình mạnh (đang 24,6 MB).
- **Bẫy tự gây, sửa trong cùng beat:** trần quét `SCAN_CAP` đếm cả những đoạn bị loại bằng phép giao rẻ tiền → trần cháy sớm, kết quả tụt **50+ → 7** và phụ thuộc thứ tự tài liệu. Sửa thành **chỉ đếm việc đắt** (đoạn thật sự đem tách từ).
- Verify UBS1: đúng ca Gú báo trong Tìm-trong-tài-liệu **32 đoạn → 1 đoạn** (*"1. Là công dân Việt Nam không quá 70 tuổi; · Khoản 1 · trang 6"*).
- **Đánh đổi đã chọn:** tra nhiều chữ nay NGHIÊM — "sử dụng quy hoạch" không còn khớp *"sử dụng đất phải đúng quy hoạch"*. Chặt quá thì thêm mục "đủ chữ nhưng nằm rời", chưa làm vì chưa ai kêu.
- **Đây là bản đưa lên máy Gú ngày 08/09** — một APK mang cả 1.39.0, 1.39.1 lẫn bản vá này.

## [1.39.1] — 2026-09-07 — Dựng lại APK sau khi gỡ hàng "Đo hiệu năng"
### Fixed
- **APK v1.39.0 trên đĩa dựng TRƯỚC lúc gỡ hàng "Đo hiệu năng (debug)"**, rồi merge + tag mà quên dựng lại → cài lên máy thấy thiếu hẳn thay đổi vừa merge, nhìn số phiên bản không phân biệt được. Bump để hai APK khác nhau không mang cùng `versionName`. Không đổi code.
### Notes
- **Luật rút ra:** sửa code sau khi đã dựng APK thì **bump rồi dựng lại**, đừng dựng đè cùng số. Kiểm không cần cài: `unzip -p <apk> assets/public/assets/index-*.js | grep -c "<chuỗi mong đợi>"`.

## [1.39.0] — 2026-09-07 — Tìm trong một tài liệu (góp ý thật của Gú)
### Added
- **"Tìm trong tài liệu này" ngay trong Viewer.** Gú dùng v1.38.1 rồi phản hồi: tìm toàn kho tốt, nhưng đang mở một quyển thì muốn tra ngay trong quyển đó.
  - **Chế độ đơn:** icon 🔍 cùng hàng, bên trái ô "Tới trang…" — không thêm hàng riêng vì ăn ~40px vùng đọc, đáng kể trên màn vuông 480dp của dGen1.
  - **Chế độ split:** chữ "Tìm" cạnh "Đổi" trên vạch chia, tra **pane dưới** (pane tra cứu) đúng như Gú xin.
- Tài liệu là ảnh scan → sheet nói thẳng *"tài liệu này là ảnh chụp/scan — chưa tra được chữ"*, khác ca "không tìm thấy".
### Removed
- **Hàng "Đo hiệu năng (debug)" khỏi Cài đặt** — suốt v1.37→v1.39 đo bằng `adb dumpsys`/`gfxinfo`, chưa mở modal lần nào, mà đây là màn Cài đặt của Gú. **Chỉ gỡ lối vào:** bộ đo `src/perf/perf.ts` giữ nguyên (gỡ ra phải sờ read-path); `PerfDebugModal.tsx` không ai import nên Vite tree-shake khỏi bản dựng.
### Notes
- **Kết quả là SHEET ĐOẠN TRÍCH, không phải thanh ‹ › kiểu Ctrl+F** — lý do kỹ thuật: pdf.js vẽ ra canvas, không có lớp text nên **không tô sáng được chữ trên trang**; đoạn trích thay cho tô sáng.
- **Không dựng engine mới:** tái dùng `indexDoc` + `search` + `makeSnippet` của v1.38.0. Index MỘT tài liệu ≈ 50ms đọc + 30ms tách từ → Viewer không phải nạp chỉ mục toàn kho (~130 MB). `src/search/docIndex.ts`.
- **Hai bẫy React:** (a) đặt state đồng bộ trong effect để reset ô nhập → lint bắt; sửa bằng thân sheet có `key` theo tài liệu; (b) **`autoFocus` không ăn trong `IonModal`** → focus hoãn 350ms.
- Verify UBS1: đơn — "toi pham" ra 50+ đoạn, chạm nhảy đúng **trang 64/322**; split — tra đúng pane dưới (14 đoạn, "Slide 35 · trang 35"), không lẫn pane trên.

## [1.38.1] — 2026-09-05 — Không index câu đánh dấu trang ảnh như chữ thật
### Fixed
- **Câu đánh dấu trang ảnh scan bị index như nội dung** (lỗi của chính v1.38.0): 13 tài liệu QA / 12 Prod nằm trong chỉ mục như thể tra được, gõ gì cũng không ra mà không có dấu hiệu nào, lại đẻ token rác ("scan" khớp cả 13 tài liệu ảnh). `isReadableText()` nay loại cả chuỗi rỗng lẫn câu đánh dấu (khớp TIỀN TỐ `[trang ảnh scan`, vì đuôi `(trang N)` đổi theo trang).
### Added
- **Nói ra cho người dùng biết:** màn Tìm hiện *"đã đọc N tài liệu · M tài liệu là ảnh, chưa tra được chữ"*, và nhắc lại khi không tìm thấy gì. Đếm `imageOnly` = sidecar CÓ đơn vị nhưng KHÔNG đơn vị nào đọc được chữ (khác ca sidecar rỗng/hỏng — đó là lỗi worker).
### Notes
- Chỉ mục `SCHEMA` 1 → 2: mảnh cũ mang token rác, không vá tại chỗ được → mọi máy tự dựng lại.
- **Lần đoán đầu SAI:** đặt hằng số bằng chính chuỗi `'IMAGE_PAGE_MARKER'` — đó là **TÊN BIẾN bên worker**, không phải giá trị. Giá trị thật đọc từ sidecar: `"[trang ảnh scan — chưa có lớp văn bản] (trang 12)"`. Đã bổ sung giá trị vào `gu-library-sidecar-schema.md` (khớp 3 nơi).
- Ba nguồn độc lập cùng ra **13** trên kho QA: phiên worker đếm · `grep` trên máy · bộ đếm `imageOnly` của app. Gõ "scan" nay ra 6 đoạn thật ("Scandinavia").
- **Bản đưa lên máy Gú ngày 05/09** (mang theo cả 1.37.0 và 1.38.0).

## [1.38.0] — 2026-09-05 — Tìm kiếm toàn văn (mở Phase 2 lớp tri thức)
### Added
- **Màn Tìm tra thật:** gõ tới đâu tìm tới đó, kết quả là ĐOẠN TRÍCH tô sáng kèm môn/tài liệu/nhãn/trang; chạm là mở đúng trang (`/viewer/<uri>?p=N`). **Gõ KHÔNG DẤU ra kết quả CÓ DẤU** — yêu cầu gốc spec §7 ("dat dai" khớp `ĐẤT ĐAI`/`Đất đai`/`đất đai`).
- Cài đặt → **"Dựng lại chỉ mục tìm kiếm"**: chỉ mục là dữ liệu phái sinh, hỏng thì xoá dựng lại.
- `SafPlugin.listFolder` trả thêm **`size` + `lastModified`** trong cùng cursor (không tốn thêm vòng SAF) — dấu vân tay để chỉ đọc lại file đã đổi. **`-1` = provider không trả cột đó → coi là ĐÃ ĐỔI**, không bao giờ coi hai cái "không biết" là bằng nhau.
### Notes
- **Chỉ mục nằm trong IndexedDB của máy, KHÔNG vào cây Syncthing** (spec §4.3). **Chẻ theo tài liệu** (`DocShard`): đổi một file chỉ tách từ lại đúng file đó; kèm lối tắt "kho không đổi" khỏi đọc IndexedDB (thiếu nó đỉnh bộ nhớ 304 → 568 MB vì hai bản chỉ mục cùng sống).
- **Số đo UBS1 (kho QA 178 tài liệu · 147.777 đơn vị · 20,8M ký tự):** dựng lần đầu **14,0 s** (có màn tiến độ) · tra một từ **1–3 ms** · chỉ mục **24,6 MB** · bộ nhớ màn Tìm **303 MB** lắng, đỉnh **389 MB** (nền Home 174). dGen1: Home 250 → màn Tìm 433 MB.
- **Đọc sidecar bằng `Saf.readFile` (bridge), KHÔNG fetch** — đảo ngược suy đoán ban đầu: 8,7 s so với 14,2 s cho 178 file. **Luật: nhiều file nhỏ → bridge, một file lớn → fetch.** Chi tiết: `Docs/perf/2026-09-05-spike-search-index.md`.
- **Còn treo:** chỉ mục nằm lại RAM sau khi rời màn Tìm (~130 MB, Ionic giữ trang sống) · xếp hạng còn thô, trần 50 kết quả · cross-link tới Điều (spec §8) chưa làm.

## [1.37.0] — 2026-09-04 — Book Press raster (beat thí điểm gáy-sách-raster)
### Changed
- **Máy ép "Chưa phân loại" (`BookPress.tsx`) từ SVG tự vẽ → 3 sprite cắt từ MỘT tấm ảnh** (Higgsfield, nano-banana) bằng `scripts/make-press-sprites.py`. Lấy máy ép làm miếng nhỏ nhất kiểm được cả chất asset lẫn perf raster trên WebView mà không đụng kệ.
- **Trạng thái LIÊN TỤC theo số tài liệu** (bản SVG chỉ 3 nấc 0 / 1–4 / ≥5). Phép ánh xạ tách ra `src/home/press.ts` — thuần, 12 test.
### Notes
- **`PRESS_W` giữ đúng 83** như bản SVG: thử 122 rồi 88, cả hai đều bị `packShelves` đẩy xuống một tầng gần như trống.
- **Gate máy 6GB — A/B trên UBS1, 3 lượt mỗi bản:** PSS Home **173 → 174 MB** (nằm trong dải dao động 171–176) · giật khi cuộn kệ 0,40% → 0,41% · p95 11 ms cả hai · APK **+115 KB** → **raster không tốn thêm gì đo được.**
- **Ranh giới ảnh/code:** ảnh chỉ mang **vân + độ cong**; mọi thứ có kích thước phụ thuộc dữ liệu là code (lần đầu để gờ/khung trong ảnh → chồng đúp với thứ code vẽ).
- **Luật chữ nhỏ:** WebView âm thầm nâng chữ đặt bằng CSS lên ~8px → bảng đồng tràn. **Chữ < 8px BẮT BUỘC đi `<svg viewBox>`** (cỡ tính bằng user unit, không bị nâng).
- Prompt sinh ảnh gốc ghi ở ops doc §8.1 (ảnh gốc 6MB không commit). Lên máy Gú cùng bản 1.38.1 ngày 05/09.

## [1.36.0] — 2026-07-28 — Tuyến B / Beat B4c: thanh chia kéo được (BEAT CUỐI TUYẾN B)
### Added
- **Kéo vạch chia để đổi tỉ lệ hai pane.** Vùng chạm rộng cho ngón cái: vạch dày **22px** ở CẢ HAI trạng thái (trước là 5px — quá mảnh); khi đang có tài liệu tra cứu thì vạch mang thêm nút "Đổi" và vẫn kéo được. **Tay-nắm** (pill nhũ-kem) nay mới vẽ — B4a cố ý chưa vẽ vì lúc đó kéo chưa tồn tại.
- **Giới hạn: mỗi pane luôn ≥ 132px** (chốt theo màn hẹp nhất). Kéo quá tay → dừng ở giới hạn, không kẹt, không pane nào biến mất. Khung quá thấp → tự chia đôi thay vì kẹt.
### Notes
- **Tỉ lệ nhớ TRONG PHIÊN split và sống sót qua thao tác đổi tài liệu (B4b)** — state tách khỏi `bottomUri`. **CỐ Ý không nhớ qua lần mở app sau**: thoát split rồi vào lại → về 50/50 (hành vi đúng ở beat này, không phải lỗi).
- **Mượt thắng đuổi-theo-tay:** cập nhật bố cục gói trong `requestAnimationFrame`, tối đa **một lần đổi bố cục mỗi khung hình**, mẫu thừa bị bỏ. Đo trên Flip 4 với **giáo trình 398 trang** ở pane trên, kéo liên tục 30 giây: **687 khung · giật 2.18% · p90 8ms · p95 10ms · p99 14ms** — dưới ngân sách 16.7ms, nên **giữ được chế độ pane-đi-theo-tay**, không phải hạ xuống xem-trước-rồi-áp.
- Theo dõi cả **gập/mở & xoay** bằng `ResizeObserver` → giữ TỈ LỆ, tính lại pixel.
- **KHÔNG đụng read-path, KHÔNG đụng luồng đổi tài liệu B4b, KHÔNG đụng ba lớp nền** — `git diff` trên `safFile.ts`/`PdfView.tsx`/`DocPane.tsx`/`KhoRow`/`GuSheet`/`GuDialog` **rỗng**. Beat thứ **bảy** liên tiếp không phải sửa interface.
### Changed — sau QA huynh: thanh chia mỏng lại (38 → 22px)
- **BỎ tên tài liệu khỏi vạch chia.** Tên là thứ tự thêm ở B4b, không nằm trong yêu cầu nào; mà nội dung tài liệu đang hiện ngay bên dưới và Gú vừa tự tay chọn nó vài giây trước — giá trị thấp, giá phải trả là **12px chiều cao mỗi lần dùng split**. Vạch còn **tay-nắm + nút "Đổi"**. Kéo theo: bỏ luôn lượt đọc sidecar để lấy tên mỗi lần đổi tài liệu.
- Đã cân nhắc rồi bỏ: (a) chỉ thu chữ/icon → còn 28px, vẫn là dải chữ chiếm chỗ; (c) vạch thuần 14px + nút "Đổi" nổi đè lên pane dưới → mỏng nhất nhưng che nội dung và đẻ thêm một thứ trôi nổi.
- **Sàn 22px là theo VÙNG CHẠM để kéo, không theo chữ.** Chữ "Đổi" 12px nằm gọn trong 22px (dấu mũ chữ Ổ không bị cắt) → **không phải đổi sang icon** để lấy 4px cuối. Lợi thêm: hai trạng thái vạch nay **dày bằng nhau**, vạch không còn phình ra khi nạp tài liệu tra cứu.
- **Đã cân nhắc rồi bỏ icon thay chữ:** `swapHorizontalOutline` — icon "đổi" tự nhiên nhất — **đã có nghĩa "Chuyển" (di chuyển file sang thư mục khác)** ở `DocActionsSheet`/`FolderPage`; `refresh`/`reload` = làm mới, `syncCircle` = Syncthing. Không có icon nào rảnh mà đọc ra "đổi tài liệu tra cứu", trong khi chữ thì không mơ hồ và không tốn thêm pixel nào.
- Đo lại trên Flip 4: vạch **66 device-px = 22.0 CSS px** (trước 114). Kéo xuống/lên/về giữa đều dịch đúng theo tay, dày không đổi; bấm "Đổi" ra đúng màn chọn và **tỉ lệ đã kéo được giữ nguyên** qua lần đổi.

### Điểm quan sát (ghi, không điều tra — theo yêu cầu beat)
- **Đỉnh nhọn 709 MB của B4b KHÔNG tái xuất** dưới tải re-layout liên tục. Kéo 30 giây với tài liệu 398 trang: **531.5 → 601.7 MB (+70)**, thả tay 10 giây sau còn **594.4 MB**. Tăng đều và có trần, không có cú vọt.
### Đã biết — CHƯA giải, không thuộc phạm vi beat này
- **Xoay ngang: pane trên hiện TRẮNG** (khung không vỡ — vạch chia, tay-nắm, hai pane vẫn đúng chỗ; xoay về dọc thì nội dung trở lại đầy đủ, không hỏng vĩnh viễn). **Chưa quy được trách nhiệm**: `PdfView` không bị beat này đụng (diff rỗng), và **layout ngang/xoay vốn nằm trong danh sách "CHƯA làm" từ v1.27.0**. Đệ **không đối chứng với v1.34.0** nên không khẳng định là hồi quy hay có sẵn.

## [1.35.0] — 2026-07-27 — Tuyến B / Beat B4b: đổi tài liệu ngay trong split
### Added
- **Đổi tài liệu ở pane tra cứu mà KHÔNG thoát split.** Vạch chia hai pane khi pane dưới đang có tài liệu nay mang **tên tài liệu đó + nút "Đổi"**; bấm → về đúng màn chọn tài liệu SẴN CÓ (`DocPicker`) → chọn cái mới. Trước đây phải thoát split rồi vào lại; mỗi lần tra một điều luật là một vòng thoát-vào.
- Pane ĐỌC (trên) không bị đụng: giữ nguyên tài liệu, đúng trang, đúng trạng thái đọc.
### Notes — TUẦN TỰ, KHÔNG CHỒNG LẤN (ràng buộc chính của beat)
- Nút "Đổi" đưa `bottomUri` về `null` → `DocPane` cũ **UNMOUNT HẲN (nhả `bytes`)** rồi mới hiện màn chọn. **Hai tài liệu pane dưới KHÔNG BAO GIỜ cùng tồn tại** → đỉnh vẫn là 2 tài liệu như luồng cũ, KHÔNG phải 3. Đo xác nhận: bấm "Đổi" ở ca nặng nhả ngay **70 MB** (786.6 → 716.6 MB) TRƯỚC khi nạp cái mới. Đánh đổi đã chốt: có một nhịp trắng ngắn (màn chọn) — KHÔNG nạp trước cho mượt.
### Đo trên máy 6GB (Universal_Phone_1, RAM 5.75 GB) — PSS = tiến trình chính + tiến trình RENDERER
> **Cảnh báo phép đo:** WebView chạy renderer ở **tiến trình riêng** (`sandboxed_process0`); `dumpsys meminfo com.gulibrary.app` CHỈ đếm tiến trình chính nên **thiếu chỗ chứa bytes PDF** (lệch tới 5–6 lần). Mọi số dưới đây cộng cả hai tiến trình.

| Mốc | Chính | Renderer | Tổng |
|---|---|---|---|
| Vừa mở app | 113.0 | 87.1 | **200.1 MB** |
| Đọc đơn (61 MB) | 149.9 | 272.4 | **422.3 MB** |
| Vào split (61 + 20 MB) | 166.7 | 337.0 | **503.7 MB** |
| Ngay sau 1 lần đổi | 142.2 | 307.4 | **449.5 MB** |
| Sau 10 lần đổi | 124.8 | 306.7 | **431.5 MB** |

- **Ca nặng nhất** (pane trên PDF **214.5 MB** = lớn nhất kho, pane dưới **67 MB** = lớn nhì, rồi đổi sang 61 MB): đỉnh **828.9 MB**, không crash, PID không đổi, máy `status normal` (Free RAM 2.6 GB).
- **20 lần đổi liên tiếp**: 426.3 → 439.4 MB (**+13.1 MB**, ~0.68 MB/lần), dao động trong dải 424–439. Toàn bộ nhích nằm ở **renderer**; tiến trình chính PHẲNG (125.9 → 125.3).
- **Quy trách nhiệm — KHÔNG do beat này**: chạy lại đúng nhịp đó bằng **luồng CŨ** (thoát split → vào lại → chọn) 10 vòng ra **429.0 → 431.9 MB**, dao động 423.7–435.0 — **cùng dải, cùng mức trôi** với luồng mới (426.3 → 432.3). Chênh lệch nhỏ hơn biên độ dao động (~10 MB) nên không phân biệt được. Kết luận: trôi nhẹ là hành vi cache của Chromium/pdf.js **có sẵn**, không phải rò do đường đổi-tại-chỗ.
- **Chưa reclaim hết khi rời màn**: sau phiên nặng, về Home còn **335.6 MB** so với **200.1 MB** lúc mới mở (giữ ~135 MB). Ghi nhận để theo dõi — chưa đủ dữ kiện kết luận là rò hay cache chờ áp lực bộ nhớ mới trả.

## [1.34.0] — 2026-07-27 — Tuyến B / Beat B4a: Viewer (reskin)
### Changed
- **Header Viewer**: bỏ `paddingInline` mặc định của `IonTitle` → trả lại ~40px cho tên tài liệu dài (cùng cách đã dùng cho breadcrumb ở B2b.1). **KHÔNG hạ cỡ chữ theo độ dài tên**; rút gọn vẫn là đuôi `…` — dùng chung ngôn ngữ rút gọn với breadcrumb và phụ đề đọc-dở, không đẻ pattern thứ hai.
- **Thanh điều khiển đáy**: nền giấy + **vạch tiến độ đọc mảnh** (cùng ngôn ngữ với thanh tiến độ trên thẻ "Đang đọc dở" ở Home) + "Trang X / Y" serif + ô nhảy-trang tông kem + nút "Nhảy" bo tròn.
- **Trạng thái đang tải** (Viewer + `DocPane`): spinner nâu + chữ, canh giữa — thay dòng chữ trần.
- **Icon nút chia-đôi đổi theo chế độ** (feedback Gú): màn ĐƠN dùng **icon khung-chia-ngang** như bản vẽ (tự vẽ SVG — Ionicons không có glyph này: `browsersOutline` là hai cửa sổ chồng nhau, `contractOutline` là mũi tên thu gọn); đang SPLIT thì đổi sang `browsersOutline` (icon vốn dùng ở màn đơn) = "bấm để về một màn".
- **Vạch chia hai pane** trong split: gradient nâu + đổ bóng. **CỐ Ý không vẽ tay-nắm** — kéo đổi tỉ lệ là B4c, vẽ grip bây giờ là hứa một cử chỉ chưa tồn tại. **Tỉ lệ vẫn cố định 50/50.**
### Notes
- **KHÔNG đụng read-path** (`safFile.ts` stream/ArrayBuffer v1.26.0, probe file move/xóa) và **KHÔNG đụng logic split** — `git diff` trên `safFile.ts`/`PdfView.tsx` rỗng. **Ba lớp nền cũng không phải sửa một dòng** (diff `KhoRow`/`GuSheet`/`GuDialog` rỗng) — beat thứ **sáu** liên tiếp.
- **Không thêm cỡ chữ "Nhỏ"**: bản vẽ có 4 mức, app có 3 — thêm mức là tính năng mới, không phải áp da.
- Verify Flip4: tên tài liệu vừa đủ trong header (back + chia-đôi + cần-in vẫn còn chỗ) · footer mới + vạch tiến độ · split vào ra được, vạch chia sạch, pane dưới ra `DocPicker` · **đọc tới trang 36 → thoát → mở lại đúng trang 36**. 165 test.

## [1.33.0] — 2026-07-27 — Tuyến B / Beat B3: Thêm-Import · Tìm · Sync · trả nợ lề
### Changed
- **Sheet chọn môn → thư mục (8c/8d)** cưỡi lên vỏ chung `GuSheet`, nút lùi tầng cắm vào **`startSlot`** — đúng ca vỏ B2a dựng sẵn. Vì đây là **MỘT component** dùng cho cả hai đường vào (màn Thêm · "Chuyển tới…" ở Trong Môn) nên hai đường **không thể lệch hình nhau** — bảo đảm bằng cấu trúc, không bằng canh tay.
- **Màn Thêm (8b)**: header serif + thẻ giấy giải thích (icon trong ô nền) + nút nâu cao 48 + dòng nhắc đường vào còn lại (chia sẻ từ app khác — chỉ là chữ nhắc, không đẻ luồng mới). **Đường đi của file, quy tắc đặt tên và `_inbox/` GIỮ NGUYÊN TUYỆT ĐỐI.**
- **Modal Sync (10a/10b)**: vỏ `GuSheet` + thẻ giấy cho ô API key + danh sách thiết bị dạng thẻ-rời + **dùng lại `StatusPill` sẵn có** cho trạng thái kết nối/lỗi (không đẻ kiểu báo trạng thái mới). **Toàn bộ logic đồng bộ giữ nguyên**: đọc/ghi API key, `checkConnection`, `listOtherDevices`, chọn mini PC, ngưỡng, thông báo.
- **Màn Tìm (8e)**: áp da bề mặt rỗng (huy hiệu tròn + tiêu đề serif + câu giọng Gú).
### Changed (B3.1 — theo feedback Gú)
- **Màn Cài đặt lên thẻ-rời**: mỗi mục là một thẻ giấy — icon trong ô nền (Folder nâu · Đồng bộ xanh) + tiêu đề serif + giá trị + dòng gợi ý + chevron cho mục bấm được. Mục Đồng bộ hiện thêm **chấm trạng thái + nhãn**, dùng LẠI hook `useSyncStatus` và bộ nhãn của `SyncPill` (export `SYNC_MAP`) — **không đẻ nguồn chữ trạng thái thứ hai**. Trạng thái đặt DƯỚI tiêu đề chứ không nhét bên phải: nhãn của app ("Đã đồng bộ" / "Chưa thấy mini PC") dài hơn chữ "OK" ở bản vẽ nên tranh chỗ làm tiêu đề gãy hai dòng. Hành vi (chọn folder · mở modal Sync/Perf · đổi cỡ chữ) giữ nguyên.
- **Màn Tìm** đổi câu theo giọng Gú: "Đang phát triển tính năng này. Bấy giờ dợ mở theo Môn ở trang chủ nha!"

### Fixed
- **Trả nợ lề — ĐÓNG SỔ.** `className="ion-padding"` VÔ HIỆU trên `IonContent` (bài học v1.10.0) còn ở **`SyncSettings` · `SettingsPage` · `PerfDebugModal`** → vá cả ba sang biến `--padding-*`. Grep toàn `src/` nay **sạch, không còn ca nào**. Hai màn ngoài phạm vi reskin (`SettingsPage`, `PerfDebugModal`) chỉ được thêm lề — **không nhân tiện đổi hình, không sắp xếp lại**.
### Notes
- **Ba lớp nền KHÔNG phải sửa một dòng** (`git diff` trên `KhoRow`/`GuSheet`/`GuDialog` rỗng) — beat thứ **năm** liên tiếp. `startSlot` dựng ở B2a nay mới có người dùng đầu tiên và vừa khít.
- **Màn Tìm — nói rõ:** tìm-toàn-văn là **Phase 2, CHƯA có**. Nên màn này chưa hề có trạng thái "có kết quả" để mà giữ, cũng chưa có ô nhập; bề mặt vừa áp da là bề mặt rỗng DUY NHẤT của màn lúc này. Khi Phase 2 dựng tìm thật thì đây thành ca "không tìm thấy gì" và chữ phải đổi theo.
- Verify Flip4: màn Thêm · màn Tìm · modal Sync (bấm kiểm tra kết nối → pill xanh "Đã kết nối — Syncthing v2.0.11" + liệt kê đúng mini PC, tức logic thật vẫn chạy) · SettingsPage + PerfDebugModal có lề, layout không vỡ · sheet chọn đích qua "Chuyển tới…" (drill xuống → nút lùi hiện ở startSlot → lùi về đúng gốc). 165 test.

## [1.32.0] — 2026-07-27 — Tuyến B / Beat B2c: "Chọn hết / Bỏ chọn hết"
### Added
- **MỘT nút "Chọn hết / Bỏ chọn hết"** ở header chế độ chọn, cạnh "Đã chọn N" — một nút đổi nhãn theo trạng thái, KHÔNG phải hai nút cạnh nhau. Chỉ sống trong chế độ chọn; **KHÔNG phải lối vào** chế độ (vẫn chỉ vào bằng nhấn giữ). Tầng không có tài liệu nào thì không dựng nút (mà tầng đó cũng không vào được chế độ chọn, vì chỉ nhấn-giữ TÀI LIỆU mới vào).
- Hàm thuần + TDD `selectAll.ts` (`isAllSelected` · `toggleSelectAll` · `selectAllLabel`, +7 test → 165), theo đúng lối `folderSubtitle` ở B2b.
### Notes
- **Phạm vi "hết" = ĐÚNG tập tài liệu đang hiển thị ở tầng đang đứng.** KHÔNG đệ quy xuống cây con, KHÔNG gồm thư mục. Lý do đã cân và bác đệ quy: nó sẽ chọn cả tài liệu user không nhìn thấy, rồi "Xóa lô" báo N trong khi trên màn chỉ có vài cái — kho của Gú có cây rất sâu nên ca sai đó **mất dữ liệu thật**. (Nếu sau này tầng có lọc/sắp xếp thì "hết" vẫn tính theo tập SAU lọc, vì tập truyền vào chính là thứ đang bày ra.)
- **Không nới luật thư mục**: thư mục vẫn mờ và không nằm trong tập chọn, kể cả khi "Chọn hết". **Không đụng ba lớp nền** (`RowAction[]`, `SheetAction[]`, vỏ `GuSheet`/`GuDialog`) — vẫn chưa lần nào phải sửa.
- **Tập chọn không rò sang tầng khác**: trong chế độ chọn, thư mục không bấm được (B2b) và header không hiện breadcrumb → không có đường đổi tầng; back cứng thì thoát chế độ (back-60 v1.6.0).
- Verify Flip4: tầng 13 tài liệu + 1 thư mục → "Chọn hết" ra **đúng 13** (KHÔNG nuốt 6 tài liệu của thư mục con "Báo giấy"), dialog xóa lô báo "Xóa 13 tài liệu?", Hủy → **13 file còn nguyên trên đĩa**; nhãn lật đúng hai chiều; "Bỏ chọn hết" → 0 mà **vẫn ở trong chế độ**; header màn hẹp chứa đủ ✕ · "Đã chọn N" · nút, không tràn.
- **CHỜ XÁC NHẬN CÓ DÙNG**: đây là mục DUY NHẤT của cả Tuyến B không truy được về friction quan sát từ Gú (nó đến từ prototype). Ghi ở Ops doc §8; nếu vài tuần Gú không đụng thì gỡ — đường gỡ sạch: xoá `selectAll.ts`(+test) và khối nút trong header `FolderPage`, không có gì khác phụ thuộc.

## [1.31.0] — 2026-07-27 — Tuyến B / Beat B2b: Trong Môn (header/breadcrumb + chế độ chọn-nhiều)
### Changed
- **Breadcrumb áp da** (hành vi bấm-nhảy-tầng GIỮ NGUYÊN): tầng CHA nâu nhạt (là lối đi) vs tầng ĐANG ĐỨNG nâu đậm đậm (là chỗ mình ở); `…` từ dấu ba chấm trần thành **chip nền kem** cho thấy bấm được; popover tầng-cha-bị-nuốt lên tông giấy + icon thư mục + chữ serif. Luật rút gọn `…` và vùng chạm 44px KHÔNG đổi — vẫn dùng chung ngôn ngữ định vị với phụ đề đọc-dở.
- **Header chế độ chọn**: "Đã chọn N" với **N trong pill nâu** (đọc lướt ra ngay đang cầm bao nhiêu món); ✕ thoát chế độ như cũ.
- **Thanh hành động lô** theo tông nâu-giấy: nền giấy, **icon trên chữ** (đủ chỗ thở trên máy hẹp), In lô · Chuyển nâu, **Xóa đỏ-đất** như mọi bề mặt khác.
- **`KhoRow` thêm trạng thái `selected`** (mở rộng hợp lệ, KHÔNG đụng `RowAction[]`): hàng đang tick có nền nâu rất nhạt để tách khỏi hàng chưa chọn; `muted` nay cũng hạ độ mờ.
### Fixed
- **Chạm thư mục lúc đang chọn-nhiều vẫn điều hướng đi** → mất sạch lựa chọn đang dở. Nay trong chế độ chọn, thư mục **mờ + không bấm được + ẩn chevron** (lô chỉ áp cho tài liệu), đúng như thiết kế chế độ chọn.
### Changed (B2b.1 — theo feedback Gú trên máy thật)
- **Breadcrumb hết cắt mất tên đang đứng**: trước cả tầng cha lẫn tầng hiện tại cùng `flex: 0 1 auto` nên **co đều** → cắt luôn cái mình cần đọc ("… / Tài liệu tha / Báo g"). Nay tầng hiện tại co SAU CÙNG, tầng cha co TRƯỚC (trọng số 100 vs 1) — dư chỗ thì không ai bị cắt. Chật quá (tên cha + tên hiện tại > 26 ký tự) thì **bỏ hẳn tầng cha khỏi thanh, dồn vào `…`** — không mất lối đi vì popover vẫn liệt kê đủ. Bỏ luôn padding mặc định của `IonTitle` → trả lại ~40px cho tên. **KHÔNG hạ cỡ chữ theo độ dài tên** (sẽ đẻ quy tắc typography thứ hai, tên rất dài vẫn cắt, và đo theo pixel font là thứ đã lệch giữa hai máy ở v1.21.0).
- **Thư mục hết nhìn giống tài liệu**: hàng thư mục nay có **vạch nâu mép trái + icon trong ô nền nâu-nhạt + dòng phụ "N thư mục · M tài liệu"** (rỗng → "Trống"). Đếm **TRỰC TIẾP** con ngay dưới — đúng bằng thứ sẽ thấy khi chạm vào (dialog xóa vẫn đếm đệ quy vì trả lời câu khác). Số lấy từ cây `khoSnapshot` sẵn trong RAM, **không đọc thêm thư mục nào**. Tài liệu giữ một dòng — CỐ Ý không thêm "PDF · N trang" vì số trang buộc phải parse từng file, đúng thứ chuỗi perf v1.8/v1.26 đã dọn. `folderSubtitle` thuần + TDD (+3 test → 158).

### Notes
- **KHÔNG đổi hành vi lô**: một toast cho một lô · phản ánh từng tài liệu ngay khi nó xong ở tầng file · lô lỗi giữa chừng báo ok/lỗi như cũ. **KHÔNG có "Chọn hết/Bỏ chọn hết"** ở beat này (tách sang B2c — hồ sơ rủi ro khác).
- Verify Flip4: breadcrumb 4 tầng → `…` + popover liệt kê đúng 2 tầng cha, chạm nhảy đúng tầng; chạm tên tầng cha nhảy đúng, stack thu gọn; nhấn-giữ → chọn, đếm 1→2 đúng; thư mục mờ + chạm không đi đâu; dialog xóa lô đếm đúng, Hủy không mất gì; In lô → cờ in hiện. 155 test.

## [1.30.0] — 2026-07-27 — Tuyến B / Beat B2a: vỏ modal + sheet dùng chung
### Changed
- **Vỏ dùng chung `GuSheet`** (mới): mọi sheet/modal đi qua một khung — header (tên + nút đóng + chỗ cắm nút trái cho ca drill) và vùng nội dung **đúng lề** (vỏ tự set `--padding-*`, các màn khỏi nhớ). `variant='sheet'` (trượt đáy theo breakpoint) hoặc `'full'` (modal đầy màn). Kèm **`SheetActionList` + `SheetAction[]`** — song song `RowAction[]` của `KhoRow` (B1): danh sách nút do MÀN truyền vào, vỏ không biết nghiệp vụ → B3 cắm thêm hành động mà không phải sửa vỏ.
- **Vỏ dùng chung `GuDialog`** (mới): huy hiệu icon tròn (tone `danger` đỏ-đất trên nền đỏ nhạt / `brown`) + tiêu đề serif + mô tả + hàng nút Hủy-viền / xác-nhận-đặc. `ConfirmDialog` nay chỉ là lớp mỏng trên `GuDialog` — **giữ nguyên interface** nên mọi chỗ gọi (xóa tài liệu lẻ · xóa lô · xóa thư mục · thông báo chặn) không phải sửa.
- **`DocActionsSheet` · `MonActionsSheet` · `ColorPickerSheet` · `RenameModal`** chuyển sang vỏ chung. Gỡ được **hai bản chép nhau** của khuôn nút thẻ-rời (DocActionsSheet + MonActionsSheet cùng tự vẽ `card`). `RenameModal` GIỮ dạng modal (`variant='full'`) — KHÔNG dựng màn riêng dù prototype vẽ vậy (Reconcile Map xếp 9e vào nhóm reuse-chỉ-reskin).
- **Ô "Tên hiển thị" trong sheet ⋯ về tông giấy**: trước dùng viền `--ion-color-medium` (xám-xanh lệch tông) → nay viền xám nhạt + nền kem + tắt gạch-chân mặc định, cùng cách `NameField`; thêm nút X xoá nhanh.
### Fixed
- **`ColorPickerSheet` không có lề**: lại đúng ca `className="ion-padding"` VÔ HIỆU trên `IonContent` (bài học v1.10.0, đã tái xuất ở v1.29.0) — nay đi qua `GuSheet` nên hết.
### Notes
- **KHÔNG đổi hành vi**: đếm đệ quy khi xóa thư mục · chặn đổi tên khi còn file chờ dưới cây · đổi tên case-only đi 2 bước qua tên tạm · câu KHÔNG dọa "không hoàn tác" · hệ toast — giữ nguyên tuyệt đối. Ô nhập vẫn là `NameField` floating-label **TỰ VẼ** (v1.21.0), KHÔNG quay lại native Ionic (lệch ~14px giữa hai máy theo WebView).
- Verify Flip4: sheet ⋯ đủ 5 mục đúng thứ tự · dialog xóa tài liệu lẻ + xóa thư mục (đếm đệ quy đúng "10 tài liệu") · Hủy không mất gì trên đĩa · nút X xoá sạch field · Huỷ ở header đóng không lưu (tên thư mục còn nguyên trên đĩa) · "Chuyển tới…" mở không vỡ. 155 test.

## [1.29.0] — 2026-07-27 — Tuyến B / Beat B1: lớp hàng dùng chung + màn Đi in
### Changed
- **Lớp chung `KhoRow`** (mới) — MỘT hàng dùng cho **Đi in · Trong Môn · sheet chọn đích**: nền thẻ-rời giấy, tên serif, chỗ cắm `leading` (swatch màu môn / icon tài liệu / icon thư mục / checkbox) và `trailing` (`PrintMark` icon máy in nâu khi có cờ cần in · `PendingPill` ⏳ chờ mini PC xử lý · `StatusPill` · chevron · nút). Component CHỈ lo hình + khung vuốt; mọi hành vi (nhấn-giữ, chọn-nhiều, dialog, toast, thao tác file) vẫn ở màn gọi.
- **Vuốt trái: bỏ chữ, còn ICON + MÀU** (đánh đổi đã chốt) — in nâu · xóa đỏ-đất · ⋯ xanh rêu · đổi tên nâu. Danh sách hành động do màn truyền vào (`RowAction[]`), KHÔNG hard-code theo màn: Đi in 1 icon · tài liệu 3 · thư mục 2. `KhoRow` tự đóng slide trước khi chạy hành động → bỏ được đoạn `closest('ion-item-sliding')` lặp ở FolderPage (giữ đúng hành vi v1.6.0).
- **Màn Đi in**: nhóm theo môn nay có **swatch màu môn** ở header (đọc `_mon.json` — CÙNG nguồn màu gáy kệ Home, không suy từ tên); hàng "đã gom" mang pill xanh "Đã gửi đi in" + "Xong"; hàng chưa gom vuốt ra **đúng một icon thùng rác đỏ**. Nút chính giữ "Gom để in (N)".
- **Trong Môn + sheet chọn đích ăn theo lớp chung** (có chủ đích): hàng tài liệu/thư mục/chờ-xử-lý và các hàng môn/thư mục trong "Chuyển tới…" cùng một khuôn thẻ-rời.
### Fixed
- **Thẻ sát mép màn ở Trong Môn và sheet chọn đích**: cả hai dùng `className="ion-padding"` trên `IonContent` — **class này VÔ HIỆU trên IonContent** (bài học v1.10.0), nên hai màn đó xưa nay không hề có lề; chỉ đến khi có thẻ-rời mới lộ. Chuyển sang biến `--padding-*` (inset 16px khớp Home/Đi in). Kèm: nền `IonList` trắng lòi ra sau các thẻ → cho trong suốt; thẻ cuối màn Đi in bị footer che → chừa `--padding-bottom`.
### Notes
- **KHÔNG đổi hành vi một dòng nào**: luồng gom `_print/`, cờ cần in, dialog xác nhận, hệ toast giữ nguyên tuyệt đối. Vuốt-xóa ở Đi in vẫn chỉ **gỡ cờ cần in**, KHÔNG xóa file thật (theo code, không theo prototype). Verify Flip4 end-to-end: gom → 5 file vào `_print/` đúng tiền tố môn, bản gốc còn nguyên; "Xong" → file rời `_print/` + gỡ cờ. 155 test.

## [1.28.2] — 2026-07-26 — Fix Book Press tràn ra ngoài khung tủ
### Fixed
- **"Chưa phân loại" (Book Press) tràn ra NGOÀI khung tủ** thay vì tụt xuống tầng kệ dưới, khi tầng đang xét đã gần đầy. Gốc: `MonShelf` tính mảng bề rộng nhồi kệ bằng `spineWidth(số tài liệu)` cho MỌI môn — nhưng "Chưa phân loại" render bằng `BookPress` khổ **cố định 83px**, không theo số tài liệu. Press 4 tài liệu → nhồi tưởng 31px (vừa chỗ trống 76px) rồi vẽ 83px → **lòi ra 52px**. `shelf.ts` (`packShelves`) KHÔNG sai — nó nhồi đúng theo bề rộng được đưa vào. Sửa: export `PRESS_W` từ `BookPress`, dùng đúng nó cho ô "Chưa phân loại" khi nhồi kệ.
- **Chặn sách (bookend) cùng loại lỗi** (chiếm 16px thật mà bộ nhồi không biết → tràn nốt ở ca tầng cuối vừa khít): nay chỉ dựng bookend khi tầng cuối còn đủ chỗ.

## [1.28.1] — 2026-07-26 — Bảng màu môn: thay trọn 6 màu cũ bằng 8 màu "sách luật"
### Changed
- **`MON_PALETTE` thay HẲN (không cộng dồn)**: 6 màu cũ (nâu/be na ná nhau, khó phân biệt khi nhiều môn) → **8 màu đa dạng hue** vẫn trầm + bão hòa thấp hợp tông thư viện: đỏ rượu `#5C1F28`, xanh rêu `#2F4A33`, navy `#2E4864`, nâu đỏ `#6A3A2A`, xám than `#353335`, tím `#5E365A`, teal `#34585A`, nâu đậm `#4D2E1E`. Chỉ đụng **một mảng** — picker tạo môn (`CreateFolderModal`) + đổi màu (`ColorPickerSheet`) tự đọc; cả hai `flexWrap` sẵn nên 8 ô tự xuống 2 hàng, không tràn.
- KHÔNG đụng **hash-fallback** (bảng nâu trong `MonSwatch`) → môn CHƯA gán màu giữ nguyên; môn ĐÃ gán màu cũng giữ nguyên (`meta.color` explicit thắng) — đổi bảng không repaint dữ liệu sẵn có.
### Notes
- Đo trên máy: lo "màu tối bị chìm sau lớp sheen da" là **không đúng** — sheen có dải sáng ở giữa gáy nên NÂNG màu lên (xám than base `#353335` → tâm gáy render `rgb(56,54,56)`, sáng hơn hex gốc). Cả 8 màu lên gáy đọc rõ, chữ nhũ vàng tương phản tốt → không cần chỉnh hex. Verify Flip4.

## [1.28.0] — 2026-07-26 — Redesign Trang chủ: Tủ sách luật
### Changed
- **Danh sách môn → "Tủ sách luật"** (Beat 1 — khung + layout): khung tủ gỗ bao 4 cạnh, mỗi tầng là HỘC có chiều sâu (bóng đổ trong + ván đáy), gáy môn xếp đứng. Layout động thuần (`shelf.ts`, TDD): bề rộng gáy giãn theo số tài liệu (clamp min/max + cap), tự xuống dòng khi hết chỗ (greedy pack). Không đụng dữ liệu/điều hướng — chạm gáy vẫn mở môn như cũ.
- **Gáy sách "da thật"** (Beat 2 + tinh chỉnh): nền da nâu **tint theo màu môn** (dùng chung `monColor` với avatar — MỘT nguồn màu) + vân da (repeating-gradient) + sheen trụ tròn + gờ gân (hub) + khung nhũ vàng ĐÔI quanh **tên môn chạy dọc** (wrap nhiều cột thay ellipsis giữa chữ) + band đáy dập **SỐ tài liệu**. Tên gáy **bỏ tiền tố "Luật " + viết HOA chữ đầu** ("Luật hành chính" → "Hành chính"; `spineLabel` TDD). **Nơ pending** ló đầu gáy có **SỐ file chờ** — đếm cả `_inbox/` gốc kho (file import qua app) + file chưa-ghép trong cây môn (trước Beat 2 thiếu nguồn `_inbox` → không hiện nơ).
- **"Chưa phân loại" → Máy ép sách** (`BookPress` SVG) cuối kệ: 3 trạng thái theo số file (không / ít / nhiều giấy) + bảng đồng "Chưa phân loại · N tài liệu". (Beat 3a; tinh chỉnh Beat 3b: đổi nhãn từ "CHƯA ĐÓNG GÁY", thu ~10% cho bớt lấn tầng trên máy dọc.)
- **Cử chỉ nhấn-giữ gáy** (450ms) → **rút sách + sheet thẻ-rời** (`MonActionsSheet`, kiểu `DocActionsSheet`): Đổi màu / Đổi tên / Xóa. Chạm = mở môn (như cũ); phân biệt tap/long-press bằng cờ `fired` + hủy khi ngón di >10px (cuộn kệ không kích nhầm). "Chưa phân loại" không có menu. **Đổi màu** qua `ColorPickerSheet` (bảng `MON_PALETTE` sẵn) → ghi `color` vào `_mon.json` + đổi màu gáy ngay. Rename/Delete **tái dùng** `RenameModal`/`DeleteFolderConfirm` đã ship. (Beat 3a.)
- **"Đang đọc dở" → bìa da đóng gáy** + ruy-băng đỏ (Beat 3b): màu bìa **MIRROR màu gáy môn** của tài liệu (nhìn màu biết đang đọc môn nào; tài liệu "Chưa phân loại"/môn không rõ → màu trung tính). ≥2 tài liệu đọc dở → **các quyển xếp chồng sau ló mép** + link "Xem tất cả". **"Đi in" → card xấp giấy** (3 tờ lệch + dòng chữ giả) + pill đếm nâu. Header serif nâu + `SyncPill` ✓/⟳/⚠ giữ nguyên.
### Notes
- Reskin **lớp trình bày** — KHÔNG đụng reading-state (`_reading-*.json`) / print / sync / điều hướng / `shelf.ts`. Không dep mới, không token màu mới (dùng lại `monColor` + `MON_PALETTE`). Verify Flip4 đủ cụm + huynh QA 2 máy (Flip4 + ZFold3) + cuộn kệ nhiều tầng máy 6GB PASS.

## [1.27.0] — 2026-07-23 — Split-screen Viewer (MVP): xem 2 tài liệu song song
### Added
- **Chia đôi màn hình trong Viewer** (feedback Gú: xem slide bài giảng + tra điều luật song song, khỏi mở app khác). Nút trên header Viewer → chia 50/50 trên/dưới (điện thoại cầm dọc): **pane trên GIỮ tài liệu + đúng trang đang đọc** (component không remount qua toggle); **pane dưới** chọn một tài liệu khác trong kho để tra cứu → hai PDF hiển thị cùng lúc, **cuộn/lật độc lập**. Thoát chia đôi (nút header hoặc back cứng) → về pane trên full-screen đúng trang; tài liệu tra cứu bỏ đi.
- **Chỉ pane TRÊN ghi reading-state** ("Đang đọc dở"/nhớ trang). Pane dưới là tra cứu ngang — KHÔNG ghi, không làm bẩn "Đang đọc dở" (verify: cuộn pane dưới không cập nhật trang trong reading).
- Chọn file pane dưới bằng `DocPicker` (mới) — duyệt CÂY `khoSnapshot` có sẵn trong RAM (môn → thư mục con + tài liệu → chạm = chọn), KHÔNG gọi SAF mới, KHÔNG đẻ route điều hướng.
### Changed
- Tách `DocPane` (mới) = load + render một pane: read-path v1.26.0 (probe + guard-rỗng + stream) + `PdfView` (windowing/pinch-zoom) + **"chết cho đẹp" NGAY trong pane** khi file lỗi/move-xóa. Dùng chung cho pane chính (Viewer thường + split) lẫn pane tra cứu. Pane tra cứu lỗi → panda nút **"Chọn tài liệu khác"** (không đá cả Viewer về Home); pane chính + app vẫn sống (verify Flip4: xóa file pane dưới → panda pane dưới, top + app RUNNING).
- `ViewerPage` chuyển sang dùng `DocPane` cho pane chính (không đổi hành vi 1-pane: resume trang, footer nhảy-trang, pinch-zoom, tên hiển thị). `SadPandaState` thêm prop `action`/`compact` (tái dùng cho pane tra cứu). Back cứng Android: đang split → thoát split (nuốt), không rời Viewer.
### Chưa làm (chờ friction thật)
- Divider kéo đổi tỉ lệ; nhớ "file tra cứu gần nhất"; layout trái/phải khi xoay ngang; đổi file pane dưới tại chỗ (hiện thoát rồi vào lại). Spike bộ nhớ đã PASS Flip4 8GB + T616 6GB (2 pane render, 0 kill, không leak). **Gate trước khi ship cho Gú (không phải gate merge): verify S20 FE (res cao + 6GB) — ô chưa máy nào đo.**

## [1.26.0] — 2026-07-22 — Đổi read-path PDF: base64-qua-bridge → fetch local-server (trả nợ OOM v1.4.1)
### Fixed
- **File PDF nặng (~64MB) giờ MỞ được ở chế độ xem thường** — trước đây báo lỗi "file quá nặng" (nợ OOM v1.4.1). Gốc: `Saf.readFileBase64` đọc cả file rồi `Base64.encodeToString` dựng một **String base64 UTF-16 ~170MB** trên Dalvik/Java heap (cap ~256MB) → OutOfMemoryError TRƯỚC cả khi render. (Spike split-screen xác nhận đây là trần cứng cho cả single-viewer.)
### Changed
- `readPdfBytes` đổi transport: `Capacitor.convertFileSrc(content://…)` → `fetch` qua **WebViewLocalServer** của Capacitor. Server **STREAM** InputStream của content-URI (8KB/lần, KHÔNG dựng String, KHÔNG buffer cả file ở native); file chỉ materialize thành **ArrayBuffer trong renderer** (Chromium — không dính cap 256MB của Dalvik). Bỏ đường base64. Đo Flip4 mở file 64MB/398 trang: **Java heap 10MB** (trước cần alloc 170MB), PSS 226MB, logcat 0 read-OOM.
- **Guard "chết cho đẹp" cho read-path mới** (2 lớp): (1) native `Saf.probeReadable` mở thử file (openInputStream + chạm 1 byte, try/catch Throwable) GỌI TRƯỚC fetch — vì nếu để fetch chạm file đã move/xóa, local-server Capacitor ném `FileNotFoundException` KHÔNG bắt trong `shouldInterceptRequest` → **CRASH cả app** (main-process, `onRenderProcessGone` không đỡ; đo thật trên Flip4). Probe reject → JS throw → empty-state panda, app sống. (2) guard `arrayBuffer` rỗng (quyền SAF thu hồi → local-server trả 200 body rỗng, không throw) → cũng throw → panda thay vì trang trắng im lặng.
- CHỈ đổi `readPdfBytes` (`safFile.ts`) + thêm `probeReadable` native — `PdfView` (windowing/pinch-zoom/khử-chớp), `ViewerPage`, `onPageChange`/nhớ-trang GIỮ NGUYÊN. Lưới OOM renderer (`onRenderProcessGone` → recreate) vẫn còn làm lớp đỡ cuối. Native `Saf.readFileBase64` giữ lại (không còn dùng cho PDF). Không đụng split-screen. Không dep/token mới. Verify Flip4: file thường + 64MB render; file move-xóa → **panda, app KHÔNG crash** (trước fix crash); 0 read-OOM.

## [1.25.1] — 2026-07-18 — Fix đổi tên thư mục sang biến thể hoa/thường của chính nó ra "(1)"
### Fixed
- Đổi tên môn/thư mục con sang **biến thể CHỈ khác hoa/thường của chính nó** ("Luật Công chứng" → "Luật Công Chứng", "Slide" → "slide") trước đây ra **"… (1)"**. Gốc: đĩa Samsung case-insensitive → `renameDocument` thẳng sang tên đích bị coi là "đã tồn tại" (chính thư mục đang đổi) → provider tự đẻ "(1)". Nay khi phát hiện case-only (`isCaseOnlyChange`, TDD) → đổi **2 bước**: qua tên tạm duy nhất (`<tên>-gu-case-<timestamp>`, không đụng ai) rồi mới sang tên đích (FS lúc này thấy tên đích trống) → ra ĐÚNG tên, không "(1)". Lỗi có sẵn từ rename v1.22.0, lộ khi QA v1.25.0. Không đụng native, không dep mới.

## [1.25.0] — 2026-07-18 — Toast phản hồi cho thao tác đơn (giọng Gú)
### Added
- **Toast báo thành công cho MỌI thao tác ĐƠN** (trước đây chỉ thao tác LÔ mới có): đánh dấu/bỏ "cần in" 1 tài liệu, xóa 1 tài liệu, đổi tên 1 tài liệu, chuyển 1 tài liệu (màn duyệt); **đổi tên + xóa thư mục con** (màn duyệt); **đổi tên + xóa môn** (Home — trước Home không có hệ toast); **tick "cần in"** trong Viewer. `DeleteFolderConfirm.onDeleted` chỉ fire khi xóa THẬT thành công → không báo nhầm lúc bị chặn (còn file chờ).
### Changed
- Tách hệ toast 3 trạng thái của FolderPage (v1.11.0) thành **hook dùng chung `useGuToast()`** (`src/lib/useGuToast.tsx`) — giữ nguyên palette nâu/kem + animation (loading icon quay / success tích xanh / error đỏ đất, tự đóng 3s + nút X); Home + màn duyệt + Viewer cùng dùng, không fork.
- Câu toast đổi sang **giọng Gú thân thiện** ("… gòi nha!") đồng bộ cả đơn lẫn lô: "Đã đánh dấu cần in gòi nha!" / "Đã bỏ đánh dấu in gòi nha!" / "Đã xóa tài liệu gòi nha!" / "Đã đổi tên gòi nha!" / "Đã chuyển tài liệu gòi nha!" / "Đã xóa môn gòi nha!" / "Đã xóa thư mục gòi nha!"; toast lô cũng nhận đuôi "gòi nha!" cho đồng tông (câu lỗi giữ nguyên, thông tin). Không đụng dữ liệu/sidecar, không dep/token mới.

## [1.24.0] — 2026-07-18 — Định vị khi cây sâu: phụ đề rút gọn + avatar màu thuần
### Changed
- **Phụ đề "Đang đọc dở" định vị tới thư mục cha** (thay vì chỉ tên môn): hiện môn + đường dẫn thư mục con của tài liệu, **RÚT GỌN theo ĐÚNG luật `…` của breadcrumb** (tái dùng `folderHeaderTitle` v1.15.0/v1.20.0 qua helper mới `readingLocator` — KHÔNG viết logic định vị thứ hai). Tài liệu nằm thẳng trong folder môn → chỉ tên môn (không `/`/`…` thừa); sâu → "… / Cha / Hiện tại". Hai tài liệu cùng môn khác thư mục con giờ phụ đề KHÁC nhau, đọc ra được đang ở ngăn nào. Cả card Home (`ContinueReadingCard`) lẫn sheet "Xem tất cả" (`ReadingListSheet`); phụ đề dài → cắt gọn `ellipsis` một dòng, KHÔNG xuống dòng vỡ thẻ. **Màn "Đi in" KHÔNG đổi** (đã nhóm theo môn bằng header nhóm → nhét path vào từng dòng là lặp). Trade-off đã chấp nhận: hai thư mục con trùng tên ở hai nhánh (cùng ra "… / Buổi 2") không giải — full path vỡ layout Flip gập.
- **Avatar môn bỏ chữ cái, còn ô màu thuần** (`MonSwatch`): màu là thứ Gú chủ động gán qua picker màu môn (v1.5.0) và nhớ; chữ cái là thứ máy tự suy — thường trùng/sai với tên luật tiếng Việt (Công chứng / hành chính / Lao Động đều ra `L`). Bỏ cái tự-suy-sai, giữ cái người-chủ-động; gỡ luôn prop `icon` (override chữ) không còn cần. KHÔNG thêm quy tắc "đoán chữ thông minh" (strip tiền tố / initials) — mỗi quy tắc là một ổ ca-biên. "Chưa phân loại" giữ nguyên ô `?` viền gạch-đứt (mục built-in, không phải môn có màu). Trade-off: số môn > palette → màu lặp, CHẤP NHẬN (không tệ hơn nhiều ô cùng chữ `L`); không mở rộng palette beat này.
- Helper `readingLocator` (TDD, `folderHeader.ts`). Không đụng dữ liệu/sidecar, không dep/token mới. Backlog "nav chữ-bên-icon" (tab bar tùy biến) đóng sổ — sẽ không làm.

## [1.23.1] — 2026-07-18 — Empty-state thân thiện khi thư mục bị xóa từ máy khác
### Fixed
- Khi đang đứng bên trong một thư mục mà nó bị **xóa từ máy khác** (Syncthing rải về / worker) rồi mở tiếp thư mục con, màn duyệt trước đây hiện **dòng lỗi trần** ("Không đọc được thư mục: list failed: … FileNotFoundException…"). Nay thay bằng **empty-state panda buồn** (giống Viewer v1.14.0): panda + "Uh oh" + câu giọng-Gú **"Thư mục đã bị xóa gòi dợ iu! Nếu là xóa nhầm thì liên hệ chùn để khôi phục."** + nút **"Về Trang chủ"**. (Ca mở FILE trong thư mục bị xóa đã dùng panda này từ v1.14.0.)
### Changed
- Tách empty-state panda thành component chung `SadPandaState` (panda + tiêu đề + câu + nút về Home), dùng chung cho `ViewerPage` (không mở được tài liệu) và `FolderPage` (thư mục bị xóa) — không fork. Không đổi logic đọc/list, không dep/token mới.

## [1.23.0] — 2026-07-18 — M10b phần 2: xóa môn + thư mục
### Added
- **Xóa môn** (vuốt trái hàng môn ở Home → "Xóa" đỏ, cạnh "Đổi tên") và **xóa thư mục con** (vuốt trái hàng thư mục → "Xóa"). Hộp xác nhận (`ConfirmDialog` v1.13.0) **nêu SỐ LƯỢNG thật, đếm ĐỆ QUY cả cây**: "Bên trong … có N tài liệu và M thư mục con" (rỗng → "… đang trống", không "0 tài liệu"). KHÔNG dọa "không thể hoàn tác" (sai — có `.stversions`, và không phải giọng app; bài học v1.13.0) — nêu số lượng là đủ để Gú tự cân.
- **Xóa = xóa THẬT trọn cây trên đĩa** (`deleteDocument` trên dir = đệ quy cả file bên trong, gồm companion `.print.json`/`.display.json` → cờ đi-in + tên hiển thị dọn theo; `_print/` do worker tự lành). Reading entry của MÁY NÀY dưới cây → tombstone (`removeReadingSubtree`, cưỡi lên `removeEntry` v1.5.0 — không fork); entry máy khác trỏ path chết → `listReading` bỏ qua im lặng. Sau xóa không còn hàng ma ở Đang-đọc-dở / Đi-in.
- **CHẶN xóa khi còn file chờ ⏳** trong `_inbox/` dưới cây (kể cả thư mục con sâu) — worker mkdir-if-missing dựng lại thư mục ma. Hộp báo thân thiện 1 nút (`ConfirmDialog singleAction`), không thuật ngữ. App CHỈ đọc `_inbox` đếm, tuyệt đối không đụng. Helpers `foldCounts` (đếm đệ quy) + `deleteFolderMessage` (TDD).
### Changed
- KHÔNG thùng rác trong app — lưới an toàn là `.stversions` của Syncthing (~30 ngày, chốt từ v1.5.0). "Chưa phân loại" không có action Xóa (UI `onDelete` undefined). Component chung `DeleteFolderConfirm` (Home + màn duyệt); double-tap "Xóa" khi cây lớn được chặn (`busyRef`). Không đụng đổi tên v1.22.0, không dep/token mới.

## [1.22.0] — 2026-07-18 — M10b phần 1: đổi tên môn + thư mục
### Added
- **Đổi tên môn** (vuốt trái hàng môn ở Home → "Đổi tên") và **đổi tên thư mục con** (vuốt trái hàng thư mục ở màn duyệt → "Đổi tên") — cùng ngôn ngữ vuốt-trái v1.5.0, không pattern mới. Sheet đổi tên (`RenameModal`) điền sẵn tên hiện tại, nhãn "Tên môn"/"Tên thư mục" theo ngữ cảnh, nút "Lưu".
- **Rename THẬT** thư mục trên đĩa (`SafPlugin.renameDir` → `DocumentsContract.renameDocument`) — tên trong app khớp tên thật ở mini PC + Drive, KHÔNG dùng companion display-file (thư mục do Gú đặt → sửa cái thật). Companion `.print.json`/`.display.json` + cờ đi-in của tài liệu bên trong theo thư mục tự động (rename dir tại chỗ). Entry đọc-dở của MÁY NÀY tự dời theo (`renameReadingSubtree` đổi prefix path cả cây); entry máy khác trỏ path cũ → `listReading` lọc im lặng (sẵn từ v1.5.0).
- **Chặn đổi tên khi còn file chờ ⏳** trong `_inbox/` dưới thư mục (kể cả thư mục con) — vì tiền tố `_inbox/` trỏ tên cũ, worker mkdir-if-missing sẽ dựng lại thư mục ma. Báo thân thiện ("Đang có N file chờ xử lý ở đây, chờ chút rồi thử lại nhé"), không thuật ngữ. App CHỈ đọc `_inbox/` để đếm, tuyệt đối không ghi/migrate tiền tố (né race worker). Helper `parseInboxPath` (parse đủ tầng ngoặc) + TDD.
### Changed
- Ô nhập floating label tự-vẽ (v1.21.0) tách thành component chung `NameField`, dùng lại ở cả `CreateFolderModal` (Tạo) lẫn `RenameModal` (Đổi tên) — không fork, không quay lại floating-label native Ionic.
- Hàng thư mục con (v1.5.0 "không action") giờ mở đúng một action vuốt "Đổi tên"; long-press vẫn chọn-nhiều-tài-liệu, hàng thư mục vẫn không tick được (v1.6.0). "Chưa phân loại" không có action đổi tên (worker phụ thuộc). Tên qua `validateFolderName` (chặn `[ ] /` / đầu `_` / rỗng) như cũ. Không đụng breadcrumb v1.20.0, không dep/token mới.
- **Trùng tên KHÔNG PHÂN BIỆT HOA/THƯỜNG** (ở cả Tạo lẫn Đổi tên): đĩa Samsung case-insensitive nên "Slide" vs "slide" đụng nhau → provider tự đẻ `(1)`; giờ chặn theo case-insensitive (`toLowerCase`) → **không bao giờ ra `(1)`**. Câu báo theo ngữ cảnh (`dupFolderError`): "Môn đã tồn tại gòi dợ iu" / "Thư mục cùng tên gòi dợ iu".
- Swipe trên thẻ môn bo góc (Home): div bọc ngoài bo góc + `overflow:hidden`, `IonItem --border-radius:0` → thẻ và nút vuốt liền một khối (như `ReadingListSheet`), không hở góc.

## [1.21.0] — 2026-07-17 — Ô nhập tên floating label + fix chữ sai sheet "Môn mới"
### Fixed
- Sheet **"Môn mới"** (Home → `+` heading Môn học) trước đây placeholder ghi *"Nhập tên thư mục…"* dù đang tạo MÔN — chữ sai. Gốc: chuỗi hardcode dùng chung cho cả hai sheet. Nay nhãn/placeholder suy từ prop `noun` theo ngữ cảnh ("môn" ≠ "thư mục") → hết sai.
### Changed
- `CreateFolderModal` (dùng chung "Môn mới" + "Thư mục mới") đổi ô nhập sang **floating label TỰ VẼ** ở light-DOM (viền + nhãn do component dựng; `IonInput` chỉ lo phần nhập, trong suốt, KHÔNG viền/nhãn riêng), bỏ dòng nhãn tĩnh "Tên". Bốn trạng thái: **mặc định** (nhãn "Tên môn"/"Tên thư mục" canh GIỮA ô, không placeholder); **focus** (nhãn trượt lên viền, thu nhỏ + đậm, nền kem cắt viền, placeholder "Nhập tên môn…"/"Nhập tên thư mục…" hiện, viền/nhãn nâu `--gu-brown`); **đã nhập** (nhãn trên viền, placeholder ẩn); **lỗi** (viền/nhãn/dòng lỗi đỏ `--ion-color-danger`, GIỮ NGUYÊN chữ lỗi cũ). Trượt ~190ms ease-out, chỉ trượt-không-nảy. Thêm prop `noun` (HomePage="môn", FolderPage="thư mục"). **Lý do tự vẽ thay vì floating-label native của Ionic:** nhãn native nằm trong shadow DOM, canh bằng `translateY(100%)` phụ thuộc metric từng WebView → **lệch khác nhau giữa các máy** (đo thật: Z Fold 3 WebView 150 vs Flip 4 WebView 149 lệch ~14px, không host-CSS nào hoà giải được vì không chạm được shadow). Nhãn tự vẽ canh giữa bằng `top:50% + translateY(-50%)` THẬT → render **giống hệt mọi WebView** (đo lại: cả hai máy lệch ~−0.7px, đồng nhất). KHÔNG đổi luồng validate/tạo (nút "Tạo" vẫn không disable, bấm rỗng vẫn báo đỏ); KHÔNG trạng thái disabled; phần Màu môn giữ nguyên; không dep/token mới.

## [1.20.0] — 2026-07-17 — Breadcrumb header bấm-nhảy-tầng
### Added
- Header màn duyệt thư mục (FolderPage) giờ **bấm-nhảy-tầng**: chạm tên một tầng cha → nhảy thẳng lên thư mục đó (tầng cuối đang đứng KHÔNG bấm). Khi cây sâu >2 tầng, prefix **`…`** bấm được → mở `IonPopover` liệt kê ĐỦ + đúng thứ tự các tầng cha bị nuốt (kể cả tầng môn), chạm một mục = nhảy tới. Component mới `src/components/HeaderBreadcrumb.tsx` — giữ NGUYÊN quy tắc rút gọn `folderHeaderTitle` v1.15.0 (1 tầng=môn / 2=`Môn / Thư mục` / ≥3=`… / Cha / Hiện tại`), chỉ thêm khả năng bấm. URI mỗi tầng resolve qua `khoSnapshot.folderByPath`; tầng cuối = URI hiện tại. Nhảy tầng dùng `useIonRouter().push(path, 'back')` → **thu gọn stack** (unwind tới view tổ tiên đã có) nên back từ tầng vừa nhảy về đúng CHA của nó, KHÔNG quay lại tầng sâu vừa rời. **Chỉ nhảy LÊN** — không dropdown thư mục con, không nhảy ngang anh-em (cân nhắc, quyết không làm; thiết kế hiện tại là tập con, nâng cấp sau không phải làm lại). Vùng chạm mỗi tầng `min-height:44px`; header `overflow:hidden` + ellipsis tầng cha/hiện-tại → không tràn/xuống dòng trên Flip gập. Không dep/token mới, không đụng luồng dữ liệu/listing. Back arrow + tab bar giữ nguyên (không thêm icon Home).

## [1.19.0] — 2026-07-13 — App nhận file ảnh (jpg/png/webp) vào kho
### Added
- Mở các đường nhập sẵn có để nhận thêm **ảnh** (jpg/jpeg/png/webp) — Gú chụp/lưu ảnh bài báo đưa vào kho như mọi file. Ảnh đi ĐÚNG luồng import cũ (chọn/nhận môn → áp tiền tố `[Môn]` → dedup `(1)` → vào `_inbox/` → badge ⏳), không luồng riêng. Thay đổi thuần native 3 điểm: (1) `SafPlugin.mimeForName` map `image/jpeg|png|webp` (mime khớp đuôi để SAF provider giữ đuôi, không gắn `.tmp` → worker mới nuốt); (2) `SafPlugin.pickFiles` whitelist thêm 3 mime ảnh (picker "Chọn file từ máy" cho chọn ảnh); (3) `AndroidManifest` intent-filter SEND/SEND_MULTIPLE thêm 3 mime ảnh (app hiện trong share sheet Gallery). Whitelist LOẠI CỤ THỂ (không `image/*`) → né HEIC/gif worker chưa xử sẽ kẹt ⏳. JS-side ext-agnostic sẵn (prefix/importBatch/badge không lọc đuôi) — không đổi. **Coupling deploy: worker phải xử ảnh→PDF TRƯỚC khi bản này lên Prod, nếu không ảnh nằm ⏳ vô hạn.** Không OCR, app KHÔNG xử ảnh.
### Fixed
- **Chống tạo trùng `_inbox (k)` + môn biến mất** (lỗi tiềm ẩn pre-existing, lộ ra khi nhập nhiều ảnh liên tiếp): khi worker/Syncthing vừa xóa+tạo lại `_inbox`, cache `DocumentFile.findFile` trả stale → `ensureDir` tưởng chưa có → `createDirectory` → Samsung auto-dedup ra `_inbox (1)`, `(2)`… File vào đó thành mồ côi (worker chỉ quét `_inbox`) và snapshot coi `_inbox (k)` là môn rồi throw → **cả danh sách môn biến mất** (data KHÔNG mất, chỉ hiển thị rỗng). Ba lớp sửa: (1) `SafPlugin.ensureDir` dò con bằng cursor `DocumentsContract` TƯƠI trước khi tạo (né cache stale) + nếu vẫn bị dedup thì xóa bản rỗng, trả bản gốc → không bao giờ đọng `_inbox (k)`; (2) `buildSnapshot` lọc môn theo tiền tố `_` (`!startsWith('_')`) thay vì so đúng `_inbox`/`_print` → folder hệ thống không bao giờ bị nhầm là môn; (3) `buildSnapshot` bọc try/catch TỪNG môn → một folder URI stale chỉ rớt đúng môn đó ở lần tải này, không giật sập toàn bộ danh sách. (Đợt churn cực đoan còn có thể làm DocumentsProvider của OS trả cursor rỗng tạm thời — dọn bằng reboot; ba lớp trên chặn nguồn churn nên không tái diễn.)

## [1.18.0] — 2026-07-11 — Popup nhập xong thêm nút "Thêm tiếp"
### Added
- Popup "Đã nhập N/N file" (luồng chọn-file-từ-máy) thêm nút **"Thêm tiếp"** (secondary, `fill="outline"`) cạnh "Xem kho" (giữ vai primary). Bấm → đóng popup → mở lại đúng file picker của nút "Chọn file từ máy" (tái dùng `pickFiles`, không luồng nhập mới) → nhập nhiều đợt liên tiếp không phải quay lại màn Thêm. Đóng modal HẲN rồi mới mở picker qua `IonModal.onDidDismiss` + cờ `pendingAddMore` (né picker bị nuốt sự kiện trên Capacitor nếu bật khi modal chưa đóng hết). `onAddMore` là prop **optional** → luồng share (ShareReceiver) không truyền nên giữ nguyên 1 nút "Xem kho". Không dep/token/component mới.

## [1.17.0] — 2026-07-08 — Heading "Đang đọc dở" thêm lối vào "Xem tất cả ›"
### Added
- Heading "Đang đọc dở" (Home) thêm nhãn **"Xem tất cả ›"** bên phải (đối xứng vị trí "+" của heading "Môn học") → mở đúng sheet danh sách đầy đủ đã có (v0.8.0). Chỉ hiện khi **≥2** tài liệu đang đọc dở (1 cái đã nằm ở card, mở sheet 1 dòng là thừa). Chevron `chevronForward` = ngôn ngữ "drill/mở list" (như cuối mỗi hàng môn), tách bạch với chip mũi tên "đọc tiếp" trên card (v1.16.0). Tái dùng token nâu `--gu-brown`, không token mới.
### Changed
- Bỏ lối vào "tap khu vực heading" mơ hồ cũ (`<div onClick>` bọc cả cụm) → thay bằng nút "Xem tất cả ›" rõ ràng, tránh hai lối chồng chéo. Chạm card vẫn = đọc tiếp (card tự `stopPropagation`).

## [1.16.0] — 2026-07-07 — Card "Đang đọc dở" thêm affordance đọc-tiếp
### Added
- Card "Đang đọc dở" (Home) thêm **chip tròn kem-mờ + mũi tên kem** (`arrowForward`) ở góc phải → tín hiệu "bấm để đọc tiếp" (CTA mời bấm, tương phản trên nền nâu đậm). Card vẫn là MỘT button tổng (chạm bất kỳ đâu = đọc tiếp); chip chỉ là affordance thị giác. Tái dùng `--gu-cream`, không token mới.

## [1.15.0] — 2026-07-07 — Header động theo path (Option C)
### Changed
- Header màn duyệt môn/thư mục **theo vị trí thật** thay vì hardcode "Môn / Chương": cấp 1 = tên môn; cấp 2 = "Môn / Thư mục"; cấp ≥3 = "… / Cha / Hiện tại" (giữ 2 tầng cuối để header hẹp Flip gập không tràn). `src/storage/folderHeader.ts` (`folderHeaderTitle` pure + TDD 6 test) từ relPath. CHỈ đổi text tiêu đề — không breadcrumb bấm-nhảy; back arrow giữ nguyên.

## [1.14.2] — 2026-07-07 — Căn lề ngang: Tìm / Thêm / Môn mới
### Fixed
- 3 màn Tìm / Thêm / sheet "Môn mới" nội dung dính sát mép → dùng biến `--padding-start/end` trên `IonContent` (class `ion-padding` VÔ HIỆU — cùng bệnh Home v1.10.0) → lề ngang 16px khớp Home; nút "Chọn file từ máy" không còn tràn.

## [1.14.1] — 2026-07-07 — Toast "back lần nữa để thoát" khớp palette
### Fixed
- Toast xác nhận thoát ("Nhấn back lần nữa để thoát") dùng palette neutral hệ toast v1.11.0 (`color="primary"` + `cssClass="gu-toast"` → nền nâu `#553B08` + chữ kem) thay nền xám mặc định Ionic. Toast neutral (không icon trạng thái); KHÔNG đổi luồng back-exit.

## [1.14.0] — 2026-07-07 — Empty-state khi không mở được tài liệu
### Changed
- **Thay dòng lỗi trần trong Viewer bằng empty-state tử tế** (khi v1.4.1 phát hiện OOM/file quá nặng): minh họa **panda buồn** (`src/assets/gu-mascot-sad.svg`, mascot app mặt buồn) căn giữa + tiêu đề "Uh oh" + câu thông báo giọng-Gú (GIỮ NGUYÊN lời) + nút **"Về Trang chủ"** (nâu bo tròn) → `history.push('/home')`.
- Bỏ nhãn kiểu "404" (sai ngữ cảnh — lỗi mở file, không phải 404). Palette + typography app (nền giấy, tiêu đề Merriweather, thân Montserrat).
### Notes
- CHỈ đổi lớp hiển thị lỗi; KHÔNG đụng cơ chế phát hiện "không mở được" của v1.4.1 (`readFileBase64` catch Throwable → setErr).
> Verify Flip 4 (temp-force err): empty-state panda nét (SVG vector) + "Uh oh" + câu cũ + nút; "Về Trang chủ" → Home. 113 test. Chờ verify 2 máy.

## [1.13.0] — 2026-07-06 — Xác nhận trước khi xóa (chống lỡ tay)
### Changed
- **Dialog xác nhận trước khi xóa** tài liệu — cả xóa lẻ (sheet "Tài liệu"/vuốt → Xóa) và xóa lô (chọn nhiều → Xóa). `src/components/ConfirmDialog.tsx` (IonModal nhỏ giữa màn, palette app): icon cảnh báo tròn (đỏ đất trên nền đỏ-đất nhạt) + tiêu đề + mô tả + **Hủy** (viền nhạt) / **Xóa** (đỏ đất nhấn mạnh). Bấm Xóa → chạy luồng xóa hiện có (v1.11.0 toast loading→success); Hủy → đóng, không xóa gì.
- Tiêu đề động: lẻ "Xóa tài liệu này?"; lô "Xóa {n} tài liệu?".
- **Bỏ text "không hoàn tác"** (kho có versioning Syncthing ~30 ngày — M8): mô tả trung tính + nhắc nhẹ "Vẫn khôi phục được từ bản sao đồng bộ (~30 ngày)". Thay 2 `useIonAlert` cũ (text dọa "Không hoàn tác").
### Notes
- Confirm chèn TRƯỚC loading toast; KHÔNG đổi logic xóa file bên dưới (runDelete/runBatchDelete v1.11.0 nguyên).
> Verify Flip 4: dialog lẻ "Xóa tài liệu này?" + lô "Xóa 2 tài liệu?" khớp mockup (icon + palette + Hủy/Xóa); Hủy → file còn nguyên trên đĩa. 113 test. Chờ verify 2 máy.

## [1.12.0] — 2026-07-06 — Modal import có tiến trình + Hủy
### Changed
- **Thay overlay "Đang nhập N/T…" (IonLoading v1.9.0) bằng modal tiến trình** (`src/import/ImportProgressModal.tsx`, dùng `IonModal` có sẵn): vòng % (SVG) + "Đang nhập {i}/{tổng}…" + "Vui lòng không tắt ứng dụng." + nút **Hủy**. Xong → modal success: dấu tích xanh + "Đã nhập {ok}/{tổng} file" + phụ đề + nút **Xem kho** (đóng modal, về Trang chủ). **CHỈ một điểm kết** — bỏ toast xác nhận lặp lại sau đó.
- **Hủy** = dừng nhập các file CÒN LẠI ở **ranh giới giữa hai file** (không cắt ngang file đang copy), GIỮ nguyên file đã nhập xong (không rollback): `importBatch` thêm `shouldCancel?()` kiểm ở đầu mỗi vòng → `break`.
### Notes
- Không đụng logic import/worker/baseline `.tmp`; chỉ đổi lớp UI + thêm khả năng dừng vòng lặp ở ranh giới file. % dựa trên tiến trình copy N/T (local ~150–230ms/file, copy-bound). Palette nâu/kem; ring nâu, tích xanh rêu.
> Verify Flip 4 (modal forced-open): importing (ring 60% "Đang nhập 3/5…" + Hủy) + success (tích xanh "Đã nhập 5/5 file" + Xem kho) khớp mockup. 113 test. Chờ verify 2 máy thật (picker → nhập → Hủy giữa chừng → Xem kho).

## [1.11.0] — 2026-07-06 — Toast lô 3 trạng thái (loading → success/error)
### Changed
- **Lô Xoá / Chuyển: toast 3 trạng thái** (một `IonToast` controlled morph, đúng 1 toast/lô — khớp coalesce v1.9.0): Loading = icon reload XOAY + "Đang {xoá|chuyển} {n} tài liệu…", bám tới khi lô resolve, KHÔNG X/không auto; Success = tích xanh rêu + "Đã {xoá|chuyển} {n} tài liệu", tự đóng 3s + nút X; Error (lô có lỗi) = "Đã {xoá} {x}/{n} · {y} lỗi", tự đóng + X. `{n}/{x}/{y}` từ số thật.
- **Lô In**: chỉ Success "Đã đánh dấu {n} cần in" (thao tác nhanh, không loading).
- Mở RỘNG toast Ionic (không hệ toast song song): nền nâu `#553B08` + chữ kem (`color="primary"` + contrast có sẵn); phân biệt trạng thái bằng MÀU ICON (`::part(icon)`: loading kem xoay, success `#90ab63`, error `#d6805c`); nâng toast lên trên thanh nav bằng `transform` host (`src/theme/toast.css`).
### Notes
- KHÔNG đụng logic xoá/chuyển/in tầng file (per-doc try/catch v1.6.0 + phản-ánh-tức-thì v1.9.0 giữ nguyên); chỉ đổi lớp thông báo.
- Ghi chú kỹ thuật: spinner qua `IonicSafeString` (HTML trong message) bị Ionic lọc → dùng icon reload xoay; toast lift bằng `transform` host (margin trên `::part(container)` chỉ đẩy nội dung, lộ dải nâu trống → cao lêu nghêu).
> Verify Flip 4: loading (reload xoay + "Đang xóa N…"), success (tích xanh + "Đã xóa N tài liệu" + X), compact + nằm trên thanh nav, palette nâu/kem. 113 test. Chờ verify 2 máy + trạng thái error/chuyển/in.

## [1.10.0] — 2026-07-06 — Nav "bung khi active" + tinh chỉnh lề
### Changed
- **Thanh nav dưới kiểu "bung khi active"** (`src/theme/nav.css`, CSS thuần — KHÔNG đụng điều hướng): inactive = chỉ icon, nâu-xám nhạt, hẹp (`flex-grow:1`); active = bung rộng (`flex-grow:1.9`), icon + chữ **nâu accent** (`--gu-brown`, KHÔNG trắng), chữ fade-in + trượt (`translateX -12px→0`), underline ngắn = bề rộng chữ (`scaleX 0→1`), icon bounce (overshoot). Chữ inactive ẩn bằng `max-width/opacity` (KHÔNG `display:none`) → screen-reader vẫn đọc đủ 4 nhãn.
- **Trang chủ + sheet "Đang đọc dở"**: sửa lề thẻ + header. `IonContent` dùng biến `--padding-start/end` (class `ion-padding` VÔ HIỆU trên IonContent → trước đó thẻ sát lề ~0) → thẻ inset 16px khớp màn "Đi in"; header "Đang đọc dở"/"Môn học" thêm `paddingInlineStart:16` → thẳng nội dung thẻ.
- **Sheet "Tài liệu"**: ô "Tên hiển thị" dùng `--padding-start` (thay `padding` vô hiệu) → chữ không còn dính viền trái.
### Notes
- Chỉ spacing + animation; KHÔNG đụng luồng dữ liệu/điều hướng/hành vi tab. Giữ palette nâu-giấy.
- Giới hạn Ionic: chữ nav nằm DƯỚI icon (stacked, shadow-DOM không cho đổi layout ngang không hack) — "bung/màu/underline/bounce" đều đạt; nếu cần chữ BÊN CẠNH icon phải làm tab bar tùy biến (đụng nav, để beat sau nếu muốn).
> Verify Flip 4: Home lề khớp Đi in (thẻ 16px, header thụt); nav active icon+chữ nâu + underline = bề rộng chữ, 3 tab kia icon-only. Chờ verify 2 máy + cảm nhận hoạt ảnh.

## [1.9.0] — 2026-07-04 — Hiệu năng đường GHI/ACTION (phản ánh tức thì + gom pháo)
### Changed
- **Phản ánh TỪNG tài liệu ngay khi op xong** (không đợi hết lô): xóa/chuyển → hàng biến khỏi danh sách ngay khi tài liệu đó xử xong ở tầng file; In lô → cờ in hiện dần; đổi tên → tên đổi liền. Cập nhật ảnh RAM của thư mục (`FolderPage` listing) từ kết-quả-đã-biết — filesystem vẫn là nguồn sự thật (không optimistic đoán trước khi ghi). Bỏ `refresh()` re-read cả folder sau mỗi op.
- **Gom pháo `khoChanged`**: `coalesceKhoChanged()` ([src/lib/khoEvents.ts](src/lib/khoEvents.ts)) gom mọi emit trong một lô thành ĐÚNG MỘT phát ở cuối (lô N file: N `khoChanged` → 1) — hết bão reload nền chen giữa thao tác. Vòng làm tươi theo sự kiện giữ nguyên vai như v1.8.0.
- **Import có trạng thái tiến hành nhìn thấy được**: overlay "Đang nhập N/T…" (`IonLoading` + `importBatch(onProgress)`) — file nguồn cloud (Drive) copy = tải mạng trong stream, có thể lâu; cho người dùng thấy nó đang về. (Đo Drive-vs-local: `Docs/perf/2026-07-04-import-drive-vs-local.md`.)
### Notes
- **KHÔNG đổi cái gì ghi xuống đĩa** — reading-state/tombstone/companion/dedup `(k)` giữ nguyên tuyệt đối; chỉ đổi NHỊP phản ánh + tần suất phát sự kiện. Toàn vẹn từng-cụm-một v1.6.0 giữ nguyên (lô lỗi giữa chừng: chỉ tài liệu đã xong mới phản ánh, báo ok/lỗi như cũ). Đường đọc v1.8.0 không đụng. Perf marks v1.7.0 giữ nguyên.
> Verify Flip 4 (đo tạm, đã gỡ): xóa lô 5 → **đúng 1 `khoChanged`** (trước: 5) + danh sách trơ về rỗng, file đầu biến ngay. 113/113 test (thêm `coalesceKhoChanged` TDD). Chờ verify 2 máy QA thật + số Drive.

## [1.8.0] — 2026-07-04 — Hiệu năng đường đọc (một walk chung + native bulk-query)
### Changed
- **Một lần tải = MỘT walk toàn kho chia chung** (`src/storage/khoSnapshot.ts`): dựng cây kho một lần trong RAM phiên (KHÔNG ghi file cache vào cây Syncthing), rồi `listMon` / `summarizeMon` / `countPrintFlagged` / `listInboxByMon` / `listReading` DẪN XUẤT từ cây đó — không consumer nào tự walk từ root nữa. Nội dung `_reading-*.json` vẫn đọc tươi mỗi lần (giữ đúng tiến độ). Sheet chọn đích dùng lại cây đã cache (0 SAF call thay 16).
- **Native `SafPlugin.listFolder`**: một truy vấn cursor `DocumentsContract` (id+name+mime cho cả đàn con) thay `DocumentFile.listFiles()` + `getName()`/`isDirectory()` hỏi provider TỪNG con (nameLoop chiếm 60–75% mỗi lần list). Interface không đổi → mọi caller nhanh lên.
- **HomePage**: một trigger tải lúc vào màn (`useIonViewWillEnter`), bỏ reload mount đúp; làm tươi giữ nguyên vai `khoChanged` (bỏ cache ở tầng module) + `resume` (đổi từ máy khác) → `invalidateKho()` rồi reload.
### Notes
- **Không đổi một pixel hành vi nhìn thấy; KHÔNG đụng đường ghi** (emit-per-op, mutate sau action để nguyên cho v1.9.0). Perf marks v1.7.0 giữ nguyên.
> Verify Flip 4 (đo tạm, đã gỡ): **cold start 17.6s → 1.32s (~13×)**; vòng SAF một cold start **~315 → 53**; dựng cây **2→1 lần/mount**; sheet chọn đích **16→0 SAF**; đối chứng 8 môn + đang-đọc-dở + badge khớp 100%; `khoChanged`→invalidate + `resume`→invalidate verified. Số đầy đủ: `Docs/perf/2026-07-04-ket-qua-v1.8.0.md`. 108/108 test. Chờ verify 2 máy QA thật.

## [1.7.0] — 2026-07-04 — Bộ đo hiệu năng nội bộ (đo, chưa sửa)
### Added
- **Perf marks 6 luồng xương sống**, neo ở mốc người dùng cảm nhận (vẽ xong trên màn): (1) khởi động → Trang chủ, (2) mở môn → danh sách, (3) mở tài liệu → trang đầu raster, (4) commit zoom → bản nét, (5) import lô → copy _inbox, (6) vào chế độ chọn nhiều. Marks = `performance.now()` diff + Map/array push (rẻ, không profiling thường trực → không observer effect); số đo chỉ giữ **in-memory** (không ghi file, không đẻ file trong cây Syncthing). Module `src/perf/perf.ts` (cap 30 mẫu/luồng).
- **Màn debug trong Cài đặt → "Đo hiệu năng (debug)"**: bảng last/min/median/max/n mỗi luồng + nút **Copy text** (clipboard, fallback textarea) + Làm mới + Reset. Người dùng thường không thấy gì khác (không popup, không auto-đo). Ghi rõ: số chỉ có nghĩa trên máy thật/release; mốc "mở" không gồm hoạt ảnh chuyển trang, "khởi động" không gồm phần native trước WebView.
### Notes
- Bản này **chỉ gắn thước đo, KHÔNG sửa hiệu năng** — baseline đo trên máy thật (Flip 4/Fold 3) làm nền cho beat sửa sau. Kèm beat điều tra riêng (`Docs/perf/2026-07-04-dieu-tra-hieu-nang.md`) đã chỉ đích danh thủ phạm (listReading walk-per-entry, Home reload đúp, emit-per-op → reload nền, native listFolder nameLoop…).
> Verify 2 máy (Z Flip 4 + Z Fold 3): đủ 6 luồng có số hợp lý, lặp cập nhật min/max/median, copy đọc được, người thường không thấy khác, Cài đặt hiện "Phiên bản 1.7.0". 104/104 test.

## [1.6.0] — 2026-07-04 — M10 phần 2: chọn nhiều + action lô (In / Chuyển / Xóa)
### Added
- **Nhấn giữ hàng tài liệu → chế độ chọn nhiều:** hàng đó tự tick, các hàng hiện checkbox, header "Đã chọn N" + nút X; tap = tick/bỏ tick (không mở); hàng thư mục + ⏳ không tick được. Thoát bằng X hoặc back cứng (ionBackButton priority 60 > global 50).
- **Thanh đáy: In lô · Chuyển · Xóa** — CƯỠI LÊN đúng hàm đơn v1.5.0 (loop, không fork): In lô = `setPrintFlag` mỗi doc (idempotent, KHÔNG toggle — file đã đánh dấu giữ nguyên); Chuyển lô = ChooseMonSheet một-đích → `moveDocument`+`moveReading` mỗi cụm (dedup `(k)` hợp nhất từng cụm); Xóa lô = xác nhận nêu SỐ LƯỢNG → `deleteDocument`+`removeReading` mỗi cụm. Per-doc try/catch → toast "xong/lỗi". Xong → thoát mode + refresh.
- Long-press (timer 450ms, huỷ khi ngón di >10px hoặc nhấc sớm) → KHÔNG phá tap-mở lẫn vuốt IonItemSliding.
### Fixed (v1.5.0, phát hiện lúc test)
- Vuốt hàng bấm In/⋯ xong → **menu vuốt tự đóng** (trước treo ở vị trí mở) — `IonItemSliding.close()` sau thao tác.
- Header Viewer **đổi sang tên đã rename gần như tức thì** (resolve tên song song đầu effect, không đợi PDF nặng load xong).
> Verify Z Flip 4: nhấn-giữ vào mode + tick/bỏ + thoát X/back; In lô giữ file cũ; Chuyển lô drill 2 cấp + dedup; Xóa lô nêu số lượng; ⏳ không lọt; tap/vuốt đơn không hồi quy. 95/95 test.
### Notes
- Còn: beat hiệu năng (snap nhẹ + load lần đầu máy mới chậm do Syncthing rải file). M10 folder-level (đổi tên/xóa môn, thư mục) chưa làm.

## [1.5.0] — 2026-07-03 — M10 phần 1: quản lý tài liệu (đổi tên / chuyển / xóa)
### Added
- **Vuốt trái hàng tài liệu → In · Xóa · ⋯** (bỏ nút In luôn-hiện). In = toggle cờ đi-in; Xóa = xác nhận rồi xóa; ⋯ = sheet 4 hành động (Đổi tên hiển thị / Chuyển tới… / In / Xóa). Folder con + hàng ⏳: không action.
- **Đổi tên hiển thị** = companion `<base>.display.json {name}` (KHÔNG rename file thật, KHÔNG ghi sidecar). Ưu tiên: `.display.json` > tên file. Hiện ở danh sách môn / Đang đọc dở / Đi in / header Viewer; sync qua Syncthing; để trống = về tên mặc định. Icon máy in nhỏ cuối hàng cho tài liệu đã chọn đi in.
- **Chuyển tới…** tái dùng nguyên sheet chọn đích v1.3.0 (drill / Gốc môn / Thư mục mới / Chưa-phân-loại) → dời **trọn cụm** (pdf + sidecar + companions) bằng copy(pdf stream)+write(json)+delete, **dedup `(k)` hợp nhất** cả cụm; reading-state máy mình dời sang đường dẫn mới (máy khác entry mồ côi → app lọc, trade-off chốt).
- **Xóa** = xóa trọn cụm + dọn reading máy mình (không thùng rác app; lưới = versioning Syncthing phía mini PC).
### Changed
- `Document` thêm `fileBase` (tên FILE — thao tác move/xóa/print theo cái này; `name` = hiển thị). Màn Đi in hiện tên-đổi nhưng đặt tên `_print/`/match vẫn theo `fileBase`. `ChooseMonSheet.onPick(path, destUri)` (move dùng destUri; import bỏ qua). `createSubfolder` trả uri.
- UX: In/Xóa/đổi tên reload KHÔNG xoá trắng list (hết "snap"); Xóa chạy nền (popup tắt ngay). Nút ⋯ xanh ô-liu (`#4A5D3A`, màu palette môn — không token mới).
> Verify Z Flip 4: vuốt In/Xóa/⋯, đổi tên mọi nơi + về mặc định, chuyển drill 2 cấp giữ cụm+trang đọc+cờ in, dedup đích trùng, xóa sạch cụm, folder không action. 95/95 test.
### Notes
- Hiệu năng (snap nhẹ vài chỗ, load lần đầu máy mới chậm do Syncthing rải file) → **beat riêng** (v1.6.0 phần 2 = chọn nhiều, hoặc beat hiệu năng).

## [1.4.1] — 2026-07-03 — Chết cho đẹp: file quá nặng không kéo sập cả app
### Investigation (logcat máy thật — root cause KHÁC giả định ban đầu)
- Repro (PDF 70MB/300dpi bypass `_inbox/` + sidecar giả để mở được) → app văng ra launcher. Logcat: **KHÔNG có `onRenderProcessGone`** (renderer không chết kiểu out-of-process). Thủ phạm thật: `FATAL EXCEPTION: CapacitorPlugins → java.lang.OutOfMemoryError: Failed to allocate 187MB at android.util.Base64.encodeToString ← SafPlugin.readFileBase64`. Tức đọc cả file rồi Base64 thành String khổng lồ → **OOM Java heap ở PROCESS CHÍNH**; `catch (Exception)` KHÔNG bắt `OutOfMemoryError` (là `Error`) → uncaught trên thread CapacitorPlugins → app chết (SIG 9). pdf.js/renderer chưa từng chạy.
### Fixed
- **`SafPlugin.readFileBase64` bắt `Throwable`** (gồm `OutOfMemoryError`) → `call.reject` êm thay vì để lọt uncaught. `readPdfBytes` reject → **ViewerPage hiện thông báo thân thiện + nút quay lại chạy, app KHÔNG chết, không mất trạng thái** (đúng "chết cho đẹp", còn tốt hơn reboot vì giữ nguyên ngữ cảnh).
- Thông báo lỗi Viewer (giọng thân thiện của Gú): là catch-all cho mọi lỗi tải tài liệu (chính = file quá nặng; cũng gồm quyền SAF bị thu hồi / file bị move-xóa).
- **Defense-in-depth:** lưới `bridge.addWebViewListener(onRenderProcessGone → true + recreate)` (MainActivity) + `CrashNotice` (thông báo sau khi tự khởi động lại) cho ca renderer CHẾT THẬT out-of-process (kiểu OOM lúc pinch-zoom v1.1.0) — không đụng ca readFileBase64 này nhưng giữ làm lớp đỡ chung.
> Verify Z Flip 4 (R5CT844VRCN): mở file 70MB → app sống, hiện thông báo, quay lại dùng tiếp bình thường; mở lại lần 2 không crash-loop; file thường không hồi quy.

## [1.4.0] — 2026-07-03 — M6b: nhập file dự phòng qua file picker (tab "Thêm")
### Added
- **Tab "Thêm" → nút "Chọn file từ máy"**: mở system file picker (multi-select), **whitelist pdf/doc/docx/ppt/pptx** ngay tại picker (không lọt ảnh/zip vào `_inbox/`). Chọn xong → **tái dùng nguyên sheet chọn đích v1.3.0** (drill thư mục con / Gốc môn / Thư mục mới / Chưa-phân-loại phẳng) → copy cả lô về MỘT đích. Huỷ picker/sheet → không side effect.
- Native `Saf.pickFiles()` (`ACTION_OPEN_DOCUMENT` + `EXTRA_ALLOW_MULTIPLE` + `EXTRA_MIME_TYPES` + DISPLAY_NAME).
### Changed
- **Một đường copy duy nhất** cho Share + picker: tách `importBatch()` (inboxRepo) + component `ImportDestinationFlow` (sheet + toast) dùng chung; `ShareReceiver` rút gọn dùng flow đó (hành vi Share giữ nguyên). Tiền tố lồng / dedup `(k)` trước đuôi / strip-tmp / mime-theo-đuôi không đổi.
- `AddStubPage` → `AddPage`. Không đẻ token màu mới (thẻ-rời/button hai bậc/Title-case giữ).
> Verify Z Flip 4 (R5CT844VRCN): picker multi + whitelist → sheet đích lồng → `_inbox/` tiền tố đúng + ⏳/badge; huỷ sạch; Share Intent không hồi quy. 85/85 test.

## [1.3.0] — 2026-07-03 — Share: chọn đích thư mục con (drill độ sâu bất kỳ)
### Added
- **Sheet "Lưu vào môn nào?" drill-down** (cùng một IonModal, không sheet chồng sheet): tap môn → bước 2 "Lưu vào đâu trong «môn»?" = **"Lưu vào «môn»"** (gốc) + danh sách thư mục con + **"Thư mục mới"** + nút back; thư mục con lại drill tiếp, độ sâu bất kỳ; mỗi cấp đều lưu-tại-đây / tạo con. "Chưa phân loại" luôn phẳng (không bước 2).
- **Tạo thư mục ngay tại sheet** (inline): "Thư mục mới" → `createSubfolder` (M6c) rồi chọn nó làm đích luôn — không đợi worker. Chặn tên tại UI: `[` `]` `/` `\` `: * ? " < > |`, tên bắt đầu `_`, rỗng/toàn space (`validateFolderName`).
- **Hợp đồng tiền tố lồng** (khớp worker v0.9.0): đích ghi bằng **lặp ngoặc mỗi cấp** `[Môn][Con] file.pdf`; gốc môn/Chưa-phân-loại = một ngoặc. `parseInboxPrefix` lấy **ngoặc đầu = môn** cho badge (file lồng vẫn đếm đúng dưới môn).
- Multi-share cả lô vẫn về MỘT đích (chỉ nay có thể sâu hơn); dedup `(k)` trước đuôi + strip đuôi tạm + mime-theo-đuôi giữ nguyên (không đụng luồng copy `_inbox/`).
### Notes
- **Điều kiện:** worker v0.9.0 (hiểu tiền tố lặp ngoặc) phải chạy trên mini PC trước khi cài app này.
- Tinh chỉnh nghiệm thu: tap môn LUÔN vào bước 2 (kể cả môn chưa có con → 2 hàng "Lưu vào «môn»" + "Thư mục mới") để tạo con được ở mọi môn.
> Verify Z Flip 4 (R5CT844VRCN): drill 1-3 cấp + tiền tố ngoặc đúng, tạo folder tại chỗ + chặn tên, Chưa-phân-loại phẳng, multi-share một đích, gesture sheet không hồi quy.

## [1.2.3] — 2026-07-02 — Fix chớp một nhịp khi commit zoom (Viewer)
### Investigation (soi source react-pdf, không suy từ model)
- Root cause ở `react-pdf 10.4.1 dist/Page/Canvas.js` (`drawPageOnCanvas`): khi `width` của `<Page>` đổi, effect set `canvas.width` mới (**xóa trắng pixel cũ ngay**) + `visibility:'hidden'` tới khi pdf.js render xong mới hiện lại → trong khoảng đó slot lộ nền kem = cú chớp. Không phải Page remount.
### Fixed
- **Overlay snapshot swap:** ngay TRƯỚC commit zoom (pinch-thả + double-tap), chụp pixel các canvas đang hiển thị (drawImage đồng bộ, dùng bounding-rect đã transform nên khớp cả preview scale) vào **một canvas overlay cỡ viewport** phủ lên trên (không cuộn theo); giữ tới khi mọi trang nhìn-thấy bắn `onRenderSuccess` (timeout 1.5s đỡ) rồi gỡ → cũ(mờ)→nét, **không còn khoảng trống/chớp**. Zoom liên tiếp nhanh: giữ overlay cũ, chỉ reset lưới đỡ. Double-tap khi đã fit-width: không swap (tránh treo overlay).
- Không đụng windowing/neo/nhớ-trang. Bộ nhớ tạm = 1 canvas cỡ màn hình (~vài MB).
> Verify Z Flip 4 (R5CT844VRCN): zoom in/out/double-tap/nhiều nhịp — không chớp, neo đúng, lật trang giữ zoom, nhớ-trang đúng; logcat phiên test: 0 renderer kill, 0 lmkd reclaim, 0 onTrimMemory từ app (biên OOM v1.1.0 giữ vững).

## [1.2.2] — 2026-07-02 — UX polish: gesture sheet + header nhóm + thẻ-rời "Đi in"
### Investigation (điều tra trước, 2 lần sửa hụt do suy từ model)
- **Gesture sheet:** đọc `@ionic/core` `modal/gestures/sheet.js` — trọng tài "cuộn nội dung vs kéo sheet" (check `scrollTop===0`) CHỈ chạy khi breakpoint max = 1; đổi max sang 0.92 vẫn hỏng. Đúng cơ chế = prop **`expandToScroll={false}`** (kéo-sheet chỉ bắt đầu khi nội dung ở đỉnh).
- **Header "Đi in":** header có dải nền kem (`--ion-background-color`), item nền giấy sáng hơn. Nhóm đầu dải mỏng (chỉ padding-top content) vs nhóm sau (thêm margin) → bất đối xứng. CSS `.print-group ion-list{padding-block:0}` thua specificity selector scoped của Ionic → phải inline style.
### Fixed
- **Sheet ("Đang đọc dở" + "Lưu vào môn nào?"): `expandToScroll={false}`** → kéo dọc trong danh sách = cuộn nội dung (sheet đứng yên); kéo header/grabber = di chuyển sheet; over-scroll đỉnh = đóng. Giữ 2 mức (`[0,0.92]`), vuốt-ngang-xóa vẫn chạy, nền Home khóa.
- **Header nhóm "Đi in" đồng đều:** padding NGANG ở IonContent (`--padding-start/-end`), padding DỌC tự chứa trong từng `h2` → dải nền header bằng nhau mọi nhóm (kể cả nhóm đầu).
- **"Đi in" thành thẻ-rời:** mỗi tài liệu = thẻ giấy bo góc (nền `--gu-paper-2`, cách nhau 10px, bo góc + overflow ở div bọc → nút "Bỏ" vuốt liền khối) — đồng bộ sheet "Đang đọc dở".
> Verify Z Flip 4 (R5CT844VRCN): sheet cuộn nội dung không kéo sheet + vuốt-xóa OK; header nhóm đầu = nhóm sau; "Đi in" thẻ-rời bo góc.

## [1.2.1] — 2026-07-02 — Fix badge "Chưa thấy mini PC" báo sai ở Prod
### Investigation (code trace)
- Badge offline khi 1 trong 3: connections null / device không connected / **completion null**. `useSyncStatus` query `/rest/db/completion?folder=${cfg.folderId}&...` nhưng `st_folder_id` **KHÔNG bao giờ được set** (`setFolderId` không chỗ nào gọi, không UI) → luôn rơi về **`DEFAULT_FOLDER='gu-library-kho'` (hardcode QA)**. Ở Prod (folder `gu-library-kho-prod`) → query folder không tồn tại → non-200 → `completion=null` → `deriveLight`→'offline' dù device connected. QA đúng vì default trùng folder QA.
### Fixed
- Query completion **theo device** (`/rest/db/completion?device=<minipc>`, Syncthing gộp mọi folder share) — bỏ hẳn folder-ID hardcode → chạy đúng với BẤT KỲ kho nào (local-first).
- `deriveLight`: connected + completion null → **'synced'** (vẫn "thấy mini PC"); offline CHỈ khi device thật sự không connected. An toàn kể cả khi device-only completion không hỗ trợ.
- Dọn `folderId`/`DEFAULT_FOLDER`/`setFolderId` khỏi `config.ts` (không còn hằng số tên/ID kho trong logic badge).
> Verify tablet Gú (SM-X710) kho Prod: online → "Đã đồng bộ", mất kết nối → "Chưa thấy mini PC"; QA `gu-library-kho` không hồi quy.

## [1.2.0] — 2026-06-30 — Nav · Sheet thẻ-rời · Button hai bậc · Cài đặt
### Added
- **Cài đặt — Folder kho** hiện đường dẫn đọc-được (`readableTreePath`, vd "Download/kho") thay URI thô; bấm vào = chọn/cấp lại quyền SAF (không gỡ-cài).
- **Cài đặt — Cỡ chữ Viewer** (Vừa/Lớn/Rất lớn = base-scale 1/1.5/2, lưu Preferences): áp cỡ mặc định khi mở tài liệu; **pinch-zoom chồng lên base** (min vẫn fit-width), nhớ-trang không vỡ.
- **Cài đặt — Thông tin máy này**: hiện `deviceId` (khớp tên `_reading-<id>.json`) để đối chiếu reading-state đa máy.
### Changed (kế thừa token v1.1.0, KHÔNG đẻ token mới)
- **Nav:** icon tab Trang chủ → **sách** (`library`); giữ nguyên 4 nhãn chữ.
- **2 sheet ("Đang đọc dở" + "Lưu vào môn nào?") = thẻ-rời:** mỗi item một thẻ giấy ấm bo góc, cách nhau, không che khuất; giữ grabber + title serif. "Đang đọc dở": thẻ mới nhất nâu/kem, còn lại giấy; vuốt-Bỏ + tiến độ "Trang N/M" giữ nguyên; nút **"Bỏ" liền khối** với thẻ.
- **Button hai bậc:** primary = pill đặc nâu/chữ kem (`shape="round"`); secondary (Đóng/Xong) = chữ nâu trơn (`fill="clear"`).
- **`--ion-color-danger` → đỏ-đất** (`#A1402C`) dùng chung pill "Chưa thấy mini PC" + nút "Bỏ" (Title case, `ion-item-option` text-transform none).
> Verify Z Flip 4 (R5CT844VRCN): nav sách + nhãn chữ; sheet thẻ-rời không che khuất, vuốt-Bỏ + tiến độ đúng, "Bỏ" liền khối; button hai bậc; "Bỏ" đỏ-đất khớp pill; folder path đọc-được + chọn lại; cỡ chữ áp đúng + pinch mượt + nhớ-trang; deviceId khớp file.

## [1.1.0] — 2026-06-30 — Pinch-zoom Viewer + đồng nhất UI (token)
### Added
- **Pinch-zoom Viewer:** phóng/thu hai ngón (neo đúng điểm dưới ngón tay, cả dọc lẫn ngang), pan khi đã phóng, double-tap về fit-width; **giữ mức zoom khi lật trang**; không thu dưới fit-width. **Windowing** (chỉ render trang quanh khung nhìn, slot cao cố định theo tỉ lệ thật) → zoom re-raster **nét** mà **không OOM**; điều hướng/nhớ-trang bằng offsets xác định → không trôi. (Còn 1 nhịp re-raster "chớp" nhẹ lúc commit — để dành khử oversample sau.)
### Changed (token layer — giải gốc, không vá rời)
- **Sửa thứ tự CSS:** nạp `@ionic/react/css/*` TRƯỚC `theme/variables.css` (main.tsx) → hết xanh dương rò rỉ (trước đây core.css nạp sau, ghi đè primary nâu về `#3880ff`).
- **`action` = nâu đậm `#553B08`** + chữ kem cho nút đặc; áp đồng loạt mọi nút/icon/back-button.
- **`success` = một shade** (pill sync) cho badge "Đã gửi đi in".
- **Title case toàn app** (`ion-button` text-transform none).
- Tiêu đề sheet "Đang đọc dở" trùng heading Home; nút Gom → "Gom để in (N)" (bỏ `_print/`); căn lề header nhóm môn màn "Đi in".
### Investigation (zoom crash — điều tra trước, fix sau)
- Triệu chứng "pinch → văng app" (3 máy). Logcat: `Render process kill (OOM or update) ... killing application` + `onTrimMemory:40` hàng loạt → **OOM renderer** do render MỌI trang rồi re-raster ở zoom cao. Fix gốc = windowing (giới hạn bộ nhớ). Vị trí trôi (dọc + ngang) do slot cao tự-động + thiếu neo → sửa bằng slot cao cố định + neo offsets/tỉ lệ.
> Verify Z Flip 4 (R5CT844VRCN): hết crash; zoom/double-tap giữ đúng trang + đúng điểm ngón tay (dọc+ngang); lật trang giữ zoom; nhớ-trang đúng; không còn xanh dương; Title case toàn app.

## [1.0.0] — 2026-06-30 — Phase 1 khép trọn: signed release + version hiển thị
### Added
- **APK release có ký** bằng keystore riêng (build CLI `./gradlew assembleRelease`, không Android Studio). Keystore ngoài repo (`~/keystores/gu-library/gu-library-release.jks`, alias `gu-library`), credential ở `android/keystore.properties` (gitignored); `build.gradle` nạp signing từ file đó (vắng file → debug vẫn build).
- **Dòng "Phiên bản X.Y.Z" trong Cài đặt**, đọc tự động từ `package.json` (build.gradle `versionName` ← package.json; Vite `__APP_VERSION__` fallback web; UI qua `App.getInfo()`). Không hardcode.
### Notes
- Mốc **Phase 1 khép trọn** — MVP đủ vòng đời: thêm (Share) → mini PC worker convert/extract → sync 3 máy → xem + nhớ chỗ đọc (đa file, sync) → gom đi in → versioning cứu xóa nhầm.
- ⚠ Mất keystore/mật khẩu = không update được app đã cài. Backup `.jks` + `keystore.properties` (xem README).
> Verify Z Flip 4 (SM-F721B, R5CT844VRCN): APK release ký đúng (CN=Gu Library), cài + chạy lõi (mở môn/PDF/sync) OK, update-over-release `-r` không cần gỡ, Cài đặt hiện "Phiên bản 1.0.0".

## [0.10.0] — 2026-06-30 — M9: Print outbox (mức C) — gom tài liệu đi in
### Added
- **Cờ "cần in" per-file:** tick ở Viewer (header) + dòng tài liệu trong môn → companion `<base>.print.json` cạnh cặp pdf+json (app-owned, Syncthing sync, KHÔNG đụng sidecar). Untick → xóa companion. `classify` bỏ qua `.print.json` + gắn `Document.printFlagged`.
- **Khối "🖨 Đi in (N)" trên Home** giữa "Đang đọc dở" và "Môn học", chỉ hiện khi N≥1 (N = số file cờ "cần in"), cập nhật qua `khoEvents` + foreground resume.
- **Màn "Đi in":** liệt kê file cần in gom theo môn; nút **Gom vào `_print/`** copy (giữ gốc) với tên tiền tố môn `[<môn>] <tên>.pdf` (dedup `(k)` trước đuôi); trạng thái **"đã gửi đi in"** suy từ hiện diện trong `_print/`; tick **"Xong"** xóa file `_print/` + clear cờ. **Vuốt một dòng chưa gom = "Bỏ"** (xóa cờ tại chỗ, khỏi ra môn untick).
- Native `Saf.deleteFile` (DocumentsContract.deleteDocument); `printRepo` (set/clear/scan/gom/markPrinted); `printName` helpers (có test).
- **Khép Phase 1.** Mức A (mini PC tự đẩy `_print/` lên Drive) để Phase 3 — không đập lại C.
> Verify trên Z Flip 4 (SM-F721B, serial R5CT844VRCN): tick/untick/gom/đã-gửi/Xong/vuốt-bỏ + ⏳ không tick được + `.print.json` không lọt danh sách — pass.

## [0.9.0] — 2026-06-29 — M6c: tạo môn + folder con trong app
### Added
- **Tạo môn (cấp 1)** từ nút "+" cạnh "Môn học" ở Home: nhập tên + chọn màu (palette 6 swatch trầm) → folder môn + `_mon.json {color}`. Sort alphabet (không hỏi `order`), "Chưa phân loại" vẫn cuối.
- **Tạo folder con** (mkdir, KHÔNG `_mon.json`) từ nút "+" trong FolderPage, độ sâu bất kỳ.
- Native `Saf.createDir` (chặn trùng, KHÁC `ensureDir` reuse); `repo.createMon`/`createSubfolder`; `validateFolderName` (chặn ký tự cấm `/ \ : * ? " < > |` + rỗng, có test); `CreateFolderModal` (tên + màu tùy chọn, chặn trùng "Đã tồn tại"); palette `MON_PALETTE`.
- Sort trong folder: folder trước, file sau, mỗi nhóm alphabet (vi).
- Refresh ngay qua `khoEvents`. Spike SAF `createDirectory` verify trên máy: tên tiếng Việt + lồng đúng (createDirectory đáng tin, khác createFile). Cũng là spike sống cho M10.

## [0.8.1] — 2026-06-29 — Fix file kẹt `.tmp` trong `_inbox/` (Share Intent)
### Investigation
- Root cause (6 vòng đo logcat+adb): **Samsung SAF ghi FILE THẬT `<tên>.<ext>.tmp` ở tầng filesystem** cho một số ca (pdf/docx/ppt, chập chờn) trong khi MediaStore/`getName()` báo tên sạch → worker (đọc FS thật) thấy `.tmp` → skip → kẹt. KHÔNG phải worker, KHÔNG phải tên nguồn. App qua SAF **không đọc/sửa được tên thật**.
### Fixed (app-side, giảm `.tmp` + sửa lỗi thật)
- `copyToDir` truyền **mime đúng theo đuôi** (không `application/octet-stream`) → pdf/doc/docx/pptx sạch.
- **Dedup `(k)` TRƯỚC đuôi** (`x (1).pdf`) thay vì để Android tự thêm sau đuôi (`x.pdf (1)` — đuôi hỏng, worker bỏ qua).
- **Strip đuôi tạm** (`.tmp/.crdownload/.part/...`) của tên file nguồn share trước khi ghi (`stripTempSuffix`, có test).
### Còn lại → worker (real FS, lưới phổ quát)
- Ca Samsung ghi `.tmp` ở FS mà SAF che mất: **fix ở repo worker** — strip `.tmp` cuối của file app `[<môn>] x.<ext>.tmp`. Spec: `Docs/gu-library-worker-tmp-normalization.md`.

## [0.8.0] — 2026-06-28 — Dedupe "Chưa phân loại" + reading-state đa file & sync
### Changed
- **"Chưa phân loại" gộp một dòng** (folder thật, luôn cuối, icon `?` trầm); bỏ mục ảo. Sheet import cũng chỉ còn một (folder bị lọc khỏi danh sách, giữ nút fallback). `classify` bỏ qua mọi file `_`-prefix.
### Added
- **Reading-state đa tài liệu + sync đa máy (Option D):** mỗi máy ghi `_reading-<deviceId>.json` ở root kho; app render = **union** mọi file (key = đường dẫn tương đối; tombstone last-action-wins → vuốt-xoá/đọc-xong đồng bộ, đọc-lại hiện-lại). Conflict Syncthing = 0. `deviceId` uuid lưu Preferences.
- **Sheet "Đang đọc dở":** card lớn = mới nhất (tap mở đúng trang); tap khu vực → sheet liệt kê đầy đủ (sort mới→cũ), vuốt một dòng = bỏ khỏi danh sách (file/tiến độ giữ nguyên). Vào list khi mở; tự rời khi đọc hết trang.
- Viewer khôi phục trang từ union (đa máy). Migration một lần từ Preferences cũ.
- **Home re-scan khi về foreground** (`@capacitor/app` resume): badge ⏳ + số tài liệu + danh sách đọc dở cập nhật không cần tắt-mở.

## [0.6.3] — 2026-06-21 — Share nhiều file (một lô = một môn)
### Added
- Nhận **ACTION_SEND_MULTIPLE** (intent-filter + MainActivity) → app xuất hiện trong share sheet khi chọn nhiều file. `ShareTargetPlugin` trả danh sách (`getSharedFiles`), `ShareReceiver` copy cả lô vào `_inbox/` với tiền tố môn đã chọn (một môn áp cho toàn lô). File trùng tên gốc tự thêm hậu tố `(1)` (không đè).
### Fixed
- Home cập nhật badge "N chờ" / dòng "Chưa phân loại" **ngay** sau khi import (event `kho-changed`), không phải đợi điều hướng lại tab.

## [0.6.2] — 2026-06-21 — UI "Chưa phân loại" hòa tông + nhất quán
### Changed
- Sheet chọn môn: bỏ nút "CHƯA PHÂN LOẠI" outlined xanh/all-caps (lạc Material). Thay bằng item mờ **xám in nghiêng, title case**, đặt **cuối** danh sách → môn thật là lựa chọn nổi bật (sửa hierarchy ngược).
- Concept "Chưa phân loại" dùng chung visual giữa Home + sheet qua component `UnfiledSwatch` (ô xám viền đứt) — cùng tông + casing.
- Không đụng logic lưu/phân loại/share; badge "Đã đồng bộ" xanh lá giữ nguyên (semantic success).

## [0.6.1] — 2026-06-21 — Sửa môn seed "Aa Dân sự" → "Luật Đất đai"
### Fixed
- Đổi tên môn placeholder seed sai **"Aa Dân sự" → "Luật Đất đai"**. Vì tên môn = tên folder (khóa), migrate an toàn bằng **rename folder** trên đĩa — tài liệu trong môn (`giao-trinh`, `de-cuong.pptx`) giữ nguyên, không tạo môn mới. `_inbox/` không có tiền tố cũ nên không cần migrate prefix.
### Added
- `_mon.json` field tùy chọn **`icon`** (override chữ swatch). "Luật Đất đai" → icon "Đ" + màu xanh `#3F6B2E` để **không trùng** ô icon với "Luật Công chứng" ("L" nâu). Các môn khác vẫn dùng chữ cái đầu mặc định (không phải cơ chế icon tổng quát).
- Fixture (`make-fixture.mjs`) cập nhật theo để khỏi tái tạo placeholder.

## [0.6.0] — 2026-06-21 — M6: Import qua Share Intent
- Share file (PDF/Word/PPTX) từ app khác → Gú's Library → **sheet trượt lên** chọn môn (môn vừa dùng ở đầu) + "Chưa phân loại" → copy vào `_inbox/` tên `[<môn>] <gốc>` (tiền tố = interface M6↔M7).
- Native `ShareTargetPlugin` (ACTION_SEND intent-filter, bắt EXTRA_STREAM cold + warm qua `@capacitor/app` resume); `Saf.copyToDir` copy nhị phân qua content-URI; `Saf.ensureDir`.
- Logic tiền tố thuần (`makeInboxName`/`parseInboxPrefix`, có test). Home gộp ⏳ từ `_inbox/` vào đúng môn; thêm chip "Chưa phân loại — N chờ".
- Nền tảng de-risk bằng 2 spike trên máy thật (SAF ghi + Share Intent) trước khi xây luồng (commit 510f4e8).

## [0.5.1] — 2026-06-20 — Android back navigation
### Fixed
- Android hardware/gesture back nay lùi **một cấp** (folder → cha → Home, viewer → folder) thay vì thoát app. Ở **Home** mới hỏi nhấn back lần nữa ("Nhấn back lần nữa để thoát") rồi thoát — chống thoát nhầm.
- Sửa **double-pop**: `IonTabs` đăng ký `ionBackButton` ở priority 0 (pop một lần + gọi `processNextHandler`), nên handler ở -1 pop lần hai (folder → ông bà, viewer → sai folder). Chuyển handler lên **priority 50** (trên IonTabs, dưới overlay 100/menu 99) → handler của ta là người duy nhất điều hướng.
### Added
- `decideBackAction` (pure, có unit test) + `useAndroidBackButton` hook (gắn `ionBackButton`, overlay-safe) + `BackButtonHandler` mount trong `IonReactRouter`.
- `@capacitor/app`.
> Verify trên SM-S908E (debug build): back chạy đúng, KHÔNG dính bug debug-build #26599 — bỏ qua Task 6 (release diagnostic).

## [0.5.0] — 2026-06-20 — M5: Viewer (xem PDF + nhảy trang)
- Viewer PDF thật (react-pdf / pdf.js, pinned 5.4.296): mở PDF từ kho qua SAF content-URI (`Saf.readFileBase64` → bytes), cuộn nhiều trang, nhảy tới trang N, nhớ + khôi phục trang đang đọc (nối card "đang đọc dở").
- Plugin `Saf.readFileBase64` cho file nhị phân; `src/storage/bytes.ts` + `safFile.ts`; `src/components/PdfView.tsx` (copy buffer tránh detach, theo dõi trang qua IntersectionObserver); `src/pages/ViewerPage.tsx` (header gọn + footer "Trang X / Y" + ô nhảy trang).
- Viewer code-split (lazy) — không nằm trong bundle chính, không vỡ test jsdom.
- Gỡ placeholder viewer + spike. Highlight passage để Phase 2.

## [0.4.2] — 2026-06-20
- Card "đang đọc dở": tên môn (dòng 2) nay được **suy tươi từ docUri lúc render** (không phụ thuộc `monName` đã lưu cũ) — sửa việc card vẫn hiện "Đang đọc" với progress lưu trước bản 0.4.1.

## [0.4.1] — 2026-06-20
### Polish M4 (lệch khỏi spec 9.4, không phải spec sai)
- Bottom nav: mục active đổi sang **nâu** (`#75420E`), inactive xám — bỏ xanh Ionic mặc định.
- Badge "N chờ" (cấp môn) + nhãn chờ xử lý (cấp tài liệu): thay emoji ⏳ bằng **icon vector** (`hourglassOutline`) đồng tông pill.
- Card "đang đọc dở": dòng 2 hiện **tên môn** thật của tài liệu (suy từ SAF tree/document URI) thay cho chữ "Đang đọc".

## [0.4.0] — 2026-06-20 — M4: UI shell (Home lai + điều hướng)
- Home lai (spec 9.4): header serif + đèn sync pill có chữ, ô search lối tắt, MỘT card "đang đọc dở", danh sách môn 1 cột (swatch màu + chữ cái đầu + badge "N chờ"), bottom nav 4 tab.
- Điều hướng môn→chương độ sâu bất kỳ; tài liệu chờ xử lý mờ + nhãn, không mở.
- Theme nâu giấy (CSS variables) + font offline Merriweather/Montserrat.
- Placeholder viewer ghi/khôi phục tiến độ đọc (Viewer thật để M5).
- Launcher icons (panda) qua @capacitor/assets — adaptive + round.
- Fixes lúc nghiệm thu: lọc folder ẩn Syncthing; base64url cho route param SAF; khôi phục đúng trang đang đọc.

## [0.3.0] — 2026-06-20 — M3: Sync status reader (đèn trạng thái)
- Đèn 3 trạng thái (✓ đã đồng bộ / ⟳ đang đẩy / ⚠ chưa thấy mini PC) đọc REST API Syncthing v2 local.
- Native plugin `Syncthing` (HTTPS self-signed localhost-only); Settings nhập API key + chọn mini PC; poll ~10s.

## [0.2.0] — M2: Storage layer & data model
- Native plugin `Saf` (SAF tree access, persistable permission); đọc cây môn/chương độ sâu bất kỳ; `_mon.json` (color/order); nhận diện cặp PDF+JSON; trạng thái chờ xử lý.

## [0.1.0] — M1: Khởi tạo project & toolchain
- App rỗng Capacitor + Ionic React + Vite build APK bằng CLI, cài chạy trên thiết bị Android thật.
