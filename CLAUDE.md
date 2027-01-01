# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

App web tiếng Việt "Scan văn bản → PDF", dùng chủ yếu trên iPhone (Safari), chạy tại https://quyethsr-eng.github.io/SCAN_VB/. Giao diện, chú thích mã và commit đều viết tiếng Việt. Lịch sử từng bản, số đo và những gì chưa thử nằm ở `tien-do.md`; đọc các mục cuối trước khi sửa (mục "Hiện trạng" đầu file vẫn dừng ở v2.4).

## Ràng buộc

- Mọi xử lý chạy trên máy: không máy chủ, không CDN, không gửi ảnh ra ngoài. Thư viện ngoài chỉ có tesseract.js trong `ocr/`; nguồn, phiên bản, SHA-256 ghi ở `ocr/NGUON.md`, đổi tệp thì cập nhật theo.
- Repo công khai: không commit ảnh văn bản thật hay dữ liệu hồ sơ. Ảnh thử phải là ảnh giả tự tạo.
- Giữ màu gốc (con dấu đỏ, chữ ký xanh); không tự ép xám hoặc đen trắng.

## Lệnh

Không có bước build, lint hay bộ test; `index.html` là mã chạy trực tiếp.

```bash
# Chạy thử (http://localhost:8080). Cần http: mở bằng file:// thì không có service worker và OCR không chạy
python3 -m http.server 8080

# Kiểm tra cú pháp phần <script> trong index.html
node -e 'const h=require("fs").readFileSync("index.html","utf8");for(const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1]);console.log("OK")'
```

Thử bằng trình duyệt tự động (Playwright/Chrome) thì đặt `serviceWorkers: 'block'`, nếu không sẽ nhận bản cũ trong bộ nhớ đệm. Mã là script thường, không phải module, nên `page.evaluate` gọi thẳng được các hàm và biến toàn cục (`ingestCanvas`, `pages`, `docs`, `buildPDF`…). Chrome không thay được Safari ở phần camera, bảng chia sẻ và Lưu vào Tệp: chưa thử trên iPhone thì phải nói rõ.

## Phát hành

GitHub Pages phục vụ các tệp ở gốc repo, nhánh `main`. Mỗi bản mới phải đổi cùng lúc:

1. `VERSION` trong `index.html` và thêm dòng vào "Nhật ký" ở chú thích đầu file.
2. `CACHE` (và chú thích) trong `sw.js`. Service worker trả bản trong bộ nhớ đệm trước, tải bản mới ngầm, nên quên đổi thì iPhone vẫn chạy bản cũ.
3. Thêm một mục cuối `tien-do.md`.

Tệp trong `ocr/` nằm ở cache riêng `scanvb-ocr`, không bị xóa khi đổi `CACHE`. Thay tệp OCR thì phải đổi cả tên `OCRC`.

Hướng dẫn người dùng cập nhật bằng Cài đặt > "Làm mới / cập nhật phần mềm". Không bảo họ xóa dữ liệu trang web của Safari vì sẽ mất toàn bộ Kho.

## Kiến trúc

Toàn bộ CSS, HTML và JS nằm trong `index.html`, chia khối bằng chú thích `/* ---------- … ---------- */` và `/* ===== … ===== */`; `grep -n '/\* [-=]\{5,\}' index.html` cho mục lục.

**Luồng chính:** camera trong app (`camShoot`), camera máy hoặc chọn ảnh (`addFiles`) → `ingestCanvas` tạo trang → `renderPage` (xoay → `warp` nắn phẳng → `enhance` cân sáng, màu) → `pagesToItems` nén từng trang → `buildPDF` tự ghi PDF → `saveDoc` lưu vào Kho.

**Làm rõ bản quét:** `enhance` có hai nhánh. Màu và Xám dùng `clearInk` (v2.31); Đen trắng dùng cách cũ. Sửa `clearInk` thì xem lại dấu đỏ và mực xanh, dễ bị sậm thành nâu, đen.

**Hai loại dữ liệu**, trong IndexedDB `scanvb`:
- `pages`: trang đang làm. Giữ ảnh nguồn cùng thông số chỉnh sửa (`corners` tỉ lệ 0–1 theo ảnh đã xoay, `rot`, `mode`, `sharp`…); ảnh kết quả luôn dựng lại từ nguồn, nên chỉnh sửa không làm hỏng ảnh gốc. Thứ tự trang nằm ở localStorage `scanvb_order`.
- `docs`: file PDF trong Kho (blob, ảnh nhỏ, `ho` = hồ sơ, `deleted` = đang ở Thùng rác, tự xóa sau 30 ngày). Lúc khởi động tách thành hai mảng `docs` và `trash`. Thêm trường mới cho file thì sửa cả `backupAll` và `restoreFrom`, nếu không sao lưu sẽ mất trường đó.

**Ghi dữ liệu:** `dbOp` tự mở lại kho một lần khi iPhone ngắt kết nối, vẫn lỗi thì ném ra; đừng nuốt lỗi khi ghi `docs`. Trên Safari, blob lấy từ kho hỏng sau khi nối lại kho rồi ghi đè dòng của nó, nên ghi `pages`, `docs` phải qua `dbGhi` (lấy lại blob sau khi ghi). Lỗi này không hiện trên Chrome; thử bằng WebKitGTK. Thêm file vào Kho bằng `docAdd` (ghi xong mới hiện). `vbDoc` (mã văn bản → id file) cho biết văn bản đang làm đã tạo ra file nào để tạo lại thì thay file đó; `saveOrder` xóa nó khi hết trang, nếu không tài liệu mới sẽ ghi đè file cũ.

**`buildPDF` và `docItems` phải khớp nhau.** `docItems` đọc lại ảnh từng trang bằng biểu thức chính quy so đúng chuỗi từ điển ảnh mà `buildPDF` ghi ra; Quản lý trang, ghép/tách, Nén để gửi và Chuyển Word đều dựa vào nó. Đổi định dạng ghi thì các file cũ trong Kho của người dùng vẫn phải đọc được. PDF nén tách lớp (`layerPage`) và PDF từ ngoài không đọc lại được, app chủ ý báo lỗi.

**OCR** nạp khi cần, dùng ở hai nơi: `themChu` (PDF tìm được chữ) và `docToDocx` chuyển PDF sang Word: `pageToParas` tự dựng dòng, đoạn, bảng hai cột từ tọa độ chữ (không dùng đoạn của Tesseract), qua màn Soát lỗi rồi `docxXML`/`buildDocx` tự ghi .docx. Số hiệu, ngày, người ký luôn tô vàng để người dùng đối chiếu, không tự đoán.

**PDF tìm được chữ (v2.33):** `it.chu` là luồng chữ ẩn đã nén của một trang, tọa độ theo khung 1000×1000, ghi ngay trước ảnh của trang; `docItems` nhận ra nhờ `/ScanVB /Chu`. Chép trang sang file khác thì dùng `itemGon`, nếu không sẽ mất chữ. `buildPDF` cần `chuNap()` chạy trước khi có `chu`.

**Nhiều văn bản (v2.36):** `p.vb` là mã văn bản của trang (thiếu = `''`); `vbNhom()` gom các trang liền nhau cùng mã. Các trang cùng mã phải luôn đứng liền nhau: thêm trang bằng `vbChen`, đổi mã bằng `vbDoi`. `vbCho` là văn bản vừa mở chưa có trang; màn chụp chốt mã lúc bấm (`cam.cho`), không lấy lúc xử lý xong. Tên ghi sẵn ở `vbTen` (localStorage `scanvb_ten`).

**Tìm theo nội dung (v2.36):** `docChu` lấy chữ từ lớp chữ ẩn của PDF, lưu tạm ở IndexedDB riêng `scanvb_tim` (dựng lại được, không sao lưu); cỡ file đổi thì rút lại, thay đổi có thể giữ nguyên cỡ (đổi thứ tự trang) phải gọi `timBo`. Lọc Kho luôn qua `libLoc` để danh sách, Chọn tất cả và Xuất Excel khớp nhau. `buildXlsx` tự ghi .xlsx.

**Gói hồ sơ (v2.38):** số tờ là chữ vẽ trên ảnh: `it.so` = {n, v}, ghi `/SoTo /SoVt` trong từ điển trang; `docItems` đọc lại, `itemGon` phải giữ. File đổi trang thì tính lại `d.to` bằng `soCua`. Màn soát (`soatTim`) chạy trong `openExport` và chỉ nhắc, không tự xóa; `p.giu` = đã xem. `tenMay` phân biệt tên máy điền với tên người dùng gõ, đừng ghi đè tên tự gõ. `buildZip` nhận `{name, blob, crc}` để không giữ cả bộ trong bộ nhớ. Hộp mới dùng lớp `.sheet.cd` (bảng trượt từ dưới lên), hàng nút cuối dùng `.cdf`.

**Chế độ tối (v2.39):** `toiVe()` ở `<head>` gắn lớp `.toi` cho `<html>`. Màu nền, viền, chữ là biến `--b…`, `--l…`, `--t…` (tên theo mã màu bản sáng) khai ở `:root` và `html.toi` trong khối CSS v2.39; thêm màu mới phải khai cả hai, đừng viết mã màu thẳng. Màn chụp luôn nền tối, không dùng các biến này.

**Kéo thả, vuốt (v2.39):** `xepMo(nhom, xong)` là màn sắp xếp dùng chung; `vuot(el, d)` bọc mỗi dòng file, nên dòng trong danh sách là `.vu > .doc`.

**Ghép 2 mặt (v2.33):** `the.m` là hai trang tạm (`tam:true`, không ghi kho) dùng chung trình sửa; trang kết quả có `the:true`, `applyAll` không bật làm phẳng nền cho nó.

**Đã gỡ ở v2.32 theo yêu cầu người dùng:** Quét tài liệu (mục lục Word, đọc chữ số viết tay) và đặt tên file theo số ký hiệu; tên file do người dùng tự ghi. Mã cũ ở commit 396a162. IndexedDB `scanvb_ml` trên máy người dùng còn dữ liệu cũ: đừng tự xóa.

**Xóa, chụp lại trên màn chụp:** `camXoa` bỏ trang khỏi danh sách ngay nhưng dòng trong kho chờ `xoaHan` (6 giây, đóng camera hoặc rời app) để còn Hoàn tác. `camLai` đặt `cam.thay`; `camDat` chỉ thay ảnh cũ khi ảnh mới xong. Khi `cam.thay` có giá trị thì không tự chụp.

**Bộ nhớ trên iPhone:** canvas lớn được giải phóng bằng cách đặt `c.width=1` ngay sau khi dùng; giữ thói quen này khi thêm bước xử lý ảnh.

**Camera trong app:** khung hình và khung quét chốt đồng bộ ngay lúc bấm chụp, xử lý ảnh xếp hàng chạy nền. Đừng thêm bước chờ trước khi lấy khung hình, đó là lỗi đã sửa ở v2.15 (ảnh mờ, lệch khung).
