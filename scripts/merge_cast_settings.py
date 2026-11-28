#!/usr/bin/env python3
"""
settings.json（提出ツール／GAS が生成）を src/data/cast.ts に反映する。

  python3 scripts/merge_cast_settings.py --settings path/to/settings.json --dry-run
  python3 scripts/merge_cast_settings.py --settings path/to/settings.json

- 既存メンバー（id 一致）: name / twitter / likes / message / image を更新
- 新規メンバー（id 不一致）: castMembers 配列の末尾に追加（3期生なら見出しコメントも付ける）
- generation が 3 のメンバーがいれば型を `1 | 2 | 3` に拡張
- コメントアウト行（// で始まる行）には一切触れない
- ブロック判定は行単位（`{` だけの行 〜 `},` の行）。複数ブロックをまたぐ置換はしない
- 実行時に cast.ts.bak を作成。--dry-run なら差分表示のみ
"""
import argparse
import difflib
import json
import os
import re
import shutil
import sys

UPDATABLE = ["name", "twitter", "likes", "message", "image"]


def ts_str(s):
    return json.dumps(s, ensure_ascii=False)


def find_array(lines):
    start = next((i for i, l in enumerate(lines) if "export const castMembers" in l), None)
    if start is None:
        sys.exit("castMembers 配列が見つかりません")
    end = next((i for i in range(start + 1, len(lines)) if lines[i].strip() == "];"), None)
    if end is None:
        sys.exit("castMembers 配列の終わり（];）が見つかりません")
    return start, end


def find_blocks(lines, start, end):
    """{id: (first_line, last_line)} を返す。コメント行は無視"""
    blocks, cur = {}, None
    for i in range(start + 1, end):
        s = lines[i].strip()
        if s.startswith("//"):
            continue
        if s == "{":
            cur = i
        elif cur is not None and (s.startswith("},") or s == "}"):
            body = "\n".join(lines[cur:i + 1])
            m = re.search(r"\bid:\s*(\d+)", body)
            if m:
                blocks[int(m.group(1))] = (cur, i)
            cur = None
    return blocks


def set_field(lines, first, last, key, value):
    """ブロック内の key: "..." / key: undefined の値だけを置換。無ければ閉じ括弧の前に挿入。変更があれば True"""
    pat = re.compile(r'(\b%s:\s*)("(?:[^"\\]|\\.)*"|undefined)' % key)
    new_val = ts_str(value)
    for i in range(first, last + 1):
        if lines[i].strip().startswith("//"):
            continue
        m = pat.search(lines[i])
        if m:
            if m.group(2) == new_val:
                return False
            lines[i] = lines[i][:m.start(2)] + new_val + lines[i][m.end(2):]
            return True
    indent = re.match(r"\s*", lines[first]).group(0) + "  "
    pad = " " * max(1, 8 - len(key) - 1)
    lines.insert(last, f"{indent}{key}:{pad}{new_val},")
    return True


def new_block(m):
    out = ["  {"]
    head = f'    id: {m["id"]}, name: {ts_str(m["name"])}, twitter: {ts_str(m["twitter"])},'
    if m.get("role"):
        head = head[:-1] + f' role: {ts_str(m["role"])},'
    out.append(head)
    out.append(f'    generation: {m["generation"]}, color: {ts_str(m["color"])},')
    out.append(f'    likes:   {ts_str(m.get("likes", ""))},')
    out.append(f'    message: {ts_str(m.get("message", ""))},')
    out.append(f'    image:   {ts_str(m["image"])},')
    out.append("  },")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--settings", required=True)
    ap.add_argument("--cast-ts", default="src/data/cast.ts")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    settings = json.load(open(a.settings, encoding="utf-8"))
    members = settings.get("members", [])
    src = open(a.cast_ts, encoding="utf-8").read()
    lines = src.split("\n")

    report, added = [], []
    for m in sorted(members, key=lambda x: x["id"]):
        start, end = find_array(lines)
        blocks = find_blocks(lines, start, end)
        if m["id"] in blocks:
            first, last = blocks[m["id"]]
            changed = []
            for k in UPDATABLE:
                if k in m and m[k] is not None and set_field(lines, first, last, k, m[k]):
                    changed.append(k)
                    first, last = find_blocks(lines, *find_array(lines))[m["id"]]
            report.append(f'  更新 id={m["id"]} {m["name"]}: {", ".join(changed) or "変更なし"} [{m.get("status")}]')
        else:
            body = new_block(m)
            if m["generation"] == 3 and "3期生" not in "\n".join(lines[start:end]):
                body = ["", "  /* ── 3期生 ────────────────────────────────────────── */"] + body
            lines[end:end] = body
            added.append(m)
            report.append(f'  追加 id={m["id"]} {m["name"]} ({m["generation"]}期) image={m["image"]}')

    if any(m["generation"] == 3 for m in members):
        for i, l in enumerate(lines):
            if re.search(r"generation:\s*1\s*\|\s*2\s*;", l):
                lines[i] = re.sub(r"generation:\s*1\s*\|\s*2\s*;", "generation: 1 | 2 | 3;", l)
                report.append("  型を generation: 1 | 2 | 3 に拡張")

    # 画像ファイルの存在チェック（リポジトリ直下 = cast.ts の2つ上）
    repo = os.path.abspath(os.path.join(os.path.dirname(a.cast_ts), "..", ".."))
    missing = []
    for m in members:
        for f in (m.get("files") or {}).values():
            if not os.path.exists(os.path.join(repo, f)):
                missing.append(f)

    out = "\n".join(lines)
    print(f"settings: {a.settings}（{len(members)}名）→ {a.cast_ts}")
    print("\n".join(report))
    if missing:
        print("\n⚠ リポジトリに無い画像（public/ のコピー忘れ？）:")
        print("\n".join("  " + f for f in missing))
    if out == src:
        print("\ncast.ts に変更はありません")
        return
    if a.dry_run:
        print("\n--- 差分（dry-run、ファイルは書き換えていません）---")
        sys.stdout.writelines(difflib.unified_diff(src.splitlines(True), out.splitlines(True), "cast.ts", "cast.ts（反映後）"))
        return
    shutil.copyfile(a.cast_ts, a.cast_ts + ".bak")
    open(a.cast_ts, "w", encoding="utf-8").write(out)
    print(f"\n書き換えました（元ファイル: {a.cast_ts}.bak）")


if __name__ == "__main__":
    main()
