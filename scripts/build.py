"""Build public/images + src/data/products.json from scripts/catalog.py and research/raw (Instagram captures).
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Removes images that are no longer referenced. Raw captures can be deleted afterwards (see CLAUDE.md)."""
import json, os, sys, glob
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from catalog import P  # noqa: E402

RAW = os.path.join(ROOT, "research/raw")
PUB = os.path.join(ROOT, "public/images")

# editorial frames (home page hero / campaign blocks) — chosen from the posts
ED = ["DRIhovxCHlF_0", "DPCfeesiGqb_1", "DQerOzyCPK__1", "DQMqZp0CGBc_1", "DRcCyeYCKfa_1", "DQpfZD0CIxW_0",
      "DVoKyCwjJrX_3", "DRNvlPziCuq_0", "DSOEBImiCHF_0", "DO1bd42iKig_1", "DP_zeYJiDnK_1", "DQ5BET3CHL8_0",
      "DPCiDNYCLzZ_1", "DQcCKv1CHe9_0", "DV6GmHdCKQE_1", "DVB2hkVCKh4_0", "DPByB-ziPAV_2", "DRe6LleCJey_0"]
# reel covers for the «DIAMODA GIRL» live-try-on strip (mirror selfies / try-ons)
UGC = ["DgPmjnmIhyG", "DgPevj9IPqk", "DgGKKS3IbrI", "DgHymYwosn1", "DgCcmDaoYXi", "Dfm_fGLICqC", "DfnIyUeIQLD",
       "Dfh1aaUI0SD", "DfhIISIolH-", "DfIjDgloaz0", "DeumKHpIHwQ", "DeulVdjIvne", "Deujm5tI-Y9", "DernjnOI1jA",
       "Dej4kGqIQFX", "DgAkoAAIZZz"]


def fit(src, w, h):
    im = Image.open(src).convert("RGB")
    r = w / h
    if im.width / im.height > r:
        nw = int(im.height * r); x = (im.width - nw) // 2; im = im.crop((x, 0, x + nw, im.height))
    else:
        nh = int(im.width / r); y = (im.height - nh) // 2; im = im.crop((0, y, im.width, y + nh))
    return im.resize((w, h), Image.LANCZOS)


def save(im, path, q=80):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=q, method=6)


def expand(spec):
    code, _, idx = spec.partition(":")
    if idx:
        return [f"{code}_{i}" for i in idx.split(",")]
    key = lambda f: int(f.rsplit("_", 1)[1].split(".")[0].rstrip("v") or 0)
    files = sorted(glob.glob(os.path.join(RAW, f"{code}_*.jpg")), key=key)
    if files:
        return [os.path.basename(f)[:-4] for f in files if not f.endswith("v.jpg")]
    # raw captures deleted (disk space) — fall back to the already built WebPs
    return [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(PUB, "p", f"{code}_*.webp")), key=key)]


want = {"p": set(), "ed": set(), "ugc": set()}
products = []
for p in P:
    colours = []
    for col in p["colours"]:
        ids = []
        for s in col["photos"]:
            for pid in expand(s):
                if pid not in ids:
                    ids.append(pid)
        missing = [i for i in ids if not os.path.exists(os.path.join(RAW, i + ".jpg")) and not os.path.exists(os.path.join(PUB, "p", i + ".webp"))]
        if missing:
            raise SystemExit(f"{p['slug']}: missing {missing}")
        want["p"].update(ids)
        colours.append({**col, "photos": ids})
    products.append({**p, "colours": colours})

done = 0
for pid in want["p"]:
    out = os.path.join(PUB, "p", pid + ".webp")
    if not os.path.exists(out):
        save(fit(os.path.join(RAW, pid + ".jpg"), 960, 1280), out); done += 1
for pid in ED:
    want["ed"].add(pid)
    out = os.path.join(PUB, "ed", pid + ".webp")
    if not os.path.exists(out):
        save(fit(os.path.join(RAW, pid + ".jpg"), 1440, 1920), out, 82); done += 1
for code in UGC:
    want["ugc"].add(code)
    out = os.path.join(PUB, "ugc", code + ".webp")
    if not os.path.exists(out):
        save(fit(os.path.join(RAW, code + "_c.jpg"), 540, 960), out, 78); done += 1

# remove unreferenced
removed = 0
for kind, ids in want.items():
    for f in glob.glob(os.path.join(PUB, kind, "*.webp")):
        if os.path.basename(f)[:-5] not in ids:
            os.remove(f); removed += 1

# brand: fur monogram cut out of the black velvet (alpha from brightness), favicon, OG
logo = Image.open(os.path.join(ROOT, "research/logo-original.jpg")).convert("RGB")
a = np.asarray(logo).astype(float)
pinkness = np.clip((a[:, :, 0] - 70) / 110, 0, 1) * np.clip((a[:, :, 0] - a[:, :, 2] * 0.55) / 60, 0, 1)
alpha = Image.fromarray((pinkness * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.6))
cut = logo.copy(); cut.putalpha(alpha)
bbox = alpha.point(lambda v: 255 if v > 40 else 0).getbbox()
cut = cut.crop(bbox)
os.makedirs(os.path.join(ROOT, "public/brand"), exist_ok=True)
for w in (240, 600):
    t = cut.copy(); t.thumbnail((w, w), Image.LANCZOS); t.save(os.path.join(ROOT, f"public/brand/dm-{w}.png"), optimize=True)
sq = logo.resize((512, 512), Image.LANCZOS)
sq.save(os.path.join(ROOT, "src/app/icon.png")); logo.resize((180, 180), Image.LANCZOS).save(os.path.join(ROOT, "src/app/apple-icon.png"))
save(logo.resize((900, 900), Image.LANCZOS), os.path.join(ROOT, "public/brand/velvet.webp"), 84)
og = Image.new("RGB", (1200, 630), (10, 8, 9))
lg = logo.resize((630, 630), Image.LANCZOS); og.paste(lg, (285, 0)); og.save(os.path.join(ROOT, "src/app/opengraph-image.jpg"), quality=86)

os.makedirs(os.path.join(ROOT, "src/data"), exist_ok=True)
json.dump(products, open(os.path.join(ROOT, "src/data/products.json"), "w"), ensure_ascii=False, indent=1)
print(f"{len(products)} products, {len(want['p'])} photos, {done} written, {removed} removed")
