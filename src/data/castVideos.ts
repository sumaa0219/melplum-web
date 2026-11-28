/**
 * ============================================================
 * キャスト紹介ページに埋め込む X（旧Twitter）の動画ポスト
 * ============================================================
 * 追加: 下の castVideos にキャストの id（cast.ts の id）をキーにして、
 *       X のポストURLを書くだけ。1人に複数本も可（上から順に表示）。
 *       URL は x.com / twitter.com のどちらでもよい（/status/数字 を含むもの）。
 *       例: 15: [{ url: "https://x.com/melplum_vrc/status/1234567890123456789", title: "ざき 紹介動画" }],
 *
 * 削除: 行を消すだけ。動画が1本も無いキャストは動画欄自体が表示されない。
 *
 * 注意: 埋め込めるのは公開ポストのみ（鍵アカウント・削除済みは表示されない）。
 *       3期生の動画は公式X公開後に追加すること。
 * ============================================================
 */

export type CastVideo = {
  /** X のポストURL（https://x.com/<アカウント>/status/<数字>） */
  url: string;
  /** 動画欄の見出し（省略時は「紹介動画」） */
  title?: string;
};

export const castVideos: Record<number, CastVideo[]> = {
  15: [{ url: "https://x.com/melplum_vrc/status/2033483143035097560/video/1", title: "自己紹介！" }],
  29: [{ url: "https://x.com/melplum_vrc/status/2061012015465021633/video/1", title: "自己紹介！" }],
};

/** ポストURLから数字のIDを取り出す。形式が違えば null */
export function getXPostId(url: string): string | null {
  const m = url.match(/(?:x|twitter)\.com\/[^/]+\/status(?:es)?\/(\d+)/);
  return m ? m[1] : null;
}
