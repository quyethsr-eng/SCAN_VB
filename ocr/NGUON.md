# Nguồn thư viện đọc chữ (OCR) nhúng sẵn

Chỉ dùng để đọc chữ trên máy; không gọi mạng ngoài khi chạy (đã kiểm: không có yêu cầu mạng ra ngoài khi đọc).

| Tệp | Nguồn (npm) | Phiên bản | Giấy phép |
|---|---|---|---|
| tesseract.min.js, worker.min.js | tesseract.js | 7.0.0 | Apache-2.0 |
| tesseract-core-lstm.wasm.js, tesseract-core-simd-lstm.wasm.js | tesseract.js-core | 6.1.2 | Apache-2.0 |
| lang/vie.traineddata.gz (bản 4.0.0_best_int) | @tesseract.js-data/vie | 1.0.0 | Apache-2.0 (dữ liệu Tesseract) |

SHA-256:
- tesseract.min.js 000c27d9cd0def655f77b36c72a389c0ab13793aa31cb4d7aab56d09c0afbc7e
- worker.min.js 576b7df7e3393e137e51849357c9adb53fe7ac1bb69bfa06cf3d61520f182c6d
- tesseract-core-lstm.wasm.js eef5f8b2f8e20e150680b20adaec4a60babafee3adbe8a94583c81fee46e8680
- tesseract-core-simd-lstm.wasm.js c58b46a4c796c0b8afccf77591d5b875b6896b45d402bbce8caa6f5362447b38
- lang/vie.traineddata.gz 2284f610f262a1b19ec8df9f196b9ff6ce38ddb4a66329e998941df4b8961c8d
