/**
 * めるぷらむ アイコンセット（3つの魅力のイラストと同じ線画スタイル）
 * 線の色は文字色（currentColor）、塗りは --icon-accent / --icon-accent-2 で変えられる。
 *
 *   <Icon name="cup" />              名前で指定
 *   <Icon name="☕" />               絵文字で指定してもよい（既存のデータ用）
 *   <Icon name="cup" className="w-8 h-8" />
 *
 * 新しいアイコンは ICONS に 24x24 の SVG を追加する（線は stroke 指定不要、塗りは下の書き方に合わせる）。
 */
import type { CSSProperties } from "react";

const ICONS = {
  "cup": "<path d=\"M4.5 10h11v1.8a5.5 5.2 0 0 1-11 0z\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M15.5 11a2.4 2.4 0 1 1-.7 4.4\" fill=\"none\"/><path d=\"M3 18.8h15\" fill=\"none\"/> <path d=\"M8.3 7.2c-1-1.2 1-2 0-3.3M11.7 7.2c-1-1.2 1-2 0-3.3\" fill=\"none\"/>",
  "cocktail": "<path d=\"M4.5 6h15L12 14.2z\" fill=\"#FFFFFF\"/><path d=\"M7 7.6h10l-5 5.4z\" fill=\"var(--icon-accent-2,#E6D3FA)\" stroke=\"none\"/> <path d=\"M4.5 6h15L12 14.2z\" fill=\"none\"/><path d=\"M12 14.2V20M8.6 20h6.8M15.6 3.4l-2.4 5\" fill=\"none\"/> <circle cx=\"16.2\" cy=\"4.6\" r=\"1.5\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "camera": "<rect x=\"3\" y=\"7.2\" width=\"18\" height=\"12\" rx=\"3\" fill=\"#FFFFFF\"/> <path d=\"M8.2 7.2l1.4-2.4h4.8l1.4 2.4\" fill=\"none\"/><circle cx=\"12\" cy=\"13.2\" r=\"3.4\" fill=\"var(--icon-accent,#FFC4D6)\"/> <circle cx=\"17.6\" cy=\"10\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>",
  "blossom": "<g fill=\"#FFFFFF\"><circle cx=\"12\" cy=\"7.4\" r=\"3\"/><circle cx=\"16.4\" cy=\"10.6\" r=\"3\"/><circle cx=\"14.7\" cy=\"15.7\" r=\"3\"/><circle cx=\"9.3\" cy=\"15.7\" r=\"3\"/><circle cx=\"7.6\" cy=\"10.6\" r=\"3\"/></g> <circle cx=\"12\" cy=\"12\" r=\"2.2\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\"/>",
  "ribbon": "<path d=\"M12 11.2C9 8 4.6 7 4.6 9.8S9 13.6 12 11.2z\" fill=\"var(--icon-accent,#FFC4D6)\"/><path d=\"M12 11.2c3-3.2 7.4-4.2 7.4-1.4S15 13.6 12 11.2z\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M11 12.4l-3 6.8 2.2-.8 1 2M13 12.4l3 6.8-2.2-.8-1 2\" fill=\"none\"/><circle cx=\"12\" cy=\"11.4\" r=\"1.6\" fill=\"#FFFFFF\"/>",
  "sparkle": "<path d=\"M11 3.5l1.7 5.6 5.6 1.7-5.6 1.7L11 18.1l-1.7-5.6-5.6-1.7 5.6-1.7z\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M18.2 14.8l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z\" fill=\"var(--icon-accent-2,#E6D3FA)\"/>",
  "refresh": "<path d=\"M19 12a7 7 0 0 1-12.2 4.7M5 12a7 7 0 0 1 12.2-4.7\" fill=\"none\"/> <path d=\"M17.6 3.6v4h-4M6.4 20.4v-4h4\" fill=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\"/>",
  "people": "<circle cx=\"8.6\" cy=\"8.4\" r=\"2.9\" fill=\"#FFFFFF\"/><path d=\"M3.4 19.2a5.2 5.2 0 0 1 10.4 0z\" fill=\"var(--icon-accent,#FFC4D6)\"/> <circle cx=\"16.2\" cy=\"9.4\" r=\"2.5\" fill=\"#FFFFFF\"/><path d=\"M14.6 13.9a4.6 4.6 0 0 1 6 5.3h-5.2\" fill=\"var(--icon-accent-2,#E6D3FA)\"/>",
  "chat": "<path d=\"M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V16.5h-1A2.5 2.5 0 0 1 3 14V7.5A2.5 2.5 0 0 1 5.5 5z\" fill=\"#FFFFFF\"/> <path d=\"M12 13.6c-1.6-1.3-2.9-2.1-2.9-3.3a1.4 1.4 0 0 1 2.9-.6 1.4 1.4 0 0 1 2.9.6c0 1.2-1.3 2-2.9 3.3z\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"#FFFFFF\"/><circle cx=\"12\" cy=\"12\" r=\"6.2\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\" opacity=\".5\"/> <path d=\"M12 7.6V12l3 2\" fill=\"none\"/><circle cx=\"12\" cy=\"12\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>",
  "globe": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"var(--icon-accent-2,#E6D3FA)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"3.6\" ry=\"8.5\" fill=\"none\"/> <path d=\"M3.5 12h17M5 7.6h14M5 16.4h14\" fill=\"none\"/>",
  "house": "<path d=\"M6 10v10h12V10\" fill=\"#FFFFFF\"/><path d=\"M3.8 11.4L12 4.6l8.2 6.8\" fill=\"none\"/> <path d=\"M10 20v-4.6a2 2 0 0 1 4 0V20\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "door": "<path d=\"M6.5 20V5.6A1.6 1.6 0 0 1 8.1 4h7.8a1.6 1.6 0 0 1 1.6 1.6V20\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M4 20h16\" fill=\"none\"/><circle cx=\"14.6\" cy=\"12.6\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "megaphone": "<path d=\"M4 10v4h3.4l7.6 4V6L7.4 10z\" fill=\"var(--icon-accent,#FFC4D6)\"/><path d=\"M18.2 9.4a3.6 3.6 0 0 1 0 5.2M20.2 7.4a6.5 6.5 0 0 1 0 9.2\" fill=\"none\"/> <path d=\"M7.4 14l1.2 4.6h2.6L10.4 15\" fill=\"none\"/>",
  "clipboard": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"16\" rx=\"2.6\" fill=\"#FFFFFF\"/><rect x=\"9\" y=\"3\" width=\"6\" height=\"3.6\" rx=\"1.2\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M8.6 11h6.8M8.6 14.4h6.8M8.6 17.8h4\" fill=\"none\"/>",
  "calendar": "<rect x=\"3.8\" y=\"5.4\" width=\"16.4\" height=\"14.8\" rx=\"2.6\" fill=\"#FFFFFF\"/><path d=\"M3.8 10h16.4\" fill=\"none\"/> <path d=\"M8.4 3.4v4M15.6 3.4v4\" fill=\"none\"/> <path d=\"M12 17.6c-1.6-1.3-2.9-2.1-2.9-3.3a1.4 1.4 0 0 1 2.9-.6 1.4 1.4 0 0 1 2.9.6c0 1.2-1.3 2-2.9 3.3z\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\"/>",
  "pin": "<path d=\"M12 21s-6.2-5.7-6.2-10.6a6.2 6.2 0 0 1 12.4 0C18.2 15.3 12 21 12 21z\" fill=\"#FFFFFF\"/><circle cx=\"12\" cy=\"10.4\" r=\"2.4\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "film": "<rect x=\"3.2\" y=\"6\" width=\"13\" height=\"12\" rx=\"2.6\" fill=\"#FFFFFF\"/><path d=\"M16.2 10.4l4.6-2.6v8.4l-4.6-2.6\" fill=\"var(--icon-accent-2,#E6D3FA)\"/> <path d=\"M8.4 9.6v4.8l4-2.4z\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\"/>",
  "voice": "<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"10.5\" rx=\"3\" fill=\"var(--icon-accent,#FFC4D6)\"/><path d=\"M6 11.5a6 6 0 0 0 12 0M12 17.5V21M9 21h6\" fill=\"none\"/>",
  "laptop": "<rect x=\"5\" y=\"5\" width=\"14\" height=\"10\" rx=\"1.8\" fill=\"#FFFFFF\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"6\" rx=\".8\" fill=\"var(--icon-accent-2,#E6D3FA)\" stroke=\"none\"/> <path d=\"M3 18.6h18l-1.4-3.6H4.4z\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "box": "<path d=\"M12 3.6l8 4v8.8l-8 4-8-4V7.6z\" fill=\"#FFFFFF\"/><path d=\"M4 7.6l8 4 8-4M12 11.6v8.8\" fill=\"none\"/> <path d=\"M8 5.6l8 4v3\" fill=\"none\"/><path d=\"M12 11.6l8-4v8.8l-8 4z\" fill=\"var(--icon-accent,#FFC4D6)\" stroke=\"none\" opacity=\".55\"/>",
  "ban": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"#FFFFFF\"/><path d=\"M6 6l12 12\" stroke=\"#FF7FA6\"/><circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"none\"/>",
  "hearts": "<path d=\"M9.5 18c-3-2.4-5.6-4-5.6-6.6a2.8 2.8 0 0 1 5.6-1.2 2.8 2.8 0 0 1 5.6 1.2c0 2.6-2.6 4.2-5.6 6.6z\" fill=\"var(--icon-accent,#FFC4D6)\"/> <path d=\"M16.2 11.4c-1.8-1.5-3.4-2.4-3.4-4a1.7 1.7 0 0 1 3.4-.8 1.7 1.7 0 0 1 3.4.8c0 1.6-1.6 2.5-3.4 4z\" fill=\"var(--icon-accent-2,#E6D3FA)\"/>",
  "video": "<rect x=\"3\" y=\"7\" width=\"12.5\" height=\"10\" rx=\"2.4\" fill=\"#FFFFFF\"/><path d=\"M15.5 10.6l5.2-2.8v8.4l-5.2-2.8\" fill=\"var(--icon-accent-2,#E6D3FA)\"/> <circle cx=\"7\" cy=\"10.4\" r=\"1.2\" fill=\"#FF7FA6\" stroke=\"none\"/>",
  "scale": "<path d=\"M12 4v16M8 20h8M5 7h14\" fill=\"none\"/><path d=\"M5 7l-2.6 6h5.2zM19 7l-2.6 6h5.2z\" fill=\"none\"/> <path d=\"M2.4 13a2.6 2.2 0 0 0 5.2 0zM16.4 13a2.6 2.2 0 0 0 5.2 0z\" fill=\"var(--icon-accent,#FFC4D6)\"/><circle cx=\"12\" cy=\"4.4\" r=\"1.2\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "question": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"var(--icon-accent,#FFC4D6)\"/><path d=\"M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.6\" fill=\"none\"/><circle cx=\"12\" cy=\"16.8\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>",
  "warning": "<path d=\"M12 4.2l8.6 15H3.4z\" fill=\"var(--icon-accent,#FFC4D6)\"/><path d=\"M12 10v4.2\" fill=\"none\"/><circle cx=\"12\" cy=\"16.6\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>",
  "heart": "<path d=\"M12 19.4c-4-3.2-7.6-5.4-7.6-8.8a3.8 3.8 0 0 1 7.6-1.6 3.8 3.8 0 0 1 7.6 1.6c0 3.4-3.6 5.6-7.6 8.8z\" fill=\"var(--icon-accent,#FFC4D6)\"/>",
  "palette": "<path d=\"M12 3.8a8.2 8.2 0 0 0 0 16.4c1.3 0 1.8-.8 1.4-1.8-.5-1.2.3-2.4 1.6-2.4h1.7a3.6 3.6 0 0 0 3.5-3.6C20.2 7.6 16.5 3.8 12 3.8z\" fill=\"#FFFFFF\"/> <circle cx=\"8\" cy=\"11\" r=\"1.4\" fill=\"var(--icon-accent,#FFC4D6)\"/><circle cx=\"10.6\" cy=\"7.6\" r=\"1.4\" fill=\"var(--icon-accent-2,#E6D3FA)\"/><circle cx=\"15\" cy=\"8\" r=\"1.4\" fill=\"#FFE4B3\"/>",
  "cake": "<path d=\"M4 11.6h16v7.6H4z\" fill=\"#FFFFFF\"/><path d=\"M4 11.6l11-5 5 5\" fill=\"#FFFFFF\"/><path d=\"M4 14.8h16\" stroke=\"#FF99B8\" stroke-width=\"2.2\"/> <path d=\"M4 11.6h16v7.6H4zM4 11.6l11-5 5 5\" fill=\"none\"/><circle cx=\"14.6\" cy=\"5.4\" r=\"1.9\" fill=\"#FF7FA6\"/>",
  "strawberry": "<path d=\"M12 20.4c-4.2-2.4-6.6-6.2-5.4-9.4 1-2.4 3.4-2.6 5.4-1.6 2-1 4.4-.8 5.4 1.6 1.2 3.2-1.2 7-5.4 9.4z\" fill=\"#FFB3C6\"/> <path d=\"M9 8.6l3-2.4 3 2.4M12 6.2V3.8\" fill=\"none\"/><g fill=\"currentColor\" stroke=\"none\" opacity=\".7\"><circle cx=\"10\" cy=\"12.6\" r=\".6\"/><circle cx=\"14\" cy=\"12.6\" r=\".6\"/><circle cx=\"12\" cy=\"15.4\" r=\".6\"/></g>",
  "cookie": "<circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"#FFE4CC\"/><g fill=\"currentColor\" stroke=\"none\" opacity=\".75\"><circle cx=\"9\" cy=\"9.4\" r=\"1.1\"/><circle cx=\"14.6\" cy=\"10.4\" r=\"1.1\"/><circle cx=\"10.6\" cy=\"14.6\" r=\"1.1\"/><circle cx=\"15\" cy=\"15\" r=\".8\"/></g>",
  "pudding": "<path d=\"M6.6 18.6l1.8-9.4h7.2l1.8 9.4z\" fill=\"#FFE9B8\"/><path d=\"M8.4 9.2c.6-2.4 1.8-3.6 3.6-3.6s3 1.2 3.6 3.6z\" fill=\"#C9875A\"/> <path d=\"M4 18.6h16\" fill=\"none\"/><circle cx=\"12\" cy=\"4.4\" r=\"1.3\" fill=\"#FF7FA6\"/>",
  "pumpkin": "<path d=\"M12 7.8c-4.6 0-7.6 2.6-7.6 6s3 5.6 7.6 5.6 7.6-2.2 7.6-5.6-3-6-7.6-6z\" fill=\"#FFD3A8\"/> <path d=\"M12 7.8c-2.2 0-3.4 2.6-3.4 6s1.2 5.6 3.4 5.6 3.4-2.2 3.4-5.6-1.2-6-3.4-6z\" fill=\"none\"/><path d=\"M12 7.8c0-2 .8-3.2 2.4-3.8\" fill=\"none\"/>"
} as const;

const EMOJI: Record<string, IconName> = {
  "☕": "cup",
  "🍵": "cup",
  "🍸": "cocktail",
  "📸": "camera",
  "📷": "camera",
  "🌸": "blossom",
  "🎀": "ribbon",
  "✨": "sparkle",
  "🔄": "refresh",
  "👥": "people",
  "💬": "chat",
  "🕙": "clock",
  "🌐": "globe",
  "🏠": "house",
  "🚪": "door",
  "📢": "megaphone",
  "📋": "clipboard",
  "📅": "calendar",
  "📌": "pin",
  "🎬": "film",
  "🗣️": "voice",
  "🗣": "voice",
  "💻": "laptop",
  "📦": "box",
  "🚫": "ban",
  "🤝": "hearts",
  "🎥": "video",
  "⚖️": "scale",
  "⚖": "scale",
  "❓": "question",
  "⚠️": "warning",
  "⚠": "warning",
  "💜": "heart",
  "♡": "heart",
  "🎨": "palette",
  "🍰": "cake",
  "🍓": "strawberry",
  "🍪": "cookie",
  "🍮": "pudding",
  "🎃": "pumpkin"
};

export type IconName = keyof typeof ICONS;

export function resolveIcon(name: string): IconName | null {
  if (name in ICONS) return name as IconName;
  return EMOJI[name] ?? EMOJI[name.replace(/\uFE0F/g, "")] ?? null;
}

export default function Icon({
  name,
  className = "w-[1.15em] h-[1.15em]",
  title,
  style,
}: {
  name: string;
  className?: string;
  title?: string;
  style?: CSSProperties;
}) {
  const key = resolveIcon(name);
  if (!key) return <span className={className}>{name}</span>;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 align-[-0.2em] ${className}`}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : "") + ICONS[key] }}
    />
  );
}
