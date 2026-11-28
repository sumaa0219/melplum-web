/**
 * next/image 用のカスタムローダー。
 * scripts/optimize_images.py が作った幅別 WebP（public/assets/_opt/）から、
 * 表示に必要な幅以上で一番小さいものを選ぶ。
 * 一覧（image-manifest.json）に無い画像は元画像をそのまま返す。
 */
import manifest from "./image-manifest.json";

type Entry = { widths: number[]; mtime: number };
const table = manifest as Record<string, Entry>;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const entry = table[src];
  if (!entry) return `${src}?w=${width}`;
  const widths = entry.widths;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  const base = src.replace(/^\/assets\//, "").replace(/\.[^.]+$/, "");
  return `/assets/_opt/${base}-${w}.webp?v=${entry.mtime}`;
}
