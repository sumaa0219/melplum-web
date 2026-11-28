/**
 * ============================================================
 * 【仮】公開前のパスワード保護（Basic 認証）
 * ============================================================
 * - 環境変数 SITE_PASSWORD と一致するパスワードを入力しないと、
 *   ページ・画像を含むすべてのURLが見られない。
 * - ユーザー名は何を入れてもよい（空欄でも可）。パスワードだけを照合する。
 * - SITE_PASSWORD が未設定のときは、誰も入れない（閉じた状態になる）。
 *
 * 正式リリース時の削除方法：
 *   このファイル（src/middleware.ts）を削除するだけ。
 *   あわせて Vercel の環境変数 SITE_PASSWORD も削除してよい。
 * ============================================================
 */
import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const expected = process.env.SITE_PASSWORD;
  const header = req.headers.get("authorization");

  if (expected && header?.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const password = decoded.slice(decoded.indexOf(":") + 1);
      if (password === expected) return NextResponse.next();
    } catch {
      // 不正なヘッダーは未認証として扱う
    }
  }

  return new NextResponse("パスワードが必要です", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="melplum", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

// すべてのパス（ページ・/assets の画像・_next の静的ファイル）を保護する
export const config = {
  matcher: "/:path*",
};
