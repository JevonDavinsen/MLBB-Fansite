"""Cek foto Web MLBB.

Jalankan setiap habis menambah foto:  python cek-foto.py
Script ini:
  0. menyortir foto di folder img/_masuk/ (nama bebas) ke folder yang benar,
  1. merapikan nama file (huruf kecil, spasi -> "-", dll) supaya terbaca website,
  2. menulis data/photos.js = daftar foto yang sudah ada (dipakai halaman #foto),
  3. menampilkan ringkasan foto yang masih kurang.
"""
import json, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ROOT, "img")
EXT = (".png", ".jpg", ".jpeg", ".webp")


def slug(n):  # sama persis dengan slug() di app.js
    n = re.sub(r"['.]", "", n.lower())
    n = re.sub(r"[^a-z0-9]+", "-", n)
    return n.strip("-")


def scan(folder):
    """Kembalikan {slug: nama_file} untuk semua foto di folder (nama file dirapikan)."""
    out = {}
    if not os.path.isdir(folder):
        return out
    for f in sorted(os.listdir(folder)):
        base, ext = os.path.splitext(f)
        if ext.lower() not in EXT:
            continue
        s = slug(base.replace("&", " and "))
        good = s + (".jpg" if ext.lower() == ".jpeg" else ext.lower())
        if good != f and not os.path.exists(os.path.join(folder, good)):
            os.rename(os.path.join(folder, f), os.path.join(folder, good))
            print(f"  rename: {f} -> {good}")
            f = good
        out[s] = f
    return out


# ---------- 0. Sortir folder img/_masuk ----------
# Taruh foto skin/item dengan nama apa saja di img/_masuk/ (boleh juga di
# subfolder bernama hero, mis. img/_masuk/saber/). Script mencocokkan nama
# file dengan daftar skin & item, lalu memindahkan + mengganti nama otomatis.
NOISE = re.compile(r"-(splash|art|artwork|skin|skins|full|hd|wallpaper|portrait|icon|png|jpg|mlbb|mobile-legends|\d+(px)?|latest|copy)(?=-|$)")


def load_js(name, var):
    txt = open(os.path.join(ROOT, "data", name), encoding="utf-8").read()
    i = txt.index("window." + var + " =")
    j = txt.index("=", i) + 1
    end = txt.index("\n};", j) + 2
    return json.loads(txt[j:end])


def clean(n):
    n = slug(n.replace("&", " and ").replace("_", " ").replace("%27", "'"))
    prev = None
    while prev != n:
        prev, n = n, NOISE.sub("", "-" + n).strip("-")
    return n


def sort_inbox():
    inbox = os.path.join(IMG, "_masuk")
    os.makedirs(inbox, exist_ok=True)
    try:
        skins = load_js("skins.js", "SKINS")
    except Exception as e:
        print("  (gagal baca data skin:", e, ")"); return
    itxt = open(os.path.join(ROOT, "data", "items.js"), encoding="utf-8").read()
    items = {slug(m) for m in re.findall(r'\[\s*"([^"]+)",\s*"(?:final|komponen)"', itxt)}
    hero_slugs = {slug(h): h for h in skins}
    moved, left = 0, []
    for dirpath, _, files in os.walk(inbox):
        sub = os.path.relpath(dirpath, inbox)
        sub_hero = slug(sub.split(os.sep)[0]) if sub != "." else ""
        for f in files:
            base, ext = os.path.splitext(f)
            if ext.lower() not in EXT:
                continue
            ext = ".jpg" if ext.lower() == ".jpeg" else ext.lower()
            n = clean(base)
            dest = None
            if n in items:
                dest = os.path.join(IMG, "items", n + ext)
            else:
                # hero: dari nama subfolder, atau nama hero di awal/dalam nama file
                cands = [sub_hero] if sub_hero in hero_slugs else \
                        sorted([h for h in hero_slugs if ("-" + n + "-").find("-" + h + "-") >= 0], key=len, reverse=True)
                for h in cands:
                    rest = ("-" + n + "-").replace("-" + h + "-", "-", 1).strip("-") if not sub_hero else n
                    best = None
                    for sk in skins[hero_slugs[h]][1:]:  # [0] = default (pakai foto hero)
                        ss = slug(sk)
                        if rest == ss or ("-" + rest + "-").find("-" + ss + "-") >= 0 or ("-" + ss + "-").find("-" + rest + "-") >= 0 and len(rest) >= 4:
                            if not best or len(ss) > len(best):
                                best = ss
                    if best:
                        dest = os.path.join(IMG, "skins", h, best + ext); break
            if dest:
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                if os.path.exists(dest):
                    os.remove(os.path.join(dirpath, f))   # sudah ada, buang duplikat
                else:
                    os.replace(os.path.join(dirpath, f), dest)
                    moved += 1
            else:
                left.append(os.path.join(sub, f) if sub != "." else f)
    # hapus subfolder kosong
    for dirpath, dirs, files in os.walk(inbox, topdown=False):
        if dirpath != inbox and not os.listdir(dirpath):
            os.rmdir(dirpath)
    if moved or left:
        print(f"Folder _masuk: {moved} foto dipindahkan.")
    if left:
        print(f"  {len(left)} foto tidak dikenali (tetap di img/_masuk, ganti namanya jadi 'Hero Nama Skin'):")
        for x in left[:30]:
            print("   -", x)


sort_inbox()

heroes = scan(os.path.join(IMG, "heroes"))
items = scan(os.path.join(IMG, "items"))
skins = {}
skin_root = os.path.join(IMG, "skins")
if os.path.isdir(skin_root):
    for d in sorted(os.listdir(skin_root)):
        p = os.path.join(skin_root, d)
        if os.path.isdir(p):
            found = scan(p)
            if found:
                skins[slug(d)] = found

data = {"heroes": heroes, "items": items, "skins": skins}
with open(os.path.join(ROOT, "data", "photos.js"), "w", encoding="utf-8") as fh:
    fh.write("/* Dibuat otomatis oleh cek-foto.py — jangan diedit manual. */\n")
    fh.write("window.PHOTOS = " + json.dumps(data, indent=1, ensure_ascii=False) + ";\n")

print(f"Foto hero : {len(heroes)}")
print(f"Foto item : {len(items)}")
print(f"Foto skin : {sum(len(v) for v in skins.values())} (dari {len(skins)} hero)")
print("data/photos.js diperbarui. Daftar lengkap yang kurang: buka halaman #foto di website.")
