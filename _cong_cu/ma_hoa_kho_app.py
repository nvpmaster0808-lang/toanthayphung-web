#!/usr/bin/env python3
"""
MÃ HOÁ KHO DỮ LIỆU APP GIÁO VIÊN – toanthayphung.vn (bản 154, 30/11/2026)
------------------------------------------------------------------------
Vì sao: trước bản 154, toàn bộ kho chung (bank*.json: ~21 000 câu kèm đáp án,
lời giải, phân dạng; hinh*.json, hg*.json: hình; dang.json, lt.json) nằm công khai
ở toanthayphung.vn/app/bank9.json… – ai (hoặc con AI nào) gõ đúng đường dẫn là tải
về được cả kho trong 1 phút.

Công cụ này:
  1. Nén (gzip) rồi mã hoá AES-256-GCM từng file dữ liệu trong thư mục app/.
  2. Lưu thành app/d/<mã băm nội dung>.bin (tên không đoán được, đổi nội dung là đổi tên).
  3. Xoá file .json gốc khỏi thư mục web (bản gốc vẫn nằm trong kho chung / Drive).
  4. Ghi bảng tên + khoá vào khối /*KHO-MA-HOA*/ … /*KHO-MA-HOA-HET*/ ở đầu app/app.js.
  5. Xoá file .bin cũ không còn dùng.

CHẠY LẠI MỖI KHI dựng lại bank*.json / hinh*.json / hg*.json / dang.json / lt.json:
    python3 _cong_cu/ma_hoa_kho_app.py <thư mục web đã giải nén>
(Giữ nguyên khoá cũ, chỉ mã hoá file .json đang có; file nào đã mã hoá mà không có
bản .json mới thì giữ nguyên.)  Nếu quên chạy: app vẫn chạy bình thường bằng file .json
(app ưu tiên file .json nếu có) – chỉ là kho lại bị lộ cho tới khi chạy công cụ.

Lưu ý thật thà: khoá nằm trong app.js, nên lập trình viên quyết tâm vẫn giải được.
Mục đích là chặn kiểu "tải 1 cú là có cả kho" (wget, công cụ cào, AI đọc link).
"""
import base64, gzip, hashlib, json, os, re, secrets, sys

PAT = re.compile(r"^(bank\d+(_\d+)?|hinh\d+(_\d+)?|hg\d+(_\d+)?|dang|lt|d10)\.json$")  # bản 180: thêm d10 (chương Câu điểm 10)
MASK = b"ToanThayPhung-0365201693-BGO-KNTT"  # chỉ để khoá không nằm trần trong app.js
BEGIN, END = "/*KHO-MA-HOA*/", "/*KHO-MA-HOA-HET*/"


def xor(b):
    return bytes(x ^ MASK[i % len(MASK)] for i, x in enumerate(b))


def main(root):
    try:
        from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    except ImportError:
        sys.exit("Cần: pip install cryptography")
    app = os.path.join(root, "app")
    js_path = os.path.join(app, "app.js")
    js = open(js_path, encoding="utf-8").read()

    key, mp = None, {}
    m = re.search(re.escape(BEGIN) + r"(.*?)" + re.escape(END), js, re.S)
    if m:
        km = re.search(r'KHO_K\s*=\s*"([^"]+)"', m.group(1))
        mm = re.search(r"KHO_M\s*=\s*(\{.*?\});", m.group(1), re.S)
        if km:
            key = xor(base64.b64decode(km.group(1)))
        if mm:
            mp = json.loads(mm.group(1))
    if not key:
        key = secrets.token_bytes(32)
    aes = AESGCM(key)

    os.makedirs(os.path.join(app, "d"), exist_ok=True)
    done = 0
    for fn in sorted(os.listdir(app)):
        if not PAT.match(fn):
            continue
        raw = open(os.path.join(app, fn), "rb").read()
        json.loads(raw.decode("utf-8"))  # kiểm tra JSON hợp lệ trước khi mã hoá
        name = hashlib.sha256(raw + key).hexdigest()[:20] + ".bin"
        iv = secrets.token_bytes(12)
        blob = iv + aes.encrypt(iv, gzip.compress(raw, 9, mtime=0), None)
        open(os.path.join(app, "d", name), "wb").write(blob)
        mp[fn[:-5]] = "d/" + name
        os.remove(os.path.join(app, fn))
        done += 1
        print(f"  {fn:20s} {len(raw)/1e6:7.2f} MB -> d/{name} {len(blob)/1e6:6.2f} MB")

    used = {v[2:] for v in mp.values()}
    for f in os.listdir(os.path.join(app, "d")):
        if f.endswith(".bin") and f not in used:
            os.remove(os.path.join(app, "d", f))

    block = (BEGIN + 'const KHO_K = "' + base64.b64encode(xor(key)).decode() + '", KHO_M = '
             + json.dumps(mp, separators=(",", ":"), sort_keys=True) + ";" + END)
    if m:
        js = js[:m.start()] + block + js[m.end():]
    else:
        js = block + "\n" + js
    open(js_path, "w", encoding="utf-8").write(js)
    print(f"Đã mã hoá {done} file; bảng có {len(mp)} file. Nhớ tăng ?v=… của app.js trong app/index.html.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
