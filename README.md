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

## 加一个产品

在 `products.js` 的 `PRODUCTS` 数组末尾加一项：

```js
{
  slug: "newsletter",        // 目录名 + URL 锚点，全站唯一
  name: "Newsletter",
  group: "extension",        // app | extension，决定左栏分组
  platform: "chrome",        // windows | chrome
  version: "1.0.0",
  status: "released",        // released | store
  icon: "assets/img/newsletter/icon.png",
  links: {
    download: "",            // 有就渲染下载按钮
    store: "",               // status 为 store 时用这个
    source: "https://github.com/yabhit/xxx",
  },
  shots: ["assets/img/newsletter/shot-1.png"],
  zh: { tagline: "", intro: "", features: [["名称", "描述"]], privacy: "" },
  en: { tagline: "", intro: "", features: [["Name", "Desc"]], privacy: "" },
}
```

`status` 改成 `store` 并填上 `store` 链接，按钮会自动从「下载」变成「添加到 Chrome」。不用动模板。

## 换截图

按 `assets/img/<slug>/shot-1.png` 命名，同名覆盖即可。

- 尺寸 1280×800（Chrome 商店同规格，以后上架直接复用）
- 页面按 16:10 裁切显示（`object-fit: cover`），比例不一致的图也能放，但会裁掉一部分
- `shots` 是数组，给几张就横向滑动几张

## 填赞助链接

改 `SITE.support.channels` 里各渠道的 `href`。留空显示为虚线「即将开放」状态。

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
