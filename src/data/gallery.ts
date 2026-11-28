/**
 * ギャラリー写真の一覧（public/assets/gallery/ に配置）
 * 追加：画像を public/assets/gallery/ に置き、この配列に1行足す。
 * 削除：行を消す（画像ファイルも消してよい）。
 * source は melplum-medias 内の元ファイル（記録用）
 */

export type GalleryCategory = "group" | "cafe" | "bar";

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  caption: string;
  source: string;
};

export const galleryCategories: { id: GalleryCategory; label: string; icon: string }[] = [
  { id: "group", label: "集合写真", icon: "📸" },
  { id: "cafe", label: "カフェの様子", icon: "☕" },
  { id: "bar", label: "Bar", icon: "🍸" },
];

export const galleryPhotos: GalleryPhoto[] = [
  { src: "/assets/gallery/2026-03-03_grand-open.jpg", width: 1600, height: 900, category: "group", caption: "第1回 グランドオープン（3/3）", source: "06_album_events 2/71_VRChat_2026-03-03_23-10-16.299_7680x4320.png" },
  { src: "/assets/gallery/2026-03-10_2nd.jpg", width: 1600, height: 900, category: "group", caption: "第2回 営業（3/10）", source: "06_album_events 2/67_IMG_7666.jpg" },
  { src: "/assets/gallery/2026-05-06_cafe.jpg", width: 1600, height: 900, category: "group", caption: "カフェ営業（5/6）", source: "06_album_events/24_VRChat_2026-05-06_22-47-19.803_1920x1080.png" },
  { src: "/assets/gallery/2026-06-02_2nd-gen-debut.jpg", width: 1600, height: 900, category: "group", caption: "2期生デビュー回（6/2）", source: "01_sns_photos_a/01_sns_photos/18_VRChat_2026-06-02_23-23-13.607_3840x2160.png" },
  { src: "/assets/gallery/2026-06-16_cafe.jpg", width: 1600, height: 900, category: "group", caption: "カフェ営業（6/16）", source: "01_sns_photos_a/01_sns_photos/21_VRChat_2026-06-16_23-03-26.184_3840x2160.png" },
  { src: "/assets/gallery/2026-07-28_tanabata.jpg", width: 1600, height: 900, category: "group", caption: "七夕かざりの回（7/28）", source: "01_sns_photos/32_VRChat_2026-07-28_23-05-03.145_1920x1080.png" },
  { src: "/assets/gallery/2026-08-18_14th.jpg", width: 1600, height: 900, category: "group", caption: "第14回 営業（8/18）", source: "01_sns_photos/35_VRChat_2026-08-18_23-09-01.542_3840x2160.png" },
  { src: "/assets/gallery/2026-09-22_half-anniversary.jpg", width: 1600, height: 900, category: "group", caption: "ハーフアニバーサリー（9/22）", source: "01_sns_photos 2/48_VRChat_2026-09-22_23-05-37.740_3840x2160.png" },
  { src: "/assets/gallery/2026-09-29_bar.jpg", width: 1600, height: 900, category: "bar", caption: "Bar営業（9/29）", source: "01_sns_photos 2/50_VRChat_2026-09-29_23-00-37.079_3840x2160.png" },
  { src: "/assets/gallery/2026-10-20_cafe.jpg", width: 1600, height: 900, category: "group", caption: "カフェ営業（10/20）", source: "01_sns_photos 3/51_VRChat_2026-10-20_23-02-15.913_3840x2160.png" },
  { src: "/assets/gallery/2026-10-31_halloween.jpg", width: 1600, height: 900, category: "group", caption: "ハロウィン営業（10/31）", source: "01_sns_photos 3/56_VRChat_2026-10-31_23-14-30.412_3840x2160.png" },
  { src: "/assets/gallery/2026-11-03_20th.jpg", width: 1600, height: 900, category: "group", caption: "第20回 営業（11/3）", source: "01_sns_photos 4/cafe_sign_omelette_20261103.png" },
  { src: "/assets/gallery/cafe-counter.jpg", width: 1600, height: 900, category: "cafe", caption: "カフェのカウンター", source: "01_sns_photos_a/01_sns_photos/01_VRChat_2026-01-18_22-06-26.859_1920x1080.png" },
  { src: "/assets/gallery/cast-at-counter.jpg", width: 900, height: 1600, category: "cafe", caption: "カウンター前のキャストたち", source: "01_sns_photos_a/01_sns_photos/09_VRChat_2026-03-17_23-45-34.658_2160x3840.png" },
  { src: "/assets/gallery/with-guests-1.jpg", width: 1600, height: 900, category: "cafe", caption: "ご来店ありがとうの記念撮影", source: "06_album_events/36_VRChat_2026-04-21_22-22-54.200_1920x1080.png" },
  { src: "/assets/gallery/with-guests-2.jpg", width: 1600, height: 900, category: "cafe", caption: "おえかきオムライスと記念撮影", source: "06_album_events/45_VRChat_2026-04-07_22-24-02.037_2560x1440.png" },
];
