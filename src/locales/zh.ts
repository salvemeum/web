import { Translation } from "../translations";

type PartialTranslation = Partial<Translation>;

const zh: PartialTranslation = {
  langLabel: "中文",
  dir: "ltr",
  nav: {
    home: "首页",
    services: "服务",
    tourist: "旅游",
    prices: "价格",
    gallery: "图片",
    contact: "联系",
  },
  hero: {
    title: "沃斯出租车 — 全天候服务",
    subtitle:
      "位于沃斯的专业出租车服务，全年全天候为您提供安全舒适的出行。",
    callNow: "立即致电",
    bookNow: "预订出租车",
    phoneLabel: "电话",
  },
  badges: [
    "沃斯本地出租车公司",
    "经验丰富的司机团队",
    "现代环保车辆",
  ],
  stats: [
    { label: "服务", value: "24/7" },
    { label: "基地", value: "Voss" },
    { label: "年限", value: "30+" },
  ],
  services: {
    title: "服务项目",
    intro:
      "无论是沃斯市内短途，还是跨山长途，我们都能为您安排合适的行程。",
    items: [
      {
        title: "标准出租车",
        text: "往返沃斯市中心、酒店、火车站及周边地区。",
      },
      {
        title: "机场接送",
        text: "提供往返卑尔根弗勒斯兰机场的可靠接送服务。",
      },
      {
        title: "滑雪接送",
        text: "直达沃斯度假村、Myrkdalen等滑雪胜地。",
      },
      {
        title: "旅游观光",
        text: "定制峡湾、山地及当地景点观光行程。",
      },
      {
        title: "团体/小巴",
        text: "为团队、公司活动提供交通服务。",
      },
      {
        title: "无障碍运输",
        text: "提供轮椅无障碍车辆服务。",
      },
    ],
  },
  tourist: {
    title: "游客信息",
    intro:
      "沃斯是探索峡湾、山脉和滑雪区的理想起点，我们为您提供安全舒适的旅程。",
    routesTitle: "热门路线",
    routes: [
      "沃斯 → 古德旺恩（Nærøyfjord）",
      "沃斯 → 弗洛姆（Flå姆铁路及峡湾游船）",
      "沃斯 → 卑尔根弗勒斯兰机场",
      "沃斯 → Myrkdalen滑雪场",
    ],
  },
  prices: {
    title: "价格与费用",
    text:
      "我们遵循挪威官方出租车收费标准，价格取决于距离、时间及其他附加项目。",
    button: "查看收费说明",
  },
  gallery: {
    title: "旅行画面",
    text: "展示我们日常运营中的车辆、天气和行程。",
  },
  contact: {
    title: "联系方式",
    text: "欢迎随时联系我们进行预订或咨询。",
    phone: "电话",
    email: "邮箱",
    address: "地址",
    org: "组织",
  },
  footer: {
    rights: "© Voss Taxi – 版权所有",
  },
};

export default zh;
