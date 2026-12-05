# GitProduct — yabhit 产品页（L1）

> 上级 L1：`E:\CodexElse\AGENTS.md`（「对外发布」节）｜全局 L1：`E:\AI\shared\AGENTS.md`

## 这是什么

<https://yabhit.github.io/> 的源码。纯静态，无构建，无依赖，396KB。

目录名是 `GitProduct`，远端仓库是 `yabhit/yabhit.github.io`（`origin` 已指向）。改目录名不影响部署，但别改，重构没收益。

## 文件分工

| 文件 | 作用 |
|---|---|
| `index.html` | 骨架，末尾三处 `?v=` 是缓存版本号 |
| `assets/js/products.js` | **唯一维护入口**：文案、链接、截图、赞助渠道 |
| `assets/js/site.js` | 渲染与交互，一般不动 |
| `assets/css/site.css` | 样式与深色模式 |
| `assets/img/<slug>/` | 每产品一个目录：`icon.png` + `shot-N.png` |

## 布局

顶栏 56px 固定（品牌 + 赞助 + GitHub + 语言）→ 内容单栏 920px 居中 → 底部产品栏 86px 固定（四张卡片，点击切换）。

## 改完必做三件

1. `index.html` 里三处 `?v=` 版本号一起加一档 —— 不改就会有人看到旧 CSS/JS
2. `git push`
3. 等约 40 秒，`curl -s -o /dev/null -w "%{http_code}" https://yabhit.github.io/` 必须是 200

## 铁律

- ⛔ **不加源码入口**：源码不公开，`links.source` 字段保留会直接渲染出按钮
- ⛔ **不用私有仓库的 Release 链接**：未登录访客一律 404
- ⛔ **不用 `releases/latest`**：它指向最近发布的那一个，产品多了会指错
- ⛔ 未上架的扩展不挂 crx 直链，按钮显示「即将开放」
- 截图 1280×800，命名 `shot-1.png` 起，`shots` 数组给几张就出几张切换
- 加产品只改 `products.js`，⛔ 动模板

## 已知未完成

| 项 | 说明 |
|---|---|
| TagBranch 截图 | `shots: []`，显示虚线占位 |
| LightNotes 截图 | 原有图暴露调试笔记，已撤，等正式图 |
| 三个扩展上架 | 上架后改 `status: "store"` + `links.store` |

## 数据字段说明

见 `README.md`。
