"""Tạo giọng thầy Phùng (Gemini Voice Replication) + đọc thử Bài 1 bằng 3 kiểu giọng.

Chạy trên GitHub Actions. Cần secrets:
  GEMINI_API_KEY  – key AI Studio có thanh toán
  VOICE_PASS      – mật khẩu giải mã mau.tar.enc / mã hoá kết quả
  GEMINI_VOICE_ID – (tuỳ chọn) mã voice_… đã tạo; có thì không tạo lại
Kết quả (mã giọng, âm thanh, số token) được MÃ HOÁ vào ket_qua.tar.enc —
không in mã giọng hay key ra log.
"""
import base64, io, json, os, subprocess, sys, tarfile, time, urllib.error, urllib.request, wave

HERE = os.path.dirname(os.path.abspath(__file__))
KEY = os.environ["GEMINI_API_KEY"].strip()
PASS = os.environ["VOICE_PASS"].strip()
VID = os.environ.get("GEMINI_VOICE_ID", "").strip()
BASE = "https://generativelanguage.googleapis.com/v1beta"
OUT = os.path.join(HERE, "_kq")
os.makedirs(OUT, exist_ok=True)
info = {"thoi_gian": time.strftime("%Y-%m-%d %H:%M:%S"), "giong": {}, "loi": [], "su_dung": {}}


def ossl(args, inp):
    return subprocess.run(["openssl", "enc", "-aes-256-cbc", "-pbkdf2", "-iter", "200000", "-salt",
                           "-pass", "env:VOICE_PASS", *args], input=inp, capture_output=True,
                          check=True, env=dict(os.environ, VOICE_PASS=PASS)).stdout


def call(url, body, tries=4):
    data = json.dumps(body).encode()
    for k in range(tries):
        rq = urllib.request.Request(url, data=data, headers={
            "Content-Type": "application/json", "x-goog-api-key": KEY})
        try:
            return json.load(urllib.request.urlopen(rq, timeout=180))
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "replace")[:2000]
            if e.code in (429, 500, 502, 503, 504) and k < tries - 1:
                time.sleep(5 * (k + 1)); continue
            raise RuntimeError(f"HTTP {e.code}: {msg}")


def save_audio(part, path):
    blob = part.get("inlineData") or part.get("inline_data")
    mime = blob.get("mimeType") or blob.get("mime_type", "")
    raw = base64.b64decode(blob["data"])
    if "wav" in mime:
        open(path, "wb").write(raw); return mime
    rate = 24000
    for t in mime.split(";"):
        if t.strip().startswith("rate="):
            rate = int(t.split("=")[1])
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(raw)
    return mime


def synth(model, voice, text, path):
    body = {"contents": [{"role": "user", "parts": [{"text": text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"voice": voice}}}}
    r = call(f"{BASE}/models/{model}:generateContent", body)
    mime = save_audio(r["candidates"][0]["content"]["parts"][0], path)
    return mime, r.get("usageMetadata", {})


def create_voice(model, src_b64, con_b64):
    body = {"store": True, "voice": {"model": model, "type": "replicated",
            "display_name": "Thay Phung - " + model,
            "replicated": {"source_audio": {"mime_type": "audio/wav", "data": src_b64},
                           "consent_audio": {"mime_type": "audio/wav", "data": con_b64}}}}
    r = call(f"{BASE}/voices", body)
    vid = r.get("id") or r.get("name", "").split("/")[-1]
    if not vid:
        raise RuntimeError("Không thấy mã giọng trong phản hồi: " + ",".join(r.keys()))
    return vid, {k: v for k, v in r.items() if k not in ("replicated",)}


# 1) giải mã giọng mẫu + câu đồng ý
tar = tarfile.open(fileobj=io.BytesIO(ossl(["-d"], open(os.path.join(HERE, "mau.tar.enc"), "rb").read())))
src = base64.b64encode(tar.extractfile("giong_mau.wav").read()).decode()
con = base64.b64encode(tar.extractfile("cau_dong_y.wav").read()).decode()
texts = json.load(open(os.path.join(HERE, "van_ban_bai1.json"), encoding="utf-8"))

# 2) giọng Flash
FLASH, LITE = "gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"
try:
    if VID:
        info["giong"]["flash"] = {"id": VID, "nguon": "secret GEMINI_VOICE_ID"}
    else:
        vid, meta = create_voice(FLASH, src, con)
        info["giong"]["flash"] = {"id": vid, "phan_hoi": meta}
    print("Tao giong Flash: OK")
except Exception as e:
    info["loi"].append({"buoc": "tao_giong_flash", "loi": str(e)})
    print("Tao giong Flash: LOI ->", str(e)[:600])


def run_engine(name, model, voice):
    d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
    tot = {}
    for i, t in enumerate(texts):
        mime, u = synth(model, voice, t, os.path.join(d, f"a{i}.wav"))
        for k, v in u.items():
            if isinstance(v, (int, float)):
                tot[k] = tot.get(k, 0) + v
            elif isinstance(v, list):
                tot.setdefault(k, []).append(v)
        tot["mime"] = mime
    info["su_dung"][name] = tot
    print(f"Doc {name}: OK ({len(texts)} doan)")


if "flash" in info["giong"]:
    v = info["giong"]["flash"]["id"]
    try:
        run_engine("flash", FLASH, v)
    except Exception as e:
        info["loi"].append({"buoc": "doc_flash", "loi": str(e)}); print("Doc flash: LOI ->", str(e)[:600])
    # 3) Lite: thử dùng chung mã giọng, không được thì tạo giọng riêng cho Lite
    try:
        run_engine("lite", LITE, v)
        info["giong"]["lite"] = {"id": v, "dung_chung_voi_flash": True}
    except Exception as e1:
        info["loi"].append({"buoc": "doc_lite_chung_ma", "loi": str(e1)})
        try:
            vid2, meta2 = create_voice(LITE, src, con)
            info["giong"]["lite"] = {"id": vid2, "phan_hoi": meta2, "dung_chung_voi_flash": False}
            run_engine("lite", LITE, vid2)
        except Exception as e2:
            info["loi"].append({"buoc": "doc_lite_giong_rieng", "loi": str(e2)}); print("Doc lite: LOI ->", str(e2)[:600])

# 4) Chirp 3 HD (Cloud Text-to-Speech) bằng cùng key – chỉ chạy được nếu project đã bật API này
try:
    d = os.path.join(OUT, "chirp"); os.makedirs(d, exist_ok=True)
    chars = 0
    for i, t in enumerate(texts):
        body = {"input": {"text": t}, "voice": {"languageCode": "vi-VN", "name": "vi-VN-Chirp3-HD-Charon"},
                "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000}}
        r = call("https://texttospeech.googleapis.com/v1/text:synthesize", body, tries=2)
        open(os.path.join(d, f"a{i}.wav"), "wb").write(base64.b64decode(r["audioContent"]))
        chars += len(t)
    info["su_dung"]["chirp"] = {"ky_tu": chars}
    print("Doc chirp: OK")
except Exception as e:
    info["loi"].append({"buoc": "doc_chirp", "loi": str(e)}); print("Doc chirp: LOI ->", str(e)[:300])

# 5) đóng gói + mã hoá kết quả
json.dump(info, open(os.path.join(OUT, "thong_tin.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
buf = io.BytesIO()
with tarfile.open(fileobj=buf, mode="w") as t:
    t.add(OUT, arcname="ket_qua")
open(os.path.join(HERE, "ket_qua.tar.enc"), "wb").write(ossl([], buf.getvalue()))
print("Da ma hoa ket qua. So loi:", len(info["loi"]))
