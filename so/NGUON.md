# Bộ đọc chữ số viết tay

`so-viet-tay-1.bin` do dự án tự huấn luyện, không lấy từ bên ngoài; chạy bằng JavaScript thường trong `index.html` (`soLoad`, `soRun`), không cần thư viện, không gọi mạng ngoài.

- Mạng tích chập nhỏ, khoảng 428 nghìn tham số, trọng số int8. Vào: ảnh xám cao 64 điểm. Ra: chuỗi chữ số 0–9, dấu ngăn "tháng", "năm" (cách học CTC).
- Dữ liệu học: (1) dòng "Số: …/QĐ-…", "ngày … tháng … năm …", số bút chì tự sinh, ghép từ chữ số của bộ MNIST (Yann LeCun, Corinna Cortes, Christopher Burges) và nét số vẽ theo kiểu viết ở Việt Nam; (2) các mẩu ảnh chỉ chứa số từ hồ sơ của người dùng, dùng để tinh chỉnh. Ảnh hồ sơ và dữ liệu học không nằm trong repo; tệp này chỉ có trọng số.
- Kích thước ảnh, cỡ chữ (`SO_H`, `SO_T`) phải giữ đúng như lúc học.
- Huấn luyện lại thì đổi số ở tên tệp (…-2.bin) trong `soLoad`, vì thư mục này nằm ở bộ nhớ đệm không bị xóa khi lên bản.


SHA-256: so-viet-tay-1.bin 9e5473b33b1974e4410e1b195a6a548133e7cd7e768f8c87dbcd8d5b14cfc61d
