"use client";

/**
 * X（旧Twitter）のポストを埋め込む。
 * 画面に近づいてから X のスクリプトを読み込むので、動画が無い／下までスクロールしない人には負担がかからない。
 * 読み込めない環境（ブロッカー等）では、X で開くリンクをそのまま表示する。
 */
import { useEffect, useRef, useState } from "react";
import { getXPostId } from "@/data/castVideos";

type Twttr = {
  widgets: {
    createTweet: (id: string, el: HTMLElement, options?: Record<string, unknown>) => Promise<HTMLElement | undefined>;
  };
};

declare global {
  interface Window {
    twttr?: Twttr;
  }
}

const SCRIPT_SRC = "https://platform.twitter.com/widgets.js";
let scriptPromise: Promise<Twttr> | null = null;

function loadTwitterScript(): Promise<Twttr> {
  if (window.twttr?.widgets) return Promise.resolve(window.twttr);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.charset = "utf-8";
    s.onload = () => (window.twttr?.widgets ? resolve(window.twttr) : reject(new Error("twttr not found")));
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("failed to load widgets.js"));
    };
    document.body.appendChild(s);
  });
  return scriptPromise;
}

export default function XPostEmbed({ url }: { url: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");
  const id = getXPostId(url);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || !id) return;
    let cancelled = false;

    const start = () => {
      setState("loading");
      loadTwitterScript()
        .then((twttr) => {
          if (cancelled) return;
          el.innerHTML = "";
          return twttr.widgets.createTweet(id, el, {
            lang: "ja",
            align: "center",
            dnt: true,
            conversation: "none",
          });
        })
        .then((created) => {
          if (!cancelled) setState(created ? "done" : "failed");
        })
        .catch(() => !cancelled && setState("failed"));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [id]);

  if (!id) {
    return (
      <p className="text-xs text-choco-medium text-center">
        動画のURLの形式が正しくありません（castVideos.ts を確認してください）
      </p>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <div ref={boxRef} className="w-full flex justify-center min-h-[40px]" />
      {state !== "done" && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-pink-hot hover:underline mt-2"
        >
          {state === "failed" ? "𝕏 で動画を見る →" : "動画を読み込み中…（𝕏 で開く）"}
        </a>
      )}
    </div>
  );
}
