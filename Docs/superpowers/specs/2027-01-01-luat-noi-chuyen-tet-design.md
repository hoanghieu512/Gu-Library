# Luật nói chuyện Tết: câu hỏi mỗi ngày ở màn Tìm

Trạng thái: huynh duyệt mockup và chốt danh sách 32 câu ngày 1/1/2027, bản thiết kế này cùng ngày, chờ huynh duyệt. Dự kiến ra ở 1.49.0, trước mùng 1 (6/2/2027). Nối tiếp theme Tết của 1.48.0 (`2026-12-26-theme-tet-design.md`).

## 1. Mục đích

Trong mùa Tết, màn Tìm lúc ô còn trống mỗi ngày hiện một câu hỏi đời thường ngày Tết, kèm câu luật trả lời lấy từ chính kho của Gú. Chạm vào là mở đúng trang có điều luật đó. Không khí Tết đến từ nội dung Gú đang học, không phải từ thêm đồ trang trí.

Đạt khi:

1. Từ 31/12/2026 tới hết 20/2/2027, ô tìm trống và chỉ mục sẵn sàng thì thấy câu hỏi của ngày, câu luật được tô màu và dòng tên điều luật.
2. Chạm vào khối đó thì Viewer mở đúng tài liệu, đúng trang.
3. Chỉ hiện câu có điều luật tìm thấy trong kho của máy đó, và câu trích khớp nguyên văn với kho.
4. Ngoài mùa Tết, hoặc khi tắt "Trang trí dịp lễ", màn Tìm y như 1.48.0.
5. Gõ chữ đầu tiên là khối biến mất; tìm kiếm không chậm đi.
6. Không thêm thư viện, không gọi mạng, không ghi gì vào kho.

## 2. Hướng đã xét

Cách biết điều luật nằm ở tài liệu nào:

- **Dò theo nhãn và câu trích trong chỉ mục đang có (chọn):** mỗi câu mang nhãn như "Khoản 2 · Điều 175" và một câu trích. App tìm đơn vị có đúng nhãn và chứa đúng câu trích. Đổi tên file, chuyển thư mục hay thay bản hợp nhất mới vẫn chạy; câu chữ trong kho khác đi thì câu hỏi tự ẩn thay vì nói sai.
- Ghi sẵn tên file và số trang: ít code nhất, nhưng đưa tên file của Gú vào repo public, và hỏng ngay khi Gú đổi tên file.
- Đóng gói nguyên văn điều luật vào app: luôn hiện đủ, nhưng chạm vào không có trang để mở, mất ý chính.

Cách đổi câu: mỗi ngày một câu, theo ngày trên máy. Đã bỏ cách đổi mỗi lần mở màn, vì khối chữ lớn nhảy liên tục ngay dưới ô tìm gây phân tâm.

## 3. Màn hình

Khối này thay cho cụm "Gõ để tìm trong toàn bộ kho" (kính lúp, tiêu đề, hai dòng hướng dẫn), nên dòng nhắc "Gõ có dấu hay không dấu đều được" vắng mặt trong mùa Tết. Chữ mờ trong ô tìm, đèn lồng, dòng trạng thái và đồ ở đáy màn giữ nguyên.

Từ trên xuống, canh trái:

1. **Câu hỏi:** Merriweather đậm, `--gu-brown-deep`, 30/41 px, viết đầy dòng rồi mới xuống (huynh chọn ngày 1/1/2027, thay cho `text-wrap: balance`). Hai dòng đầu chừa chỗ cho đèn lồng ở bên phải.
2. **Câu luật:** Merriweather thường 16/27 px. Chữ dẫn (nếu có) để thường; câu trích tô đúng màu đánh dấu của kết quả tìm (`SnippetText`). Hai đoạn trích cách nhau thì nối bằng " … ".
3. **Dòng chạm:** Montserrat 600, 14 px, `--gu-brown`: "Khoản 2 · Điều 175 · Bộ luật Dân sự 2015 ›". Dùng tên luật viết sẵn trong danh sách, không dùng tên file.

Cả khối là một nút (`button`), vùng chạm rộng hết cột. TalkBack đọc câu hỏi, câu luật rồi tên điều. Khối này là nội dung nên không có `aria-hidden`, khác với đồ trang trí.

**Màn thấp hơn 600 px** (bàn phím mở): câu hỏi 20/28 px, câu luật 14/22 px, khoảng cách hẹp lại, cùng ngưỡng đang dùng để ẩn đồ ở đáy màn.

Đo cả 32 câu bằng font thật trong trình duyệt, tính từ đầu câu hỏi tới hết dòng chạm:

| Bề rộng cột | Cỡ thường, cao nhất | Cỡ nhỏ, cao nhất |
|---|---|---|
| 328 px (màn 360, UBS1) | 286 px | 197 px |
| 361 px (màn 393, Redmi) | 259 px | 197 px |

Dòng tên điều luật không câu nào phải xuống hàng. Mockup dùng 34 px, nhưng ở cỡ đó câu dài nhất đã cao 326 px trước khi thêm chữ dẫn, nên hạ còn 30 px. Chưa đo được phần còn nhìn thấy trên UBS1 khi mở bàn phím; nếu không đủ 197 px thì khối vẫn cuộn được, và lúc kiểm máy sẽ xem có cần ẩn câu luật ở cỡ nhỏ không.

Không có chuyển động. Chỉ mục được nhả rồi nạp lại thì khối đang hiện đứng yên, không nháy về cụm hướng dẫn cũ.

## 4. Chọn câu của ngày

1. Lọc ra các câu có điều luật trong kho (mục 5).
2. Ngày có câu ghim, và câu đó có trong kho, thì hiện câu ghim: 30/1 (23 tháng Chạp, ông Táo) là `fish`; 5/2 (giao thừa) là `cracker`; 6/2 (mùng 1) là `gift-back`.
3. Các ngày khác đi lần lượt qua những câu còn lại theo thứ tự danh sách, hết thì quay lại đầu. Vị trí là số ngày không ghim đã qua kể từ 31/12/2026, nên mở lại trong ngày luôn ra cùng một câu. Câu ghim không có trong kho thì ngày đó tính như ngày thường.
4. Không câu nào có trong kho thì hiện cụm hướng dẫn cũ.

Với kho đủ 32 câu: 3 câu ghim hiện đúng một lần, 29 câu còn lại đi hết trước khi lặp. Nếu Gú cài ngày 15/1 thì còn 37 ngày, đủ để thấy cả 32 câu.

Ngày lấy theo giờ trên máy, tính lại khi vào màn Tìm và khi app trở lại từ nền. Kho nhận thêm luật giữa mùa thì danh sách đổi, câu hôm đó có thể đổi theo một lần; chấp nhận.

## 5. Dò điều luật trong chỉ mục

Dữ liệu cần đều có sẵn trong `SearchIndex`: `label`, `page`, `text`, và `n` (chữ đã bỏ dấu, tách từ).

Một đơn vị khớp khi nhãn bằng đúng `at` và `n` chứa nguyên từng đoạn trích (tách từ bằng `tokenize`, khớp trọn từ ở cả hai đầu).

Chọn tài liệu khi có nhiều nơi khớp:

- Tài liệu có hơn một đơn vị khớp thì loại. Đó là bảng so sánh hai bộ luật: trong kho thật, bảng so sánh Bộ luật Hình sự 2015 và 2026 khớp hai lần ở cùng Điều 13.
- Còn nhiều tài liệu (bản trùng, bản hợp nhất, bản có mục lục) thì lấy tài liệu đứng trước trong chỉ mục. Câu trích giống hệt nhau nên mở bản nào cũng đúng.

Quét một lượt qua các đơn vị, tra nhãn bằng `Map` rồi mới so câu trích cho số ít đơn vị trúng nhãn. Chạy một lần mỗi khi có chỉ mục mới, không chạy theo phím gõ, và không chạy ngoài mùa Tết.

Chạy thử đúng luật này trên chữ thật ngày 1/1/2027: kho của Gú ra đủ **32/32**, kho QA ra **21/32** (không có Bộ luật Lao động và Luật Thương mại).

## 6. Phần code

- `src/season/tetLaws.ts`: danh sách 32 câu (`id`, `question`, `at`, `law`, `lead?`, `quote: string[]`, `pinned?`) và hai hàm thuần:
  - `findTetLaws(ix: SearchIndex): FoundLaw[]`, trả câu cùng `pdfUri` và `page`, theo thứ tự danh sách.
  - `lawOfDay(found: FoundLaw[], year: number, month: number, day: number): FoundLaw | null`.
- `src/season/TetLawCard.tsx`: chỉ vẽ, nhận một `FoundLaw` và `onOpen`.
- `src/pages/SearchPage.tsx`: dò khi `ix` đổi và đang mùa Tết, giữ kết quả trong state để còn dùng lúc chỉ mục bị nhả; state chỉ giữ dữ liệu nhỏ, **không** giữ tham chiếu tới `SearchIndex` hay đơn vị của nó, nếu không thì việc nhả RAM của 1.43.1 mất tác dụng. Mở trang bằng `openPage` đang có.
- `src/theme/seasonDecor.css`: kiểu chữ của khối, và cỡ nhỏ cho màn thấp hơn 600 px.
- `src/components/markStyle.ts`: màu đánh dấu tách từ `SnippetText.tsx` để hai nơi dùng chung.
- Mùa và công tắc dùng nguyên `useActiveSeason`. Không đổi phần Android, lịch lễ, sidecar hay định dạng chỉ mục.

## 7. Danh sách 32 câu

Cột trang chỉ để kiểm trên máy; app lấy trang từ chỉ mục.

| # | id | Câu hỏi | Nhãn (`at`) | Luật | Chữ dẫn | Câu trích | Trang | Ghim |
|---|---|---|---|---|---|---|---|---|
| 1 | `tree` | Cành mai nhà bên chìa sang, ai phải cắt? | Khoản 2 · Điều 175 | Bộ luật Dân sự 2015 | Nhà có cây | phải xén rễ, cắt, tỉa cành phần vượt quá | 43 |  |
| 2 | `gift-back` | Lì xì rồi có đòi lại được không? | Khoản 1 · Điều 458 | Bộ luật Dân sự 2015 | Tặng cho động sản | có hiệu lực kể từ thời điểm bên được tặng cho nhận tài sản | 99 | 6/2 |
| 3 | `hen` | Gà cúng nhà ai chạy lạc sang nhà mình? | Khoản 1 · Điều 232 | Bộ luật Dân sự 2015 |  | phải thông báo công khai để chủ sở hữu gia cầm biết mà nhận lại | 55 |  |
| 4 | `deadline` | Hạn chót rơi đúng mùng 1 thì sao? | Khoản 5 · Điều 148 | Bộ luật Dân sự 2015 |  | kết thúc tại thời điểm kết thúc ngày làm việc tiếp theo ngày nghỉ đó | 38 |  |
| 5 | `hui` | Chơi hụi cuối năm, lúc nào thì phạm luật? | Khoản 4 · Điều 471 | Bộ luật Dân sự 2015 |  | Nghiêm cấm việc tổ chức họ dưới hình thức cho vay nặng lãi | 102 |  |
| 6 | `drink` | Ép khách uống say rồi gây chuyện, ai đền? | Khoản 2 · Điều 596 | Bộ luật Dân sự 2015 | Người cố ý dùng rượu | làm cho người khác lâm vào tình trạng mất khả năng nhận thức … mà gây thiệt hại thì phải bồi thường | 126 |  |
| 7 | `promise` | Hứa đậu đại học thì thưởng, có phải giữ lời? | Khoản 1 · Điều 570 | Bộ luật Dân sự 2015 |  | Người đã công khai hứa thưởng phải trả thưởng | 120 |  |
| 8 | `gift-cond` | Lì xì kèm điều kiện được không? | Khoản 1 · Điều 462 | Bộ luật Dân sự 2015 | Bên tặng cho | có thể yêu cầu bên được tặng cho thực hiện một hoặc nhiều nghĩa vụ | 100 |  |
| 9 | `found` | Nhặt được bao lì xì thì làm gì? | Khoản 1 · Điều 230 | Bộ luật Dân sự 2015 | Không biết của ai thì | phải thông báo hoặc giao nộp cho Ủy ban nhân dân cấp xã hoặc công an cấp xã nơi gần nhất | 55 |  |
| 10 | `goat` | Năm Mùi, dê nhà ai lạc sang nhà mình? | Khoản 1 · Điều 231 | Bộ luật Dân sự 2015 |  | phải nuôi giữ và báo ngay cho Ủy ban nhân dân cấp xã | 55 |  |
| 11 | `fish` | Cá nhà bên bơi sang ao mình là của ai? | Điều 233 | Bộ luật Dân sự 2015 | Cá không có dấu hiệu riêng | thì thuộc sở hữu của người có ruộng, ao, hồ đó | 55 | 30/1 |
| 12 | `dog` | Chó nhà cắn khách tới chúc Tết, ai đền? | Khoản 1 · Điều 603 | Bộ luật Dân sự 2015 |  | Chủ sở hữu súc vật phải bồi thường thiệt hại do súc vật gây ra cho người khác | 127 |  |
| 13 | `aodai` | Mượn áo dài chụp hình, lỡ làm rách? | Khoản 4 · Điều 496 | Bộ luật Dân sự 2015 | Bên mượn phải: | Bồi thường thiệt hại, nếu làm mất, hư hỏng tài sản mượn | 106 |  |
| 14 | `keep` | Về quê gửi chậu mai, lúc nhận thì héo? | Khoản 4 · Điều 557 | Bộ luật Dân sự 2015 | Trừ khi bất khả kháng, bên giữ: | Phải bồi thường thiệt hại, nếu làm mất, hư hỏng tài sản gửi giữ | 117 |  |
| 15 | `photo` | Đăng hình họ hàng có phải hỏi trước? | Khoản 1 · Điều 32 | Bộ luật Dân sự 2015 |  | Việc sử dụng hình ảnh của cá nhân phải được người đó đồng ý | 9 |  |
| 16 | `debt` | Trả nợ cuối năm, ai phải tới nhà ai? | Khoản 3 · Điều 466 | Bộ luật Dân sự 2015 |  | Địa điểm trả nợ là nơi cư trú hoặc nơi đặt trụ sở của bên cho vay | 100 |  |
| 17 | `interest` | Vay tiêu Tết, lãi tối đa bao nhiêu? | Khoản 1 · Điều 468 | Bộ luật Dân sự 2015 | Trừ khi luật khác quy định khác, lãi suất | không được vượt quá 20%/năm của khoản tiền vay | 101 |  |
| 18 | `name` | Đặt tên con là “2027” được không? | Khoản 3 · Điều 26 | Bộ luật Dân sự 2015 |  | không đặt tên bằng số, bằng một ký tự mà không phải là chữ | 6 |  |
| 19 | `drunk` | Say rồi phạm tội có được tha? | Điều 13 | Bộ luật Hình sự 2015 |  | thì vẫn phải chịu trách nhiệm hình sự | 6 |  |
| 20 | `cracker` | Bán pháo nổ dịp Tết được không? | Khoản 1 · Điều 6 | Luật Đầu tư 2025 |  | Cấm các hoạt động đầu tư kinh doanh sau đây … Kinh doanh pháo nổ | 5 | 5/2 |
| 21 | `days` | Tết này được nghỉ mấy ngày có lương? | Khoản 1 · Điều 112 | Bộ luật Lao động 2019 |  | Tết Âm lịch: 05 ngày | 45 |  |
| 22 | `sunday` | Ngày nghỉ Tết trùng Chủ nhật có được nghỉ bù? | Khoản 3 · Điều 111 | Bộ luật Lao động 2019 |  | được nghỉ bù ngày nghỉ hằng tuần vào ngày làm việc kế tiếp | 45 |  |
| 23 | `pay` | Tăng ca mùng 1, lương bao nhiêu? | Khoản 1 · Điều 98 | Bộ luật Lao động 2019 |  | Vào ngày nghỉ lễ, tết, ngày nghỉ có hưởng lương, ít nhất bằng 300% | 40 |  |
| 24 | `overtime` | Sếp gọi tăng ca ngày Tết, từ chối được không? | Khoản 2 · Điều 107 | Bộ luật Lao động 2019 | Trừ trường hợp ở Điều 108: | Phải được sự đồng ý của người lao động | 43 |  |
| 25 | `bonus` | Công ty có phải thưởng Tết? | Khoản 2 · Điều 104 | Bộ luật Lao động 2019 |  | Quy chế thưởng do người sử dụng lao động quyết định | 42 |  |
| 26 | `advance` | Ứng lương tiêu Tết có bị tính lãi? | Khoản 1 · Điều 101 | Bộ luật Lao động 2019 |  | được tạm ứng tiền lương theo điều kiện do hai bên thỏa thuận và không bị tính lãi | 41 |  |
| 27 | `leave` | Dồn phép mấy năm về quê ăn Tết được không? | Khoản 4 · Điều 113 | Bộ luật Lao động 2019 | Nếu công ty đồng ý: | nghỉ gộp tối đa 03 năm một lần | 46 |  |
| 28 | `fired` | Ham chơi Tết, bỏ làm mấy ngày thì bị sa thải? | Khoản 4 · Điều 125 | Bộ luật Lao động 2019 |  | tự ý bỏ việc 05 ngày cộng dồn trong thời hạn 30 ngày | 50 |  |
| 29 | `fine` | Đầu năm đi trễ, công ty phạt tiền được không? | Khoản 2 · Điều 127 | Bộ luật Lao động 2019 | Nghiêm cấm: | Phạt tiền, cắt lương thay việc xử lý kỷ luật lao động | 51 |  |
| 30 | `maid` | Người giúp việc thôi việc về quê, ai trả tiền xe? | Khoản 6 · Điều 163 | Bộ luật Lao động 2019 | Trừ khi nghỉ trước hạn hợp đồng, chủ nhà phải: | Trả tiền tàu xe đi đường khi người giúp việc gia đình thôi việc về nơi cư trú | 63 |  |
| 31 | `hamper` | Mua giỏ quà Tết được tặng kèm rượu mạnh? | Khoản 4 · Điều 100 | Luật Thương mại 2005 | Cấm khuyến mại bằng | rượu, bia có độ cồn từ 15 độ trở lên | 29 |  |
| 32 | `company` | Mùng 1 nộp hồ sơ mở công ty thì sao? | Khoản 3 · Điều 38 | Nghị định 168/2025 | Thời hạn trả kết quả | được tính từ ngày làm việc kế tiếp của ngày hồ sơ được tiếp nhận | 33 hoặc 38 |  |

Đổi so với danh sách huynh chốt ngày 1/1, để câu trích không nói sai hay nói thiếu. Ba chỗ từ lúc viết thiết kế:

- `sunday`: "Mùng 1 Tết trùng Chủ nhật" thành "Ngày nghỉ Tết trùng Chủ nhật", vì mùng 1 năm nay là thứ Bảy, mùng 2 mới là Chủ nhật.
- `pay`: "Đi làm mùng 1" thành "Tăng ca mùng 1", vì mức 300% của khoản này là lương làm thêm giờ.
- `overtime`: thêm chữ dẫn "Trừ trường hợp ở Điều 108:", vì có những việc đặc biệt người lao động không được từ chối.

Sau review, đối chiếu nguyên văn từng khoản (câu hỏi giữ nguyên):

- `drink`: câu trích cũ bỏ mất đoạn "làm cho người khác lâm vào tình trạng mất khả năng nhận thức", nên đọc thành người uống phải đền; luật nói người ép uống.
- `found`: đổi sang vế không biết chủ là ai, đúng cảnh nhặt được bao lì xì.
- `bonus`: đổi sang khoản 2, vì khoản 1 chỉ định nghĩa thưởng.
- `maid`, `interest`, `keep`: chữ dẫn nêu ngoại lệ có trong khoản.
- `fish`, `leave`: chữ dẫn nêu điều kiện áp dụng.
- `tree`, `gift-back`, `company`: chữ dẫn thêm chủ ngữ. `gift-back` ghi rõ "động sản", vì khoản này không áp dụng cho nhà đất.

## 8. Tính đúng của luật

- Câu trích là nguyên văn trong kho; chữ dẫn là lời của app, không tô màu.
- Khối này gợi chuyện để mở luật ra đọc, không thay cho tư vấn. Câu nào có ngoại lệ thì Gú thấy ngay khi mở trang.
- Đã bỏ câu đánh bạc: Bộ luật Hình sự 2026 đổi mức tiền, và các trang luật chưa thống nhất mức mới có áp dụng từ 3/12/2026 hay không.
- Điều 13 Bộ luật Hình sự giữ nguyên câu chữ trong bộ luật mới. Luật sửa Bộ luật Lao động, theo một bài phân tích, có hiệu lực từ 1/3/2027, sau mùa Tết này; chưa đối chiếu văn bản chính thức.
- Danh sách chỉ dùng cho Tết 2027. Làm Tết 2028 thì phải soát lại từng câu trước khi thêm khoảng ngày mới.

## 9. Kiểm

**Test tự động, đỏ trước rồi mới viết code:**

- Danh sách: đủ 32 câu, `id` không trùng, câu hỏi kết thúc bằng dấu hỏi, không có em dash, ngày ghim nằm trong mùa Tết và không trùng nhau.
- Dò: khớp có dấu câu và xuống dòng khác nhau; sai nhãn, thiếu một đoạn trích, trích dở từ thì không khớp; bảng so sánh bị loại; hai bản trùng lấy bản đứng trước; kho không có luật trả mảng rỗng.
- Ngày: 31/12, ba ngày ghim, ngày ngay sau ngày ghim, 20/2; câu ghim vắng mặt; danh sách một câu và rỗng; đủ 32 câu thì từ 15/1 tới 20/2 hiện hết cả 32.
- Màn Tìm: trong mùa thấy câu hỏi, chạm thì mở đúng `pdfUri` và trang; có chữ trong ô, đang dựng chỉ mục, ngoài mùa, tắt công tắc hoặc không câu nào khớp thì không có; nhả chỉ mục thì khối còn nguyên; qua nửa đêm rồi quay lại thì đổi câu.
- Nhả RAM: kiểm bằng `WeakRef` như 1.43.1 rằng chỉ mục vẫn được thu hồi.
- `npm test`, `npx tsc -b`, `npm run lint`, `npm run build` đạt. JUnit chạy lại dù không đổi phần native.

**Trình duyệt, ngày giả:** chụp câu dài nhất, câu ngắn nhất và câu có chữ dẫn ở bề rộng 360 và 393, mở và không mở bàn phím, cỡ chữ hệ thống lớn.

**Máy thật, UBS1 và Redmi Note 9S:** câu của ngày hiện đúng, chạm mở đúng trang; mở bàn phím; gạt công tắc; đo thời gian màn Tìm sẵn sàng so với 1.48.0; e2e 10/10 trên UBS1. Không đổi ngày trên máy khi huynh chưa cho phép, nên trên máy chỉ thấy câu của hôm đó; các câu khác kiểm bằng test và bằng lượt dò trên chữ thật. Muốn thấy câu lao động và thương mại trên máy test thì huynh thêm Bộ luật Lao động và Luật Thương mại vào kho QA trước.

## 10. Thứ tự làm

1. Danh sách câu và hai hàm thuần, kèm test.
2. Khối câu hỏi và gắn vào màn Tìm, kèm test; chụp trên trình duyệt, huynh xem.
3. Kiểm hai máy, rồi phát hành 1.49.0 theo quy trình trong `CLAUDE.md`. Ghi chú "Có gì mới" do huynh duyệt.

## 11. Ngoài phạm vi

- Nút đổi câu, lưu câu, chia sẻ câu, thông báo đẩy.
- Tô sáng điều luật ngay trên trang PDF.
- Câu hỏi cho dịp lễ khác hoặc ngày thường.
- Hai ý Tết còn lại (lau kệ đón giao thừa, khai bút).
