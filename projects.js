/**
 * 聚合网页 · 项目数据配置
 * ------------------------------------------------------------
 * 后续补充官网时，只需要修改每个项目的 website 字段即可；
 * 如需要替换卡片配图，把 screenshot 填成图片路径（本地相对路径或 http(s) 链接）。
 * name / displayLines 使用各软件的正式标题，不使用仓库名。
 */
window.SITE_CONFIG = {
  brand: "SOFTCRAFT",
  tagline: "Capable open source tools.",
  description: "把四个独立打磨的 Android 项目收进同一页。通透、克制、本地优先，全部基于 NexioUI 与 SoftGlass 构建。",
  metaLine: "ANDROID 8.0+  ·  JETPACK COMPOSE  ·  OPEN SOURCE",
  repoUrl: "https://github.com/AwakeningIce",
  authorUrl: "https://github.com/AwakeningIce",
  footerNote: "为控制与表达的自由而做。",
  author: "AwakeningIce",
  year: 2026
};

window.PROJECTS = [
  {
    id: "glaze",
    index: "01",
    name: "Glaze",
    displayLines: ["Glaze", ""],
    category: "TIME & FOCUS",
    status: "RELEASE re-0.4.2",
    short: "通透、专注、克制的个人时间空间。",
    description: "基于 NexioUI 与 SoftGlass（G2 连续圆角 + 4 档实时材质）打造的 Android 专注计时与待办应用。V4 带来「今天 / 聚焦」核心视图、10 套高定时钟、3 款桌面小组件与零配置 Gitee / GitHub 双线云同步，零广告、无锁机。",
    tags: ["Jetpack Compose", "NexioUI", "SoftGlass", "AGPL-3.0"],
    platforms: ["Android 8.0+", "GitHub", "Gitee"],
    website: "https://awakeningice.github.io/Glaze/",
    source: "https://github.com/AwakeningIce/Glaze",
    localPath: "D:\\Desktop\\GLAZE",
    accent: "#3482FF",
    accent2: "#25C9FF",
    icon: "glaze",
    iconFile: "assets/icons/glaze.svg",
    screenshot: "",
    highlights: [
      "V4「今天 / 聚焦」视图，整合待办、习惯与倒数日",
      "10 套高定 SoftGlass 时钟 + 6 维 DIY 时钟工坊",
      "3 款原生半透明桌面小组件 + 840dp 以上平板双栏",
      "快滑掉帧降低 75.4%，纯静止 0.0 FPS 零空转"
    ]
  },
  {
    id: "nsmh",
    index: "02",
    name: "NSMH",
    displayLines: ["NSMH", ""],
    category: "HABIT & RECORD",
    status: "RELEASE re-0.1.12",
    short: "戒任何，别骗自己。",
    description: "一个装在手机里、数据留在本机的习惯记录器，可以戒手机、戒酒、戒赌、戒色，或自定义一件事。不用注册，数据也不往外传；记录能改，改一次就在哈希链上留一道痕。应用名沿用 NSMH / com.sunff.nosemorehealth，以兼容既有本地库与备份。",
    tags: ["Local-only", "Jetpack Compose", "SoftGlass", "Hash Chain"],
    platforms: ["Android 13+", "GitHub Releases"],
    website: "https://awakeningice.github.io/abstain-from-anything/",
    source: "https://github.com/AwakeningIce/abstain-from-anything",
    localPath: "D:\\DEVELOPER",
    accent: "#16B26C",
    accent2: "#74E2B4",
    icon: "breath",
    iconFile: "assets/icons/nsmh.svg",
    screenshot: "",
    highlights: [
      "界面重构转正，四页切换不回弹、悬浮胶囊底栏",
      "哈希链 + amend 留痕，原值、新值与改动时刻可追溯",
      "60 秒呼吸 / 10 分钟倒计时 / 先算账三类救援动作",
      "5.1 MB，默认零联网、零账号，91 项单测全绿"
    ]
  },
  {
    id: "fastcode",
    index: "03",
    name: "FastDE",
    displayLines: ["FastDE", ""],
    category: "DAILY UTILITY",
    status: "RELEASE 1.23",
    short: "取件码，一屏直达。",
    description: "纯本地运行的 Android 取件快捷入口工具，把淘宝、拼多多、京东、抖音、快手、得物、闲鱼、菜鸟驿站的身份码与待取待收页面收进一个入口。不联网、不申请权限、不收集数据，采用「应用内深链 → 备用深链 → 网页」三级兜底。",
    tags: ["Deep Link", "Local-only", "NexioUI", "SoftGlass"],
    platforms: ["Android 8.0+", "GitHub"],
    website: "https://awakeningice.github.io/fastde/",
    source: "https://github.com/AwakeningIce/fast-code",
    localPath: "D:\\fcwork",
    accent: "#FF5E8A",
    accent2: "#FFA23C",
    icon: "code",
    iconFile: "assets/icons/fastcode.svg",
    screenshot: "",
    highlights: [
      "11 个直达入口，按身份码与查询快递分组",
      "零运行时权限、零网络请求，安装包 1.42 MB",
      "1.23 重构「我的」页与入口拖拽排序",
      "启动图标回归圆角白卡 + 橙粉紫双横线构图"
    ]
  },
  {
    id: "heaven",
    index: "04",
    name: "Heaven",
    displayLines: ["Heaven", ""],
    category: "READER CLIENT",
    status: "RELEASE re-0.02.0",
    short: "本地书库，沉浸阅读。",
    description: "基于 Kotlin + Compose Multiplatform、NexioUI 与 SoftGlass 打造的原生 Android 阅读器客户端。通过系统 SAF 导入 PDF、CBZ/ZIP 漫画包与 TXT 小说，提供本地书库管理、精确到页的阅读断点、四档实时材质与 100% 离线纯净模式；双模块 :jm-api + :app 架构，手写 DI 与原生 SQLite，零 KSP/KAPT 依赖栈。",
    tags: ["Compose Multiplatform", "NexioUI", "SoftGlass", "Local-first"],
    platforms: ["Android 8.0+", "Offline"],
    website: "",
    websiteLabel: "暂未开放",
    source: "",
    localPath: "D:\\Desktop\\Heaven",
    accent: "#EC4899",
    accent2: "#F9A8D4",
    icon: "heaven",
    iconFile: "assets/icons/heaven.svg",
    screenshot: "",
    highlights: [
      "SAF 导入 PDF / CBZ / ZIP / TXT，原生 PdfRenderer 与超长图分块渲染",
      "本地书库、离线下载与精确到页的阅读断点，数据不出本机",
      "四档 SoftGlass 实时材质 + 沉浸式阅读页按需采样玻璃 HUD",
      "零 KSP/KAPT 栈：手写 AppContainer DI + 原生 SQLite DAO"
    ]
  }
];
