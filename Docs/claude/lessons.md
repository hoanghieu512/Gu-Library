# Bài học và quyết định đã chốt

Bản tóm cho mọi phiên Claude Code, local lẫn cloud. Nguồn gốc là memory trên Mac và log phiên trong vault Obsidian, hai thứ không có trên GitHub. Repo này **public**: chỉ ghi điều kỹ thuật, không thông tin riêng tư, không khoá hay mật khẩu. Cập nhật lần cuối 26/12/2026 (main = 1.46.0, tag `v1.46.0`; máy Gú chạy 1.45.0 theo ops doc, 1.46.0 chờ lên máy Gú).

Chi tiết từng bản nằm ở `CHANGELOG.md` và `Docs/gu-library-ops-qa-prod.md` §8.1. File này chỉ giữ thứ dễ quên hoặc đã từng cắn.

## Kiến trúc đã chốt

- Kho là một folder thật do Syncthing đồng bộ giữa điện thoại và mini PC (QA `gu-library-kho`, Prod `gu-library-kho-prod`). App đọc ghi qua plugin SAF tự viết (`android/.../SafPlugin.java`), không có server. Worker Python (repo `Gu-Library-Worker`) nhặt file trong `_inbox/` (tiền tố `[Môn][Con] tên`), convert, xếp vào môn và sinh sidecar JSON cạnh mỗi PDF (`Docs/gu-library-sidecar-schema.md`).
- Mỗi máy chỉ ghi file đọc dở của mình `_reading-<deviceId>.json` ở gốc kho, nên Syncthing không bao giờ conflict. `mergeReading` gộp theo `lastReadAt` (đơn vị ms × 1000 + bộ đếm, chỉ để so sánh).
- File đi kèm tài liệu do app sở hữu: `<base>.print.json` (cờ cần in), `<base>.display.json` (tên hiển thị). App không bao giờ sửa sidecar.
- `src/storage/khoSnapshot.ts`: một lượt đi cả kho thành cây trong RAM của phiên; mọi phép đếm, tóm tắt, danh sách đọc dở đều dẫn xuất từ cây đó. `emitKhoChanged` bỏ cache; thao tác lô bọc `coalesceKhoChanged` để lô N thao tác chỉ phát một lần.
- Chỉ mục tìm kiếm toàn kho nằm trong IndexedDB của từng máy, phái sinh, không sync, chẻ theo tài liệu (`DocShard`). Dấu vân tay là `size` + `lastModified` từ `listFolder`; giá trị `-1` nghĩa là provider không trả cột đó, phải coi như đã đổi. "Tìm trong tài liệu này" ở Viewer index riêng một tài liệu (`src/search/docIndex.ts`, khoảng 80 ms), không nạp chỉ mục toàn kho (khoảng 130 MB).
- Màn Tìm nhả chỉ mục toàn kho khỏi RAM (merge `185eefb`, ra ở 1.43.1): rời màn Tìm quá 3 phút (mở kết quả sang Viewer cũng tính) hoặc app vào nền (`pause`) thì nhả ngay; luật ở `src/search/indexHold.ts` (thuần), việc nạp ở `src/search/useSearchIndex.ts` (mỗi lượt mang một số thứ tự, `release` làm lượt về muộn vô hiệu, `acquire` lúc đang nạp thì xếp hàng). `clearIndex` phát `onIndexCleared` để màn Tìm bỏ chỉ mục đang giữ.
- Mục lục Điều (`src/viewer/dieuToc.ts`, từ 1.43.0): đọc đúng một sidecar sau khi pane vẽ xong trang đầu (`onFirstPaint` của `PdfView`/`DocPane`), chỉ giữ danh sách Điều nhỏ; nút chỉ hiện khi tài liệu có đơn vị `dieu`. Tìm sidecar của một tài liệu qua `findDocInKho` (`khoSnapshot.ts`), dùng chung với `docIndex`.
- Đọc PDF: `Saf.probeReadable` rồi `fetch(Capacitor.convertFileSrc(uri))`, file đi thẳng vào renderer, không base64. Luật: nhiều file nhỏ (sidecar) đi `Saf.readFile` qua bridge, một file lớn đi `fetch` (đo 178 sidecar: bridge 8,7 s, fetch 14,2 s).
- Viewer (`src/components/PdfView.tsx`): chỉ render vài trang quanh khung nhìn, ô mỗi trang cao cố định theo tỉ lệ trang; pinch-zoom xem trước bằng CSS transform rồi mới vẽ lại nét. Nhảy trang bằng `scrollTop`; lệnh nhảy là đối tượng `{page}` qua `src/viewer/jumpGate.ts` (để lệnh tới sớm không bị bước khôi phục trang ghi đè); trang hiện tại do `src/viewer/currentPage.ts` quyết (`pageInView`, `pageHold`).
- **pdf.js vẽ ra canvas, không có lớp chữ.** Vì vậy không tô sáng được chữ trên trang, "tìm trong tài liệu" trả về sheet đoạn trích, và cross-link bấm ngay trong trang là phần đắt.
- Split-screen: pane trên để đọc (ghi tiến độ), pane dưới để tra (không ghi). Đổi tài liệu pane dưới làm tuần tự: unmount pane cũ rồi mới nạp cái mới, không bao giờ ba tài liệu cùng sống. Thanh chia kéo được, mỗi pane tối thiểu 132 px, tỉ lệ nhớ trong phiên.
- Lưu tiến độ đọc qua `src/reading/progressSaver.ts`: một lần lưu mỗi lúc, chỉ coi là đã lưu khi thành công, trang lỗi chờ 2 s mới thử lại. Kho bị giấu thì im lặng; lỗi khác đi `logWarn`.
- Kho bị Android giấu (dGen1, 17/10, sau một lần boot lỗi): mọi folder liệt kê rỗng nhưng tạo folder vẫn được. Native trả `KHO_HIDDEN` khi provider đổi tên bản mới thành `x (k)` mà danh sách không thấy `x`; `src/plugins/saf.ts` đổi lỗi đó thành `KhoUnreadableError` cho mọi lệnh gọi; màn hình báo khởi động lại máy và app không ghi gì.
- Video mở app (1.44.0): clip 4,2 s phát bằng lớp Android `OpeningOverlay` (`SurfaceView` + `MediaPlayer`) nằm trên WebView. Quyết định phát ở native, `OpeningGate`: mở lạnh thật (`savedInstanceState == null`), không phải intent share, công tắc `opening_doors` khác `"off"`, không có cờ `viewer_crash`, `ANIMATOR_DURATION_SCALE` khác 0. Luật chạy ở `OpeningFlow` (thuần Java, có JUnit). JS chỉ báo Trang chủ đã vẽ (`markHomeReady`) và chờ `whenOpeningDone()` qua plugin `Opening`. Khung đầu và khung cuối là ảnh tĩnh; xong thì thả cả hai (giữ lại là khoảng 7 MB bitmap trong PSS của app).

## Bẫy SAF và Android

- Samsung SAF `createFile` có lúc để file thật mang đuôi `.tmp` trong khi `getName()` báo tên sạch: đừng tin tên SAF trả về. `copyToDir` phải truyền mime khớp đuôi; khi trùng tên thì chèn `(k)` trước đuôi.
- `DocumentFile.findFile` dùng cache, có thể cũ khi worker hoặc Syncthing vừa xoá rồi tạo lại folder; dò con bằng một cursor `DocumentsContract` tươi.
- Đĩa kho của UBS1 **không phân biệt** hoa thường, của dGen1 **có phân biệt**, máy Samsung cũng không phân biệt. Kiểm trùng tên phải không phân biệt hoa thường; đổi tên chỉ khác hoa thường phải đi hai bước qua một tên tạm. Ca hoa thường chỉ thử trên UBS1, thử trên dGen1 sẽ tạo folder thật.
- Provider thay ký tự FAT không cho phép (`:` thành `_`): đó không phải trùng tên (`SafNames.mayBeRenamed`).
- Native đọc file lớn phải `catch (Throwable)`: `OutOfMemoryError` không phải `Exception`. `fetch` chạm file đã xoá làm sập cả app, nên luôn `probeReadable` trước.
- Scan JPEG2000 (`/JPX`) được pdf.js vẽ trắng; file đi qua worker đã được re-encode nên không bị. Kho QA có file mồi cố ý `Chưa phân loại/Giám định pháp y, tâm thần.pdf`: thấy trắng là đúng.
- File `.syncthing.*.tmp` là của Syncthing, app không xoá.
- Quyền SAF là theo từng cây thư mục, không hiện trong Cài đặt ứng dụng; muốn ép lỗi quyền thì move hoặc xoá file.

## Bẫy WebView, Ionic, React

- `className="ion-padding"` trên `IonContent` không có tác dụng: đặt lề bằng các biến `--padding-*`.
- CSS của Ionic phải nạp trước `src/theme/variables.css` (ở `main.tsx`), không thì palette xanh mặc định đè màu nâu.
- Floating label có sẵn của `IonInput` lệch khác nhau trên mỗi WebView: dùng `NameField` tự vẽ.
- Ionic giữ trang trong tab sống và khớp view theo path, bỏ qua query: một link tới Viewer đang mở ở tab khác sẽ dùng lại instance cũ. Xử tham số trong `useIonViewWillEnter` đọc `history.location`, kèm mã dùng một lần.
- Đóng `IonModal` bằng `isOpen`, đừng unmount khi đang mở (để lại `aria-hidden` treo trên router outlet). Nội dung sheet không tự đặt `overflow:auto`. `autoFocus` không ăn trong `IonModal`. Sheet có breakpoint cần `expandToScroll={false}`.
- Nút back cứng: handler riêng đăng ký priority 50 (chế độ chọn nhiều 60), không gọi `processNextHandler` (không thì lùi hai lần).
- `position: sticky` trong `IonContent` bám vào mép trong lớp đệm (content box) của vùng cuộn: `top: 0` để lộ một dải bằng `--padding-top` cho hàng trượt qua phía trên. Dùng `top` âm bằng lớp đệm, kèm `margin-top` âm và nền đặc (`DieuTocSheet`, đã đo trên dGen1).
- WebView nâng chữ CSS nhỏ hơn khoảng 8 px lên 8 px: chữ nhỏ phải vẽ trong `<svg viewBox>`. `<svg>` trần không ăn cỡ của `ion-icon[slot=icon-only]`; `IonIcon src=` với data-URI không render gì.
- Icon đã mang nghĩa trong app: `swapHorizontalOutline` là Chuyển (di chuyển file), `refresh` là làm mới, `syncCircle` là Syncthing. Tra trước khi thêm icon.
- Bản release không in `console.*` ra logcat. **Đừng bật `loggingBehavior`** trong `capacitor.config.ts`: khi đó Capacitor stringify và in nội dung mọi lệnh plugin (sidecar, nội dung `writeFile`). Cảnh báo cần thấy ở bản release thì gọi `logWarn` (`src/plugins/appLog.ts`, đọc bằng `adb logcat -s GuApp`).
- `react-pdf` 10.4.1 ghim cùng `pdfjs-dist` 5.4.296 (lệch version là lỗi worker). Viewer lazy-load vì react-pdf cần `DOMMatrix`, jsdom không có.
- Ảnh lặp phủ kín màn đặt ở `--background` của `IonContent` là một lớp đứng yên dưới vùng cuộn: GPU tốn thêm khoảng 2 ms mỗi khung khi cuộn (UBS1, Trang chủ giật 4,6% lên 6,8%; đổi SVG sang `stroke-opacity` không đỡ). Vẽ vào `ion-content::part(scroll)` với `background-attachment: local` thì không tốn thêm (hình cuộn theo trang). Ảnh chỉ phủ một phần màn (cảnh đáy màn Tìm) thì rẻ.
- Mất renderer WebView không phải lúc nào cũng do tài liệu nặng: app ở nền thì Android tự dọn renderer ("too many cached" trong `dumpsys activity exit-info`). `recreate()` ngay lúc đó dựng renderer mới để rồi lại bị dọn, thành vòng lặp, và cờ `viewer_crash` làm lần mở sau báo nhầm "Tài liệu quá nặng", mất clip mở app. Luật ở `RendererLoss`: đang trên màn thì báo và dựng lại ngay; ở nền thì im lặng, chờ `onStart` mới dựng lại. Tái hiện: bấm Home rồi `adb shell am crash <pid renderer>` (chết sau 2 đến 4 s).
- Mọi thứ khổ cố định đặt lên kệ Home (máy ép sách, bookend) phải nằm trong mảng bề rộng đưa cho `packShelves`.
- Ngay sau khi Trang chủ vẽ xong lần đầu lúc mở lạnh, WebView đứng 1,2 đến 1,9 s (UBS1, đo bằng khoảng cách `requestAnimationFrame` qua `logWarn`) và chặn luôn luồng giao diện của app: animation CSS (kể cả chỉ `transform`) và cả `TextureView` native đều đứng theo. Hiệu ứng cần chạy lúc đó phải dùng `SurfaceView` (bộ giải mã đẩy khung thẳng lên compositor), hoặc chờ WebView vẽ mượt lại rồi mới chạy.
- Splash hệ thống tắt ngay khi Activity vẽ khung đầu, trong khi WebView còn khởi động khoảng 0,8 s, nên icon splash thường không kịp hiện (UBS1, kể cả mở từ launcher). Thứ cần thấy trong khoảng đó vẽ ở `index.html`. Splash, `windowBackground`, `backgroundColor` của Capacitor và nền `body` cùng một màu kem thì không còn khung trắng.

## Bẫy test, build, đo

- vitest không typecheck: luôn chạy thêm `npx tsc -b`.
- Test thời gian tuyệt đối chập chờn khi cả bộ chạy song song. Kiểm cơ chế (spy) hoặc so tương đối với một phép làm chuẩn trong cùng lượt, chừa biên rộng.
- Spy trên global (`console`, `Array.prototype`) phải trả lại trong `afterEach`; trả lại ở cuối test thì một assertion đỏ sẽ để spy dính sang test sau.
- Công cụ ghi file của Claude Code có thể giải mã escape `\u00D0` trong nội dung thành chữ Ð thật (trông y hệt Đ). Viết ký tự dễ nhầm bằng escape rồi kiểm bằng `od -c`.
- Bỏ một đối tượng lớn khỏi state React: `setX(null)` chưa đủ, React giữ state cũ trên fiber alternate tới lần render kế. Trang Ionic nằm ẩn (sau Viewer, app ở nền) thì không render nữa, nên đối tượng sống tiếp. Commit hai lần bằng `flushSync` (`useSearchIndex.release`); kiểm bằng `WeakRef` + `gc()` dưới React production (`NODE_ENV=production`, `--execArgv=--expose-gc`), bản dev giữ closure qua `_debugStack` nên không đo được.
- Vòng đời Ionic trong jsdom: `useIonViewWillEnter`/`DidEnter` bắn lúc mount, nhưng đẩy trang khác lên thì KHÔNG bắn `leave`; `willLeave`/`didLeave` chỉ bắn muộn khi back. Test trang cần `leave` thì mock các hook này (`src/pages/SearchPage.test.tsx`), việc Ionic bắn thật thì kiểm trên máy.
- jsdom không có `Element.prototype.scrollIntoView`: gán `vi.fn` trong `beforeEach`, trả bản gốc trong `afterEach`.
- `ViewerPage` test được trong jsdom (`src/pages/ViewerPage.test.tsx`) bằng cách giả `DocPane` (pdf.js cần `DOMMatrix`) và stub `ResizeObserver`; pane giả có nút để test tự quyết lúc nào "vẽ xong trang đầu".
- `./gradlew assembleRelease` ghi đè APK trong `android/app/build/outputs/apk/release/`: kiểm xong là chép APK nghiệm thu vào `releases/` (chỗ cất APK duy nhất) trước khi build lại. Không cất APK ở thư mục nào khác trong `build/`.
- Shell giữ cwd sau `cd android`: mọi lệnh sau đó dùng đường dẫn tuyệt đối. Muốn chắc bundle đã vào APK thì grep trong `android/app/src/main/assets/public/assets/*.js`, đừng tin dòng "BUILD SUCCESSFUL".
- Version được nướng vào APK lúc build: bump `package.json` thì phải build lại. Bản release đè bản debug phải gỡ trước (khác chữ ký).
- Đo bộ nhớ phải cộng tiến trình renderer `…:sandboxed_process0`, và đúng renderer của app (UID dạng `u0a<uid>i<n>`). Cắt số theo từng lượt thao tác, đừng hồi quy cả pha. PSS cao sau phiên nặng phần lớn là trang đã swap sang zram, không phải rò.
- `am send-trim-memory` nhận mỗi mức một lần cho một tiến trình: gửi lại cùng mức hay mức thấp hơn thì báo "Unable to set a higher trim level than current level". Một lượt đo chỉ ép được theo thứ tự tăng (vd `RUNNING_CRITICAL` rồi `COMPLETE`); muốn ép lại thì mở tiến trình mới.
- Bỏ tham chiếu tới một đối tượng lớn trong WebView không làm PSS giảm ngay: V8 chỉ trả bộ nhớ khi tự thu gom. Ở tiền cảnh không có áp lực thì có thể không thu (chỉ mục Tìm đã nhả mà Trang chủ sau 3 phút vẫn ngang bản cũ); ở nền thì thu trong 10 s đến 2 phút. Biết đã nhả hay chưa thì nhìn hành vi (mở lại có nạp lại); thấy số giảm thì ép `RUNNING_CRITICAL` hoặc chờ ở nền 2 phút.
- Đo mở lạnh: `monkey` tự mất khoảng 6 s mới khởi động, mở bằng chạm icon ở launcher (`input tap`) cho mốc đúng hơn. `screenrecord` chỉ ghi khung khi màn đổi: khoảng trống giữa lúc có animation là đứng hình thật, lúc màn đứng yên thì không kết luận được.
- `npx @capacitor/assets generate` ghi đè cả icon và `mipmap-anydpi-v26/ic_launcher.xml` đã chỉnh tay: splash vẽ bằng `scripts/make-splash.py`. ffmpeg cài trên Mac không có libwebp: xuất PNG rồi dùng `cwebp`.
- Truy vấn theo role của Testing Library chậm trong jsdom (khoảng 0,4 s mỗi lần trên 50 đến 120 hàng): đếm nhiều hàng bằng `querySelectorAll` theo `role` và `aria-label`, tìm nút bằng `queryByText(…, { selector: 'button' })`. Test phân trang của `DocSearchSheet` từng quá hạn 5 s khi cả bộ chạy song song trên Mac bận (5,4 đến 7,3 s), nay khoảng 0,9 s.

## Bẫy thiết bị (chỉ ở local)

- QA từ 9/11/2026: UBS1 và Redmi Note 9S (MIUI, Android 12, 1080 × 2400). dGen1 màn vuông chỉ kiểm khi cần, đừng thiết kế theo nó.
- Redmi Note 9S: `adb shell input` bị chặn (`INJECT_EVENTS`) tới khi bật "Gỡ lỗi USB (Cài đặt bảo mật)" trong Tùy chọn nhà phát triển (MIUI đòi tài khoản Mi). Chưa bật thì chỉ chụp màn và mở app bằng `am start -n com.gulibrary.app/.MainActivity`.
- UBS1: đồng hồ có thể tụt về năm 2024 sau khi khởi động lại; test đọc đỏ thì xem `adb shell date` trước. Gboard trên UBS1 nuốt chữ "u". Bàn phím che nút trong sheet.
- UBS1: cài đè APK có lúc bị Play Protect hỏi "Send app for a security check?" và `adb install` treo tới khi bấm; chọn "Don't send".
- dGen1: chỉ một lần `am force-stop` lúc renderer đang chạy là WebView đen tới khi khởi động lại máy. Mở bằng `adb shell monkey -p com.gulibrary.app -c android.intent.category.LAUNCHER 1`, không relaunch. Màn vuông 720 × 720.
- Kiểm bảng "Có gì mới" sau khi cài: mở lần đầu bằng `monkey` (mở bằng `agent-device open` thì UBS1 không thấy bảng).
- e2e (`e2e/`, đọc `e2e/README.md` trước): 10 test theo nhãn (hai test Mục lục Điều từ 1.43.0), khoảng 4 ph, không gọi model. Test Tìm mở một bộ luật ở trang 24 và test Mục lục đưa Luật DN 2020 tới trang 23, nên trạng thái đọc của kho QA đổi sau mỗi lượt. Ô nhập trong WebView không mang `aria-label` sang cây Android (`textbox` không tên); hàng nằm ngoài màn không có trong cây. Kho QA thêm môn là hàng trong danh sách (bộ chọn của khung dưới) có thể bị đẩy xuống dưới thanh tab và cú chạm trúng tab (23/10, môn "Hình sự"): hàng nào chạm trong danh sách thì chờ rồi `revealAboveTabBar` trước.
- Kho QA trên UBS1 ở `/sdcard/Download/kho`; kéo sidecar về Mac bằng `adb exec-out tar`.
- Kiểm tay không cần agent-device: `adb shell uiautomator dump` thấy `aria-label` của WebView; bấm vào node **nhỏ nhất** khớp nhãn (node cha chứa chữ của mọi con), và tránh phần node nằm dưới thanh tab (gáy sách ở Trang chủ, cuối danh sách chọn tài liệu của pane dưới trên dGen1).
- `adb shell input` bắn ngay lúc WebView đang bận (vd màn Tìm vừa nạp lại chỉ mục) thì chạm và phím có thể mất: chờ bàn phím hiện rồi mới gõ. Ô ở cuối màn Cài đặt nằm ngoài khung trên dGen1 (bounds `[0,0][0,0]`): cuộn trước khi bấm.
- Đo "bao lâu sau trang đầu thì X hiện": `adb shell screenrecord` chỉ ghi khung khi màn đổi, `ffprobe -show_entries frame=pts_time` cho mốc từng khung. Độ giật: `dumpsys gfxinfo com.gulibrary.app reset`, thao tác, rồi đọc "Janky frames"; so với bản trước cùng cách làm, vì một lượt lệch tới vài điểm phần trăm. Đồng hồ trên thanh trạng thái nhảy phút cũng sinh khung: bỏ dải trên cùng khi tìm khung cuối lúc mở lạnh. Bảng "Có gì mới" chưa đóng thì hiện lại mỗi lần mở lạnh và cộng thêm khoảng 0,45 s vào số đo: bấm "Đã hiểu" và xem ảnh màn trước khi đo.
- Redmi (MIUI) có thể hỏi lại khi cài qua USB và tự huỷ: `INSTALL_FAILED_USER_RESTRICTED`. Trong script, kiểm kết quả `adb install` (so `sha1sum` của APK trên máy) trước khi đo, không thì đo nhầm bản cũ.

## Quyết định sản phẩm đã chốt

- Gú dùng split theo kiểu trên đọc, dưới tra. Gú có dùng "Chọn hết" nên giữ.
- Cỡ chữ Viewer có 3 mức (Vừa, Lớn, Rất lớn); thêm mức là tính năng mới, không phải áp da.
- Không hạ cỡ chữ theo độ dài tên; tên dài cắt đuôi bằng `…`.
- Kho có lưới lùi `.stversions` khoảng 30 ngày, nên câu xác nhận xoá không doạ "không thể hoàn tác".
- Ghi chú phát hành (`src/whatsNew/notes.ts`) viết cho "Pé", chỉ nói điều Pé thấy hoặc cảm được; huynh duyệt câu chữ mỗi bản.
- Mục lục Điều (chốt 21/10): nút riêng ở footer, ở split là chữ "Mục lục" trên vạch chia cho pane dưới; lọc theo số khớp đúng trước rồi khớp phần đầu; danh sách phẳng có dòng tiêu đề Chương, không có Khoản; đánh dấu và tự cuộn tới Điều đang đọc; ô lọc không tự focus và không nhớ khi đóng; tài liệu không có Điều thì không hiện nút.
- Mở app (chốt 24-25/10): video panda tóc giả đi tới đẩy cửa thư viện, bước vào, quay lại vẫy; 4,2 s; chạm hoặc back để bỏ qua; công tắc "Hiệu ứng mở cửa" trong Cài đặt, mặc định bật; không chạy khi quay lại từ nền, mở qua share, sau sự cố, khi máy xoá hiệu ứng động. Trang chủ hiện chậm hơn 1.43.1 khoảng 0,7 s, huynh chấp nhận. Đã thử và bỏ: cửa tủ vẽ bằng CSS có panda đứng chào (rời rạc, và phải chờ WebView hết đứng hình nên chậm 1,9 s).
- Asset AI: model ảnh không giữ được một bộ (máy ép, cửa), nên sinh ít mảnh và suy phần còn lại bằng code. Higgsfield Genjutsu cần một clip tham chiếu làm chuyển động và cho ra khổ theo clip đó (muốn video dọc thì quay clip tham chiếu dọc). OpenRouter có nano-banana nhưng hay bị giới hạn lượt; `google/gemini-3.1-flash-image` thay được. Grok Imagine (trong Grok chat; API xAI tính tiền riêng, không nằm trong gói) coi ảnh tải lên là tham chiếu, không giữ đúng làm khung đầu; cửa hai cánh chỉ mở đúng khi prompt tả bản lề (cánh cứng xoay vào trong quanh mép ngoài, không trượt, không gập, máy quay đứng yên ngoài cửa): prompt ngắn 0 trên 2 lượt đạt, prompt tả bản lề 3 trên 3. Đổi trang phục: cho Grok sửa ảnh khung đầu trước rồi làm video từ ảnh đó, nhân vật và cửa giữ được; cửa mở bằng phép vẫn cần đoạn tả bản lề. Grok vẫn có thể vẽ chữ (bìa sách "Book of Spells") dù prompt dặn không chữ.
- Lớp nền `KhoRow`, `GuSheet`, `GuDialog`: danh sách hành động do màn truyền vào. Bảy beat liên tiếp không phải sửa interface của chúng; giữ như vậy.

## Việc còn mở (1/1/2027)

- Clip theo dịp lễ: Halloween 24 đến 31/10 (1.45.0), Noel 1/11 đến 31/12 (1.46.0), Tết 31/12/2026 đến 20/2/2027 (1.47.0; riêng 2026 Noel dừng sau 30/12). Từ 1.48.0, công tắc "Trang trí dịp lễ" (`holiday_decor`, mặc định bật) tắt cả đồ trang trí lẫn clip lễ; clip đổi từ lần mở lạnh kế tiếp. Tết theo âm lịch nên khoảng ngày gắn với năm: Tết 2028 phải thêm khoảng mới ở cả `src/season/` lẫn `OpeningClip.java`, và thêm ca vào `src/season/season-cases.txt` (vitest và JUnit cùng đọc file này). Mỗi clip lễ thêm 1,9 đến 2,4 MB vào APK (1.47.0: 12,6 MB): nhiều clip thì cân nhắc bỏ clip lễ đã qua ở bản sau. Máy test chưa tới ngày lễ thì clip lễ không tự phát; kiểm bằng JUnit và xem thẳng file clip, đổi ngày trên máy chỉ khi huynh cho phép.
- Theme Tết 2027 (1.48.0): kiểm trên UBS1 và Redmi Note 9S ngày 1/1/2027, mở lạnh và độ giật khi cuộn ngang 1.47.0, APK thêm khoảng 0,42 MB. Kệ sách nhường chỗ cho sách: món Tết chỉ đứng ở khoảng trống cuối tầng (cảnh lớn 165 px, dưa 70 px, pháo và dê 45 px; `src/home/shelfDecor.ts`), kệ kín thì không bày, nên hai máy khác bề rộng bày khác nhau là đúng. Mọi mảnh `aria-hidden`, không nhận chạm; màn thấp hơn 600 px (lúc mở bàn phím) thì ẩn các mảnh lớn.
- Câu hỏi luật Tết ở màn Tìm (nhánh `feat/tet-laws`, chờ kiểm trên UBS1): 32 câu trong `src/season/tetLaws.ts`, tìm điều luật theo nhãn và câu trích trong chỉ mục, không theo tên file. Luật đổi câu chữ thì câu hỏi tự ẩn. Danh sách chỉ dùng cho Tết 2027: trước Tết 2028 phải soát lại từng điều.
- Trích luật bằng cách cắt bớt câu thì phải đọc lại nguyên văn cả khoản: câu rượu (Điều 596) từng bị cắt thành nghĩa ngược, người uống phải đền thay vì người ép uống.
- Máy test đã từng cài bản thử theme Noel có thể còn `holiday_decor` là `off` (UBS1 bị ngày 1/1/2027): không thấy đồ lễ thì xem công tắc trong Cài đặt trước khi tìm lỗi.
- Theme Noel cho cả app: **đã gác lại 26/12/2026** vì hình ảnh và giao diện chưa ưng, không phải vì lỗi code. Không làm tiếp, merge hay phát hành khi huynh chưa bảo. Code nằm ở nhánh `feat/holiday-theme` (chỉ có trên Mac, chưa push), gồm lớp trang trí, công tắc "Trang trí dịp lễ" (tắt cả theme lẫn clip lễ) và lịch dịp lễ `src/season/`; `main` không có phần nào. Lịch và công tắc đã được làm lại cho theme Tết, đừng lấy từ nhánh cũ; hiện chỉ `tet` có đồ trang trí. Quay lại thì chốt mockup mới trước rồi mới sửa code.
- Máy Gú: 1.47.0 (gồm cả clip Noel của 1.46.0 và clip Tết), huynh báo đã cài và clip Tết đã chạy ngày 1/1/2027 (không ghi ngày cài cụ thể). Gú đi thẳng từ 1.45.0, bỏ qua 1.46.0. 1.48.0 (theme Tết) chờ lên máy Gú, theme chỉ hiện tới hết 20/2/2027; APK ở `releases/`.
- Video mở app: chưa kiểm "Xoá hiệu ứng động" trên máy (cần đổi thang hiệu ứng hệ thống). Để lại từ review: xoay máy giữa clip thì mặt video giữ kích thước cũ; hai ảnh tĩnh giải mã trên luồng chính lúc khởi động; lỗi đồng bộ trong `prepare()` gỡ view giữa callback của nó; script video để sót file tạm; TalkBack vẫn với tới Trang chủ dưới lớp video; vài ca rẻ còn thiếu trong `OpeningFlowTest`.
- Trang chủ tự đứng hình 1,2 đến 1,9 s ngay sau lần vẽ đầu (lúc mở lạnh, UBS1): việc của chính Trang chủ (dựng kệ, đếm tài liệu), chưa tìm ra phần nào nặng. Gỡ được thì mở app nhanh hơn ở mọi bản.
- Chưa tái hiện được trạng thái provider giấu kho trên máy. Nhập lô dừng giữa chừng và `createDir` không xoá được bản trùng chưa kiểm trên máy.
- Xoay ngang thì pane trên hiện trắng (chưa rõ có từ trước hay không).
- Nhả chỉ mục tìm kiếm khỏi RAM ra ở 1.43.1 (ở nền nhẹ hơn khoảng 90 đến 120 MB; số đo ở CHANGELOG và ops doc §8.1). Còn để lại: quay lại màn Tìm sau khi đã nhả thì WebView bận khoảng 1 s; hai Minor của review; toast "Đã xoá chỉ mục" ở Cài đặt còn em dash.
- Mục lục Điều (bậc 1) ra ở 1.43.0. Kho QA: 72/182 tài liệu có `dieu`, dòng đầu `text` là tên Điều ở văn bản luật. Chưa hỏi Pé có cần không, có dùng không.
- Worker bắt các Điều được trích trong bài hội thảo thành unit `dieu` (8 tài liệu ở `Hình sự chung/Tài liệu tham khảo`), nên Mục lục của chúng là các Điều rời, tên là câu văn. Sửa ở parser worker nếu cần.
