# KDG Tech Universe - Vũ Trụ Công Nghệ KDG

Website chính thức giới thiệu hệ sinh thái công nghệ, phần mềm và giải pháp tự động hóa KDG với giao diện quả cầu công nghệ 3D (Interactive 3D Tech Universe) được tối ưu hóa sâu cả trên Desktop và Thiết bị di động.

## 1. Cấu Trúc Thư Mục Project

```text
softzone-tech-universe/
├── .nojekyll                            # Tệp cấu hình bỏ qua Jekyll trên GitHub Pages
├── index.html                           # Giao diện chính của website
├── serve.ps1                            # Tập lệnh PowerShell chạy máy chủ local
├── assets/                              # Chứa các tài nguyên đồ họa (logos, favicons)
│   ├── favicon-kdg.svg
│   └── logo-kdg.svg
├── css/                                 # Chứa các stylesheets định dạng CSS
│   ├── style.css                        # Design system và style toàn cục
│   ├── components.css                   # Định dạng các components (nút, thẻ card, modals)
│   ├── store.css                        # Định dạng cửa hàng và chi tiết sản phẩm
│   ├── sphere-stage.css                 # Định dạng stage 3D và panel thông tin
│   ├── workflow.css                     # Định dạng mô phỏng luồng công việc tự động
│   └── mobile-universe.css              # Định dạng tối ưu hóa riêng cho thiết bị di động
└── js/                                  # Chứa các tệp logic điều phối Javascript
    ├── data.js                          # Dữ liệu sản phẩm, danh mục và các workflows
    ├── store.js                         # State quản lý giỏ hàng (Cart) và mã giảm giá
    ├── app.js                           # Điều phối chính, định dạng tiền tệ và router swapping
    ├── sphere-scene.js                  # Thiết lập Three.js Scene, Camera và Renderer
    ├── sphere-nodes.js                  # Tạo phân bố Fibonacci các nodes chức năng và Core
    ├── sphere-connections.js            # Vẽ đường liên kết phát sáng giữa các hành tinh
    ├── sphere-interaction.js            # Điều khiển kéo xoay, zoom, raycast click/hover
    ├── sphere-panels.js                 # Quản lý đóng mở panel thông tin chi tiết trên PC
    ├── sphere-router.js                 # Hash routing và deep linking địa chỉ URL
    ├── workflow.js                      # Điều phối mô phỏng tự động hóa trên homepage
    ├── mobile-universe.js               # Logic render và điều hướng 3D tối ưu cho di động
    └── universe-demos.js                # Chứa logic chạy thử các trạm demo mô phỏng
```

---

## 2. Các Chức Năng Đã Hoàn Thành

1. **Quả cầu công nghệ 3D tương tác:** Fibonacci sphere phân bố 26 nodes vệ tinh chức năng và KDG Core ở trung tâm với texture động vẽ monogram chữ K-D-G. Hỗ trợ xoay quán tính, zoom chuột, hover tooltip, highlight liên kết.
2. **Hệ thống Routing Hash:** Deep links (ví dụ: `#/universe/sat-ai-coding`, `#/store`) cho phép lưu trạng thái trang, back/forward trên trình duyệt mà không reload, tự động xoay focus quả cầu.
3. **Responsive Mobile chuyên biệt:** Trên di động, quả cầu tự động co dãn vừa khít màn hình, ẩn các nhãn chữ chồng chéo, thay thế side panel desktop bằng bottom sheet có thể trượt và menu cuộn ngang chọn cụm.
4. **Cửa hàng & Giỏ hàng đầy đủ:** Xem chi tiết sản phẩm, gallery, bảng thông số kỹ thuật, thêm/bớt giỏ hàng, áp dụng coupon giảm giá 50% (`KDG50`) sử dụng LocalStorage đồng bộ.
5. **Mô phỏng Luồng công việc:** Timeline mô phỏng tự động hóa RPA trên PC (Flow Board dạng SVG) và Mobile (Timeline dọc) có logs terminal chạy thời gian thực.
6. **Chế độ Hiệu năng:** 3 chế độ (Lite, Balanced, Full) tùy biến mật độ mạng lưới, hạt particle sao nền để tối ưu khung hình mượt mà trên mọi máy.

---

## 3. Các Phần Demo & Những Phần Cần Backend Thật

* **Các quy trình Demo mô phỏng:** 
  * Chạy thử AI Writer, Chatbot, Web Scraper, API Firewall... trong các panel chức năng hoàn toàn là giả lập frontend dựa trên kịch bản thời gian (setTimeout).
  * Luồng thanh toán đơn hàng (Checkout Form) và Form gửi liên hệ (Contact Form) thực hiện validate dữ liệu và trả ra kết quả/License Key demo. **Không có giao dịch tiền thật hoặc email thật nào được xử lý.**
* **Những phần cần nâng cấp sang Backend thật:**
  * **Cơ sở dữ liệu sản phẩm:** Hiện tại lưu trực tiếp trong `js/data.js`. Cần chuyển sang REST API kết nối database (MongoDB/PostgreSQL).
  * **Hệ thống thanh toán:** Checkout cần tích hợp cổng thanh toán thực tế (Stripe, PayOS, OnePay) để tạo mã QR/giao dịch thực.
  * **Hệ thống gửi Email:** Cần tích hợp SMTP server hoặc dịch vụ Email API (SendGrid, Mailgun) để gửi mã kích hoạt thực đến khách hàng.
  * **Form liên hệ:** Cần API lưu tin nhắn khách hàng và gửi thông báo webhook sang Slack hoặc Discord cho đội ngũ hỗ trợ.

---

## 4. Hướng Dẫn Tùy Biến Website

### Cách Đổi Dữ Liệu Sản Phẩm
Mở tệp `js/data.js` và cập nhật thông tin trong mảng `products`. Các thông số cần cung cấp bao gồm:
* `id`: Định danh duy nhất.
* `name`: Tên sản phẩm hiển thị.
* `priceMonthly` và `priceLifetime`: Giá bản quyền dạng số (tự động quy đổi sang VND bằng cách nhân với 25.000 ₫ trong giao diện).
* `requirements`: Cấu hình khuyến nghị của phần mềm.
* `licenseFeatures`: Các gạch đầu dòng tính năng đi kèm.

### Cách Đổi Logo và Brand Name
* **Tên thương hiệu:** Sửa biến thương hiệu trong `index.html` và `js/app.js` (hoặc sửa trực tiếp logo SVG trên navbar).
* **Logo vệ tinh:** Cập nhật file SVG logo trong mảng `categories` thuộc `js/data.js` bằng cách thay thế chuỗi SVG path mới tương ứng.

---

## 5. Hướng Dẫn Vận Hành

### Chạy Local (Môi trường phát triển)
Dự án được tối ưu hóa chạy trực tiếp không cần Node.js. Trên Windows, click chuột phải vào tệp `serve.ps1` và chọn **Run with PowerShell** (hoặc chạy lệnh sau trong PowerShell):
```powershell
.\serve.ps1 -Port 8001
```
Website sẽ khởi chạy local server tại: **http://localhost:8001/**

### Triển Khai lên GitHub Pages
1. Tạo một repository mới trên GitHub (Ví dụ đặt tên là `kdg-tech-universe` hoặc bất kỳ tên nào bạn muốn).
2. Commit toàn bộ mã nguồn của dự án (đảm bảo tệp cấu hình `.nojekyll` nằm ở thư mục root để tắt bộ dựng Jekyll mặc định của GitHub).
3. Đẩy toàn bộ mã nguồn lên nhánh chính (`main` hoặc `master`).
4. Truy cập trang **Settings > Pages** trong repository GitHub của bạn.
5. Tại mục **Build and deployment**, ở phần **Source**, chọn **Deploy from a branch** và chọn nhánh chính của bạn (`/root`), sau đó bấm **Save**.
6. Sau vài phút, website sẽ chính thức hoạt động tại địa chỉ: `https://<username>.github.io/<repository>/` (Trong đó `<username>` là tên tài khoản GitHub của bạn và `<repository>` là tên repository bạn đã tạo).

*Lưu ý về tên Repository:*
- Nếu bạn đổi tên repository trên GitHub, URL trang web sẽ tự động thay đổi tương ứng. 
- Nhờ cơ chế sử dụng **Hash Router (`#/`)**, toàn bộ liên kết sâu (deep links) và định tuyến trang sẽ tự động tương thích với đường dẫn thư mục con mà không cần bất kỳ thay đổi nào trong mã nguồn.

### Kiểm tra Triển khai
Trước khi đưa trang web lên hoạt động chính thức, vui lòng xem và hoàn tất kiểm thử theo tài liệu hướng dẫn: [DEPLOYMENT_CHECKLIST.md](file:///C:/Users/SenetUser/.gemini/antigravity/scratch/softzone-tech-universe/DEPLOYMENT_CHECKLIST.md)

