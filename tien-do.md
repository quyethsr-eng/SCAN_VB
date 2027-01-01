# Tiến độ — scan-vb

## Hiện trạng: v2.4 (25/12/2026) — trên GitHub quyethsr-eng/SCAN_VB
v2.4: dò viền thêm chuẩn hoá chiếu sáng (giấy tối một bên), chốt chặn loại khung cắt ngang chữ / khung nằm lọt trong giấy, giấy chạm 3-4 mép ảnh thì lấy cả khung, không chắc thì lấy cả tờ (kèm nhãn 'Kiểm tra viền'). Đo trên 56 cảnh: 16 cảnh (gồm 2 ảnh thật dựng lại) 0,88→0,93; 40 cảnh ngẫu nhiên 0,85→0,86. Chưa giải được: chồng giấy so le cùng màu. Không dùng OpenCV.js (nặng ~8 MB, cùng cách làm contour nên không giải được ca này).

### Bản 2.3
v2.3: nút chụp giữa thanh dưới dùng camera máy (đầy đủ độ phân giải); sửa lỗi nút giữa bị ẩn từ v2.1 (trùng tên class .cam); chụp xong mở ngay khung viền để xem/chỉnh/chụp lại; 'Xem trước' toàn bộ trang (phóng to 100%) trước khi tạo PDF; cảnh báo độ nét thấp theo dpi; PDF mặc định 250 dpi q0,82. Quét trực tiếp chuyển vào Menu (thử nghiệm: Safari thường chỉ cho video 720p-1080p, chưa kiểm trên máy thật).

### Bản 2.2
v2.2: làm rõ chữ (làm nét độ sáng + tăng tương phản, Tắt/Vừa/Mạnh), PDF mặc định 200 dpi q0,80 (Nét 300 dpi q0,86), camera trực tiếp hiện độ phân giải và cảnh báo khi thấp (Safari thường chỉ cho video ~1080p nên chữ kém nét hơn ảnh chụp thường), nút 'Chụp nét nhất' (camera máy), kéo 4 góc khung ngay trên camera, khung tự chọn được giữ cho các trang kế. Còn yếu: chồng giấy so le cùng màu (dò viền nhận nhầm), phải kéo góc tay.

### Bản 2.1
v2.1: dò viền mới (nhiều cách + chấm điểm; thử trên 54 cảnh giả: bàn trắng 0,49→0,99, TB 0,83→0,84 và 0,90→0,94), camera trực tiếp có khung viền + tự chụp khi giữ yên, chụp liên tục, kính lúp kéo góc, cảnh báo mờ/tối/viền chưa chắc. Ngưỡng mờ/tối (QBLUR=40, QDARK=80) chưa chỉnh trên ảnh điện thoại thật.

### Bản 2.0
v1.1: nút Gửi Zalo (Web Share kèm file). v2.0: Kho tập tin (lưu bản scan, ảnh nhỏ, ngày giờ, số trang), tìm kiếm, sắp xếp, đổi tên, gợi ý số kế tiếp, chọn nhiều file gửi Zalo/lưu/xóa, sao lưu-khôi phục .zip, thanh dưới có nút chụp lớn. Thư mục: để bản sau. OCR/Word: để sau.
Đã làm: chụp/chọn ảnh (nhiều ảnh), tự dò viền + kéo 4 góc, nắn phẳng phối cảnh, xoay, sắp thứ tự (◀ ▶), xóa,
Màu/Xám/Đen trắng, làm phẳng nền + cân sáng giữ màu dấu đỏ/chữ ký xanh, gộp PDF (tự ghi PDF, không thư viện),
3 mức chất lượng, gợi ý tên file (Loại_SốKýHiệu_Ngày) sửa được, Lưu/Chia sẻ (iOS: Lưu vào Tệp), offline (service worker),
lưu tạm bằng IndexedDB (Safari tải lại trang vẫn còn các trang đang làm).

Đã thử (Chrome giả lập điện thoại, ảnh giả tự tạo): dò viền, nắn phẳng, xóa bóng đổ, màu dấu/chữ ký, BW, xoay,
khôi phục sau tải lại, offline, PDF mở được bằng pypdf/pdftoppm.
CHƯA thử: iPhone/Safari thật (camera, Lưu vào Tệp, thêm vào Màn hình chính), ảnh văn bản thật.

## Việc tiếp theo
- [ ] Người dùng thử trên iPhone, phản hồi
- [ ] Chốt cách đặt tên file hồ sơ [CẦN BỔ SUNG: mẫu tên file / sổ lưu trữ]
- [ ] Đồng ý đẩy lên GitHub Pages (repo công khai scan-vb)
- [ ] Kiểm thử đầy đủ (pm-kiem-thu-html) trên ảnh thật

## v2.5 (25/12/2026) — chụp hàng loạt + bố cục gọn
- Camera "Quét hàng loạt" kiểu CamScanner: khung dò viền trực tiếp tô màu, nút chụp lớn giữa, nút Hoàn tác (xóa trang vừa chụp), nút Xong, ảnh thu nhỏ trang vừa chụp có số trang + nút "Sửa đổi" (mở trình sửa phủ lên camera, đóng lại về camera). Tự chụp bật mặc định. Mỗi lần chụp lấy 3 khung liên tiếp, giữ khung nét nhất.
- Nút máy ảnh giữa thanh dưới theo cài đặt "Quét hàng loạt" (mặc định) hoặc "Camera máy" (Menu > Cài đặt).
- Bố cục mới: Trang chủ (ô tìm kiếm, lưới 8 công cụ tròn, "Gần đây" 5 file, chạm một file để mở Gửi Zalo/Xem/Thêm), thanh dưới 5 mục (Trang chủ, Tập tin, máy ảnh, Đang làm, Cài đặt). Chữ/nút toàn app nhỏ hơn (nút 38-42px, chữ 13-15px).
- Chưa thử trên iPhone thật: độ phân giải camera trực tiếp của Safari (khung báo kích thước ngay trên màn hình camera).
- Sau mỗi lần chụp: ảnh đã quét (đã nắn khung) hiện nhanh giữa màn hình rồi bay vào ô ảnh thu nhỏ; trang tự vào mục "Đang làm" chờ tạo PDF, camera sẵn sàng chụp tiếp, không có màn hình "Dùng ảnh". Dùng ImageCapture.takePhoto (ảnh tĩnh) nếu trình duyệt hỗ trợ, không thì chọn khung nét nhất trong 3 khung.

## v2.4.1 (25/12/2026) — quay lại mã bản 2.4
- Theo yêu cầu người dùng, đưa mã 2.4 trở lại (commit mới, lịch sử giữ nguyên; bản 2.5 nằm ở commit 29d517e, lấy lại bằng git revert của commit quay lại này). Đổi số phiên bản 2.4.1 và bộ nhớ đệm scanvb-v2.4.1 để iPhone nhận bản.

## v2.6 (25/12/2026) — gộp: camera hàng loạt (từ 2.5) + giao diện gọn + PDF nhỏ hơn
- Nền là 2.4.1, đưa lại giao diện và camera hàng loạt của 2.5 (người dùng chọn "Camera trong app"), nút giữa mở camera này, "Camera máy" là lựa chọn phụ (Cài đặt).
- Sửa khi rà: bấm Xong lúc đang xử lý trang vừa chụp (chờ xong rồi mới đóng, trang không bị mất khỏi danh sách), tự mở lại camera khi quay về app, bỏ thông báo che khung camera, chữ/nút nhỏ thêm một nấc.
- PDF: mặc định 200 dpi (trước 250), thêm mức 250 và 300 dpi; mỗi trang tự hạ mức JPEG nếu độ giống ảnh gốc chỉ kém <0,8 dB; trang Đen trắng ghi 1-bit nén Flate. Đo (ảnh giả 12 MP, tự tạo): bản cũ 640-680 KB/trang, mặc định mới 464-493 KB (-28%), Đen trắng 40-55 KB (so với ~500 KB).

## v2.7 (25/12/2026) — khung vuông góc mặc định, camera mượt
- Camera trong app: khung chữ nhật vuông góc cố định (tỉ lệ A4), không dò viền trực tiếp nữa nên hết giật (mỗi lần kiểm tra ~1 ms). Tự chụp theo độ đứng yên của máy. Ảnh chụp lấy đúng vùng trong khung, chỉnh lại sau bằng "Sửa đổi" / Cắt viền.
- Ảnh từ Camera máy hoặc Chọn ảnh: khung mặc định là cả ảnh (vuông góc), nút "Tự dò viền" trong trình sửa vẫn dùng được. Cài đặt có chọn "Vuông góc / Tự dò viền" và "Cố định / Tự dò (thử)" cho camera.
- Khung tự dò (nếu bật) được nội suy 60 khung/giây nên chuyển động mượt dù dò vài lần mỗi giây.

## v2.8 (25/12/2026) — Thử độ nét camera
- Cài đặt > "Thử độ nét camera": (1) đo mức phân giải camera trong app nhận được khi yêu cầu 4032×3024 … 1280×720 và hiện ImageCapture có hay không; (2) chụp một ảnh bằng camera trong app; (3) chụp một ảnh bằng camera máy; rồi hiện kích thước, ước tính dpi, độ nét tổng thể và ảnh cắt 100% để so chữ. Chưa chạy trên iPhone thật, chờ người dùng gửi ảnh chụp màn hình kết quả để quyết định có cần ghép nhiều khung hay không (ghép khung chỉ giảm nhiễu, không tăng độ phân giải).

## v2.9 (25/12/2026) — Quản lý trang file PDF trong Kho
- Kho > Thêm… > "Quản lý trang": xem từng trang của file, đưa lên/xuống, xóa, + các trang đang làm, + ghép file khác, tách các trang đã chọn thành file mới; chỉ ghi lại khi bấm Lưu. Chọn nhiều file trong Kho > "Ghép" gộp thành một file mới (file gốc giữ nguyên).
- Cách làm: đọc lại ảnh từng trang đã nhúng trong PDF do chính phần mềm tạo rồi ghi PDF mới, không nén lại nên không giảm chất lượng. File PDF không do phần mềm tạo thì báo không quản lý được.
- Đã thử bằng Chrome: ghép 2 file (màu + Đen trắng), tách, thêm trang đang làm, sắp xếp, xóa; file ra mở được bằng pypdf và pdftoppm.

## v2.9.1 (25/12/2026) — sửa lỗi camera trong app không mở được trên iPhone
- Người dùng báo "Không mở được camera trực tiếp" (ảnh chụp màn hình, 2.9). Chưa biết tên lỗi gốc vì bản cũ nuốt lỗi. Bản này: thử lần lượt 4 mức yêu cầu camera, chờ hình tối đa 4 giây, báo đúng tên lỗi và cách khắc phục (quyền camera, mở bằng Safari, camera đang bị app khác dùng), không tự bật camera máy khi lỗi. Đã thử bằng giả lập từng loại lỗi trên Chrome, chưa thử iPhone thật.

## v2.10 (25/12/2026) — Nén để gửi
- Kho > Thêm… > "Nén để gửi" (và nút "Nén để gửi" ở màn hình sau khi tạo PDF): 3 mức Gọn (cạnh dài 2000 px ~170 dpi), Nhỏ (1500 px ~130 dpi), Nhỏ nhất (1100 px ~95 dpi); hiện dung lượng mới rồi Gửi Zalo / Chia sẻ / Mở xem / Lưu thành file mới. File gốc không đổi. Trang Đen trắng và trang vốn đã nhỏ giữ nguyên.
- Đo trên file giả 3 trang (mức Nét 250 dpi, 2,5 MB): Gọn 1,0 MB (-60%), Nhỏ 563 KB (-78%), Nhỏ nhất 308 KB (-88%). Chữ ở mức Nhỏ vẫn đọc rõ khi xem 100 dpi.

## v2.11 (25/12/2026) — Thùng rác + nhắc sao lưu
- Xóa file trong Kho nay chuyển vào Thùng rác (Cài đặt > Thùng rác) 30 ngày, khôi phục hoặc xóa hẳn được, quá hạn tự xóa khi mở app. Sao lưu không gồm file trong thùng rác.
- Nhắc sao lưu khi quá 7 ngày hoặc có từ 5 file mới chưa sao lưu.

## v2.12 (25/12/2026) — Thanh trượt độ rõ chữ + Hồ sơ
- Trình sửa trang, tab màu: thanh trượt "Độ rõ chữ" 0–2 (bước 0,1) thay 3 nút; nút "Giữ để so với ảnh gốc" hiện ảnh chưa xử lý khi giữ.
- Thẻ Hồ sơ: trường `ho` trên file; nút Hồ sơ ở thanh chọn để gắn/bỏ; lọc Kho theo hồ sơ; Chọn tất cả rồi Gửi Zalo/Chia sẻ/Ghép cả hồ sơ. Sao lưu/khôi phục giữ hồ sơ.

## v2.13 (25/12/2026) — Đọc chữ tự động (OCR)
- Hộp "Tạo PDF": nút "Đọc chữ trang đầu để gợi ý (OCR)" điền Loại, Số ký hiệu, Ngày và tên file; có mục xem chữ máy đọc để đối chiếu. Chạy trên máy, thư viện tesseract.js nhúng ở thư mục ocr/ (xem ocr/NGUON.md), tiếng Việt, không gọi mạng ngoài.
- Dữ liệu OCR (~9 MB) chỉ tải khi bấm lần đầu, lưu cache riêng scanvb-ocr nên không tải lại khi đổi phiên bản.
- Đã thử trên văn bản giả tự tạo (Quyết định, Công văn): đúng loại, số, ngày. Chưa thử ảnh thật/iPhone.

## v2.14 (25/12/2026) — Nén tách lớp chữ/nền (thử nghiệm, mặc định tắt)
- Hộp "Tạo PDF": "Kiểu nén màu" > "Tách lớp chữ và nền". Nền 1/3 độ phân giải, lớp chữ/con dấu nửa độ phân giải, mặt nạ 1-bit đủ độ phân giải. Trang nhiều hình ảnh (>28% pixel mực) tự giữ kiểu thường.
- Đo trên trang giả (chữ, dấu đỏ, chữ ký xanh): 452 KB -> 189 KB (-58%). Chữ đọc tốt; nét mảnh của con dấu bị răng cưa/nhạt, có vết trắng chỗ dấu chồng chữ. Không nên dùng cho hồ sơ gốc cho tới khi cải tiến.
- File tách lớp không dùng được Quản lý trang (ghép/tách); app báo rõ.

## v2.15 (25/12/2026) — Camera chụp tức thì
- Lỗi người dùng báo: bấm chụp xong ~2 giây mới lưu; di chuyển tay ngay sau chụp thì ảnh mờ và lệch khung.
- Nguyên nhân (đọc mã): camShoot chờ takePhoto (ảnh tĩnh, chậm trên iPhone), rồi chụp thêm 2 khung cách 70 ms và chọn khung nét nhất (có thể là khung lúc tay đã dịch), rồi mới xử lý ảnh; trong lúc đó nút chụp bị khóa.
- Sửa: lấy khung hình ngay tại lúc bấm (đồng bộ), khung quét chốt cùng lúc; xử lý ảnh chạy nền theo hàng đợi, chụp tiếp được ngay; "Xong" đợi hàng đợi xử lý xong. takePhoto chỉ còn dùng cho "Thử độ nét camera".

## v2.16 (25/12/2026) — Chuyển PDF trong Kho sang Word (.docx)
- Kho > Thêm… > "Chuyển sang Word (.docx) bằng OCR": đọc từng trang (tesseract.js tiếng Việt, chạy trên máy), dựng đoạn văn, căn giữa/phải/đều, in đậm dòng viết hoa ở giữa, ngắt trang theo trang PDF; từ có độ tin cậy <72% tô vàng. File .docx tự ghi (zip + XML), font Times New Roman 13, A4.
- Chỉ nhận PDF do app tạo (cần ảnh từng trang). PDF từ ngoài và PDF tách lớp chưa hỗ trợ. Bố cục đơn giản: không giữ bảng, ảnh, con dấu, hai cột đầu văn bản.
- Đo trên trang giả (chữ máy in sạch, font DejaVu Serif): sạch 99,5% từ, 99,9% ký tự; trang giả suy giảm (150 dpi, bóng đổ, nhiễu, JPEG q65) 100%. Cùng bộ test nhưng ảnh 120 dpi nhiễu nặng chỉ ~65% ký tự (qua tiền xử lý của app). Chưa đo trên văn bản thật. Tốc độ ~2 s/trang trên máy tính; iPhone chưa đo.

## v2.17 (25/12/2026) — Chuyển Word: sửa theo văn bản thật người dùng thử
- Lỗi báo: khối chữ rác (dòng bị cắt ở mép trang), sai dấu, sai số, ngày "18:05:2021", số hiệu "01-KL, TW", đoạn bị ngắt, đề mục mất in đậm.
- Đã sửa: bỏ dòng có độ tin cậy trung bình <50% hoặc từ dài toàn chữ hoa vô nghĩa; vần kết thúc c/ch/p/t mà không có dấu sắc/nặng thì đổi thành sắc (tôt→tốt); ngày dùng dấu :;., thành dd/mm/yyyy; "01-KL, TW" thành "01-KL/TW"; nối đoạn bị tách giữa chừng; đề mục dạng "1. ..." in đậm; tô vàng mọi từ chứa số (<97% tin cậy) và từ <90%.
- Đo trên ảnh chụp màn hình PDF thật của người dùng (không đưa lên repo, chỉ ở /tmp): đọc trực tiếp ảnh 1243x1019 ≈150 dpi: 95,2% ký tự, 83,9% từ; qua đường app (xử lý + JPEG) 93,6% ký tự, 81,3% từ. Lỗi chủ yếu là nhầm dấu mũ/hỏi/ngã (tốt→tôt, để→đề, phấn→phần). Thử tăng cỡ ảnh, tăng tương phản, chế độ trang khác, model tiếng Việt float 12 MB: không cải thiện đáng kể (+0,5 điểm).
- Kết luận: Tesseract tiếng Việt không đạt 95% theo từ trên ảnh này. Cần ảnh gốc độ phân giải cao hơn, màn soát lỗi, hoặc engine khác.

## v2.18 (25/12/2026) — Chuyển Word: màn Soát lỗi + sửa lỗi còn lại
- Sau khi đọc chữ, hiện màn "Soát lỗi": mỗi dòng có ảnh gốc cắt từ trang và ô chữ máy đọc sửa trực tiếp; từ nghi sai tô vàng; công tắc "Chỉ hiện dòng nghi sai". Dòng đã sửa tay không còn tô vàng trong Word.
- Sửa thêm: bỏ ký tự thừa đầu/cuối dòng (_, ƒ, ì…), dấu chấm đứng trước chữ thường thành dấu phẩy, "HL" đầu đề mục thành "III.", "05 -CT TW" thành "05-CT/TW", nối đoạn bị ngắt, căn lề đều cho đoạn 2 dòng, tô vàng thưa hơn (từ <84%, số <95%).
- Thử trên ảnh thật của người dùng (chỉ ở /tmp): 27 dòng, 23 dòng nghi sai, 58/429 từ tô vàng (trước 91).
- Auto mode chặn việc cài thử gói OCR khác (pdfmarkdown-ppocrv5-models) nên chưa đo engine thứ hai.

## v2.19 (25/12/2026) — Chuyển Word: dựng lại bố cục
- Lỗi người dùng báo (Quyết định thật khác): đầu văn bản hai cột bị trộn thành một đoạn, "QUYẾT ĐỊNH:" sai thứ tự, Nơi nhận trộn với con dấu/chữ ký, số hiệu sai (TT-BGDĐT thành 77-, số 1 thành Ì hoặc bị tách, khoảng trắng thừa).
- Sửa: không dùng đoạn của Tesseract nữa. Tự tách dòng tại khoảng trống rộng (≥7,5% bề ngang), gom hàng, nhận diện bảng 2 cột (quốc hiệu/cơ quan, Số|ngày, Nơi nhận|chữ ký) và xuất thành bảng không viền; thân văn bản tự chia đoạn theo khoảng cách dòng, thụt đầu dòng, căn giữa; thứ tự đọc theo vị trí trên trang. Dòng rác của con dấu bị lọc theo độ tin cậy.
- Số hiệu và ngày luôn tô vàng; chức danh và tên người ký (cột phải của bảng cuối) luôn tô vàng để đối chiếu, không tự đoán.
- Đã thử trên Quyết định giả tự tạo có bố cục tương tự (đầu 2 cột, QUYẾT ĐỊNH, căn cứ, Điều, Nơi nhận, chữ ký) và trang thật trước đó (không bị tách bảng nhầm); mở file bằng LibreOffice đúng bố cục. Chưa có ảnh nguồn của Quyết định thật vừa báo nên chưa đo trực tiếp.

## v2.20 (25/12/2026) — Tự đặt tên file theo số ký hiệu
- Mở hộp "Tạo PDF" là app tự đọc số ký hiệu và ngày ở trang đầu, điền tên dạng số_ngày (123-QĐ-UBND_2021-03-05; dấu / thành -). Không có số thì loại_ngày. Người dùng xem rồi mới lưu; vẫn gõ tay, tạo PDF được khi máy đang đọc.
- Ảnh cắt chỗ ghi số và ngày hiện ngay dưới ô nhập; nhãn "Cần soát" kèm lý do (chưa có số, chữ số mờ, ký hiệu lệch tiêu đề…). Thiếu thì để trống, không đoán.
- Tên gõ tay không bị ghi đè; mở văn bản mới thì xóa số, ngày của văn bản trước.
- parseVB: nhận 22/2021/TT-BGDĐT, 01-KL/TW; chỉ xét trước "Căn cứ", bỏ ngày của văn bản được viện dẫn; CT là Chỉ thị (trước ghi nhầm Chương trình).
- Kho: chọn file > "Đặt tên theo số ký hiệu" (hoặc Thêm… của một file): bảng tên cũ, tên mới, ảnh cắt; file cần soát không đánh dấu sẵn; Hủy thì không đổi gì. PDF từ ngoài và PDF tách lớp giữ nguyên tên.
- Mở bộ đọc quá 90 giây thì báo lỗi, không treo.
- Đã thử (Chrome giả lập điện thoại, 8 văn bản giả đánh máy, mỗi bản một ảnh sạch và một ảnh nghiêng/mờ/bóng đổ): 16/16 đúng tên hoặc báo đúng là thiếu số; ngoại tuyến sau lần đầu chạy được; khoảng 2 giây mỗi văn bản trên máy tính.
- CHƯA thử: ảnh văn bản thật, iPhone/Safari thật, số viết tay, số bị con dấu đè. Ngưỡng nhắc soát OCR_SURE=75 chỉnh theo ảnh giả.

## v2.21 (25/12/2026) — Văn bản có số, ngày viết tay
- Lỗi người dùng báo trên iPhone: Quyết định cũ in sẵn "Số:   / QĐ - UBND", "ngày   tháng   năm 2012", chữ số viết tay chen vào; app để trống cả hai ô.
- Nguyên nhân: bản 2.20 đòi đủ cả cụm mới nhận, gặp chữ số viết tay thì bỏ luôn phần in; máy đọc còn trả về chữ "Ð" (Eth) thay cho "Đ".
- Sửa: tách ô Số | Ký hiệu, Ngày | Tháng | Năm; điền phần in, để trống và tô vàng phần cần gõ; tên tạm "(thiếu số)_QĐ-UBND_2012", gõ số thì tên tự cập nhật. Thấy một bên (số hoặc ngày) thì tìm bên kia trên cùng dải ngang.
- Chữ số chỉ điền khi đọc hai lần giống nhau và từng ký tự đạt từ 95 điểm (chữ viết tay từng bị đọc nhầm 01 thành 67 với điểm cao).
- Sửa hộp Tạo PDF tràn mép phải trên iPhone (ô ngày kiểu date của Safari rộng hơn hộp): thay bằng ô số thường.
- Đã thử (Chrome giả lập điện thoại): ảnh cắt từ màn hình người dùng (chỉ ở /tmp) ở 6 cỡ ảnh, cả 6 điền đúng /QĐ-UBND và 2012, để trống số viết tay; 16 ảnh giả đánh máy đều đúng. Đọc khoảng 3 giây mỗi văn bản trên máy tính.
- CHƯA làm: nhận dạng chữ số viết tay (bộ đọc hiện có không làm được). CHƯA thử: iPhone thật.

## v2.22 (26/12/2026) — Quét tài liệu, xuất mục lục Word
- Nút "Quét tài liệu" ngay cạnh nút chụp. Lấy trang từ camera, ảnh có sẵn, PDF trong Kho hoặc PDF khác; mỗi trang là một văn bản, trang sau của cùng văn bản thì bật "Là trang tiếp theo".
- App đọc chữ in trên máy, lọc ký hiệu, ngày, tên loại và trích yếu, tác giả. Màn soát có ảnh tự phóng tới đúng chỗ của ô đang gõ. Tờ số, số và ngày viết tay do người dùng gõ; số, ngày, tháng máy đọc được vẫn tô đỏ để so với ảnh.
- Xuất Word: sắp theo tờ số, điền vào bản sao file mẫu 7 cột (app nhớ mẫu, không sửa file gốc) hoặc bảng có sẵn trong app. Ô chưa soát ra chữ đỏ.
- Dữ liệu ở kho riêng scanvb_ml, không đụng Kho; chưa nằm trong Sao lưu.
- Đã đo trên 47 trang thật (chỉ ở /tmp, Chrome trên máy tính, khoảng 2,5 giây/trang khi chạy 3 luồng): tên loại và trích yếu đúng 96,3% số chữ, 27/47 trang đúng trọn; 4 trang khác bản đối chiếu mà không tô đỏ, trong đó 2 trang do từ điển tự sửa lỗi gõ có sẵn trên bản gốc. Ký hiệu đúng 42/47, tác giả 41/47, chỗ sai đều tô đỏ.
- Đã thử (Chrome giả lập iPhone 13): PDF 15 và 47 trang, camera giả, soát, ngày không có thật, trang tiếp, tải lại vẫn còn dữ liệu, ngắt mạng giữa chừng vẫn đọc tiếp, không có yêu cầu mạng ra ngoài, xuất Word hai kiểu mẫu (xem bằng LibreOffice), nút chụp và Tạo PDF cũ vẫn chạy.
- CHƯA thử: iPhone/Safari thật, Microsoft Word thật, hơn 47 trang một lần.

## v2.23 (26/12/2026) — Đọc tờ số, số văn bản, ngày tháng viết tay
- Người dùng báo trên iPhone: số viết tay không nhận được. Bản 2.22 để trống tờ số và hầu hết số, ngày viết tay; khi trang cong còn mất cả tháng in sẵn, ký hiệu "/TTr" đọc thành "/TTL".
- Thêm bộ đọc chữ số viết tay chạy trên máy (thư mục so/, 429 KB, tự huấn luyện), tự tìm vùng Số, ngày, tờ số bút chì, xét chéo thứ tự giữa các trang. Chưa chắc thì để trống và hiện nút gợi ý "Số 224?".
- Ô viết tay vẫn tô đỏ để so với ảnh; bấm "Đúng, sang tiếp" là xác nhận cả trang.
- Địa danh trong trích yếu lấy cách viết gặp nhiều nhất trong các trang. "/TTL" sửa thành "/TTr"; ký hiệu thiếu cơ quan thì gợi ý.
- Trang đã đọc bằng 2.22 mà còn ô đỏ được đọc lại một lần; ô đã gõ tay giữ nguyên.
- Đo trên 47 trang thật (Chrome máy tính), chia 4 phần, mỗi trang đọc bằng bộ chưa học trang đó: tờ số 43/47, số văn bản 41/47, ngày 43/46, tháng 46/46, năm 46/46. Ảnh thu nhỏ, xoay 1 độ, nén thêm: 47, 39, 42, 45, 45. Bản phát hành học cả 47 trang nên đọc đúng hết 47 trang đó; con số này không đại diện cho sổ khác.
- Cùng hồ sơ, cùng nét chữ nên sổ của người viết khác có thể thấp hơn; chưa đo.
- Đã thử giả lập iPhone 13: chạm gợi ý, sửa tay không bị ghi đè, mất mạng vẫn đọc, nâng từ 2.22 giữ ô đã gõ, xuất Word, chụp và Tạo PDF cũ.
- CHƯA thử: iPhone/Safari thật, sổ của người viết khác.

## v2.24 (26/12/2026) — Hết giật, lag khi Quét tài liệu
- Lỗi người dùng báo trên iPhone: đang quét thì lag, sang tính năng khác cũng lag.
- Nguyên nhân: bộ đọc chữ số viết tay của v2.23 tính ngay trên luồng vẽ màn hình; việc đọc vẫn chạy nền khi đã sang mục khác; mỗi trang đọc xong lại vẽ lại cả danh sách.
- Sửa: bộ đọc số chạy trong Web Worker; rời mục hoặc mở camera thì dừng ngay và đóng bộ đọc, quay lại đọc tiếp từ trang đang dở; danh sách chỉ vẽ lại dòng đổi; gom việc ghi dữ liệu; mở lại bộ đọc sau mỗi 12 trang (trước 25) để đỡ tốn bộ nhớ.
- Đo (Chrome giả lập iPhone 13, làm chậm 4 lần, 45 giây đầu của sổ 47 trang): màn hình bị khóa 25,6 giây còn 1,9 giây; lần khựng dài nhất 2029 ms còn 165 ms.
- Kết quả đọc 47 trang không đổi. Đã thử: qua lại nhanh giữa các mục, mở/đóng camera, tải lại, mất mạng, nâng từ 2.23.
- CHƯA thử: iPhone/Safari thật.

## v2.25 (26/12/2026) — Quét tài liệu: ảnh chụp cả mặt bàn, lẫn tờ khác
- Người dùng gửi hai ảnh màn hình: một trang lẫn tờ khác bên trái (tác giả lấy nhầm chữ của tờ kia, trích yếu "(V/v: …)" có chữ rác), một trang chụp cả mặt bàn, tờ giấy nhỏ và nghiêng (mất số, ký hiệu, dòng hai của trích yếu).
- Sửa: tìm dòng quốc hiệu, từ bề ngang của nó suy ra vùng tờ giấy, cắt và xoay thẳng một bản tạm rồi đọc lại (`mlQuocHieu`, `mlTimTo`, `mlCatTo`). Không thấy quốc hiệu thì xoay theo độ nghiêng của dòng chữ rồi tìm lại (`mlTimLai`). Ảnh lưu trong app không bị cắt. Trang đã gọn thì đọc như cũ.
- Màn soát phóng tới đúng tờ giấy. Hiểu "(V/v: …)"; năm đọc hai lần ra khác nhau thì tô đỏ. Không nhận ra chữ "Số" thì tìm theo hàng của dòng ngày.
- Trang đọc bằng bản trước còn ô đỏ được đọc lại một lần; ô đã gõ tay giữ nguyên.
- Đo trên 47 ảnh GIẢ LẬP (ghép trang thật lên nền bàn, thu nhỏ 68–85%, nghiêng tới 5 độ, có tờ khác thò ra; chỉ ở /tmp), bản 2.24 → 2.25: số văn bản 20 → 47/47, ngày 39 → 46/46, tháng 37 → 46/46, năm 38 → 45/46 (trang sai tô đỏ), trích yếu 54% → 91% số chữ, ký hiệu 27 → 38/47, tác giả 29 → 42/47, tờ số 39 → 39/47. Bộ đọc chữ số đã học 47 trang này nên sổ khác có thể thấp hơn. Trích yếu còn 4 trang sai mà không tô đỏ.
- 47 trang gốc: số, ngày không đổi; trích yếu 96,5% số chữ.
- Hai ảnh người dùng gửi (cắt lại từ ảnh màn hình nên nhỏ hơn ảnh gốc): trang lẫn tờ đọc đúng hết các ô; trang chụp cả bàn có đủ hai dòng trích yếu, đúng tờ số, còn sai vài chữ vì ảnh màn hình quá nhỏ.
- Trang phải cắt đọc lâu hơn khoảng 1,5 lần. Đã thử giả lập iPhone 13: chọn ảnh, camera, soát, rời mục và quay lại, mất mạng, nâng từ 2.24.
- CHƯA thử: iPhone/Safari thật, ảnh gốc của hai trang trên. Tờ chụp ngang hoặc ngược chưa xử lý.

## v2.26 (26/12/2026) — Mẫu Word mới, Thùng rác xóa hàng loạt, rà lỗi
- Mẫu Word: dựng lại trong mã (`mlMauSan`) đúng mẫu trống người dùng gửi (.doc): khổ A4, 7 cột, bề rộng cột, tiêu đề lặp ở trang sau, số thứ tự 01, 02… tự đánh, số trang góc dưới phải. Chữ trích yếu, tác giả để Times New Roman đen thay cho Segoe UI xanh còn sót trong mẫu. Là mặc định; mẫu riêng đã chọn trước đây còn giữ, chuyển qua lại ở hộp Xuất Word. File .doc được báo cách đổi sang .docx.
- Thùng rác: chạm để chọn, Chọn tất cả, Xóa hẳn (n), Khôi phục (n), hỏi một lần; xóa trong một lần ghi. 200 file mất 0,14 giây trên Chrome máy tính.
- Lỗi đã sửa khi rà:
  - Mất file: tạo PDF xong, xóa từng trang cho hết (hoặc thêm trang vào file khác rồi xóa trang) rồi quét tài liệu mới, PDF mới ghi đè file cũ trong Kho. Đã làm lại được lỗi trên 2.25.
  - Bộ nhớ đầy hoặc iPhone ngắt kết nối kho: trước đây im lặng, file tưởng đã lưu mà mất khi mở lại. Nay tự mở lại kho, vẫn lỗi thì báo rõ và nhắc lưu ra Tệp.
  - Bấm Làm mới khi mất mạng: trước xóa bộ nhớ đệm làm app không mở được. Nay thử mạng trước và giữ bộ đọc chữ.
  - Sao lưu: hủy bảng chia sẻ vẫn bị ghi là đã sao lưu; file gói lâu thì Safari không mở bảng chia sẻ. Nay hỏi lại một lần bấm.
  - Sao lưu, khôi phục gồm cả danh sách Quét tài liệu và mẫu Word riêng.
  - Bấm “Dùng camera máy” khi đang chụp cho Quét tài liệu thì ảnh lạc sang Đang làm.
  - Lỗi bất ngờ khi đang xử lý làm màn hình chờ quay mãi.
  - Thanh chọn file trong Kho có nền, có số file đang chọn và nút bỏ chọn.
- Quét tài liệu: trang chụp ngang hoặc ngược tự xoay lại rồi đọc; thêm nút Xoay và “Đọc lại trang này”, ô gõ tay giữ nguyên.
- Đo: 6 trang thật xoay 90, 180, 270 độ (18 lượt): đủ 18 lượt tự xoay đúng chiều, số và ngày đúng; 1 lượt thiếu ký hiệu. 47 trang gốc và 47 ảnh giả lập: số, ngày, tờ số, tác giả như 2.25.
- Đã thử giả lập iPhone 13 (Chrome): các mục trên, nâng từ 2.25, sao lưu rồi khôi phục sang máy mới, mất mạng. File Word mở bằng LibreOffice với 1, 16, 47 dòng.
- CHƯA thử: iPhone/Safari thật, Microsoft Word thật.

## v2.27 (26/12/2026) — Quét tài liệu: soát chính tả trích yếu
- Người dùng gửi hai ảnh màn hình còn sai chính tả và chọn phương án "3 lớp + từ điển lớn": âm tiết đúng cách ghép vần, cụm từ hành chính, chữ người dùng đã sửa, thêm từ điển cặp từ.
- `tudien/cap-tu-1.txt`: 166.328 cặp từ lấy từ langdata của Tesseract (Apache 2.0), khoảng 430 KB khi tải nén, tải một lần, sau đó chạy khi mất mạng. Đã thử Viet74K: gần như không thêm được gì trên dữ liệu thử, giấy phép GPL, nên không dùng.
- `mlSoatTri` đọc thêm vùng trích yếu ở hai cỡ chữ, `tdSoat` so các lần đọc với từ điển. Chữ thường đủ bằng chứng thì tự sửa, ghi lại ở `r.sua` để trả lại được. Tên riêng, số: chỉ gợi ý, trừ khi các lần đọc ảnh đều cho thấy rõ. Hai lần đọc đầu giống hệt nhau thì khỏi đọc thêm.
- Màn soát: ô trích yếu viền vàng khi chỉ vài chữ nghi sai; mỗi chữ một hàng nút (chạm chữ để tới chỗ sửa, chạm gợi ý để thay, "Đúng rồi"). File Word chỉ tô đỏ đúng các chữ đó.
- Nhớ chữ đã sửa (kv `hoc` trong `scanvb_ml`): chữ vừa sửa dùng ngay từ trang sau, cặp chỉ lướt qua phải gặp ở 3 trang. Chỉ gợi ý, không tự thay. Có trong file sao lưu; xóa ở Menu > Quên chữ đã nhớ khi soát.
- Bản nháp đầu làm khựng màn hình tới 0,9 giây (Chrome giảm tốc 4 lần), nên từ điển và phép soát chuyển sang luồng riêng (`tdMo`). Đo lại: lâu nhất 0,15 giây, như 2.26. Đọc chậm hơn 2.26 khoảng 20% vì đọc thêm.
- Đo trên 47 trang thật: tên loại và trích yếu đúng 97,8% số chữ (2.26: 96,5%), 33 trang đúng trọn; 27 chữ được đánh dấu ở 19 trang. Còn 3 trang khác bản đối chiếu mà không đánh dấu, đều là lỗi gõ sẵn trong văn bản gốc. 47 ảnh giả lập: 92,5% (trước 91%), 4 trang sai không đánh dấu. Số, ngày, tờ số không đổi.
- Trang đọc bằng bản trước còn ô đỏ được đọc lại một lần; ô đã gõ tay giữ nguyên.
- Đã thử giả lập iPhone 13 (Chrome): chạm gợi ý, trả lại chữ, nhớ và quên chữ, xuất Word, sao lưu rồi khôi phục, mất mạng, thiếu từ điển, nâng từ 2.26, rời mục rồi quay lại, camera, Thùng rác.
- CHƯA thử: iPhone/Safari thật, Microsoft Word thật.

## v2.28 (26/12/2026) — Quét tài liệu: mất ảnh trang, trang phía sau trống
- Người dùng gửi ảnh màn hình: trang 13 có chữ nhưng ô ảnh chỉ còn dòng "Ảnh trang đang soát"; trang 12–14 trống các ô.
- Mất ảnh: làm lại được trên WebKitGTK 2.52 (cùng nhân với Safari). Khi kho IndexedDB bị ngắt rồi app nối lại (thêm từ 2.26) và ghi đè dòng, blob đang giữ trong bộ nhớ của dòng đó báo NotFoundError, các lần ghi sau cũng lỗi. Bản trong kho vẫn còn. Chrome không có lỗi này nên trước đây không thấy.
- Sửa: ảnh trang nằm riêng ở kv `anh:<id>` dạng ArrayBuffer, dòng trong `rows` không kèm ảnh; lấy ảnh qua `mlAnh`, ghi qua `mlDatAnh`. Dữ liệu 2.27 tự chuyển lúc mở app (`mlChuyen`), ảnh cũ chỉ bỏ khi ảnh riêng đã ghi xong trong cùng một lần ghi. Ghi chữ không còn phải ghi lại ảnh. Kho và Đang làm: `dbGhi` lấy lại blob từ kho sau mỗi lần ghi, `dbTuoiHet` kiểm tra khi quay lại app. WebKit mất hẳn kho thì app hỏi để tải lại.
- Trang trống: các trang đó chưa đọc tới mà màn soát không báo. Nay có dòng báo "Đang đọc trang này" hoặc "chưa đọc tới", và app đọc trước trang đang mở. Gõ rồi xóa ở trang chưa đọc thì máy vẫn điền.
- Phòng treo: 60 giây không xong bước đọc nào, hoặc bộ đọc lỗi, thì mở bộ đọc mới và đọc lại trang một lần; vẫn lỗi thì tô đỏ rồi sang trang sau.
- Đã thử: WebKitGTK (nâng từ 2.27, ngắt kho, xoay, tải lại, tắt tiến trình giữ kho, đọc 4 trang thật); Chrome đọc liền 47 trang (bản 2.27) và giả lập iPhone 13: treo bộ đọc, soát chữ, camera, rời mục, sao lưu, mất mạng, Thùng rác.
- CHƯA thử: iPhone thật. Chưa biết chắc trên iPhone bộ đọc có bị treo hay chỉ đọc chậm.

## v2.29 (26/12/2026) — Quét tài liệu: Soát nhanh chữ nghi sai
- Người dùng chọn làm màn gom chữ vàng. Nút "Soát nhanh n chữ nghi sai" ở đầu mục Quét tài liệu mở danh sách: mỗi chữ có mẩu ảnh (khoanh đúng chữ), câu chứa chữ, gợi ý, "Đúng rồi", chạm chữ vàng để tự gõ, "Trả lại". Trang đọc xong sau tự thêm vào cuối. Chữ chỉ được nhớ khi đóng màn, để còn trả lại được.
- `tdSoat` ghi khung chữ vào `nt[].b` (tỉ lệ theo ảnh gốc). Trang đọc từ 2.28 về trước không có khung thì mẩu ảnh là cả vùng trích yếu.
- Lần đọc lại vùng trích yếu dính dòng tên loại phía trên ("A QUYẾT ĐỊNH Về việc…") thì bỏ dòng đó. Công văn có chữ "V/v" đọc hỏng: lấy dòng ngay dưới dòng Số, trong cột trái, phía trên "Kính gửi".
- Đo lần đầu trên WebKitGTK (nhân của Safari), 47 trang thật: đọc đủ 47 trang; tờ số, số 47/47, ngày tháng 46/46; tên loại và trích yếu 95,7% số chữ (Chrome 97,8%), trước khi sửa chỗ "V/v". Kết quả trên hai nhân khác nhau ở khoảng 14 trang vì cách thu phóng ảnh khác nhau, nên khi sửa phần đọc phải đo cả hai.
- Đã thử giả lập iPhone 13 (Chrome): gợi ý, tự gõ, trả lại, đóng rồi học, tải lại, trang bản cũ; WebKitGTK: mở màn có đủ mẩu ảnh.
- CHƯA thử: iPhone thật.

## v2.30 (26/12/2026) — Quét tài liệu: thêm tên cá nhân vào sau trích yếu
- Người dùng yêu cầu: văn bản về một người thì ghi thêm tên sau tên văn bản, vd. "Quyết định về việc xử phạt vi phạm hành chính: Ông Nguyễn Văn A"; văn bản về tập thể, việc chung thì giữ nguyên. Người dùng đã chọn: trích yếu có sẵn tên thì không ghi lại; nhiều người thì "Ông A và n người khác"; Ông hay Bà theo văn bản, không rõ thì "Ông/bà"; tự điền rồi tô vàng để soát.
- Khối giữa `/*TN*/` và `/*/TN*/`: `tnLoai` xét chủ đề trong trích yếu, `tnChuoi` tìm mọi chỗ có tên người và vùng của nó, `tnChon` chọn người, `tnDoc` đọc thêm nửa dưới trang khi nửa trên chưa đủ rồi đọc lại riêng cái tên. Chỉ lấy tên ở phần mở đầu và Điều 1; bỏ Căn cứ, Xét đề nghị, từ Điều 2, Nơi nhận, người ký.
- Tên đọc thiếu, danh sách không liền số thứ tự hoặc sang trang khác: để "…", không đoán, không có nút "Đúng rồi". Chủ đề rõ là cá nhân mà không thấy tên: tô đỏ, có nút "Không cần tên".
- Thông báo thừa kế (tự chọn, chưa hỏi người dùng): ghi tên người để lại di sản như các thông báo khác trong cùng bộ hồ sơ; người đứng tên giấy chứng nhận nằm ở nút gợi ý.
- Màn soát có thêm "Xem chỗ ghi tên", "Bỏ tên". Tên người không đưa vào chữ đã nhớ. Trang đọc bằng bản trước, có thể cần thêm tên thì tự đọc lại một lần.
- Đo trên 47 trang thật, Chrome và WebKitGTK như nhau: 6 trang cần tên đều được ghi, 5 tên đúng trọn, 1 tên thiếu chữ cuối (bản scan mờ, để "…"); 41 trang còn lại không bị thêm nhầm. 47 ảnh giả lập chụp điện thoại: đủ 6 trang, 1 tên sai dấu, 1 trang không đếm được số người nên để "…". Phần trích yếu, số, ngày không kém bản 2.29. 5 văn bản giả (xử phạt, nâng lương, nghỉ hưu, kỷ luật, giao dự toán) đúng cả 5.
- Đã thử giả lập iPhone 13 (Chrome): soát, bỏ tên, trả lại, xuất Word, đọc lại trang cũ, treo bộ đọc, rời mục, camera, mất mạng.
- CHƯA thử: iPhone thật; văn bản xử phạt, kỷ luật thật (bộ 47 trang không có).

## v2.31 (26/12/2026) — Làm rõ bản quét màu, giao diện mới
- Người dùng báo scan màu còn mờ. Nguyên nhân thấy trên trang thật: chữ chụp bằng điện thoại chỉ xám 40–60% và nhòe viền; cách cũ chỉ kéo điểm đen cố định (24) và làm nét bán kính nhỏ nên thân chữ vẫn nhạt.
- `clearInk` (Màu, Xám khi bật Làm phẳng nền): làm nét độ sáng ở hai cỡ nét, bỏ qua hạt nhiễu; `inkMap` đo độ đậm mực từng vùng bằng kênh sáng nhất rồi kéo điểm đen theo vùng. Mực màu nhân theo độ đậm, giữ tông (bản nháp trừ đều ba kênh làm dấu đỏ thành nâu, mực xanh thành đen, đã bỏ).
- Bộ đọc chữ (`readHead`, Quét tài liệu) và Đen trắng vẫn dùng cách xử lý cũ (`cu:true`) vì số đo độ đúng làm trên cách cũ; muốn đổi thì đo lại 47 trang.
- Dung lượng (ảnh giả lập, mức 200 dpi): tăng khoảng 10–20% ở trang bình thường, tới 60% ở trang rất nhòe. Thời gian dựng mỗi trang trên Chrome máy tính 0,55–0,9 giây.
- Giao diện: nền xanh – tím nhạt, thẻ trắng, nút chuyển sắc, tiêu đề lớn, nhãn phiên bản, hình minh họa khi trống; theo phong cách ảnh mẫu người dùng gửi. Thanh dưới có dòng "Tác giả: Trần Hữu Quyết". Không đổi `id`, khóa lưu trữ, dữ liệu. CSS mới là khối v2.31 cuối thẻ style.
- Đã thử: Chrome giả lập 390×844, 320×568, 1280×800 (thêm trang, đọc số, tạo PDF, Kho, trình sửa); WebKitGTK (thêm trang, dựng ảnh, tạo PDF). Ảnh thử là văn bản giả và 2 trang thật chụp lại giả lập.
- CHƯA thử: iPhone thật, ảnh chụp gốc thật có dấu đỏ.

## v2.32 (29/12/2026) — Xóa, chụp lại ngay trên màn chụp; tự ghi tên file; gỡ Quét tài liệu
- Người dùng yêu cầu: bỏ đặt tên theo văn bản khi tạo PDF; xóa được ảnh lỗi ngay trên màn chụp hàng loạt; bỏ Quét tài liệu; nút phía dưới lớn hơn.
- Màn chụp: trước đây chỉ có nút mũi tên quay lại, khó hiểu và chỉ xóa được ảnh cuối. Nay có nút thùng rác "Xóa ảnh cuối" và màn "Xem / Xóa" (`xem…`, `#camXem`): xem từng ảnh, xóa, chụp lại, chỉnh sửa. Xóa có Hoàn tác 6 giây (`camXoa`, `xoaCho`, `xoaHan`). Chụp lại (`cam.thay`) chỉ thay ảnh cũ khi ảnh mới xử lý xong, giữ đúng thứ tự, và không tự chụp. Bấm xóa lúc ảnh vừa chụp còn đang xử lý thì chờ xong mới xóa, tránh xóa nhầm ảnh trước đó.
- Tên file: ô tên để trống cho người dùng ghi; bỏ trống thì `Scan_ngày_giờ`. Gỡ bộ đọc số ký hiệu (`readHead`, `parseVB`) và nút "Đặt tên theo số ký hiệu" trong Kho. Nút gợi ý số kế tiếp theo tên file gần nhất vẫn còn.
- Gỡ Quét tài liệu cùng thư mục `so/`, `tudien/`, `pdfjs/`; index.html từ 382 KB còn khoảng 214 KB. Dữ liệu cũ ở IndexedDB `scanvb_ml` trên máy người dùng KHÔNG bị xóa nhưng app không mở và không sao lưu nữa. Muốn lấy lại chức năng: mã ở commit 396a162 (v2.31).
- Đã thử: Chrome giả lập 390×844 với camera giả (chụp, xóa cuối, xóa giữa, hoàn tác, chụp lại, chụp rồi xóa ngay, tạo PDF 4 trang đúng thứ tự, đổi tên, sao lưu, khôi phục file sao lưu bản cũ, Chuyển Word), bố cục 320×568 và 1280×800. WebKitGTK (nhân Safari) với hình camera giả: chụp, xóa, hoàn tác, chụp lại, tải lại rồi tạo PDF.
- CHƯA thử: iPhone thật.

## v2.33 (29/12/2026) — PDF tìm được chữ, ghép hai mặt giấy tờ
- Người dùng chọn hai ý nâng cấp. PDF tìm được chữ: công tắc trong hộp Tạo PDF (mặc định tắt, nhớ lựa chọn) và nút "Làm PDF tìm được chữ" cho file trong Kho. Có nút Bỏ qua khi đang đọc; bộ đọc lỗi thì file vẫn tạo, chỉ thiếu chữ.
- Kỹ thuật: mỗi trang thêm một luồng chữ ẩn (`3 Tr`) theo khung 1000×1000 (`it.chu`, dấu hiệu `/ScanVB /Chu`), phông trống tự tạo bằng fontTools (616 byte, nhúng base64). `docItems` đọc lại được nên ghép, tách, nén không mất chữ.
- Ghép 2 mặt: chụp, chọn ảnh hoặc lấy từ trang đang làm; cắt viền bằng trình sửa có sẵn; ba cỡ (thẻ thật 85,6 mm, phóng to 1,5, nửa trang). Kết quả là một ảnh A4 300 dpi trong Đang làm (`the:true`), không làm phẳng nền để giữ màu thẻ. Nút trên Trang chủ thay ô "Đang làm" (thanh dưới đã có).
- Đã thử: Chrome giả lập iPhone với văn bản giả, thẻ giả (tìm chữ, vị trí chữ, ảnh không đổi, ghép, nén, đổi thứ tự, bỏ qua, mất mạng, file cũ trong Kho); đọc chữ trong file ra đúng bằng pdftotext, pypdf, pdf.js. WebKitGTK (nhân Safari): tạo PDF có chữ, ghép hai mặt. 2 trang trên máy tính mất khoảng 8 giây.
- CHƯA thử: iPhone thật (thời gian đọc, tìm chữ trong Tệp), văn bản thật, thẻ thật.

## v2.34 (29/12/2026) — Xếp lại màn chụp, nút kính trong suốt
- Người dùng gửi ảnh màn hình iPhone (2.33): muốn nút nhỏ lại, trong suốt, chữ rõ, bố cục đẹp; thông báo và nút Xem / Xóa đang đè lên khung quét.
- Hình camera nay nằm giữa dòng nhắc và hàng nút (`--tren`, `--duoi`; `camRect` tính theo vị trí thẻ video), không gì đè lên khung quét. Hàng dưới có năm nút: Xem lại, Xóa, Chụp, Camera máy, Xong. Thông báo Chụp lại / Hoàn tác có chỗ riêng phía trên hàng nút.
- Ảnh màn hình cho biết camera trong app trên iPhone của người dùng nhận 3024×4032 (đủ 12 MP), không phải mức thấp như từng suy đoán.
- Đã thử: Chrome giả lập 390×844, 430×873, 320×568 trên nền tối và giấy trắng; các ca chụp, xóa, hoàn tác, chụp lại, tạo PDF như v2.32. CHƯA thử: iPhone thật.

## v2.35 (30/12/2026) — Màn Đang làm gọn lại
- Người dùng gửi ảnh màn hình iPhone (2.34): nút Xem trước, Tạo PDF to và che nút của trang; khối Màu sắc quá to.
- Nguyên nhân khoảng trống dưới hai nút: `.bar` cộng `--sab` ở đáy dù đã nằm trên thanh dưới. Nay `#barDraft` là dải mỏng nền đặc sát thanh dưới, nút cao 40.
- Màu, Rõ chữ, Phẳng nền còn hai hàng (cao khoảng 100 thay cho khoảng 207 điểm). Bốn nút thêm trang một hàng; dòng hướng dẫn ẩn khi đã có trang. Không đổi `id`, dữ liệu.
- Đã thử: Chrome giả lập 430×932, 390×844 (có `--sab` 34), 320×568, 1280×800. Thử kích thước máy có tai thỏ thì phải đặt `--sab`, nếu không sẽ không thấy lỗi trên. CHƯA thử: iPhone thật.

## v2.36 (30/12/2026) — Chụp cả xấp tách nhiều file, tìm theo nội dung, xuất Excel
- Người dùng chọn ba ý nâng cấp. Màn chụp: nút "Văn bản mới" ở hàng dưới (thay chỗ "Camera máy", nút này chuyển lên cạnh nút đóng). Đang làm: chia theo văn bản, có "Tách", "Gộp lên trên", mũi tên ở mép chuyển trang sang văn bản bên cạnh. Hộp Tạo PDF có ô tên cho từng văn bản; bỏ trống thì `Scan_ngày_giờ_01`…
- Tìm trong Kho và Trang chủ theo cả nội dung file đã đọc chữ: không phân biệt dấu, khớp từ đầu chữ, hiện số trang và đoạn chữ. Dưới kết quả có nút đọc chữ hàng loạt cho file chưa đọc, dừng được giữa chừng.
- Xuất Excel: STT, tên file, ngày quét (kiểu ngày thật), số trang, hồ sơ; theo đúng bộ lọc đang xem, có chọn file thì chỉ xuất file đã chọn.
- Đã thử: Chrome giả lập 390×844, 320×568 với camera giả và văn bản giả (chụp nhanh rồi đổi văn bản, chụp lại, xóa, hoàn tác, camera máy, tách, gộp, tạo lại, trang đang làm của bản cũ, ghép, sao lưu, khôi phục, tìm, Excel mở bằng openpyxl và LibreOffice). WebKitGTK (nhân Safari): tách, gộp, ngắt kho, tạo 2 PDF có chữ, tải lại, tìm.
- CHƯA thử: iPhone thật; Excel trên iPhone và Microsoft Excel; tìm trên văn bản thật.

## v2.37 (30/12/2026) — Bảng Cài đặt làm lại
- Người dùng gửi ảnh màn hình iPhone (2.36): các nút Thùng rác, Thử độ nét… đơn điệu, muốn bố cục hiện đại, dễ thao tác.
- `#ovMenu` nay là bảng trượt từ dưới lên, tiêu đề và nút đóng luôn ở trên, chạm ra ngoài thì đóng. Ba nhóm: Chụp và quét, Dữ liệu (dung lượng, ngày sao lưu gần nhất, Sao lưu, Khôi phục, Thùng rác có số file), Công cụ. Câu giải thích đổi theo lựa chọn đang bật (`syncCap`).
- Giữ nguyên `id` các nút, cài đặt và dữ liệu. CSS dùng lớp `.cd`; lớp `.menu` vẫn dùng cho các hộp khác.
- Đã thử: Chrome giả lập 430×873, 390×760, 320×568, 1280×800: mở từng nút, lưu lựa chọn, hỏi trước khi xóa; chạy lại các ca chụp, tạo PDF. CHƯA thử: iPhone thật.

## v2.38 (01/01/2027) — Gói hồ sơ: đặt tên nhanh, soát trang, đánh số tờ, xuất trọn bộ
- Người dùng chọn gói này trong danh sách 12 ý; gói giao diện (kéo thả trang, vuốt file, chế độ tối, đồng bộ bảng) là bản sau.
- Đặt tên nhanh (`dt…`): chỉ hiện khi có từ hai văn bản. Phần đầu do người dùng gõ, máy thêm số, nối tiếp số lớn nhất cùng phần đầu trong Kho; tên đã tự gõ thì giữ (`tenMay` nhớ tên nào do máy điền). Gợi ý số kế tiếp nay tăng số ở đuôi tên (`HS01_003` → `HS01_004`).
- Soát trước khi tạo (`soat…`, `#ovSoat`): gom trang mờ, thiếu sáng, trắng, giống nhau; không có thì đi thẳng. Không tự xóa. Trang đã giữ (`p.giu`) không hỏi lại. So giống nhau trên ảnh nhỏ, chỉ với 12 trang đứng trước. Văn bản cùng mẫu in sẵn, chỉ khác tên người vẫn bị nhắc là giống.
- Đánh số tờ: số là chữ nằm trên ảnh (`it.so`, `/SoTo`), ảnh và chữ ẩn không đổi, bỏ hoặc đánh lại được. Kiểm mọi file đọc được rồi mới ghi. File có `to` = [đầu, cuối], có trong sao lưu; Excel thêm cột "Tờ số" ở cuối khi có file đã đánh số.
- Xuất trọn bộ: .zip gồm PDF và "Danh sách hồ sơ.xlsx".
- Đã thử: Chrome giả lập 390×844, 320×568 với văn bản giả (soát, chụp lại, đặt tên, tạo lại, đánh số, nén, ghép, bỏ số, zip, Excel mở bằng openpyxl, sao lưu, khôi phục, tìm chữ). 24 ảnh chụp giả lập: nhận đủ 7 cặp chụp lặp, chỉ nhắc nhầm 3 cặp cùng mẫu in sẵn. WebKitGTK (nhân Safari): soát, tạo, ngắt kho rồi đánh số, xuất zip, tải lại.
- CHƯA thử: iPhone thật; văn bản thật; Microsoft Excel.

## v2.39 (01/01/2027) — Gói giao diện: kéo thả trang, vuốt file, chế độ tối, đồng bộ bảng
- Sắp xếp trang (`xep…`, `#ovXep`): giữ 0,23 giây rồi kéo; trượt ngay là cuộn. Kéo được sang văn bản khác, tự cuộn khi sát mép, chỉ đổi khi bấm Xong. Dùng chung cho Quản lý trang của file.
- Vuốt trên file (`vuot`): trái = Thùng rác (vẫn hỏi), phải = gửi Zalo; chỉ nhận ngón tay, chừa mép trái cho cử chỉ quay lại của Safari. Dòng mách hiện tới khi vuốt lần đầu (`settings.daVuot`).
- Chế độ tối: Cài đặt > Giao diện > Nền (Tự động, Sáng, Tối). Màu trong CSS chuyển thành biến; đã so 311 phần tử, bản sáng giữ nguyên màu.
- Thùng rác và Thử độ nét dùng bảng `.cd`, giữ nguyên `id`.
- Đã thử: Chrome giả lập 390×844, 320×568 bằng cử chỉ chạm (kéo, vuốt, hủy, tự cuộn, tải lại), chạy lại toàn bộ ca của v2.38. WebKitGTK (nhân Safari): kéo sang văn bản khác, ngắt kho, tải lại, nền tối.
- CHƯA thử: iPhone thật, nhất là cảm giác giữ và kéo, vuốt phải mở bảng chia sẻ (Safari có thể đòi bấm Đồng ý), màu thanh trạng thái khi nền tối.
