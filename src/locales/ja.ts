import { Translation } from "../translations";

type PartialTranslation = Partial<Translation>;

const ja: PartialTranslation = {
  langLabel: "日本語",
  dir: "ltr",
  nav: {
    home: "ホーム",
    services: "サービス",
    tourist: "観光",
    prices: "料金",
    gallery: "ギャラリー",
    contact: "お問い合わせ",
  },
  hero: {
    title: "ヴォスのタクシー — 24時間年中無休",
    subtitle:
      "ヴォスを拠点とした安全で信頼できるタクシーサービス。365日いつでもご利用いただけます。",
    callNow: "電話する",
    bookNow: "タクシー予約",
    phoneLabel: "予約",
  },
  badges: [
    "ヴォスの地域タクシー会社",
    "経験豊富なドライバー",
    "近代的で環境に優しい車両",
  ],
  stats: [
    { label: "サービス", value: "24/7" },
    { label: "拠点", value: "Voss" },
    { label: "運営年数", value: "30+" },
  ],
  services: {
    title: "サービス",
    intro:
      "市内の短距離移動から山岳地帯への長距離移動まで、ニーズに合わせて手配します。",
    items: [
      {
        title: "一般タクシー",
        text: "ヴォス中心街、ホテル、駅などへの移動サービス。",
      },
      {
        title: "空港送迎",
        text: "ベルゲン・フレスランド空港への確実な送迎。",
      },
      {
        title: "スキー送迎",
        text: "ヴォスリゾート、Myrkdalenなどのスキー場への直行便。",
      },
      {
        title: "観光/ツアー",
        text: "フィヨルドや山岳地帯のカスタム観光ツアー。",
      },
      {
        title: "グループ/ミニバス",
        text: "団体・企業向けの交通手段をご用意。",
      },
      {
        title: "車椅子対応",
        text: "車椅子対応車両で安心の移動をサポート。",
      },
    ],
  },
  tourist: {
    title: "観光情報",
    intro:
      "ヴォスはフィヨルド・山岳・スキー地域を巡る観光の拠点として最適です。",
    routesTitle: "人気ルート",
    routes: [
      "ヴォス → グドヴァンゲン（Nærøyfjord）",
      "ヴォス → フロム（フロム鉄道 & フィヨルドクルーズ）",
      "ヴォス → ベルゲン・フレスランド空港",
      "ヴォス → Myrkdalenスキー場",
    ],
  },
  prices: {
    title: "料金",
    text: "料金はノルウェーの公式タクシー料金に基づいています。",
    button: "料金を見る",
  },
  gallery: {
    title: "フォトギャラリー",
    text: "日々の運行風景をご紹介します。",
  },
  contact: {
    title: "お問い合わせ",
    text: "ご予約や料金のお問い合わせはお気軽にどうぞ。",
    phone: "電話",
    email: "メール",
    address: "住所",
    org: "法人情報",
  },
  footer: {
    rights: "© Voss Taxi – 全著作権所有",
  },
};

export default ja;
