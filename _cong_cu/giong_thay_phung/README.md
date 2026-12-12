# Giọng thầy Phùng (Gemini Voice Replication) – thư mục RIÊNG TƯ, không đưa lên web

- `mau.tar.enc`: giọng mẫu + câu đồng ý, đã MÃ HOÁ (mở bằng secret VOICE_PASS).
- `giong.py`: tạo giọng + đọc thử; chạy bởi `.github/workflows/giong-thay-phung.yml`.
- `ket_qua.tar.enc`: kết quả đã MÃ HOÁ (mã voice_…, âm thanh thử, số token).
- Sửa `yeu_cau.txt` rồi đẩy lên là chạy lại.

Secrets cần có (Settings → Secrets and variables → Actions): GEMINI_API_KEY, VOICE_PASS, (sau khi có) GEMINI_VOICE_ID.
Thư mục `_cong_cu` không được đưa lên Cloudflare (xem trien-khai.yml).
