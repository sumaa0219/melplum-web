/**
 * ============================================================
 * キャスト管理ファイル
 * ============================================================
 * 追加: castMembers 配列に新しいオブジェクトを追加するだけ。
 *       id は既存の最大値 + 1 にする。
 *       画像は public/assets/casts/{id}_{twitter_id}.jpg に配置し
 *       crop_faces.py を実行して顔クロップ画像を生成する。
 *
 * 削除: 対象のオブジェクトを配列から削除するだけ。
 *       対応する画像ファイルも public/assets/casts/ から削除可能。
 *
 * 顔クロップ: scripts/crop_faces.py を実行すると
 *             public/assets/casts/cropped/ に自動生成される。
 *             位置がずれる場合は croppedImage に手動パスを指定。
 * ============================================================
 */

export type CastMember = {
  id: number;
  name: string;
  twitter: string;
  role?: string;
  generation: 1 | 2 | 3;
  likes: string;
  message: string;
  /** 元画像パス (public/ からの相対) */
  image?: string;
  /** 顔クロップ画像の手動上書き。未指定時は image から自動導出 */
  croppedImage?: string;
  /** アイコン画像の手動上書き。未指定時は image から自動導出 */
  iconImage?: string;
  color: string;
};

/** 顔クロップ済み画像パスを返す。なければ元画像を返す。 */
export function getCroppedImage(member: CastMember): string | undefined {
  if (member.croppedImage) return member.croppedImage;
  if (!member.image) return undefined;
  const filename = member.image.split("/").pop()!;
  return `/assets/casts/cropped/${filename}`;
}

/** アイコン用画像パスを返す。未指定時は /assets/casts/icon/ 配下の同名ファイルを返す。 */
export function getIconImage(member: CastMember): string | undefined {
  if (member.iconImage) return member.iconImage;
  if (!member.image) return undefined;
  const filename = member.image.split("/").pop()!;
  return `/assets/casts/icon/${filename}`;
}

export const castMembers: CastMember[] = [
  /* ── 1期生 ────────────────────────────────────────── */
  {
    id: 1,  name: "ないちぃ",        twitter: "@naitivrc",      role: "店長・主催",
    generation: 1, color: "#FFB3CC",
    likes:   "パチスロとカードゲームやフレンドのインスタンスでのんびりする！",
    message: "ちょっぴり天然らしい？店長に会いに来てね！ご来店お待ちしております！！",
    image:   "/assets/casts/01_naitii.jpg",
  },
  {
    id: 2,  name: "澄々すぅ",        twitter: "@Su_Sumizumi",     role: "副主催",
    generation: 1, color: "#D8B4F8",
    likes:   "FPS",
    message: "キャストもスタッフも全員が楽しめるイベントにしていきます！",
    image:   "/assets/casts/02_sumizumusuu.jpg",
  },
  {
    id: 3, name: "おさゆ",          twitter: "@osayu57w", role: "運営",
    generation: 1, color: "#FFB3CC",
    likes:   "おでかけ、あまいおかし、おひるね！",
    message: "たくさんかわいいをお届け！ご主人様達とたのしく過ごしたいな〜！",
    image:   "/assets/casts/19_osayu.jpg",
  },
  {
    id: 4,  name: "すとーぶ",        twitter: "@028_A_brbr", role: "運営",
    generation: 1, color: "#FFB3CC",
    likes:   "雑談/睡眠/散歩",
    message: "カラバリが豊富",
    image:   "/assets/casts/08_stove.jpg",
  },
  {
    id: 5,  name: "まひるま3",       twitter: "@mahiruma006",     role: "カフェ副店長",
    generation: 1, color: "#FFD4B3",
    likes:   "人とお話すること！紅茶も好き！",
    message: "キミの心を撃ち抜くサイレントスナイパー！バーチャルエンジェルのまひるだよ♡",
    image:   "/assets/casts/03_mahiruma.jpg",
  },
   {
    id: 6, name: "pitoru",          twitter: "@pitoru_vr",       role: "Bar副店長",
    generation: 1, color: "#D8B4F8",
    likes:   "温泉（玉川・草津・寸又峡）",
    message: "バイク乗りよわよわWebフロント。旅の話題お待ちしてます！",
    image:   "/assets/casts/11_pitoru.jpg",
  },
  {
    id: 7,  name: "きりゆめ",        twitter: "@kiriyume_VRC",
    generation: 1, color: "#FFB3CC",
    likes:   "お写真撮ったり,ワールド巡りが好きです！！OWやLol,サンドボックス系のゲームも好きです！！",
    message: "初めてのキャストで緊張していますが、会いに来てくれると嬉しいです！\n甘々な接客する自分が見れるのはここだけ.......かも........？？？",
    image:   "/assets/casts/04_kiriyume.jpg",
  },
  {
    id: 8,  name: "夜叉白雪",        twitter: "@yasyasira0506",
    generation: 1, color: "#B8E4FF",
    likes:   "写真撮影、ワールド巡り",
    message: "一緒に楽しいひとときを過ごしましょう❄️✨",
    image:   "/assets/casts/05_yasyasira.jpg",
  },
  {
    id: 9,  name: "大将_HH",         twitter: "@Taisyou_Yuzu",
    generation: 1, color: "#FFD4B3",
    likes:   "SlashCo VR",
    message: "キャスト未経験ですが精一杯頑張りますのでよろしくお願いします！！",
    image:   "/assets/casts/06_taisyou.jpg",
  },
  {
    id: 10,  name: "M446‐Mashiro‐",  twitter: "@MashiroMasshir0",
    generation: 1, color: "#B8FFD4",
    likes:   "いっぱいあそんでいっぱいたべること！！あとなでられるのがすき～！！いっぱいなでて～✨",
    message: "こんばんわん～！めるぷらむのゆるふわでかわんこ🐾ましろまっしろで～す！\nみんなとお話しできるのを楽しみにしてるね～！！",
    image:   "/assets/casts/07_m446.jpg",
  },
  
  // {
  //   id: 9,  name: "ねこになっちゃった", twitter: "@nyan190131",
  //   generation: 1, color: "#FFE4B3",
  //   likes:   "ご飯を食べること！おしゃべりすること！",
  //   message: "まだまだ未熟ですが、楽しい時間を過ごしてもらえるよう頑張ります",
  //   image:   "/assets/casts/09_neko.jpg",
  // },
  {
    id: 11, name: "おに太郎",        twitter: "@onitarou_00",
    generation: 1, color: "#B8FFD4",
    likes:   "ダンス・甘ーいお菓子",
    message: "青い服着たまろ眉の子がいたら私もどっかにいるかも！探してみてね！",
    image:   "/assets/casts/10_onitarou.jpg",
  },
 
  {
    id: 12, name: "じょ〜",          twitter: "@jo11727",
    generation: 1, color: "#FFB3CC",
    likes:   "たのしいこと！！音楽！！",
    message: "初キャストですが、みんなと楽しくお喋りできるよう頑張ります！！",
    image:   "/assets/casts/12_jo.jpg",
  },
  {
    id: 13, name: "ニャンツァー",    twitter: "@nyanzervrc",
    generation: 1, color: "#FFD4B3",
    likes:   "写真を撮るのが好き！！！！",
    message: "自由気ままに遊んでます、めるぷらむで一緒に楽しも～？",
    image:   "/assets/casts/13_nyantzer.jpg",
  },
  {
    id: 14, name: "ぷらむ",          twitter: "@Plum_VRC_",
    generation: 1, color: "#D8B4F8",
    likes:   "おしゃべり、ゲーム(RPG、ADV、ローグライク)",
    message: "人見知りだけどおしゃべりは好き！って方も100%楽しめるように頑張ります！\nいっしょに楽しい時間をすごしましょうね！",
    image:   "/assets/casts/14_plum.jpg",
  },
  {
    id: 15, name: "zaki8854",        twitter: "@VRCqkde",
    generation: 1, color: "#B8E4FF",
    likes:   "ゲーム(FPS・サバイバルクラフト)・VRChat(フレンドとの会話・ごろごろ)",
    message: "ざきです！！！楽しんでもらうために一生懸命接客するので、遊びに来てください！！！",
    image:   "/assets/casts/36_zaki8854.jpg",
  },
  {
    id: 16, name: "こいも",          twitter: "@koimo_VRC",
    generation: 1, color: "#FFB3CC",
    likes:   "おしゃべり・旅",
    message: "居心地のいい場所を提供できたらなと思います。色んな話題お待ちしております！会えたらレアかも...？",
    image:   "/assets/casts/16_koimo.jpg",
  },
  {
    id: 17, name: "furukendesu",     twitter: "@KentaNamasaya",
    generation: 1, color: "#FFE4B3",
    likes:   "FPS、ピアノ、スノボ",
    message: "来てよかった！と思ってもらえるように頑張ります！スプーン持って一口もらいに行くね！！",
    image:   "/assets/casts/17_furuken.jpg",
  },
  {
    id: 18, name: "comet007",        twitter: "@comet__007",
    generation: 1, color: "#FFD4B3",
    likes:   "ゲーム、おいしいものを食べること！",
    message: "楽しくおしゃべりしましょうね！",
    image:   "/assets/casts/18_comet.jpg",
  },
  
  // {
  //   id: 20, name: "あめみん",        twitter: "@4mc_vrc",
  //   generation: 1, color: "#D8B4F8",
  //   likes:   "甘いものとホラー！",
  //   message: "フェイトラなのでお顔が動きます！お顔見に来てね！",
  //   image:   "/assets/casts/20_amemin.jpg",
  // },
  {
    id: 19, name: "motizakisena",    twitter: "@motizakisena",
    generation: 1, color: "#FFB3CC",
    likes:   "人と話す事と外郎と瓦そば",
    message: "「せな」って呼んでください！話しかけてくれたらめっちゃ沢山話します！！",
    image:   "/assets/casts/21_sena.jpg",
  },

  /* ── 2期生 ────────────────────────────────────────── */
  {
    id: 20, name: "真野まのこ",      twitter: "@VRC_manoko",
    generation: 2, color: "#FFB3CC",
    likes:   "写真撮影・チルワでおしゃべり・ホラワ",
    message: "初キャストですが、来てくれたみんなが楽しんでもらえるよう精一杯頑張ります！！",
    image:   "/assets/casts/22_manoko.jpg",
  },
  {
    id: 21, name: "こなちゃ。",      twitter: "@57ch__",
    generation: 2, color: "#D8B4F8",
    likes:   "写真撮影とお酒を飲むこと",
    message: "いっぱいおしゃべりして楽しい時間を！乾杯してくれると喜びます！",
    image:   "/assets/casts/23_konachan.jpg",
  },
  {
    id: 22, name: "flamchang",       twitter: "@Flam_sl",
    generation: 2, color: "#FFE4B3",
    likes:   "写真撮影とお話すること！",
    message: "みなさんといっぱいおはなしできたらな～っと思います！精一杯がんばります！",
    image:   "/assets/casts/24_flam.jpg",
  },
  {
    id: 23, name: "ばななけーきぃ",  twitter: "@bananacakeee877",
    generation: 2, color: "#FFD4B3",
    likes:   "ゲームとスイーツ！！",
    message: "南の島からふにゃっと参上！みんなのハートにばななをお届け〜！スウィートラブリーなイエローエンジェル！ばななけーきぃだぞっ！キラーン！",
    image:   "/assets/casts/25_bananacake.jpg",
  },
  {
    id: 24, name: "ましら（mashira）", twitter: "@mashira_vr",
    generation: 2, color: "#B8E4FF",
    likes:   "写真撮影・ごはん・ギャンブル",
    message: "金髪のツインテールが目印です！めるぷらむで一緒に楽しい時間を過ごしましょ～！！",
    image:   "/assets/casts/26_mashira.jpg",
  },
  {
    id: 25, name: "しじみ1374",      twitter: "@sijimi1374",
    generation: 2, color: "#FFB3CC",
    likes:   "おはなし！改変！カフェ/温泉ワールド巡り！写真！",
    message: "おはなし大好き！動くの大好き！元気いっぱいおもてなしします！",
    image:   "/assets/casts/27_shijimi.jpg",
  },
  {
    id: 26, name: "結咲甘音",        twitter: "@Amaneyui_VRC",
    generation: 2, color: "#D8B4F8",
    likes:   "お写真やお話、ゲームとお昼寝",
    message: "ご主人のおかえりをお待ちしていますね🎶✨会えるのを楽しみにしています！",
    image:   "/assets/casts/28_amaneyui.jpg",
  },
  {
    id: 27, name: "-natume-",        twitter: "@_natume_0808",
    generation: 2, color: "#FFB3CC",
    likes:   "お写真とお話とおさけ！！",
    message: "みんなと一緒に楽しい時間を過ごせたらいいなって思います！！",
    image:   "/assets/casts/29_natume.jpg",
  },
  {
    id: 28, name: "Yamazakura_xasa", twitter: "@Yamazakura_xasa",
    generation: 2, color: "#FFE4B3",
    likes:   "おはなし・バイク・旅行",
    message: "みんなと楽しい時間を過ごせるように頑張って接客するのでぜひ遊びに来てね...!!",
    image:   "/assets/casts/30_yamazakura.jpg",
  },
  // {
  //   id: 29, name: "さくら輝石",      twitter: "@jadeite5438",
  //   generation: 2, color: "#FFB3CC",
  //   likes:   "改変・写真撮影・いたずらすること！",
  //   message: "プラムちゃんの魅力をいっぱい伝えられるよう、精一杯がんばります！",
  //   image:   "/assets/casts/31_jadeite.jpg",
  // },
  {
    id: 29, name: "ougre",           twitter: "@Ougre_VRC",
    generation: 2, color: "#B8FFD4",
    likes:   "ゲーム(SF6、OWなどなど…)",
    message: "公式xに動画があるらしいのですが見なくて大丈夫です",
    image:   "/assets/casts/37_ougre.jpg",
  },
  {
    id: 30, name: "gvnya",           twitter: "@gunyairo",
    generation: 2, color: "#D8B4F8",
    likes:   "おさけ",
    message: "ぐぶにゃじゃないよ！ぐにゃだよ！いっぱい遊びに来てね～",
    image:   "/assets/casts/32_gvnya.jpg",
  },
  {
    id: 31, name: "shun127",         twitter: "@Nekodayo127",
    generation: 2, color: "#FFB3CC",
    likes:   "！！ねること！！",
    message: "ねこでもしゅんでもお好きな方で呼んでねっ！みんな来てねっ！",
    image:   "/assets/casts/33_shun127.jpg",
  },
  // {
  //   id: 35, name: "りっく_",         twitter: "@vrikumelow",
  //   generation: 2, color: "#FFE4B3",
  //   likes:   "げーむとねること！",
  //   message: "りくです！みんなといっぱいおしゃべりして楽しんでいただけるよう頑張ります！！",
  //   image:   "/assets/casts/34_rikku.jpg",
  // },
  {
    id: 32, name: "なんこつ",        twitter: "@nucotsu",
    generation: 2, color: "#FFD4B3",
    likes:   "睡眠、写真、ゲーム",
    message: "みなさんと楽しい時間を過ごせるようにがんばります！",
    image:   "/assets/casts/35_nankotsuu.jpg",
  },

  /* ── 3期生 ────────────────────────────────────────── */
  {
    id: 33, name: "Kikimora_Wolf", twitter: "@kikimora_1128",
    generation: 3, color: "#FFD4B3",
    likes:   "お写真！飲酒！おしゃべり！",
    message: "ききもらです！気軽にもらちゃんって呼んでね！\n楽しめるように精一杯頑張るので遊びに来てください！",
    image:   "/assets/casts/38_kikimora_1128.jpg",
  },
  {
    id: 34, name: "るーい。", twitter: "@oisii_loei",
    generation: 3, color: "#B8E4FF",
    likes:   "おいしいものに目がない!!紅茶が好き!",
    message: "楽しんでもらえるようにがんばりますっ\nおすすめは、たのしいおはなしです!!おかわり自由です!!\n待ってます〜☕",
    image:   "/assets/casts/39_oisii_loei.jpg",
  },
  {
    id: 35, name: "ニンニクペンギン", twitter: "@pengin4719",
    generation: 3, color: "#B8FFD4",
    likes:   "ゲーム(苦しければなお良し)、ネットミーム",
    message: "皆さんと一緒に楽しいひと時を過ごしたいです！！ぜひ一緒にはしゃぎましょう！！",
    image:   "/assets/casts/40_pengin4719.jpg",
  },
  {
    id: 36, name: "omusubikororin", twitter: "@kororin_0707",
    generation: 3, color: "#FFE4B3",
    likes:   "お話と食べることー！！",
    message: "お腹も心もいっぱいになるような、素敵な時間を一緒に過ごしましょう！",
    image:   "/assets/casts/41_kororin_0707.jpg",
  },
  {
    id: 37, name: "湖中じゃん", twitter: "@kochujan_oc",
    generation: 3, color: "#FFB3CC",
    likes:   "ダンスとお酒",
    message: "楽しく元気をモットーに！かわいいプラムちゃんをお届けしますっ！ぜひお越しくださいね！",
    image:   "/assets/casts/42_kochujan_oc.jpg",
  },
  {
    id: 38, name: "あいうえおにぎり", twitter: "@aiueonigiri_VRC",
    generation: 3, color: "#D8B4F8",
    likes:   "お歌をうたうこと、チルワでだらだら、ゲーム",
    message: "キャスト初めてですが皆様がまた来たいと思えるように頑張ります！会えるのを楽しみにお待ちしております！",
    image:   "/assets/casts/43_aiueonigiri_vrc.jpg",
  },
  {
    id: 39, name: "りくだよ", twitter: "@Riku0922dayo",
    generation: 3, color: "#FFD4B3",
    likes:   "おしゃべり、ゲーム！みんなとゲームすることが大好きです！",
    message: "りくだよです！みなさんが楽しめるように頑張ります！ぜひ遊びに来てね～！",
    image:   "/assets/casts/44_riku0922dayo.jpg",
  },
  {
    id: 40, name: "_たにし_", twitter: "@tani4vrc",
    generation: 3, color: "#B8E4FF",
    likes:   "お酒、仮面ライダー",
    message: "皆さんと楽しい時間を過ごせるように頑張ります！",
    image:   "/assets/casts/45_tani4vrc.jpg",
  },
  {
    id: 41, name: "はくああいす", twitter: "@Hakua_ice62",
    generation: 3, color: "#B8FFD4",
    likes:   "思い切りふざける！ゲーム！台本を読むこと！",
    message: "みなさん楽しくお話しましょ～！！楽しみましょ～いぇーい！",
    image:   "/assets/casts/46_hakua_ice62.jpg",
  },
  {
    id: 42, name: "ながいぬ", twitter: "@nagai_vrc",
    generation: 3, color: "#FFE4B3",
    likes:   "お絵かき・のんびりすること",
    message: "ながいぬです！みなさまに癒しをお届けするためがんばります✨",
    image:   "/assets/casts/47_nagai_vrc.jpg",
  },
  {
    id: 43, name: "流維", twitter: "@yamadaRui8",
    generation: 3, color: "#FFB3CC",
    likes:   "ワールド巡り、お写真、格ゲー",
    message: "少しテンパりやすいところもありますが、\n皆さまに楽しんでいただけるよう精一杯頑張ります！",
    image:   "/assets/casts/48_yamadarui8.jpg",
  },
  {
    id: 44, name: "まるちい 29", twitter: "@maruchiii2929",
    generation: 3, color: "#D8B4F8",
    likes:   "改変、ヒーロー、ネットミーム、ゴンチャ",
    message: "こんにちは！まるちいです≽^• ༝ •^≼\nちょー楽しい時間にしてみせます >⩊<.ᐟᰔ\nあなたの事、たくさん教えてくださいね！",
    image:   "/assets/casts/49_maruchiii2929.jpg",
  },
  {
    id: 45, name: "リリネル", twitter: "@lirinel_vrc",
    generation: 3, color: "#FFD4B3",
    likes:   "可愛いものと黄色がすき♡",
    message: "精一杯楽しんで貰えるように頑張るから、いっぱい会いに来てね～",
    image:   "/assets/casts/50_lirinel_vrc.jpg",
  },
];


