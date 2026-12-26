# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

App web tiếng Việt "Scan văn bản → PDF", dùng chủ yếu trên iPhone (Safari), chạy tại https://quyethsr-eng.github.io/SCAN_VB/. Giao diện, chú thích mã và commit đều viết tiếng Việt. Lịch sử từng bản, số đo và những gì chưa thử nằm ở `tien-do.md`; đọc các mục cuối trước khi sửa (mục "Hiện trạng" đầu file vẫn dừng ở v2.4).

## Ràng buộc

- Mọi xử lý chạy trên máy: không máy chủ, không CDN, không gửi ảnh ra ngoài. Thư viện ngoài chỉ có tesseract.js trong `ocr/` và pdf.js trong `pdfjs/`; bộ đọc chữ số viết tay trong `so/` là mạng tự huấn luyện; từ điển cặp từ trong `tudien/` lấy từ langdata của Tesseract; nguồn, phiên bản, SHA-256 ghi ở `NGUON.md` của từng thư mục, đổi tệp thì cập nhật theo.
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

Tệp trong `ocr/`, `pdfjs/`, `so/` và `tudien/` nằm ở cache riêng `scanvb-ocr`, không bị xóa khi đổi `CACHE`. Thay tệp OCR thì phải đổi cả tên `OCRC`.

Hướng dẫn người dùng cập nhật bằng Cài đặt > "Làm mới / cập nhật phần mềm". Không bảo họ xóa dữ liệu trang web của Safari vì sẽ mất toàn bộ Kho.

## Kiến trúc

Toàn bộ CSS, HTML và JS nằm trong `index.html`, chia khối bằng chú thích `/* ---------- … ---------- */` và `/* ===== … ===== */`; `grep -n '/\* [-=]\{5,\}' index.html` cho mục lục.

**Luồng chính:** camera trong app (`camShoot`), camera máy hoặc chọn ảnh (`addFiles`) → `ingestCanvas` tạo trang → `renderPage` (xoay → `warp` nắn phẳng → `enhance` cân sáng, màu) → `pagesToItems` nén từng trang → `buildPDF` tự ghi PDF → `saveDoc` lưu vào Kho.

**Làm rõ bản quét:** `enhance` có hai nhánh. Màu và Xám dùng `clearInk` (v2.31); Đen trắng và mọi đường vào bộ đọc chữ gọi `renderPage({...p,cu:true},…)` để dùng cách cũ, vì độ đúng của bộ đọc được đo trên cách cũ. Sửa `clearInk` thì xem lại dấu đỏ và mực xanh, dễ bị sậm thành nâu, đen.

**Hai loại dữ liệu**, trong IndexedDB `scanvb`:
- `pages`: trang đang làm. Giữ ảnh nguồn cùng thông số chỉnh sửa (`corners` tỉ lệ 0–1 theo ảnh đã xoay, `rot`, `mode`, `sharp`…); ảnh kết quả luôn dựng lại từ nguồn, nên chỉnh sửa không làm hỏng ảnh gốc. Thứ tự trang nằm ở localStorage `scanvb_order`.
- `docs`: file PDF trong Kho (blob, ảnh nhỏ, `ho` = hồ sơ, `deleted` = đang ở Thùng rác, tự xóa sau 30 ngày). Lúc khởi động tách thành hai mảng `docs` và `trash`. Thêm trường mới cho file thì sửa cả `backupAll` và `restoreFrom`, nếu không sao lưu sẽ mất trường đó.

**Ghi dữ liệu:** `dbOp`/`mlTx` tự mở lại kho một lần khi iPhone ngắt kết nối, vẫn lỗi thì ném ra; đừng nuốt lỗi khi ghi `docs`. Trên Safari, blob lấy từ kho hỏng sau khi nối lại kho rồi ghi đè dòng của nó, nên ghi `pages`, `docs` phải qua `dbGhi` (lấy lại blob sau khi ghi). Lỗi này không hiện trên Chrome; thử bằng WebKitGTK. Thêm file vào Kho bằng `docAdd` (ghi xong mới hiện). `draftDocId` cho biết trang đang làm đã tạo ra file nào để tạo lại thì thay file đó; `saveOrder` xóa nó khi hết trang, nếu không tài liệu mới sẽ ghi đè file cũ.

**`buildPDF` và `docItems` phải khớp nhau.** `docItems` đọc lại ảnh từng trang bằng biểu thức chính quy so đúng chuỗi từ điển ảnh mà `buildPDF` ghi ra; Quản lý trang, ghép/tách, Nén để gửi và Chuyển Word đều dựa vào nó. Đổi định dạng ghi thì các file cũ trong Kho của người dùng vẫn phải đọc được. PDF nén tách lớp (`layerPage`) và PDF từ ngoài không đọc lại được, app chủ ý báo lỗi.

**OCR** nạp khi cần, dùng ở hai nơi: `readHead` → `parseVB` gợi ý loại/số/ngày từ nửa trên trang đầu (đọc hai lần, chữ số chỉ điền khi hai lần giống nhau, chữ viết tay thì để trống); `docToDocx` chuyển PDF sang Word, trong đó `pageToParas` tự dựng dòng, đoạn, bảng hai cột từ tọa độ chữ (không dùng đoạn của Tesseract), qua màn Soát lỗi rồi `docxXML`/`buildDocx` tự ghi .docx. Số hiệu, ngày, người ký luôn tô vàng để người dùng đối chiếu, không tự đoán.

**Quét tài liệu** (khối cuối phần script, tiền tố `ml`): mỗi trang là một dòng, `mlRead` = `readHead` + `mlParse` (tách tên loại, trích yếu, ký hiệu, tác giả) → màn soát `mlOpen` → `mlDocx` điền vào bản sao file Word mẫu. Dữ liệu ở IndexedDB riêng `scanvb_ml` (`rows`, `kv` giữ file mẫu riêng, chữ đã nhớ và ảnh từng trang ở khóa `anh:<id>` dạng ArrayBuffer; đọc, ghi ảnh qua `mlAnh`, `mlDatAnh`, không để blob trong `rows`); Sao lưu gói cả hai vào `quet-tai-lieu/` trong file .zip. Mẫu Word mặc định do `mlMauSan` dựng đúng theo mẫu người dùng gửi; `mlRieng` = đang dùng file mẫu riêng. Số, ngày, tháng luôn tô đỏ để so với ảnh vì bộ đọc từng trả chữ số viết tay sai với điểm cao; đừng bỏ bước này. `mlVote` so ký hiệu cơ quan và tác giả giữa các trang, không gán sẵn tên xã trong mã.

**Ảnh chụp lẫn thứ khác:** `mlRead` đọc lần đầu, `mlQuocHieu` tìm dòng quốc hiệu, `mlTimTo` suy ra vùng tờ giấy (tỉ lệ đo từ trang thật; trang đã gọn trả null và không đọc lại), `mlCatTo` cắt và xoay một bản tạm để `mlRead1` đọc. Khung `r.box` đổi về tọa độ ảnh gốc bằng `mlVeGoc`; `r.vung` là vùng tờ giấy cho màn soát. Không cắt ảnh lưu trong kho. Trang chụp ngang, ngược: `mlHuong` thử ba chiều khi đọc ra quá ít chữ, `mlXoay` xoay luôn ảnh lưu (chỉ xoay, không cắt).

**Chữ số viết tay** (khối "ĐỌC CHỮ SỐ VIẾT TAY"): `soVung` tìm dòng Số, dòng ngày, góc tờ số từ tọa độ chữ máy đọc → `soCat` cắt ảnh cao 64, chữ in cỡ 27 → `soRun` chạy mạng trong `so/` ở Web Worker (`soMoHinh`, `soTinh` được chép nguyên văn sang worker, không dùng biến ngoài) → `soBeam` cho nhiều cách đọc → `mlSoVote` xét chéo thứ tự tăng dần giữa các trang (`soChuoi`). Chỉ điền khi xác suất từ 0,5; các cách đọc khác thành nút gợi ý. `mlVote` chạy lại sau mỗi trang đọc xong và mỗi lần người dùng xác nhận; không bao giờ đổi ô có `r.tay`.

**Soát chính tả trích yếu** (khối giữa `/*TD*/` và `/*/TD*/`): `mlSoatTri` đọc thêm vùng trích yếu ở hai cỡ chữ → `tdSoat` so các lần đọc bằng từ điển cặp từ → `r.nt` (chữ nghi sai và gợi ý), `r.sua` (chỗ đã tự sửa). `tdBo` được chép nguyên văn sang worker (`tdMo`) nên không dùng biến ngoài tham số. Tên riêng và số chỉ gợi ý, đừng cho từ điển tự thay. `bad.tri === ML_CHU` nghĩa là chỉ vài chữ nghi sai: ô viền vàng, Word chỉ tô đỏ các chữ đó. `td.hoc` là chữ người dùng đã sửa, có trong sao lưu. Màn Soát nhanh (`mlNh…`, `#ovMlN`) gom `r.nt` của mọi trang, cắt mẩu ảnh theo `nt[].b`; chỉ học khi đóng màn. Sửa phần đọc thì đo cả Chrome lẫn WebKitGTK, kết quả hai nhân khác nhau.

**Tên cá nhân sau trích yếu** (khối giữa `/*TN*/` và `/*/TN*/`): `tnDoc` ghi thêm “: Ông …” vào `r.f.tri` và một mục `r.nt` có `ten:true`. Văn bản tập thể (`TN_TAPTHE`) không ghi; tên thiếu, đếm không chắc thì để “…”, không đoán. Tên không đưa vào `td.hoc` (`mlBoTen`). Họ và mẫu câu trong mã là chung, không ghi tên người thật.

**Đừng làm khựng màn hình:** tính toán nặng phải ở worker. `mlRun` chỉ chạy khi đang ở mục Quét tài liệu; `setView` sang mục khác hoặc `openCam` gọi `mlTam` để đóng các worker ngay, quay lại thì đọc tiếp. `mlRender` chỉ vẽ lại dòng đổi; `mlBan`/`mlXa` gom việc ghi vì mỗi dòng kèm cả ảnh trang.

**Bộ nhớ trên iPhone:** canvas lớn được giải phóng bằng cách đặt `c.width=1` ngay sau khi dùng; giữ thói quen này khi thêm bước xử lý ảnh.

**Camera trong app:** khung hình và khung quét chốt đồng bộ ngay lúc bấm chụp, xử lý ảnh xếp hàng chạy nền. Đừng thêm bước chờ trước khi lấy khung hình, đó là lỗi đã sửa ở v2.15 (ảnh mờ, lệch khung).
