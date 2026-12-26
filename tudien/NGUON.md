# Từ điển cặp từ tiếng Việt

`cap-tu-1.txt` dùng để soát chính tả trích yếu ở mục Quét tài liệu (`tdMo`, `tdCap`, `tdSoat` trong `index.html`). Chỉ là dữ liệu chữ, chạy trên máy, không gọi mạng ngoài.

- Nguồn: `vie/vie.word.bigrams` của Tesseract, https://github.com/tesseract-ocr/langdata (nhánh main, tải ngày 26/12/2026), giấy phép Apache 2.0, bản giấy phép ở `LICENSE-tesseract-langdata.txt`.
- Đã sửa so với bản gốc: chỉ giữ cặp mà cả hai chữ là âm tiết tiếng Việt đúng cách ghép vần, đổi về chữ thường, gom theo chữ đứng trước. Còn 166.328 cặp, 3.935 chữ đứng trước.
- Mỗi dòng: `chữ1 chữ2X chữ2X …`, X là một chữ cái chỉ mức hay gặp, từ a (hay gặp nhất) tới p.
- Đổi nội dung thì đổi số ở tên tệp (…-2.txt) trong `tdMo`, vì thư mục này nằm ở bộ nhớ đệm không bị xóa khi lên bản.

SHA-256:
- cap-tu-1.txt c738e69b37f1741f6897e1af7a701fe53723c747d5d42aca7edc0091c48d529b
- vie.word.bigrams (bản gốc) 38033fccbdf811f11b773cd90c0a04a81ca7ea246166fcdd5354958787dddb84
