# Hạ Studio — Tóc xinh · Đồng Xoài

> **Lưu ý bản quyền:** Đây là **trang web mẫu (demo)** — nội dung không có thực và là sản phẩm của **[NK làm web](https://nklamweb.com)**.

Website giới thiệu salon tóc boutique **Hạ Studio — Tóc xinh** với phong cách editorial tối giản, ấm áp và tối ưu mượt mà trên cả máy tính lẫn thiết bị di động. Dự án được xuất bản dưới dạng trang demo tại tên miền **`https://toc-ha.nklamweb.com`**.

---

## Tổng quan & Tính năng chính

- **Thanh thông báo demo (`.demo-notice`)** nằm trên cùng của mọi trang, dẫn liên kết trực tiếp về **[NK làm web](https://nklamweb.com)**.
- **Thanh điều hướng nổi (Sticky Pill Header)** tự động đánh dấu mục đang xem khi cuộn trang (scroll-spy), kết hợp **menu ngăn kéo di động dạng vòm** mượt mà bằng `motion/react`.
- **Hero Sunlit Showcase:** Bố cục bất đối xứng với khung chân dung vòm cánh sen (`clip-path`), ảnh góc sau lồng ghép, hiệu ứng ánh sáng lướt qua, tự động chuyển 4 mẫu tóc nổi bật (hỗ trợ vuốt tay trên mobile và tạm dừng khi rê chuột).
- **Bộ sưu tập kiểu tóc (3-Row Infinite Marquee):** 3 dải kiểu tóc chạy ngang mượt mà, tạm dừng khi rê chuột.
- **Trình diễn xu hướng (Trend Lookbook):** 6 kiểu tóc xu hướng kèm nút lật xem **góc trước / góc sau**, bảng thông số 5 cột, 3 thẻ gợi ý kiểu tiếp theo và nút **“Đặt lịch kiểu này”** tự động điền vào biểu mẫu.
- **Dịch vụ đặc trưng (Signature Services):** 6 thẻ liệu trình trình bày sắc nét, đồng bộ chiều cao, nhấn đặt lịch tự động điền dịch vụ tương ứng.
- **Bảng giá tham khảo (Price Table Tabs):** Chuyển đổi 4 danh mục (*Cắt & Tạo kiểu*, *Uốn & Duỗi*, *Nhuộm & Balayage*, *Phục hồi & Dưỡng sinh*) với giao diện tối ưu riêng cho mobile và desktop.
- **Không gian salon (Bento Gallery):** Lưới 6 ảnh không gian salon tỉ lệ cân đối trên mọi kích thước màn hình.
- **Đặt lịch hẹn trực quan:** Select box dịch vụ tùy chỉnh, lịch Việt hóa (tự động khóa ngày quá khứ và **Nghỉ Thứ 2**), chọn khung giờ nhanh và thông báo xác nhận ngay trên trang.
- **Cuộn mượt & Nút lên đầu trang (TOP):** Sử dụng **Lenis** cho chuyển động cuộn chuột êm dịu; nút **TOP** chỉ hiển thị khi kéo xuống đủ dài và tự động nhích lên trên viền footer để không che chữ bản quyền.
- **Chuẩn SEO & Favicon đầy đủ:** Cấu hình `metadataBase`, OpenGraph, Twitter Card, JSON-LD `HairSalon`, `favicon.ico`, `icon.png` và `apple-touch-icon.png`.

---

## Công nghệ sử dụng

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Giao diện & Styling:** Tailwind CSS v4 (`Cormorant Garamond` & `Be Vietnam Pro` qua `next/font/google`)
- **Chuyển động & Cuộn mượt:** `motion` (`motion/react`) + `lenis`
- **Biểu tượng:** `lucide-react`
- **Hình ảnh:** 34 ảnh `.webp` độ phân giải `@3x` Retina đặt trong `public/images/`, tối ưu `next/image` (chế độ dev/server dùng AVIF/WebP tự động; chế độ GitHub Pages dùng custom loader `lib/image-loader.ts`)
- **Triển khai:** GitHub Actions + GitHub Pages (Static Export `output: "export"`)

---

## Hướng dẫn chạy Local

Yêu cầu môi trường: **Node.js 20+** (khuyến nghị Node.js 22) và `npm`.

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển (http://localhost:3000)
npm run dev

# 3. Kiểm tra lint & build bản server thông thường
npm run lint
npm run build

# 4. Build bản xuất tĩnh cho GitHub Pages (xuất ra thư mục out/)
npm run build:gh-pages
```

---

## Hướng dẫn Deploy lên GitHub Pages & Cấu hình Cloudflare DNS

### 1. Cấu hình GitHub Repository
1. Đẩy toàn bộ mã nguồn lên nhánh `main` của repository GitHub.
2. Vào **Settings → Pages → Build and deployment**.
3. Tại mục **Source**, chọn **GitHub Actions** (workflow `.github/workflows/deploy.yml` đã có sẵn `enablement: true` ở bước `configure-pages`).
4. Sau mỗi lần push vào nhánh `main`, GitHub Actions sẽ tự động chạy `GITHUB_PAGES=true npm run build`, đảm bảo có `out/CNAME` và `out/.nojekyll`, rồi xuất bản lên GitHub Pages.

### 2. Cấu hình Cloudflare DNS cho tên miền `toc-ha.nklamweb.com`
1. Mở bảng điều khiển **Cloudflare** → chọn tên miền **`nklamweb.com`** → mục **DNS → Records**.
2. Thêm bản ghi mới:
   - **Type:** `CNAME`
   - **Name:** `toc-ha`
   - **Target:** `ngockiem.github.io`
   - **Proxy status:** **DNS only** *(tắt đám mây cam / tắt Proxy để GitHub Pages có thể xác thực tên miền và cấp chứng chỉ SSL tự động)*
   - **TTL:** Auto
3. Quay lại GitHub Repository → **Settings → Pages → Custom domain**:
   - Đảm bảo giá trị là `toc-ha.nklamweb.com` (không kèm `https://`).
   - Chờ GitHub xác thực DNS thành công (`DNS check successful`).
   - Tick chọn **Enforce HTTPS** để kích hoạt bảo mật HTTPS.
4. *(Tùy chọn)* Sau khi GitHub đã cấp xong SSL và tick **Enforce HTTPS** ổn định, bạn có thể giữ nguyên chế độ **DNS only** (khuyến nghị cho GitHub Pages).

---

## Thông tin bản quyền

Trang web mẫu thuộc bộ sưu tập demo của **[NK làm web](https://nklamweb.com)**. Mọi tên thương hiệu, địa chỉ, số điện thoại và bảng giá trên trang chỉ mang tính chất minh họa.
