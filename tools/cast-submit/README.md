# キャスト写真提出ツール（運営用メモ）

全キャストから公式サイト用の写真3種＋プロフィールを回収し、`public/assets/casts/` と `src/data/cast.ts` に反映するための仕組み。

## 構成

| 部品 | 場所 | 役割 |
|---|---|---|
| 提出ツール | Google AI Studio アプリ（sumaa0219@gmail.com 所有）<br>https://aistudio.google.com/apps/5e2bc1bd-973c-482b-aa9c-43fb638c41ce | キャストが自分を選ぶ → 3スロット個別クロップ → 本番プレビュー → 一言・好きなこと → 同意して提出 |
| 受け口 | Apps Script「melplum-cast-submit」（sumaa0219@gmail.com）<br>コード: `gas/Code.gs` + `gas/Master.gs` | トークン検証 → Drive 保存 → 台帳更新 → settings.json 再生成 → 通知メール |
| 保存先 | Drive `melplum-cast-submit/`（sumaa0219） | `deploy/`＝リポジトリと同じ構造の最新版、`submissions/`＝原画と全履歴 |
| 台帳 | スプレッドシート「めるぷらむ キャスト写真 提出台帳」 | 全32名＋3期生。未回答は黄色。運営ステータス・公開保留・メモを運営が編集 |
| 反映 | `scripts/merge_cast_settings.py` | settings.json → cast.ts（image / name / twitter / likes / message 更新、新規追加、型を 1\|2\|3 に拡張） |
| マスタ | `cast-master.json` | 2026-11-17 時点の cast.ts から生成。ファイル名は cast.ts の実ファイル名（id とは無関係）。zaki8854=36、ougre=37 |

## 決まりごと

- ファイル名は id から作らない。既存は台帳の「ファイル名」列が正。3期生は GAS が 38 番〜を自動採番（`{番号}_{XIDの小文字}.jpg`）
- 3期生は台帳の「公開保留」が自動で ON。deploy にも settings.json にも入らない。12/1 公開時に OFF にして台帳メニュー「めるぷらむ > deploy フォルダを作り直す」
- 「差し戻し」「締切後」の行も deploy / settings.json に入らない（締切後は次回更新分）
- 回答が `keep`（現行のまま）の人は画像なし・文面だけ更新
- 締切はスクリプトプロパティ `DEADLINE`（既定 2026-11-28T23:59:59+09:00）。変える場合はプロジェクトの設定 > スクリプト プロパティ
- Discord 通知を使う場合だけ `DISCORD_WEBHOOK_URL` を設定（3期生は名前を伏せて通知）

## 反映手順（締切後）

1. 台帳で各行を確認し「運営ステータス」を OK／差し戻し に
2. Drive の `melplum-cast-submit/deploy/` をダウンロードして展開
3. `deploy/public/` をこのリポジトリ直下に上書きコピー
4. `python3 scripts/merge_cast_settings.py --settings <展開先>/settings.json --dry-run` で差分確認
5. `--dry-run` を外して実行（`src/data/cast.ts.bak` ができる）
6. `npm run optimize-images` で画像の軽量版（WebP）を作る（新しい・差し替えた画像だけ作られる）
7. `npm run dev` で /cast と詳細ページを確認 → コミット → Vercel デプロイ

## サイト側の変更（2026-11-19）

- `src/app/cast/page.tsx` と `src/app/cast/[id]/page.tsx` を 3期生対応（期生カラー 3期=#5DADE2、該当者0名の期は非表示）。cast.ts に3期生が入るまで見た目の変化なし
