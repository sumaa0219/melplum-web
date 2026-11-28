import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 画像は scripts/optimize_images.py で事前に WebP 化したものを使う（src/lib/imageLoader.ts）。
    // 幅の候補は optimize_images.py の WIDTHS と一致させる。
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    imageSizes: [96, 128, 256, 384],
    deviceSizes: [640, 828, 1080, 1600],
  },
};

export default nextConfig;
