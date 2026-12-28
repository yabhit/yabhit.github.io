/* 站点唯一需要维护的文件。新增产品 = 在 PRODUCTS 里加一项。 */

const SITE = {
  brand: "yabhit",
  github: "https://github.com/yabhit",
  year: 2026,
  hero: {
    title: {
      zh: "小而完整的工具，长期维护。",
      en: "Fewer features, finished properly.",
    },
    sub: {
      zh: "浏览器扩展与本地软件。不需要账号，不收集数据，数据保存在本地。",
      en: "Browser extensions and local-first tools. No accounts, no telemetry, your data stays on your device.",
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
    store: { zh: "添加到 Chrome", en: "Add to Chrome" },
    pending: { zh: "即将开放", en: "Coming soon" },
  },
  labels: {
    version: { zh: "版本", en: "v" },
    changelog: { zh: "更新日志", en: "Changelog" },
    changelogMore: { zh: "查看更早版本", en: "Show older versions" },
    changelogLess: { zh: "收起更早版本", en: "Hide older versions" },
    changelogLatest: { zh: "最新", en: "Latest" },
    privacy: { zh: "隐私与数据", en: "Privacy & data" },
    screenshots: { zh: "截图", en: "Screenshots" },
    placeholder: { zh: "截图待补充", en: "Screenshot pending" },
    distribution: {
      title: { zh: "分发方式", en: "Distribution" },
      body: {
        zh: "目前通过 GitHub Releases 分发。上架 Chrome 商店后，这里的按钮会自动变成「添加到 Chrome」。",
        en: "Shipped through GitHub Releases for now. Once a product is listed on the Chrome Web Store, its button becomes Add to Chrome.",
      },
    },
  },
  support: {
    note: {
      zh: "如果这些工具帮到了你，欢迎赞助支持它们持续更新。",
      en: "If these tools help you, consider supporting their ongoing development.",
    },
    title: { zh: "这些工具免费，也会一直免费。", en: "Free to use, free to stay" },
    body: {
      zh: "没有功能阉割，也没有收费计划。如果它们为你省下了时间，欢迎请作者喝杯咖啡，支持后续的开发与维护。",
      en: "No locked features, no plan to charge. If these tools save you time, consider buying the developer a coffee to support ongoing work.",
    },
    channels: [
      { id: "afdian", label: { zh: "爱发电", en: "Afdian" }, href: "https://afdian.com/item/9e24d5f4ed9b11f1b24552540025c377" },
      { id: "kofi", label: { zh: "Ko-fi", en: "Ko-fi" }, href: "https://ko-fi.com/yabhit" },
    ],
  },
  footer: {
    copyright: { zh: "保留所有权利。", en: "All rights reserved." },
    trademark: {
      zh: "Chrome 是 Google LLC 的商标。",
      en: "Chrome is a trademark of Google LLC.",
    },
    usage: {
      zh: "软件著作权归作者所有。可免费使用（含个人与工作用途），也欢迎把官方页面分享给需要的人；未经许可，请勿破解、篡改、二次打包或付费转售。商业分发或合作欢迎联系。",
      en: "Copyright in the software belongs to the author. Free to use, including for work. Feel free to share the official page. Please do not crack, tamper with, repackage or resell it without permission — get in touch for commercial distribution or partnership.",
    },
    disclaimer: {
      zh: "软件持续维护与更新；第三方平台上的下载与使用以其自身条款为准。",
      en: "Actively maintained and updated. Downloads from third-party platforms are subject to their own terms.",
    },
    contact: { zh: "联系", en: "Contact" },
  },
};

const PRODUCTS = [
  {
    slug: "filegrid",
    short: { zh: "文件网格 + 工作台", en: "Grid + workbench" },
    name: "FileGrid",
    group: "app",
    platform: "windows",
    version: "2.0.6",
    status: "released",
    icon: "assets/img/filegrid/icon.png",
    links: {
      download: "https://github.com/yabhit/downloads/releases/download/filegrid-v2.0.6/filegrid-v2.0.6-windows-amd64.zip",
    },
    downloads: { repo: "yabhit/downloads", assetPrefix: "filegrid-" },
    changelog: { repo: "yabhit/downloads", path: "filegrid/changelog.json" },
    shots: {
      zh: [
        "assets/img/filegrid/shot-1.png",
        "assets/img/filegrid/shot-2.png",
        "assets/img/filegrid/shot-3.png",
        "assets/img/filegrid/shot-4.png",
        "assets/img/filegrid/shot-5.png",
        "assets/img/filegrid/shot-6.png",
      ],
      en: [
        "assets/img/filegrid/en/shot-1.png",
        "assets/img/filegrid/en/shot-2.png",
        "assets/img/filegrid/en/shot-3.png",
        "assets/img/filegrid/en/shot-4.png",
        "assets/img/filegrid/en/shot-5.png",
        "assets/img/filegrid/en/shot-6.png",
      ],
    },
    zh: {
      tagline: "一个窗口装下文件操作和项目入口",
      intro:
        "一个窗口装下文件操作和项目入口。「网格」把 1–9 个文件夹并排摆好：跨格拖拽即移动、按住 Shift 即复制，批量重命名、压缩解压、预览与右键菜单整理都在里面；「工作台」给每个项目一页看板，文件夹、网址、固定程序、流程步骤、待办与进度集中摆放。两者共用同一个本地服务，左上角一键切换；数据保存在本地，便携，不需要安装任何运行库。",
      features: [
        ["多格并排", "1–9 格自由拆分合并，拖边界线整线联动；每格可挂多个页签，各自记住浏览位置。"],
        ["跨格拖放", "拖过去即移动，按住 Shift 拖即复制；拖到非目录的格子会被拒绝并提示。"],
        ["预览与压缩解压", "选中即在下方预览图片、文本、代码、Markdown、PDF、Office 与压缩包；右键直接压缩为 zip 或解压，不用另装压缩软件。"],
        ["批量重命名与右键菜单整理", "多选后按规则链改名，改前有预览、改后可整批撤销；系统右键菜单可删减、收进子菜单或按文件类型限定生效。"],
        ["项目工作台", "每个项目一页：文件夹、文件、网络路径、网址、固定程序五类入口统一摆放，卡片 / 列表 / 标签三种视图，可打标签跨工作台索引。"],
        ["流程、待办与进度", "流程步骤四态流转、待办勾选、进度自动聚合；常用布局可存成模板，公共资源组跨项目同步。"],
      ],
      privacy:
        "本地优先：界面只在 127.0.0.1:24500 提供，文件操作限于你在格子里打开并操作的目录。联网仅用于检查版本更新（默认每天一次，可在设置中关闭）、你确认后从 GitHub Releases 下载新版，以及为工作台里的网址获取站点图标。不收集、不上传你的文件与使用数据，无遥测。配置、工作台布局与更新记录写在 exe 同目录的 JSON 文件里，删掉这个文件夹就清干净。",
    },
    en: {
      tagline: "One window for file work and project entry points",
      intro:
        "One window for both file work and project entry points. The Grid lays out 1–9 folders side by side: drag across panes to move, Shift-drag to copy, with batch rename, zip/unzip, preview and context-menu cleanup built in. The Workbench gives each project its own board for folders, URLs, pinned apps, workflow steps, to-dos and progress. Both share one local service and switch with one click in the top-left corner — local-first, portable, no runtime to install.",
      features: [
        ["Grid layout", "1–9 panes, free split and merge; drag a border and the whole line follows. Each pane keeps its own tabs and its own place."],
        ["Cross-pane drag", "Drag moves, Shift-drag copies; dropping on a non-folder pane is refused."],
        ["Preview & zip", "Select a file to preview images, text, code, Markdown, PDF, Office files and archives below; right-click to zip or unzip with no extra software."],
        ["Batch rename & menu cleanup", "Rule chains with a preview before and one-click undo after; trim or nest shell menu entries, scoped by file type."],
        ["Project Workbench", "One board per project: folders, files, network paths, URLs and pinned apps in Card, List or Tag view, with tags and a cross-workspace index."],
        ["Workflow, to-dos & progress", "Four-state steps, checkable to-dos and automatic progress rollup; save layouts as templates and share resource groups across projects."],
      ],
      privacy:
        "Local-first: the UI is served on 127.0.0.1:24500 only, and file access is limited to folders you open and act on. Network access is used only for version checks (once a day by default, can be disabled in settings), downloading an update from GitHub Releases after you confirm, and fetching site icons for URLs you add to the Workbench. No telemetry, and your files and usage data are never collected or uploaded. Settings, Workbench layouts and update state live in JSON files next to the exe — deleting the folder removes every trace.",
    },
  },
  {
    slug: "lifeledger",
    short: { zh: "生活与财务档案", en: "Life & ledger vault" },
    name: "LifeLedger",
    group: "app",
    platform: "Android · Windows",
    version: "0.1.0",
    status: "released",
    icon: "assets/img/lifeledger/icon.png",
    links: {
      download: "https://github.com/yabhit/downloads/releases/download/lifeledger-v0.1.0/lifeledger-v0.1.0-windows-amd64.zip",
      android: "https://github.com/yabhit/downloads/releases/download/lifeledger-v0.1.0/lifeledger-v0.1.0-android.apk",
    },
    downloads: { repo: "yabhit/downloads", assetPrefix: "lifeledger-" },
    changelog: { repo: "yabhit/downloads", path: "lifeledger/changelog.json" },
    shots: [
      "assets/img/lifeledger/shot-1.png",
      "assets/img/lifeledger/shot-2.png",
      "assets/img/lifeledger/shot-3.png",
    ],
    zh: {
      tagline: "离线优先的跨端个人生活与财务档案库",
      intro:
        "把日常轻记、瞬间照片、层级大纲、长文游记、证件资料卡与多账本收支整合进开放的纯文件 Vault。手机录入、电脑深度整理，隐私记录按项本地加密（.llenc）。",
      features: [
        ["五类统一档案", "轻记、瞬间、大纲、长文游记与资料卡统一存为开放纯文件（Markdown / JSONL / YAML）。"],
        ["多账本与 AA 双口径", "日常与旅行账本合并分析，区分个人净支出与实际现金流出，内置往来与余额校准。"],
        ["月历与未来规划", "情绪色块月历与倒计时、周期待办联动，完成后自动落入时间轴与习惯统计。"],
        ["隐私加密与多端同步", "支持 Google 云盘（最小权限 drive.file）、同 Wi-Fi 局域网自动发现扫码配对与本地同步盘。"],
      ],
      privacy:
        "无开发者服务器、无统计与广告。数据本地优先保存，敏感条目在落盘前本地加密（.llenc）。仅在您主动启用同步时才会联网，数据写入您选择的同步目标：Google 云盘（drive.file 权限读写专属 LifeLedger 文件夹，userinfo.email 用于显示当前已连接账号）、同局域网设备、本地同步文件夹，或您自行配置的 WebDAV / S3 服务。完整条款见 https://yabhit.github.io/lifeledger/privacy.html 。",
    },
    en: {
      tagline: "Offline-first personal life and finance archive",
      intro:
        "Unifies daily logs, photos, outlines, long-form journals, document cards, and multi-book ledgers in an open plain-file Vault for Android and Windows. Sensitive items are encrypted locally (.llenc).",
      features: [
        ["Five unified record types", "Logs, moments, outlines, articles, and document cards stored as open Markdown, JSONL, and YAML."],
        ["Multi-book & AA dual metrics", "Merge daily and trip ledgers with separate personal net expense and actual cash outflow."],
        ["Calendar & planning", "Mood-coded pixel calendar linked to countdowns, recurring tasks, and habit stats."],
        ["Local encryption & sync", "Sync via Google Drive (drive.file), zero-config LAN discovery with QR pairing, or local sync folders."],
      ],
      privacy:
        "No developer server, no analytics, no ads. Data is stored locally first and sensitive items are encrypted before write (.llenc). Network access happens only when you enable sync, writing to the target you choose: Google Drive (drive.file for its own LifeLedger folder, userinfo.email to show the signed-in account), devices on your local network, local sync folders, or a WebDAV / S3 endpoint you configure yourself. Full policy: https://yabhit.github.io/lifeledger/privacy.html",
    },
  },
  {
    slug: "lightnotes",
    short: { zh: "极简 Markdown 笔记", en: "Minimal Markdown" },
    name: "LightNotes",
    group: "extension",
    platform: "chrome",
    version: "1.2.10",
    status: "store",
    icon: "assets/img/lightnotes/icon.png",
    links: {
      store: "https://chromewebstore.google.com/detail/lightnotes/bjjccnkonhlfkhdgjinikmideahcnnmb",
    },
    shots: ["assets/img/lightnotes/shot-1.png", "assets/img/lightnotes/shot-2.png"],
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
        "权限：storage、unlimitedStorage 存本地笔记，identity 仅用于 Google 授权，clipboardRead 仅用于你主动粘贴或复制笔记内容。笔记以 .md 形式存在扩展本地存储；开启同步后写入你自己的 Google Drive，drive.file 范围只能访问本扩展创建的文件，中间没有第三方服务器。卸载扩展或删除 Drive 中的文件夹即清除数据。",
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
        "Permissions: storage and unlimitedStorage hold notes locally, identity is used only for Google authorisation, clipboardRead only when you paste or copy note content yourself. Notes are .md files in extension storage; with sync on they go to your own Google Drive under the drive.file scope, which reaches only files this extension created. No third-party server sits in between. Uninstalling the extension or deleting the Drive folder clears the data.",
    },
  },
  {
    slug: "tagbranch",
    short: { zh: "网址归到书签树", en: "URLs into a tree" },
    name: "TagBranch",
    group: "extension",
    platform: "chrome",
    version: "1.0.1",
    status: "store",
    icon: "assets/img/tagbranch/icon.png",
    links: {
      store: "https://chromewebstore.google.com/detail/tagbranch/nkbohdcnifaapdkfafmehcgmfambloba",
    },
    shots: [
      "assets/img/tagbranch/shot-1.png",
      "assets/img/tagbranch/shot-2.png",
      "assets/img/tagbranch/shot-3.png",
    ],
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
        "权限：storage、alarms 管理本地状态，tabs、activeTab 读取当前页标题与网址，favicon 取站点图标，identity 用于 Google 授权，bookmarks 仅在你授权后才读取；检测链接是否有效时才申请站点访问权限，仅请求你选中的网址。书签树与网址存在本地；开启同步后写入你自己的 Google Drive（drive.appdata），不经过第三方。删除本地数据或 Drive 中的应用数据即清除。",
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
        "Permissions: storage and alarms for local state, tabs and activeTab to read the current page's title and URL, favicon for site icons, identity for Google authorisation, bookmarks only after you grant it; site access is requested only when you run the dead-link check, and only the URLs you selected are requested. The tree and its URLs live locally; with sync on they go to your own Google Drive under drive.appdata, with no third party involved. Clearing local data or the Drive app data removes them.",
    },
  },
  {
    slug: "calcscope",
    short: { zh: "浮窗计算器", en: "Popup calculator" },
    name: "CalcScope",
    group: "extension",
    platform: "chrome",
    version: "0.1.1",
    status: "released",
    icon: "assets/img/calcscope/icon.png",
    links: {},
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
        "权限：storage 存计算历史与曲线，alarms 用于定时同步，identity 用于 Google 授权。所有计算在本地完成，表达式和结果不外发。汇率面板刷新时会向 open.er-api.com 请求公开汇率（不携带表达式或历史），失败时使用内置基线。仅在授权后把快照写入你自己的 Google Drive（drive.appdata）；未授权时，除刷新汇率外不联网。",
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
        "Permissions: storage keeps history and curves, alarms drives periodic sync, identity handles Google authorisation. Every calculation runs locally — expressions and results are never sent anywhere. Refreshing the currency panel fetches public rates from open.er-api.com (no expressions or history attached), falling back to built-in baseline rates. A snapshot reaches your own Google Drive (drive.appdata) only after you authorise it; without that, the extension makes no network requests apart from rate refreshes.",
    },
  },
];
