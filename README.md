# 31 Ngày Với Thánh I-Nhã

Dự án này là một nền tảng báo cáo phân tích dài hạn về cấu trúc thần học, động lực tâm lý và tiến trình chuyển hóa nội tâm của chương trình **"31 Ngày Với Thánh I-Nhã"** trong bối cảnh đời sống bận rộn hiện đại.

## Bối Cảnh & Mục Tiêu

Chương trình "31 Ngày Với Thánh I-Nhã" (31 Days with St. Ignatius) được thiết kế đặc biệt cho tháng 7 hằng năm, hướng tới ngày lễ kính Thánh I-Nhã Loyola (31/07). 

Trang web này được xây dựng như một **khoảng lặng thiêng liêng**, mời gọi người đọc chiêm nghiệm về di sản thiêng liêng của Dòng Tên thông qua một giao diện học thuật, tối giản, và mang đậm bản sắc Công giáo, đặc biệt là nhận diện của Dòng Tên (Society of Jesus).

## Nhận Diện Thẩm Mỹ (Jesuit Identity)

Giao diện (UI) của dự án tuân thủ nghiêm ngặt bảng màu truyền thống của Dòng Tên để tạo cảm giác trang nghiêm và lắng đọng:

- **Đen (Jesuit Black - `#1A1A1A`)**: Màu nền chính, tượng trưng cho áo dòng (cassock), sự khiêm nhường, kỷ luật và tính tĩnh lặng trong Linh Thao.
- **Vàng (IHS Gold - `#C5992A`)**: Màu nhấn (text, biểu tượng thánh giá ✝), tượng trưng cho vinh quang Thiên Chúa (AMDG - *Ad Maiorem Dei Gloriam*) và ánh sáng soi đường.
- **Đỏ Thẫm (Crimson Red - `#8B1A1A`)**: Màu viền nổi bật (TOC active, trích dẫn blockquote), tượng trưng cho máu tử đạo, cuộc Khổ Nạn và lòng nhiệt thành tông đồ.

## Công Nghệ Sử Dụng (Tech Stack)

Dự án được phát triển dựa trên các công nghệ hiện đại, tối ưu hoá cho tốc độ tải trang và trải nghiệm mượt mà:

- **Framework**: [Next.js](https://nextjs.org/) (phiên bản 15) - Sử dụng App Router.
- **Thư viện UI**: [React](https://react.dev/) (phiên bản 19).
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) - Quản lý qua file `globals.css` với các biến CSS linh hoạt.
- **Type Checking**: [TypeScript](https://www.typescriptlang.org/).
- **Kiểu chữ (Fonts)**: Tích hợp font chữ Lora và Source Serif Pro từ Google Fonts giúp việc đọc tài liệu học thuật dễ dàng hơn.

## Cấu Trúc Dự Án

```text
31ngayinha/
├── app/
│   ├── _components/       # Các UI components tái sử dụng
│   │   ├── academic-table.tsx     # Bảng dữ liệu học thuật
│   │   ├── blockquote-card.tsx    # Card hiển thị trích dẫn (viền đỏ)
│   │   ├── citation-popover.tsx   # Hiển thị nhanh chú thích/nguồn
│   │   ├── content-renderer.tsx   # Render nội dung chính từ data
│   │   ├── footer.tsx             # Chân trang (AMDG logo)
│   │   ├── hero-section.tsx       # Phần giới thiệu đầu trang (nền đen)
│   │   ├── mobile-toc-button.tsx  # Nút mở rộng mục lục trên mobile
│   │   ├── prayer-form.tsx        # Form gửi ý nguyện cầu nguyện
│   │   ├── reading-progress.tsx   # Thanh tiến trình đọc (trên cùng)
│   │   ├── reference-list.tsx     # Danh sách nguồn trích dẫn
│   │   ├── section-heading.tsx    # Headings với thánh giá vàng
│   │   └── table-of-contents.tsx  # Mục lục (trái/mobile) bám dính (sticky)
│   ├── _lib/              # Dữ liệu nội dung và logic
│   │   ├── content.ts             # Lưu trữ toàn bộ bài viết, trích dẫn
│   │   ├── sections.ts            # Quản lý cấu trúc mục lục
│   │   └── types.ts               # Định nghĩa TypeScript interfaces
│   ├── globals.css        # Tailwind directives & bảng màu Dòng Tên
│   ├── layout.tsx         # Root layout config fonts và metadata
│   └── page.tsx           # Trang chủ ghép nối components
├── public/                # Chứa hình ảnh tĩnh, assets
├── package.json           # Quản lý scripts và dependencies
└── tailwind.config.ts     # Cấu hình TailwindCSS
```

## Hướng Dẫn Cài Đặt và Khởi Chạy

### Yêu cầu hệ thống
- Tối thiểu Node.js v18.x trở lên
- Trình quản lý package `npm`.

### Cài đặt
1. Clone dự án về máy tính.
2. Mở terminal, trỏ tới thư mục dự án và chạy lệnh cài đặt dependencies:
   ```bash
   npm install
   ```

### Khởi chạy môi trường phát triển (Development)
Để chạy dự án trên máy cá nhân để chỉnh sửa:
```bash
npm run dev
```
Truy cập `http://localhost:3000` trên trình duyệt để xem kết quả. Mọi thay đổi trong code sẽ tự động được cập nhật (hot-reload).

### Biên dịch và Build (Production)
Khi muốn đóng gói website ra bản production:
```bash
npm run build
```
Sau đó có thể khởi chạy server mô phỏng production bằng:
```bash
npm run start
```

## Lưu Ý Về Việc Triển Khai (Deployment)

Dự án được cấu hình xuất thành dạng web tĩnh (Static Export), đặc biệt tối ưu cho việc deploy lên [GitHub Pages](https://pages.github.com/). 
Khi deploy lên một custom domain hoặc thư mục gốc, lưu ý kiểm tra cấu hình `basePath` trong file `next.config.ts` để đảm bảo hệ thống CSS và hình ảnh được tải đúng cách.

### Cấu hình Form Ý Nguyện (Web3Forms)
Dự án sử dụng [Web3Forms](https://web3forms.com/) để nhận thông tin Ý Nguyện gửi trực tiếp vào email cá nhân (vì GitHub Pages không có Node.js server).
Để form hoạt động, bạn cần cấu hình biến môi trường:
- Local: Tạo file `.env.local` và thêm dòng `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key`
- GitHub Pages: Thêm `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` vào **Repository Secrets** trong luồng (workflow) GitHub Actions của bạn để nó đính kèm khi build ảnh tĩnh (Static Export).

