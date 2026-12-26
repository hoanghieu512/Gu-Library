# Bộ test khói e2e — Gú's Library

10 test chạy trên **máy Android thật** (UBS1, kho QA), lái app bằng
[tester-army/e2e](https://github.com/tester-army/e2e) + agent-device. Model AI (Haiku 5.5 qua
OpenRouter) giờ chỉ còn là **lưới dự phòng** trong `toTab` (quay về thanh tab khi lạc); gõ, bấm và
**mọi phép kiểm** đều đi bằng nhãn chính xác, không nhờ model phán. Từ app 1.41.1 mọi test chạy
không gọi model lần nào: lượt lạnh và lượt có cache như nhau, $0. Các test đọc tiếp và Mục lục mở
tài liệu mẫu cố định của kho QA theo nhãn (`openByPath`, hằng `PORTRAIT`/`SLIDE` trong
`tests/reading.e2e.ts`, `LAW`/`DIEU` trong `tests/toc.e2e.ts`); kho QA đổi thì sửa hằng.

| File | Test |
|---|---|
| `tests/search.e2e.ts` | Xem cả → sheet đúng số + dòng đầu · Xem cả vào tài liệu đang mở ở tab khác · bấm dòng sheet trước khi PDF sẵn sàng → đúng trang · thẻ dưới vẫn bấm được khi đã cất bàn phím |
| `tests/reading.e2e.ts` | Nhảy trang → rời đi → "Đang đọc dở" mở lại đúng trang · slide (trang thấp hơn nửa màn hình) đọc tiếp 3 vòng vẫn đúng trang 3 · nhảy tới trang cuối khi bàn phím còn mở → chân trang ghi trang cuối, rồi trang áp chót → đọc tiếp đúng trang |
| `tests/split.e2e.ts` | Chia đôi → chọn tài liệu dưới → "Tìm"/"Đổi" trên thanh chia → Đổi → chọn lại → thoát → trang trên giữ nguyên |
| `tests/toc.e2e.ts` | Luật DN 2020: "Mục lục Điều" → lọc "45" → "1 Điều khớp" → chạm Điều 45 → chân trang ghi trang 23 · chia đôi, Luật DN 2020 ở khung dưới: "Mục lục" trên thanh chia → lọc, chạm Điều 45 → mở lại thấy Điều 45 chứ không thấy Điều 1 (khung dưới đã nhảy) → thoát → trang trên giữ nguyên |

Spec: `Docs/superpowers/specs/2026-10-07-e2e-smoke-suite-design.md` · số đo và bẫy:
`Docs/perf/2026-10-07-spike-e2e-agent-test.md`.

## Cài lần đầu

```bash
npm --prefix e2e install
```

- Key OpenRouter **chỉ để ở biến môi trường** (repo công khai): thêm
  `export OPENROUTER_API_KEY=…` vào `~/.bash_profile` rồi mở shell mới. e2e **không đọc `.env`**.
- Cắm UBS1, mở khoá, cho phép gỡ lỗi USB. Lần chạy đầu agent-device cài APK phụ
  `com.callstack.agentdevice.snapshothelper` — **Play Protect trên UBS1 sẽ hỏi, người phải bấm cho
  phép** (lệnh cài treo ~30 s rồi lỗi nếu không bấm).
- Kiểm môi trường: `npm --prefix e2e run doctor`.
- App cần kiểm phải cài sẵn trên máy (APK release). Không dùng máy Gú / kho Prod.

## Chạy

```bash
npm run e2e
```

`preflight` chạy trước: thiếu key, không chạy được adb, không thấy máy, chưa cài app → dừng ngay kèm
cách sửa, và in
`✓ app vX trên UBS1 · model …`.

- Đổi máy: `E2E_DEVICE=<model adb>` (tên trong `adb devices -l`, ví dụ `UBS1`).
- Đổi model: `E2E_MODEL=<id OpenRouter>` (mặc định `anthropic/claude-haiku-5.5`, hằng `DEFAULT_MODEL` trong
  `lib/preflight.ts`; ghim đúng mã, không dùng bí danh `-latest`).
- Một file / một test: `npm --prefix e2e test -- tests/search.e2e.ts --grep "first row"`.
- Gỡ lỗi: thêm `--video on --debug`.
- Truyền cờ cho `e2e run` từ thư mục gốc phải qua **hai** `--`: `npm run e2e -- -- --no-cache`.
  Chỉ một `--` thì npm nuốt cờ làm cấu hình của chính nó (`npm warn invalid config cache=false`) và
  lượt chạy vẫn dùng cache. Từ `e2e/`: `npm --prefix e2e test -- --no-cache`.

Số đo trên app v1.41.0 (6 test, UBS1): **Haiku 5.5 (từ 08/10)** phát lại từ cache ~2 ph 8 s ·
~$0,0003 (chỉ còn bước assert bằng ảnh của test chia đôi gọi model; giá 5.5 rẻ ~10× 4.5). Haiku 4.5
trước đó: lạnh ~3 ph 14 s, ~$0,036 · cache ~2 ph 10 s, ~$0,0034. Trên app v1.41.1 (8 test, không
gọi model): lạnh 3 ph 14 s · có cache 3 ph 12 s · $0; chi tiết ops doc §8.1. Trên app v1.43.0 (10
test, thêm hai test Mục lục, 21/10): 4 ph 1 s · $0 · không gọi model; riêng `tests/toc.e2e.ts` 44 s.

## Đọc kết quả

- Tổng: `e2e/.e2e/report.json`.
- Test trượt: `e2e/.e2e/artifacts/android/<test>/…/failure/screen.txt` (cây giao diện lúc trượt) +
  `screenshots/*.png`.

**Phân loại trượt:**
- **Hạ tầng** (không thấy máy, model lỗi, timeout lúc khởi động) → chạy lại MỘT lần.
- **Locator / phép kiểm** (không thấy nút, số không khớp) → coi là **hồi quy** cho tới khi chứng
  minh ngược lại: mở `screen.txt` + ảnh, đối chiếu tay trên máy.

## Quy ước cho nút mới trong app

Test bấm và kiểm theo **`aria-label` giàu nghĩa**. Nhãn đang dùng (app 1.41.1):

- thẻ kết quả: `Mở X (môn M) tại trang P` · `Xem cả N đoạn trong X (môn M)` — có tên môn để một
  file nằm ở hai môn không ra hai nhãn trùng nhau; X là tên đã đổi nếu có;
- thẻ "Đang đọc dở": `Đọc tiếp X, trang k / T` (là nút, nên chữ bên trong không còn là node riêng);
- bộ chọn khi chia đôi: `Mở môn M` · `Mở thư mục F` · `Mở X ở khung dưới` · `Lên trên`;
- thanh chia: `Tìm trong tài liệu tra cứu` · `Đổi tài liệu tra cứu`; dòng sheet `Nhảy tới trang P`;
  `Chia đôi màn hình` / `Thoát chia đôi`.

Nút mới nên có nhãn nói rõ việc nó làm + đối tượng, đừng chỉ "Mở"/"Xem". Đừng đặt nút bên trong
phần tử `role="separator"` — con của nó bị ẩn khỏi cây trợ năng (thanh chia đôi dính lỗi này tới
1.41.0; từ 1.41.1 `separator` chỉ còn trên tay-nắm).

## Khám phá (dùng tay, CHƯA vào quy trình phát hành)

```bash
npm --prefix e2e run explore -- "<đề bài>"
```

Agent `explorer` chỉ đọc (cấm Xóa / Đổi tên / Chuyển tới / Đi in / Thêm / Cài đặt kho…), tối đa 8 bước.
(Agent `default` của bộ test khói mang cùng luật chỉ-đọc, nhưng không có lưới vân tay kho.)
Script lấy **dấu vân tay kho** (`E2E_KHO`, mặc định `/sdcard/Download/kho`: đường dẫn + cỡ + mtime
từng file) trước và sau — cả khi bấm Ctrl-C giữa chừng. Đề bài mẫu: `charters/v1.41.0.md`.

| Exit | Nghĩa |
|---|---|
| 10 | **VI PHẠM CHỈ-ĐỌC** — kho đổi; in file thêm (`+`) / mất (`-`) / đổi (`~`). Có thể do Syncthing hay worker vừa ghi vào kho QA giữa lượt — xem tên file rồi kiểm tay. |
| 11 | **Không kiểm được kho sau khám phá** (adb rớt…) — kiểm tay kho trên máy. |
| khác | Kho không đổi; mã của chính `e2e explore` (0 xong · 4 lỗi runner · 130 bị ngắt…). |

Exit 0 chưa chắc là đi trọn: xem dòng `Steps` (lượt bị cắt ngang vẫn có thể ghi "no findings").

Thử trên v1.41.0 (08/10): an toàn (kho không đổi ở cả 3 lượt) và rẻ (~$0,4/đề), nhưng phát hiện
duy nhất là **báo nhầm**, và agent không tự tới được màn cần thử → **cổng không đạt**, nên chưa
đưa vào quy trình. Nếu dùng lại: viết đề bài chỉ rõ đường tới màn ("ở tab Tìm, gõ … rồi bấm Xem cả
trên một thẻ"), và dùng Haiku — `openrouter/free` không chạy nổi agent (lỗi nhà cung cấp, bị giới
hạn lượt).

## Máy hỗ trợ

- **Chỉ UBS1.**
- Redmi Note 9S (máy QA thứ hai từ 9/11/2026) chưa chạy e2e: MIUI chặn chạm giả từ adb tới khi bật
  "Gỡ lỗi USB (Cài đặt bảo mật)" trong Tùy chọn nhà phát triển.
- **dGen1 (`k6789v1_64`) không dùng được — đã thử lại từ máy vừa reboot (08/10 tối), vẫn đỏ.**
  `app.open()` force-stop app ở đầu mỗi test. Trên dGen1 (ethOS, WebView 124) chỉ **một** lần
  force-stop khi renderer đang chạy là đủ: app mở lại thì hệ thống từ chối dựng renderer
  (logcat: `ActivityManager: Unable to launch app com.gulibrary.app/… for service
  …SandboxedProcessService0:0: process is bad`, rồi `cr_ChildProcessConn: Failed to establish the
  service connection`) → **màn đen** ngay test đầu, agent báo `APP_UNREACHABLE`. Lượt thử: 1 đỏ,
  1 ngắt, 4 bỏ qua, $0,032.
- **Gỡ màn đen trên dGen1: chỉ reboot.** `adb install -r` lại đúng APK **không** gỡ được (tiến trình
  app mới vẫn bị từ chối renderer). Sau reboot, mở app bằng launcher hoặc
  `adb shell monkey -p com.gulibrary.app -c android.intent.category.LAUNCHER 1` — **không**
  `am force-stop`. Máy không đặt PIN: `input keyevent 82` mở khoá.
- Muốn chạy được trên dGen1 phải bỏ relaunch (`openApp(…, { relaunch: false })`), tức là mất bảo
  đảm "mỗi test bắt đầu sạch" → chưa làm; dGen1 chỉ để kiểm tay.

## Bẫy đã biết

- **Gboard trên UBS1 nuốt chữ "u"** → câu tra trong test không có chữ "u" (`hop dong`).
- **Lần chụp đầu của WebView rỗng** (chỉ có một node `webview`) — cây trợ năng nạp lười; engine tự
  chụp lại.
- **Ionic ẩn nền bằng aria khi sheet mở**, và trang bị che vẫn có thể trả lời locator → `toTab`
  đóng sheet, thoát chia đôi, bấm back cho tới gốc tab (tối đa 12 lần, quá thì báo lỗi rõ) rồi mới
  bấm tab. Trạng thái test TRƯỚC để lại thì không cần `toTab`: `app.open()` đã mở lại app từ đầu.
- **Bấm locator vào nút chữ thường** (tiêu đề, tên trên thẻ) đi qua lối bấm theo ref của
  agent-device và **trúng phần tử khác** (đã gặp: chạm tiêu đề "Tìm" mở thẻ kết quả đầu) → dùng
  `tapCentre` (chạm theo toạ độ). Nút/tab có role thì `tap()` bình thường.
- **Bàn phím che nửa dưới**; `press('Enter')` không cất nó → `search()` chạm tiêu đề để cất.
- **Thẻ dưới cùng nằm dưới thanh tab** nhưng vẫn "visible" với engine → `revealAboveTabBar` kéo
  chậm lên trước khi bấm.
- **Viewer hiện trang đã lưu trước rồi mới nhảy** → đọc chân trang bằng `footerAt`: chờ tới trang
  cần, giữ ~2,5 s rồi đọc lại (cú nhảy hỏng có thể tới nơi rồi bị kéo về trang đã lưu).
- **`toTab` bấm back tới gốc tab** → đừng dùng nó khi cần một Viewer còn sống ở tab kia (test "tài
  liệu đang mở ở tab khác" bấm thẳng tab).
- **Trước 1.41.1, các bước do agent làm khiến lượt LẠNH đỏ** (ghi lại để hiểu lịch sử): chọn tài
  liệu ở test chia đôi chỉ đạt ~1/3 (dòng của `DocPicker` là `div` không role — agent nhầm tên môn là
  tài liệu rồi tự báo đạt); agent của test đọc tiếp mở slide "0. GIỚI THIỆU MÔN HỌC" (app 1.41.0 trôi
  một trang mỗi vòng đọc tiếp), rồi mở bản scan 1 trang "Báo giấy / 1_4_2026" — tài liệu 1 trang
  không bao giờ vào "Đang đọc dở" vì Viewer chỉ ghi khi đổi trang. 1.41.1: mọi bước đó chuyển sang
  nhãn; lỗi trôi trang được sửa và có test slide riêng.
- **`toTab` ngay sau `app.open()`**: lần chụp đầu thường rỗng → phải `waitFor` thanh tab (tối đa
  10 s) trước khi nhờ agent, nếu không agent bị gọi oan (đã gặp: 2 lượt gọi model).
- **Engine chỉ giữ bản ghi `agent.act` khi một phép kiểm SAU nó đạt**; test trượt thì bản ghi bị xoá
  và lượt sau chạy lạnh. Khoá cache theo câu lệnh + tham số, KHÔNG theo `system` của agent hay model.
- **Bảng "Có gì mới" (app ≥ 1.42.0)** tự mở ở lần mở app đầu tiên sau khi cài bản mới — tức lượt
  e2e đầu tiên sau khi cài APK cần kiểm — và che Trang chủ. `toTab` (lần gọi đầu mỗi file) chờ tối đa
  4 s, thấy "Đã hiểu" thì bấm; bấm rồi app nhớ là đã xem, các lần sau không hiện nữa.
- **Video mở cửa lúc mở lạnh (app ≥ 1.44.0)** là một lớp Android nằm trên WebView, hiện sau mỗi
  `app.open()` và che Trang chủ tối đa khoảng 6,5 s. `toTab` chờ cây nạp xong (thấy thanh tab) rồi
  chờ nút "Bỏ qua hiệu ứng mở cửa" biến mất; không bấm nút đó, vì video vừa xong thì cú bấm rơi xuống
  Trang chủ. Bảng "Có gì mới" hiện sau video.
- **`textContent()` không chờ** node xuất hiện → đọc chữ một thẻ nạp bất đồng bộ (thẻ "Đang đọc dở"
  ở Trang chủ) phải `expect(...).toBeVisible()` trước.
- **Telemetry** tắt sẵn (`E2E_TELEMETRY_DISABLED=1` trong script `test`/`explore`).
- **Ô nhập trong WebView không mang `aria-label` sang cây Android** (`textbox` không tên) → khi một
  sheet đang mở thì Ionic giấu phần còn lại, ô lọc của sheet là `textbox` duy nhất:
  `getByRole('textbox')` (test Mục lục).
- **Hàng nằm ngoài màn không có trong cây** của WebView → kiểm được sheet đã tự cuộn tới đâu bằng
  `toBeVisible` / `toBeHidden` của hàng (test Mục lục ở khung dưới, vốn không có chân trang).
- Không dùng `app.clearState()`, `setPermission`, `installApp`, `--test-ime`.
