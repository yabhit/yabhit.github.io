/* 站点唯一需要维护的文件。新增产品 = 在 PRODUCTS 里加一项。 */

const SITE = {
  brand: "yabhit",
  github: "https://github.com/yabhit",
  year: 2026,
  nav: {
    apps: { zh: "软件", en: "Apps" },
    support: { zh: "赞助", en: "Support" },
    privacy: { zh: "隐私", en: "Privacy" },
  },
  hero: {
    title: {
      zh: "小而完整的工具，长期维护。",
      en: "Fewer features, finished properly.",
    },
    sub: {
      zh: "浏览器扩展与本地软件。不需要账号，不收集数据，全部在本地运行。",
      en: "Browser extensions and local-first tools. No accounts, no telemetry, everything runs on your machine.",
    },
    primary: { zh: "浏览软件", en: "Browse" },
    secondary: { zh: "支持开发", en: "Support" },
  },
  groups: {
    app: { zh: "软件", en: "Apps" },
    extension: { zh: "扩展程序", en: "Extensions" },
  },
  actions: {
    download: { zh: "下载", en: "Download" },
    source: { zh: "源码", en: "Source" },
    store: { zh: "添加到 Chrome", en: "Add to Chrome" },
    pending: { zh: "即将开放", en: "Coming soon" },
  },
  labels: {
    version: { zh: "版本", en: "v" },
    privacy: { zh: "数据说明", en: "Data" },
    screenshots: { zh: "截图", en: "Screenshots" },
    placeholder: { zh: "截图待补充", en: "Screenshot pending" },
  },
  support: {
    title: { zh: "这些工具免费，且会一直免费", en: "Free to use, free to stay" },
    body: {
      zh: "没有功能阉割，没有订阅，也没有计划改成收费。赞助是自愿的赠与，不构成购买，不附带服务承诺或优先支持。如果你不想花钱，提一个 issue、在商店写一句评价，作用是一样的。",
      en: "No locked features, no subscription, no plan to change that. Support is a voluntary gift — not a purchase, and not a promise of service or priority help. If you'd rather not pay, an issue report or a store review helps just as much.",
    },
    channels: [
      { id: "afdian", label: { zh: "爱发电", en: "Afdian" }, href: "" },
      { id: "wechat", label: { zh: "微信", en: "WeChat" }, href: "" },
      { id: "alipay", label: { zh: "支付宝", en: "Alipay" }, href: "" },
      { id: "international", label: { zh: "海外", en: "International" }, href: "" },
    ],
  },
  privacy: {
    title: { zh: "隐私", en: "Privacy" },
    body: {
      zh: "这个站点是纯静态页面，没有统计脚本、没有 Cookie、没有第三方字体或图片请求。你访问它时，服务器只看到一次普通的文件请求。各个软件如何处理数据，写在对应产品的详情里。",
      en: "This site is a static page. No analytics, no cookies, no third-party fonts or images. The server sees an ordinary file request and nothing else. How each product handles data is documented in its own detail panel.",
    },
  },
  footer: {
    copyright: { zh: "保留所有权利。", en: "All rights reserved." },
    trademark: {
      zh: "Chrome 是 Google LLC 的商标。此处仅用于说明兼容性，不表示任何形式的背书或关联。",
      en: "Chrome is a trademark of Google LLC. It is referenced here only to describe compatibility, and implies no endorsement or affiliation.",
    },
    disclaimer: {
      zh: "本站软件按「现状」提供，不含任何明示或默示担保。第三方平台的下载与使用受其自身条款约束。",
      en: "Software on this site is provided as is, without warranty of any kind. Downloads from third-party platforms are governed by their own terms.",
    },
    contact: { zh: "联系", en: "Contact" },
  },
};

const PRODUCTS = [
  {
    slug: "filegrid",
    name: "FileGrid",
    group: "app",
    platform: "windows",
    version: "1.2.2",
    status: "released",
    icon: "assets/img/filegrid/icon.png",
    links: {
      download: "https://github.com/yabhit/filegrid/releases",
      source: "https://github.com/yabhit/filegrid",
    },
    shots: ["assets/img/filegrid/shot-1.png"],
    zh: {
      tagline: "一个页签里放 1–9 个格子，多目录并排操作",
      intro:
        "把 Windows 资源管理器的窗口堆叠，压进一个浏览器页签。每格可挂多个页签、各自记住浏览位置；跨格拖拽即移动，按住 Shift 即复制。纯本地运行，便携，不需要安装任何运行库。",
      features: [
        ["网格布局", "1–9 格自由拆分合并，拖边界线整线联动，每格尺寸独立。"],
        ["跨格拖放", "拖过去即移动，按 Shift 拖即复制；拖到非目录的格子会被拒绝并提示。"],
        ["批量重命名", "多选后按规则链改名，改前有预览，改后可整批撤销。"],
        ["右键菜单整理", "删掉用不上的系统菜单项或收进子菜单，可按文件类型限定生效。"],
      ],
      privacy:
        "只在本机 127.0.0.1:24500 提供界面，不发起任何外部网络请求。配置写在 exe 同目录，整个文件夹搬走即可。",
    },
    en: {
      tagline: "Up to nine folder panes in one browser tab",
      intro:
        "Windows Explorer's window sprawl, collapsed into a single tab. Each pane keeps its own tabs and its own place; drag across panes to move, hold Shift to copy. Local-only, portable, no runtime to install.",
      features: [
        ["Grid layout", "1–9 panes, free split and merge; drag a border and the whole line follows."],
        ["Cross-pane drag", "Drag moves, Shift-drag copies; dropping on a non-folder pane is refused."],
        ["Batch rename", "Rule chains with a preview before and a one-click undo after."],
        ["Context menu cleanup", "Remove or nest unused shell entries, scoped by file type."],
      ],
      privacy:
        "Serves its UI on 127.0.0.1:24500 only and makes no outbound requests. Config lives next to the exe, so moving the folder moves everything.",
    },
  },
  {
    slug: "lightnotes",
    name: "LightNotes",
    group: "extension",
    platform: "chrome",
    version: "1.2.7",
    status: "released",
    icon: "assets/img/lightnotes/icon.png",
    links: {
      source: "https://github.com/yabhit/LightNotes",
    },
    shots: ["assets/img/lightnotes/shot-1.png"],
    zh: {
      tagline: "极简 Markdown 笔记，存成 .md 文件",
      intro:
        "左侧列表、右侧所见即所得，代码块高亮与表格直接可用。笔记以 .md 为唯一存储格式，不锁进私有数据库；同步走你自己的 Google Drive。",
      features: [
        ["所见即所得", "不记语法也能写 Markdown，代码块按语言高亮。"],
        [".md 是唯一真源", "导出就是文件，随时换工具也不丢内容。"],
        ["自己的云端", "同步写入你的 Google Drive，不经过任何第三方服务器。"],
        ["双模式导出", "整库合并成一篇，或按笔记分篇导出。"],
      ],
      privacy:
        "仅使用 storage、unlimitedStorage、identity 权限。同步写入你的 Google Drive，drive.file 范围只能访问本扩展自己创建的文件。",
    },
    en: {
      tagline: "Minimal Markdown notes, saved as .md files",
      intro:
        "A list on the left, a live editor on the right, with code highlighting and tables built in. Every note is a .md file — not a row in someone's database — and syncs to your own Google Drive.",
      features: [
        ["What you see is what you get", "Write Markdown without memorising syntax; code blocks highlight by language."],
        [".md is the source of truth", "Export is just files; switch tools any time without losing content."],
        ["Your own cloud", "Syncs into your Google Drive, never through a third-party server."],
        ["Two export modes", "Merge the whole library into one file, or export note by note."],
      ],
      privacy:
        "Uses only storage, unlimitedStorage and identity. Sync writes to your Google Drive under the drive.file scope, which can touch only files this extension created.",
    },
  },
  {
    slug: "tagbranch",
    name: "TagBranch",
    group: "extension",
    platform: "chrome",
    version: "0.3.0",
    status: "released",
    icon: "assets/img/tagbranch/icon.png",
    links: {
      download: "https://github.com/yabhit/TagBranch/releases",
      source: "https://github.com/yabhit/TagBranch",
    },
    shots: [],
    zh: {
      tagline: "把网址归到一棵书签树上",
      intro:
        "选中一个书签节点，就能列出挂在该节点及整棵子树上的所有网址。一个网址可以同时挂在多个节点上，归档不再是非此即彼。",
      features: [
        ["树形归档", "网址挂到树上的节点，一个网址可挂多个。"],
        ["子树聚合", "选中父节点，即列出整棵子树下的全部网址。"],
        ["全局维度", "给网址加跨节点的标记，换一种切法看同一批内容。"],
        ["大屏工作台", "弹窗里快速查，全屏页做结构编辑与整理。"],
      ],
      privacy:
        "仅使用 storage、activeTab、tabs、identity、alarms、favicon 权限。书签与网址同步到你自己的 Google Drive（drive.appdata），不经过第三方。",
    },
    en: {
      tagline: "File URLs into a tree of bookmarks",
      intro:
        "Select a node and get every URL filed under it and its whole subtree. One URL can live on several nodes at once, so filing stops being an either-or choice.",
      features: [
        ["Tree filing", "Attach URLs to nodes; a single URL can sit on many."],
        ["Subtree rollup", "Selecting a parent lists everything beneath it."],
        ["Global marks", "Cross-node dimensions for the same URL, a second way to slice it."],
        ["Full-page workbench", "Popup for quick lookup, full page for structure editing."],
      ],
      privacy:
        "Uses storage, activeTab, tabs, identity, alarms and favicon only. Bookmarks and URLs sync to your own Google Drive under drive.appdata.",
    },
  },
  {
    slug: "calcscope",
    name: "CalcScope",
    group: "extension",
    platform: "chrome",
    version: "0.1.1",
    status: "released",
    icon: "assets/img/calcscope/icon.png",
    links: {
      download: "https://github.com/yabhit/CalcScope/releases",
      source: "https://github.com/yabhit/CalcScope",
    },
    shots: ["assets/img/calcscope/shot-1.png", "assets/img/calcscope/shot-2.png"],
    zh: {
      tagline: "浮窗算一笔，或画一整屏曲线",
      intro:
        "同一套计算引擎的两种尺寸：一个 400px 宽的浮窗做快速计算，一个大屏做函数曲线工作台。离线优先，未授权或断网时功能完整可用。",
      features: [
        ["浮窗计算器", "点图标即算，点窗口外面自动关闭，不打断当前页面。"],
        ["多曲线叠加", "五种线色轮换，游标同时读出所有可见曲线的 y 值。"],
        ["数值图鉴", "16 个成长、软上限、经济类预设，套用即带合适视窗。"],
        ["性质查询", "区间最值、阈值反查、增幅倍数，直接给数。"],
      ],
      privacy:
        "浮窗与大屏全部本地计算。仅在授权后才把快照写入你的 Google Drive（drive.appdata），未授权时功能完整。",
    },
    en: {
      tagline: "A popup for quick maths, a full screen for curves",
      intro:
        "One calculation engine at two sizes: a 400px popup for quick arithmetic, a full page for plotting functions. Offline-first, so everything works with no account and no network.",
      features: [
        ["Popup calculator", "Click the icon, calculate, click outside and it's gone."],
        ["Curve overlay", "Five rotating colours; the cursor reads every visible curve at once."],
        ["Plot presets", "16 growth, soft-cap and economy curves, each applied with a sensible viewport."],
        ["Property readout", "Range extremes, inverse threshold lookup and growth multiples, as numbers."],
      ],
      privacy:
        "All calculation happens locally. A snapshot reaches your Google Drive (drive.appdata) only after you authorise it; without authorisation everything still works.",
    },
  },
];
