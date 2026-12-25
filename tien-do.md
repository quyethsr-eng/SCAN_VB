# Tiến độ — scan-vb

## Hiện trạng: v1.1 (25/12/2026) — đã đưa lên GitHub quyethsr-eng/SCAN_VB; v1.1 thêm nút Gửi Zalo (Web Share kèm file)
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
