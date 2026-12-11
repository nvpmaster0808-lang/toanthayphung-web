#!/usr/bin/env python3
"""
MÁY GIẢI API → APP GIÁO VIÊN + GAME VẠN GIỚI TOÁN TIÊN (bản 334, 11/12/2026)
-------------------------------------------------------------------------
Chạy trong GitHub Actions (workflow "May giai len app"). Đầu vào: thư mục các gói MG_GOI_*.json mà máy giải
(Apps Script "MayGiaiTaiLieu.gs") để trong Drive "MAY GIAI API – GOI LEN APP", và thư mục hình TikZ đã vẽ (PNG).
Việc làm:
  1. Thêm câu (gốc + bản nhân) vào kho App Giáo viên: giải mã app/d/*.bin → bank<L>/hinh<L>/dang → thêm → mã hoá lại
     (_cong_cu/ma_hoa_kho_app.py), cập nhật app/dem.json, tăng app.js?v=.
  2. Thêm mẫu vào game: khối IIFE cuối assets/vgtt/<lớp>.js (định dạng giống khối B332), hình đề → assets/vgtt/img/mg/.
  3. Hình lời giải TikZ đã vẽ → assets/hinh-kho-api/<mã>_lg.png (máy giải tự kéo về Drive "Hình kho chung").
  4. Ghi tên gói đã xử lý vào _cong_cu/mg_da_len.json (không xử lý lại).
Dùng: python3 _cong_cu/mg_len_app.py <thư mục web> <thư mục gói> [<thư mục hình png>]
"""
import base64, gzip, json, os, re, sys, glob, datetime
AN = lambda k: re.sub(r"[^\w-]", "", str(k or ""))

MASK = b"ToanThayPhung-0365201693-BGO-KNTT"
xor = lambda b: bytes(x ^ MASK[i % len(MASK)] for i, x in enumerate(b))
LV = {"NB": 1, "TH": 3, "VD": 6, "VDC": 9}
BAN = re.compile(r"[<](\s*/?\s*)(script|iframe|object|embed|style|link|meta)\b", re.I)


def sach(s):
    s = "" if s is None else str(s)
    s = BAN.sub("", s)
    return re.sub(r"\bon\w+\s*=", "", s).replace("javascript:", "")


class Kho:
    def __init__(self, root):
        from cryptography.hazmat.primitives.ciphers.aead import AESGCM
        self.root, self.app = root, os.path.join(root, "app")
        js = open(os.path.join(self.app, "app.js"), encoding="utf-8").read()
        self.key = xor(base64.b64decode(re.search(r'KHO_K\s*=\s*"([^"]+)"', js).group(1)))
        self.mp = json.loads(re.search(r"KHO_M\s*=\s*(\{.*?\});", js, re.S).group(1))
        self.aes = AESGCM(self.key)
        self.cache, self.doi = {}, set()

    def doc(self, ten):
        if ten in self.cache:
            return self.cache[ten]
        p = os.path.join(self.app, ten + ".json")
        if os.path.exists(p):
            d = json.load(open(p, encoding="utf-8"))
        elif ten in self.mp:
            b = open(os.path.join(self.app, self.mp[ten]), "rb").read()
            d = json.loads(gzip.decompress(self.aes.decrypt(b[:12], b[12:], None)).decode("utf-8"))
        else:
            d = None
        self.cache[ten] = d
        return d

    def phan_cuoi(self, goc, mac_dinh):
        """bank12 có thể là {"__parts": n} → phần cuối bank12_n; trả (tên file, dữ liệu)"""
        d = self.doc(goc)
        if d is None:
            self.cache[goc] = mac_dinh
            return goc, mac_dinh
        if isinstance(d, dict) and "__parts" in d:
            ten = f"{goc}_{d['__parts']}"
            return ten, self.doc(ten)
        return goc, d

    def ghi(self, ten):
        self.doi.add(ten)

    def luu(self):
        for ten in self.doi:
            json.dump(self.cache[ten], open(os.path.join(self.app, ten + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


def id_lon_nhat(kho):
    mx = 0
    for ten in kho.mp:
        if re.fullmatch(r"bank\d+(_\d+)?", ten):
            d = kho.doc(ten)
            for q in (d if isinstance(d, list) else []):
                try:
                    mx = max(mx, int(q.get("id", 0)))
                except Exception:
                    pass
    return mx


def ma_goc_bank(kho, lop):
    """mọi câu đã có của lớp (để chống trùng mã) + id lớn nhất của lớp"""
    co, mx = set(), 0
    d = kho.doc(f"bank{lop}")
    ten = [f"bank{lop}"] if not (isinstance(d, dict) and "__parts" in d) else [f"bank{lop}_{i}" for i in range(1, d["__parts"] + 1)]
    for t in ten:
        for q in kho.doc(t) or []:
            co.add(q.get("ma"))
            try:
                mx = max(mx, int(q.get("id", 0)))
            except Exception:
                pass
    return co, mx


def buoc(lg):
    out = []
    for dong in str(lg or "").split("\n"):
        dong = dong.strip()
        if not dong:
            continue
        m = re.match(r"Bước\s*\d+\s*:\s*(.*)", dong)
        if m:
            out.append(m.group(1))
        elif not dong.startswith("Kết luận") and out:
            out[-1] += "\n" + dong
    return out


def ket_luan(lg):
    m = re.search(r"Kết luận\s*:\s*(.*)", str(lg or ""), re.S)
    return m.group(1).strip() if m else ""


def bien_the(c, fig):
    q, L = sach(c["nd"]), c["loai"]
    st_full = buoc(c["lg"])
    ngan = [sach(x) for x in (c.get("bn") or [])]
    st = [{"s": (ngan[i] if i < len(ngan) and ngan[i] else s), "d": (s if i < len(ngan) and ngan[i] and ngan[i] != s else "")} for i, s in enumerate(st_full)]
    v = {"gy": sach(c.get("gy")), "pt": "", "q": q, "fig": fig}
    if L == "TN" and len(c["op"]) == 4:
        v.update({"t": "mc", "a": sach(c["op"][0]), "d": [sach(x) for x in c["op"][1:4]], "st": st, "kl": sach(ket_luan(c["lg"]))})
    elif L == "DS" and len(c["op"]) == 4:
        lg = str(c["lg"] or "")
        pt = re.search(r"Phân tích chung\s*:\s*(.*?)(?=\n[a-d]\)|$)", lg, re.S)
        P = {}
        for k in "abcd":
            m = re.search(r"(?:^|\n)" + k + r"\)\s*(.*?)(?=\n[a-d]\)|\nKết luận|$)", lg, re.S)
            P[k] = [{"s": sach(m.group(1).strip()) if m else "", "d": ""}]
        da = str(c["da"]).upper().replace("Đ", "D")
        v.update({"t": "ds", "pt": sach(pt.group(1).strip()) if pt else "", "y": [sach(x) for x in c["op"]], "a": ["Đ" if x == "D" else "S" for x in da[:4]], "P": P})
    elif L == "TLN":
        v.update({"t": "num", "a": sach(c["da"]), "st": st, "kl": sach(ket_luan(c["lg"]))})
    else:
        return None
    return v


KHOI_GAME = """
/* {nhan} – máy giải API (tài liệu giáo viên gửi): {n} mẫu, mỗi mẫu bốc 1 trong các bản đã kiểm độc lập; NB → cảnh giới 2, TH → 4, VD → 7, VDC → 10 */
(function(){{"use strict";
  const lg2=(st,kl,pt)=>(pt?'Phân tích: '+pt+'\\n':'')+st.map((s,i)=>'Bước '+(i+1)+': '+s.s+(s.d?' ⟦'+s.d+'⟧':'')).join('\\n')+'\\nKết luận: '+kl;
  function mk(x,r){{const v=x.V[Math.floor(r()*x.V.length)%x.V.length];const b={{gy:v.gy||'',fig:v.fig||'',tag:x.tag}};
    if(v.t==='mc')return Object.assign(b,{{t:'mc',q:v.q,a:v.a,d:v.d.slice(),lg:lg2(v.st,v.kl,v.pt)}});
    if(v.t==='ds'){{const i=Math.floor(r()*4)%4,k='abcd'[i],ok=v.a[i]==='Đ';
      return Object.assign(b,{{t:'tf',q:v.q+'\\nKhẳng định: '+v.y[i],a:ok,lg:lg2(v.P[k],'Khẳng định trên '+(ok?'ĐÚNG':'SAI')+'.',v.pt)}});}}
    return Object.assign(b,{{t:'num',q:v.q,a:v.a,lg:lg2(v.st,v.kl,v.pt)}});}}
  const DS={ds};
  const G=window.GAME_DE=window.GAME_DE||{{}};const CHO=window.VGTT_CHO=window.VGTT_CHO||{{}};const K="{lop}";
  DS.forEach(x=>{{const g=r=>mk(x,r);g.tag=x.tag;const c=x.c;
    if(G[K]&&G[K][c])G[K][c].lv[x.lv].push(g);else(CHO[K+"|"+c]=CHO[K+"|"+c]||[]).push({{lv:x.lv,g}});}});
}})();
"""


def main(root, thu_muc_goi, thu_muc_hinh=None):
    da_len_p = os.path.join(root, "_cong_cu", "mg_da_len.json")
    da_len = json.load(open(da_len_p)) if os.path.exists(da_len_p) else []
    goi = []
    for p in sorted(glob.glob(os.path.join(thu_muc_goi, "*.json"))):
        ten = os.path.basename(p)
        if ten in da_len:
            continue
        try:
            goi.append((ten, json.load(open(p, encoding="utf-8"))))
        except Exception as e:
            print("Bỏ gói hỏng", ten, e)
    hinh_tikz = {}
    if thu_muc_hinh and os.path.isdir(thu_muc_hinh):
        for p in glob.glob(os.path.join(thu_muc_hinh, "*.png")):
            hinh_tikz[AN(os.path.basename(p)[:-4])] = p
    os.makedirs(os.path.join(root, "assets", "hinh-kho-api"), exist_ok=True)
    for k, p in hinh_tikz.items():
        open(os.path.join(root, "assets", "hinh-kho-api", k + ".png"), "wb").write(open(p, "rb").read())
    if not goi:
        print("Không có gói mới." + (f" Đã chép {len(hinh_tikz)} hình." if hinh_tikz else ""))
        return 0
    kho = Kho(root)
    dang = kho.doc("dang") or {}
    dem = json.load(open(os.path.join(root, "app", "dem.json"))) if os.path.exists(os.path.join(root, "app", "dem.json")) else {"tong": 0, "goc": 0, "nhan": 0, "dang": 0, "lop": {}}
    game = {}
    ID = [id_lon_nhat(kho)]
    them = {"goc": 0, "nhan": 0, "dang": 0}
    os.makedirs(os.path.join(root, "assets", "vgtt", "img", "mg"), exist_ok=True)
    for ten, G in goi:
        lop = re.sub(r"\D", "", str(G["lop"]))
        co, _ = ma_goc_bank(kho, lop)
        tb, bank = kho.phan_cuoi(f"bank{lop}", [])
        th, hinh = kho.phan_cuoi(f"hinh{lop}", {})
        for dm in G.get("dang_moi", []):
            ds = dang.setdefault(dm["lop"], {}).setdefault(str(dm["b"]), [])
            if not any(x.get("id") == dm["id"] for x in ds):
                ds.append({"id": dm["id"], "t": sach(dm["t"]), "k": dm.get("k", [])})
                them["dang"] += 1
        for k, b64 in (G.get("hinh") or {}).items():
            k = AN(k)
            hinh[k] = b64
            open(os.path.join(root, "assets", "vgtt", "img", "mg", k + ".png"), "wb").write(base64.b64decode(b64))
        nhom = {}
        for c in G["cau"]:
            if c["ma"] in co:
                continue
            ID[0] += 1
            mx = ID[0]
            c["ma"], c["goc"] = AN(c["ma"]), AN(c["goc"])
            if c.get("img"):
                c["img"] = AN(c["img"])
            da = c["da"]
            if c["loai"] == "DS":
                da = str(da).upper().replace("D", "Đ")
            it = {"id": str(mx), "c": int(c["c"] or 0), "b": int(c["b"] or 0),   # bản 347: số, không phải chữ (app so sánh ===)
                  "loai": c["loai"], "md": c["md"], "nd": sach(c["nd"]), "da": da, "lg": sach(c["lg"]),
                  "dang": sach(c.get("dang")), "src": sach(c.get("src")), "kd": c.get("kd", ""), "ma": c["ma"], "goc": c["goc"], "ban": int(c["ban"] or 0), "kt": sach(c.get("kt")), "gy": sach(c.get("gy"))}
            if c["loai"] in ("TN", "DS"):
                it["op"] = [sach(x) for x in c["op"]]
            if c.get("img"):
                it["img"] = c["img"]
            # bản 344: câu soạn bổ sung theo ma trận + đặc tả của giáo viên (skill bo-sung-ma-tran-dac-ta)
            #   yc   = đúng các dòng "yêu cầu cần đạt" câu này đáp ứng → app ưu tiên bốc câu này cho dòng ma trận đó
            #   ghep = câu đúng – sai ghép nhiều bài: các bài phụ "chương/bài" (vd ["1/2"]) ngoài bài chính c/b
            if isinstance(c.get("yc"), list) and c["yc"]:
                it["yc"] = [sach(x)[:400] for x in c["yc"]][:8]
            if isinstance(c.get("ghep"), list) and c["ghep"]:
                it["ghep"] = [re.sub(r"[^0-9/]", "", str(x)) for x in c["ghep"]][:4]
            if c.get("mt"):
                it["mt"] = AN(c["mt"])
            bank.append(it)
            co.add(c["ma"])
            them["goc" if c["ban"] == 0 else "nhan"] += 1
            dem["lop"][lop] = dem["lop"].get(lop, 0) + 1
            if int(c["c"] or 0) > 0:
                fig = f'<img class="tc-fig" src="/assets/vgtt/img/mg/{c["img"]}.png" alt="Hình vẽ">' if c.get("img") else ""
                v = bien_the(c, fig)
                if v:
                    g = nhom.setdefault(c["goc"], {"id": c["goc"], "c": int(c["c"]) - 1, "lv": LV.get(c["md"], 3),
                                                   "tag": "|".join([lop, c.get("chuong", ""), c.get("bai", ""), (c.get("kd", "") + " " + c.get("dang", "")).strip(), c["md"],
                                                                    "cảnh giới " + str(LV.get(c["md"], 3) + 1), "tài liệu giáo viên gửi – máy giải API"]), "V": []})
                    g["V"].append(v)
        kho.cache[tb] = bank
        kho.ghi(tb)
        kho.cache[th] = hinh
        kho.ghi(th)
        game.setdefault(lop, []).extend(nhom.values())
        da_len.append(ten)
    kho.cache["dang"] = dang
    kho.ghi("dang")
    kho.luu()
    dem["tong"] = dem.get("tong", 0) + them["goc"] + them["nhan"]
    dem["goc"] = dem.get("goc", 0) + them["goc"]
    dem["nhan"] = dem.get("nhan", 0) + them["nhan"]
    dem["dang"] = dem.get("dang", 0) + them["dang"]
    dem["ngay"] = datetime.datetime.now(datetime.timezone.utc).strftime("%d/%m/%Y")
    json.dump(dem, open(os.path.join(root, "app", "dem.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    # game
    nhan = "MG " + datetime.datetime.now(datetime.timezone.utc).strftime("%d/%m/%Y %H:%M")
    for lop, ds in game.items():
        p = os.path.join(root, "assets", "vgtt", f"{lop}.js")
        if not ds or not os.path.exists(p):
            continue
        open(p, "a", encoding="utf-8").write(KHOI_GAME.format(nhan=nhan, n=len(ds), ds=json.dumps(ds, ensure_ascii=False), lop=lop))
    # mã hoá kho + tăng phiên bản
    os.system(f'python3 "{os.path.join(root, "_cong_cu", "ma_hoa_kho_app.py")}" "{root}"')
    t = int(datetime.datetime.now(datetime.timezone.utc).timestamp())
    ip = os.path.join(root, "app", "index.html")
    s = open(ip, encoding="utf-8").read()
    s = re.sub(r'app\.js\?v=[\w.]+', f"app.js?v=mg{t}", s, count=1)
    open(ip, "w", encoding="utf-8").write(s)
    if game:
        tp = os.path.join(root, "assets", "tro-choi.js")
        s = open(tp, encoding="utf-8").read()
        s = re.sub(r'const VER = "[^"]*"', f'const VER = "mg{t}"', s, count=1)
        open(tp, "w", encoding="utf-8").write(s)
        for h in ("index.html", "tro-choi.html", "giao-vien.html"):
            hp = os.path.join(root, h)
            if os.path.exists(hp):
                s = open(hp, encoding="utf-8").read()
                open(hp, "w", encoding="utf-8").write(re.sub(r'tro-choi\.js\?v=[\w.]+', f"tro-choi.js?v=mg{t}", s))
    json.dump(da_len[-500:], open(da_len_p, "w"), ensure_ascii=False, indent=0)
    hd = os.path.join(root, "HUONG-DAN.txt")
    if os.path.exists(hd):
        s = open(hd, encoding="utf-8").read()
        open(hd, "w", encoding="utf-8").write(f"MÁY GIẢI API {nhan}: +{them['goc']} câu gốc, +{them['nhan']} bản nhân, +{them['dang']} dạng mới vào App Giáo viên; "
                                              f"+{sum(len(x) for x in game.values())} mẫu game; {len(hinh_tikz)} hình TikZ.\n" + s)
    print(json.dumps({"goi": len(goi), **them, "game": {k: len(v) for k, v in game.items()}, "tikz": len(hinh_tikz)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None))
