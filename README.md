# toanthayphung-web

Mã nguồn web **toanthayphung.vn** – Lớp Toán Thầy Phùng (kho riêng tư).

- Code mới lên nhánh `main` → GitHub tự đưa web lên Cloudflare Pages (`toanthayphung`).
- Sửa `_seo/worker.js` → tự đưa lên Worker `toanthayphung-seo` (chỉ thay mã).
- File riêng tư (`*.gs`, `HUONG-DAN.txt`, `_seo/`, `_cong_cu/`, file mẫu) nằm trong kho nhưng KHÔNG đưa lên web.
- Mã khoá Cloudflare cất ở Settings → Secrets → `CLOUDFLARE_API_TOKEN`.
