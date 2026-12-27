# SESSION MEMORY & QUY TRÌNH DỰ ÁN `stemanh` (STEM ENGLISH)

> Tệp này lưu trữ vị trí lưu trữ, quy trình thao tác chuẩn và nhật ký các phiên làm việc để trợ lý AI có thể tra cứu nhanh ngữ cảnh dự án ở các phiên sau mà không cần khai báo lại.

---

## 1. Vị trí lưu trữ & Liên kết chính

- **Thư mục dự án (Workspace):** `d:\1. ZIP ANTIGRAVITY\stemanh`
- **GitHub Repository:** https://github.com/letranbaotran/stemanh (nhánh chính: `main`)
- **GitHub Pages (Live Static):** https://letranbaotran.github.io/stemanh/
- **Local Frontend (Vite):** http://localhost:5173/ (tự chuyển sang `5174` nếu cổng `5173` đang bận)
- **Local Backend (Express):** http://localhost:3001 (kiểm tra sức khỏe: http://localhost:3001/api/health)

### Cấu trúc tệp & thư mục quan trọng
- `package.json`: Khai báo scripts (`dev`, `server`, `client`, `build`, `start`, `test`).
- `vite.config.js`: Cấu hình Vite (`base: './'`, `port: 5173`, proxy `/api` -> `http://localhost:3001`, output `dist/`).
- `src/`: Mã nguồn frontend React + Three.js + Lucide.
- `server/index.js`: Backend Express phục vụ API `/api/*` và static `dist/` khi chạy production.
- `server/tests/intelligence.test.js`: Unit test cho Smart Learning Intelligence (`npm test`).
- `server/data/db.json`: Dữ liệu cục bộ runtime (được `.gitignore` bỏ qua).
- `.env` / `.env.example`: Biến môi trường (ví dụ `GEMINI_API_KEY` cho tính năng AI; `.env` được `.gitignore` bỏ qua).
- `.github/workflows/deploy.yml`: Workflow GitHub Actions duy nhất để build và deploy lên GitHub Pages.
- `dist/`: Thư mục build production (được `.gitignore` bỏ qua ở local, được GitHub Actions build trực tiếp khi deploy).

---

## 2. Quy trình thao tác chuẩn

### A. Chạy môi trường Local để kiểm tra trên trình duyệt
1. Nếu chưa có `node_modules`, chạy `npm install`.
2. Khởi chạy đồng thời backend + frontend:
   ```powershell
   npm run dev
   ```
   *(Lưu ý trên Windows: cần chạy ngoài sandbox để trình duyệt của người dùng truy cập được `localhost`.)*
3. Kiểm tra endpoint:
   - Frontend: `http://localhost:5173/` (hoặc `http://localhost:5174/` nếu `5173` đã được dùng).
   - Backend API: `http://localhost:3001/api/health`.

### B. Kiểm tra Test & Build trước khi đẩy code
```powershell
npm test
npm run build
```

### C. Thao tác Git & Deploy GitHub Pages
- Do thư mục `d:\1. ZIP ANTIGRAVITY\stemanh` có owner `BUILTIN/Administrators`, nếu `git` báo lỗi `dubious ownership`, dùng:
  ```powershell
  git -c safe.directory='D:/1. ZIP ANTIGRAVITY/stemanh' <lệnh git>
  ```
- **Quy tắc GitHub Pages:** Chỉ sử dụng `.github/workflows/deploy.yml` (không thêm workflow Jekyll như `jekyll-gh-pages.yml` vì sẽ xung đột `concurrency: group: pages`).
- Khi push lên nhánh `main`, GitHub Actions tự động chạy `npm ci` -> `npm test` -> `npm run build` -> upload `./dist` -> deploy lên https://letranbaotran.github.io/stemanh/.
- *Lưu ý:* Bản GitHub Pages là bản static frontend; các tính năng cần `/api` (Express backend / `GEMINI_API_KEY`) hoạt động ở bản local.

---

## 3. Nhật ký các phiên làm việc

### Phiên 2026-12-26 (19:28 – 19:33 +07:00)
- **Yêu cầu 1:** Tạo link local để kiểm tra ứng dụng.
  - Đã cài đặt dependencies (`npm install`, thêm 112 packages).
  - Đã khởi chạy `npm run dev` ngoài sandbox:
    - Backend API chạy tại `http://localhost:3001/api/health` (HTTP `200`).
    - Frontend Vite chạy tại `http://localhost:5174/` do cổng `5173` đang được sử dụng (HTTP `200`).
- **Yêu cầu 2:** Tạo / sửa GitHub Pages cho repository `letranbaotran/stemanh`.
  - Chẩn đoán nguyên nhân lỗi `github-pages` trước đó: tồn tại 2 workflow xung đột là `.github/workflows/jekyll-gh-pages.yml` và `.github/workflows/deploy.yml` cùng dùng `concurrency: group: pages`.
  - Đã chạy kiểm tra `npm test` (`All Smart Learning Intelligence unit tests PASSED!`) và `npm run build` (`dist/` build thành công).
  - Đã xóa `.github/workflows/jekyll-gh-pages.yml`, commit `d8561b7` (`chore: remove conflicting jekyll-gh-pages workflow`) và push lên `origin/main` (`69b8f15..d8561b7`).
  - Xác nhận GitHub Actions run `51948045238` (`Deploy STEM ENGLISH to GitHub Pages`) hoàn tất `success` và https://letranbaotran.github.io/stemanh/ trả về HTTP `200`.
- **Yêu cầu 3:** Tạo tệp `.md` lưu toàn bộ nhật ký phiên làm việc, quy trình thao tác và vị trí lưu trữ (`SESSION_MEMORY.md`).

