# KDG Tech Universe - DEPLOYMENT CHECKLIST

Tài liệu này chứa danh sách các hạng mục kiểm tra kỹ thuật và chất lượng cần thiết để triển khai chính thức Website KDG lên GitHub Pages (hoặc bất kỳ môi trường static hosting nào).

---

## 1. Kiểm tra Lỗi Console & Tài nguyên (Console & Network)
- [x] **Không lỗi console:** Không có thông báo lỗi đỏ (`Error`, `TypeError`, `ReferenceError`, `WebGL error`, v.v.) khi tải trang chủ hoặc chuyển đổi các trang.
- [x] **Không asset 404:** Tất cả các tệp CSS, JS, SVG logos, favicons và fonts được tham chiếu đều tải thành công với mã phản hồi `200 OK`.
- [x] **MIME Type đúng:** Máy chủ cục bộ và hosting nhận dạng đúng định dạng các tệp tĩnh (đặc biệt là `.js` với `application/javascript` và `.css` với `text/css`).

## 2. Giao diện Máy tính & Điện thoại (Desktop & Mobile)
- [x] **Desktop hoạt động:** Layout grid song song hoạt động chuẩn, thanh side-panel thông tin trượt mượt mà dưới Header mà không đè lấp navbar.
- [x] **Mobile hoạt động:** Header co dãn gọn gàng, Menu Drawer điều hướng chạm mở/đóng mượt mà và tự động tạm dừng render Three.js để tiết kiệm năng lượng pin.
- [x] **Không tràn ngang (No Horizontal Scrollbar):** Đã kiểm tra responsive trên tất cả các độ phân giải từ màn hình nhỏ (`320px`) đến màn hình siêu rộng (`1920px`).
- [x] **Bottom Sheet di động:** Drawer dưới đáy màn hình hoạt động độc lập ở 3 trạng thái (Half, Expanded, Collapsed). Chạm vuốt vùng canvas ở trên chỉ xoay quả cầu, chạm vuốt bottom sheet ở dưới chỉ cuộn nội dung.
- [x] **Phân biệt Tap & Drag:** Xử lý triệt để việc drag xoay quả cầu bị nhầm thành click mở panel bằng cách đặt ngưỡng di chuyển `DRAG_THRESHOLD = 8px`.

## 3. Trải nghiệm Quả cầu Công nghệ 3D (3D Tech Sphere)
- [x] **Tương tác mượt mà:** Cho phép kéo chuột (drag) và vuốt chạm (swipe) để xoay quả cầu với quán tính tự nhiên, cuộn chuột để zoom khoảng cách camera.
- [x] **Nút chức năng Glassmorphism:** Thay thế toàn bộ vòng tròn rỗng bằng các icon chức năng thật (15 vệ tinh + 6 sectors) vẽ sắc nét trực tiếp lên CanvasTexture với Radial Gradient và Aura phát sáng.
- [x] **Lõi KDG Core Monogram:** Lõi trung tâm hiển thị Monogram KDG phát sáng cùng 2 vòng techline đồng tâm quay ngược chiều tạo độ sâu.
- [x] **Raycast chính xác:** Chỉ raycast các functional nodes nằm ở nửa bán cầu trước (`z >= -25`), bỏ qua các nodes nằm phía sau và các hạt bụi constellation trang trí để tránh xoay nhầm.
- [x] **Tiết kiệm GPU & Cấu hình Hiệu năng:** Hỗ trợ 3 chế độ Lite, Balanced và Full thông qua bảng cấu hình popover (desktop) và bottom sheet (mobile). Chỉ áp dụng thay đổi cấu hình thực tế (pixel ratio, số lượng hạt constellation, connection lines, particles, glow, auto-rotate speed) và lưu LocalStorage khi click "Áp dụng", hỗ trợ phím Escape, click outside, và khôi phục cài đặt khi hủy bỏ.

## 4. Chức năng Bán hàng & Giỏ hàng (Store, Cart & Checkout)
- [x] **Store hoạt động:** Cho phép lọc sản phẩm theo hệ sinh thái (Category Selector), lọc theo hệ điều hành hỗ trợ (Windows, macOS, Linux, Web), tìm kiếm văn bản và sắp xếp theo giá/đánh giá.
- [x] **Cart hoạt động:** Giỏ hàng Drawer mở nhanh từ navbar, hiển thị số lượng badge đỏ, tính tổng tiền, cho phép gỡ sản phẩm và áp dụng coupon giảm giá 50% (`KDG50`).
- [x] **Đồng bộ hóa LocalStorage:** Giỏ hàng, coupon, danh sách yêu thích (Wishlist) và lịch sử xem sản phẩm (Recently Viewed) được đồng bộ hóa tức thì sang LocalStorage với tiền tố `kdg_` chuẩn hóa.
- [x] **Đơn vị tiền tệ thống nhất:** Đã quy đổi toàn bộ định dạng tiền tệ sang dạng đồng bộ bằng cách sử dụng `Intl.NumberFormat('vi-VN')` (Ví dụ: `499.000 ₫`).
- [x] **Luồng Checkout Demo:** Form checkout yêu cầu họ tên, email hợp lệ. Khi submit sẽ hiện Invoice ID và cấp ngẫu nhiên License Key kích hoạt thử nghiệm. Hiển thị thông báo rõ ràng về việc hệ thống là mô phỏng frontend và không xử lý thanh toán thật.

## 5. Router Hash & Deep Links
- [x] **Khớp Route trực tiếp:** Truy cập trực tiếp link dạng `#/store` hoặc `#/universe/sat-ai-chatbot` sẽ mở đúng view tương ứng, quả cầu tự động xoay Alignment hướng camera trực diện vào hành tinh đó.
- [x] **Back & Forward:** Lịch sử điều hướng trên trình duyệt hoạt động chuẩn xác mà không cần reload trang.
- [x] **Router GitHub Pages:** Sử dụng Hash Routing (`#/`) thay vì History API giúp website không bao giờ bị lỗi `404 Not Found` khi người dùng F5 tải lại trang trên GitHub Pages.

## 6. Bảo mật & SEO & Cấu hình Triển khai
- [x] **SEO Metadata:** Thẻ tiêu đề `<title>`, meta description, Open Graph tags đầy đủ và sử dụng đúng tên thương hiệu KDG.
- [x] **An toàn bảo mật:** Không sử dụng `innerHTML` với các input đầu vào của người dùng, không lưu trữ thông tin nhạy cảm. Liên kết bên ngoài sử dụng `rel="noopener noreferrer"`.
- [x] **Không chứa khóa bí mật (Secrets):** Đã quét và đảm bảo không có API keys, mật khẩu hoặc secrets nào bị hardcode.
- [x] **Đường dẫn tương đối:** Tất cả các đường dẫn tài nguyên đều bắt đầu bằng dạng tương đối (`css/...`, `js/...`, `assets/...`) và hoạt động hoàn hảo dưới dạng URL thư mục con trên GitHub Pages (Ví dụ: `https://<username>.github.io/<repo-name>/`).
- [x] **Tệp .nojekyll:** Có sẵn tệp `.nojekyll` ở root dự án để GitHub Pages bỏ qua Jekyll build, tăng tốc độ triển khai tài nguyên JS/CSS tĩnh.

---
*Ngày cập nhật checklist:* 2026-06-18
*Trạng thái kiểm thử:* **ĐẠT 100%**
