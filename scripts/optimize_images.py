#!/usr/bin/env python3
"""
public/assets/ 配下の画像（jpg / jpeg / png）から、表示幅ごとの軽量 WebP を作る。

  python3 scripts/optimize_images.py          # 新しい・更新された画像だけ作る
  python3 scripts/optimize_images.py --all    # 全部作り直す

- 出力: public/assets/_opt/<元のパス>-<幅>.webp（例: _opt/casts/01_naitii-640.webp）
- 一覧: src/lib/image-manifest.json（どの画像にどの幅があるか）
- 表示側は src/lib/imageLoader.ts が一覧を見て、画面に合う幅の WebP を選ぶ。
  一覧に無い画像（まだこのスクリプトを実行していない画像）は元画像のまま表示される。
- 画像を追加・差し替えたら（キャスト写真のマージ後など）このスクリプトを実行してコミットする。
- 幅の候補は next.config.ts の deviceSizes / imageSizes と同じにしておくこと。
"""
import argparse
import json
import os
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow が必要です: .venv/bin/python scripts/optimize_images.py で実行するか pip install pillow")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
SRC_DIR = os.path.join(PUBLIC, "assets")
OPT_DIR = os.path.join(SRC_DIR, "_opt")
MANIFEST = os.path.join(ROOT, "src", "lib", "image-manifest.json")

# next.config.ts の imageSizes + deviceSizes と一致させる
WIDTHS = [96, 128, 256, 384, 640, 828, 1080, 1600]
QUALITY = 75
EXTS = (".jpg", ".jpeg", ".png")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--all", action="store_true", help="既存の WebP があっても作り直す")
    args = ap.parse_args()

    old = {}
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf-8") as f:
            old = json.load(f)

    manifest, made, skipped = {}, 0, 0
    for dirpath, dirnames, filenames in os.walk(SRC_DIR):
        dirnames[:] = [d for d in dirnames if not d.startswith("_opt") and not d.startswith(".")]
        for name in sorted(filenames):
            if not name.lower().endswith(EXTS):
                continue
            src = os.path.join(dirpath, name)
            rel = os.path.relpath(src, SRC_DIR)              # casts/01_naitii.jpg
            url = "/assets/" + rel.replace(os.sep, "/")      # /assets/casts/01_naitii.jpg
            base = os.path.splitext(rel)[0]
            mtime = int(os.path.getmtime(src))

            prev = old.get(url)
            if (not args.all and prev and prev.get("mtime") == mtime
                    and all(os.path.exists(os.path.join(OPT_DIR, f"{base}-{w}.webp")) for w in prev["widths"])):
                manifest[url] = prev
                skipped += 1
                continue

            with Image.open(src) as im:
                im.load()
                has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
                im = im.convert("RGBA" if has_alpha else "RGB")
                ow = im.width
                widths = [w for w in WIDTHS if w < ow] + [ow]   # 元より大きくはしない
                for w in widths:
                    h = round(im.height * w / ow)
                    out = os.path.join(OPT_DIR, f"{base}-{w}.webp")
                    os.makedirs(os.path.dirname(out), exist_ok=True)
                    im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
            manifest[url] = {"widths": widths, "mtime": mtime}
            made += 1
            print(f"作成 {url} → {widths}")

    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(dict(sorted(manifest.items())), f, ensure_ascii=False, indent=1)
    print(f"\n完了: 作成 {made} 枚 / 変更なし {skipped} 枚 → {os.path.relpath(MANIFEST, ROOT)}")


if __name__ == "__main__":
    main()
