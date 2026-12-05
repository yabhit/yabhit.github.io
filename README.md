# yabhit.github.io

产品介绍页。纯静态，无构建、无依赖、无统计脚本。

## 结构

```
index.html              页面骨架，基本不用改
assets/css/site.css     样式与深色模式
assets/js/products.js   ← 唯一的维护入口：文案、链接、截图、赞助渠道
assets/js/site.js       渲染逻辑，一般不用碰
assets/img/<slug>/      每个产品一个目录：icon.png + shot-1..3.png
.nojekyll               阻止 GitHub Pages 跑 Jekyll
```

布局：顶栏 56px 固定（品牌 + 赞助 + GitHub + 语言），内容单栏 920px 居中，底部 86px 产品栏固定，四个产品横向排列、点击切换。

## 加一个产品

在 `products.js` 的 `PRODUCTS` 数组末尾加一项：

```js
{
  slug: "newsletter",        // 目录名 + URL 锚点，全站唯一
  name: "Newsletter",
  short: { zh: "一句话", en: "One line" },   // 底部产品栏里显示，控制在 10 字内
  platform: "chrome",        // windows | chrome
  version: "1.0.0",
  status: "released",        // released | store
  icon: "assets/img/newsletter/icon.png",
  links: {
    download: "",            // 有就渲染下载按钮
    store: "",               // status 为 store 时用这个
  },                            // 都没有则显示「即将开放」
  shots: ["assets/img/newsletter/shot-1.png"],
  zh: { tagline: "", intro: "", features: [["名称", "描述"]], privacy: "" },
  en: { tagline: "", intro: "", features: [["Name", "Desc"]], privacy: "" },
}
```

`status` 改成 `store` 并填上 `store` 链接，按钮会自动从「下载」变成「添加到 Chrome」。不用动模板。

源码不公开，页面上没有源码入口，别加 `source` 字段。

## 分发渠道

所有外发产物集中放在公开仓库 [yabhit/downloads](https://github.com/yabhit/downloads)，每个产品一个 tag 命名空间。源码仓库保持私有。

| 类型 | 渠道 | `links` 填什么 |
|---|---|---|
| Chrome 扩展 | Chrome 商店 | `store` + `status: "store"` |
| Windows 软件 | `yabhit/downloads` | `download` 填资产直链 |

直链格式：

```
https://github.com/yabhit/downloads/releases/download/<tag>/<asset>
```

FileGrid 的实例：

```
https://github.com/yabhit/downloads/releases/download/filegrid-v1.2.2/filegrid-v1.2.2-windows-amd64.zip
```

**不要用 `releases/latest`**：它指向整个仓库最近发布的那一个 Release，产品多了会指错软件。

私有仓库的 Release 链接不能用，访客未登录一律 404。

## 换截图

按 `assets/img/<slug>/shot-1.png` 命名，同名覆盖即可。

- 尺寸 1280×800（Chrome 商店同规格，以后上架直接复用）
- 页面按 16:9 裁切显示（`object-fit: cover`），比例不一致的图也能放，但会裁掉一部分
- `shots` 是数组，给几张就出现左右箭头和圆点，点击切换

## 填赞助链接

已填：爱发电、Ko-fi。留空则显示为虚线不可点状态。说明文字在 `SITE.support.note`，鼠标悬停时才显示。

海外渠道需要 PayPal：Ko-fi 和 Buy Me a Coffee 都通过 Stripe 或 PayPal 收款，而 Stripe 不支持中国大陆主体。

## 本地预览

```bash
cd E:/CodexElse/GitProduct
python -m http.server 8123
```

打开 http://127.0.0.1:8123/ 。直接双击 `index.html` 也能看，但 `file://` 下部分浏览器行为不同，以 http 为准。

## 部署到 GitHub Pages

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/yabhit/yabhit.github.io.git
git push -u origin main
```

仓库名必须是 `yabhit.github.io`，站点地址才是 `https://yabhit.github.io/`。

推送后在仓库 Settings → Pages 里确认 Source 是 `main` 分支 `/root`。首次生效约需 1 分钟。

## 已知取舍

- **没有 `/en/` 独立目录**：双语靠 `?lang=` 切换重渲染，英文版不单独累积 SEO 权重。个人项目维护两套 HTML 不值。
- **语言自动识别**：`?lang=` 优先，其次 localStorage 里的手动选择，其次 `navigator.languages`。中文环境默认中文，其余默认英文。
- **截图懒加载**：第一张 `eager`，其余 `lazy`。
