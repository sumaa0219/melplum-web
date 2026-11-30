"use client";

import Icon from "@/components/Icon";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  galleryCategories,
  galleryPhotos,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/gallery";

type Tab = "all" | GalleryCategory;

const officialArt = [
  {
    src: "/assets/poster.jpeg",
    alt: "めるぷらむ イベントポスター",
    caption: "イベントポスター",
  },
];

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "all", label: "すべて", icon: "🌸" },
  ...galleryCategories.filter((c) => galleryPhotos.some((p) => p.category === c.id)),
];

function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onMove: (delta: number) => void;
}) {
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onMove]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
    >
      <button
        type="button"
        aria-label="閉じる"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-choco-dark text-xl font-bold"
        onClick={onClose}
      >
        ×
      </button>
      {photos.length > 1 && (
        <>
          <button
            type="button"
            aria-label="前の写真"
            className="absolute left-2 md:left-6 w-10 h-10 rounded-full bg-white/90 text-choco-dark text-xl font-bold"
            onClick={(e) => {
              e.stopPropagation();
              onMove(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="次の写真"
            className="absolute right-2 md:right-6 w-10 h-10 rounded-full bg-white/90 text-choco-dark text-xl font-bold"
            onClick={(e) => {
              e.stopPropagation();
              onMove(1);
            }}
          >
            ›
          </button>
        </>
      )}
      <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        <Image
          src={photo.src}
          alt={photo.caption}
          width={photo.width}
          height={photo.height}
          sizes="100vw"
          className="mx-auto max-h-[80vh] w-auto h-auto rounded-2xl shadow-xl"
        />
        <figcaption className="text-center text-white text-sm font-bold mt-3">
          {photo.caption}
          <span className="ml-2 opacity-60">
            {index + 1} / {photos.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function GalleryClient() {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const photos =
    activeTab === "all"
      ? galleryPhotos
      : galleryPhotos.filter((p) => p.category === activeTab);

  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + photos.length) % photos.length,
      ),
    [photos.length],
  );

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-12">
          <p className="text-xs text-pink-hot font-bold tracking-widest uppercase mb-1">
            ✦ Gallery ✦
          </p>
          <h1 className="text-3xl md:text-4xl font-kiwi font-bold text-choco-dark">
            ギャラリー
          </h1>
          <div className="section-divider" />
          <p className="text-choco-medium mt-4">
            めるぷらむの世界をご覧ください <Icon name="camera" />
          </p>
        </div>

        {/* ── Official Art ── */}
        <div className="mb-14">
          <h2 className="text-base font-bold text-choco-dark mb-5 flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-pink-sweet/40 flex items-center justify-center text-sm">
              <Icon name="palette" />
            </span>
            オフィシャルアート
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {officialArt.map(({ src, alt, caption }) => (
              <div key={src} className="cafe-card p-0 overflow-hidden group">
                <div className="bg-pink-sweet/10 overflow-hidden">
                  <Image
                    src={src}
                    alt={alt}
                    width={600}
                    height={400}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-center text-sm text-choco-medium py-3 font-bold px-4">
                  {caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Photos ── */}
        <h2 className="text-base font-bold text-choco-dark mb-5 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-pink-sweet/40 flex items-center justify-center text-sm">
            <Icon name="camera" />
          </span>
          イベントの様子
        </h2>

        {/* ── Tab Navigation ── */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id);
                setOpenIndex(null);
              }}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === id
                  ? "bg-gradient-to-r from-pink-hot to-lavender-soft text-white shadow-md"
                  : "bg-white border-2 border-pink-sweet/50 text-choco-medium hover:border-pink-hot/60 hover:text-choco-dark"
              }`}
            >
              <Icon name={icon} /> {label}
            </button>
          ))}
        </div>

        {/* ── Photo grid（縦長・横長が混在するので段組みで並べる） ── */}
        <div className="columns-2 md:columns-3 gap-4">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="cafe-card p-0 overflow-hidden group mb-4 w-full block break-inside-avoid text-left"
            >
              <div className="overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.caption}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs text-choco-medium font-bold px-3 py-2">
                {p.caption}
              </p>
            </button>
          ))}
        </div>

        {/* ── CTA ── */}
        <div
          className="text-center rounded-[20px] p-8 mt-14"
          style={{ background: "linear-gradient(135deg, #FFE8F0, #EEE0FF)" }}
        >
          <p className="text-lg font-bold text-choco-dark mb-2">
            <Icon name="camera" /> 最新のイベント写真はこちら
          </p>
          <p className="text-sm text-choco-medium mb-6">
            公式X (<span className="font-bold">@melplum_vrc</span>)
            で毎回のイベント写真を公開しています。
          </p>
          <a
            href="https://x.com/melplum_vrc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            𝕏 公式X (@melplum_vrc) を見る
          </a>
        </div>
      </div>

      {openIndex !== null && photos[openIndex] && (
        <Lightbox photos={photos} index={openIndex} onClose={close} onMove={move} />
      )}
    </div>
  );
}
