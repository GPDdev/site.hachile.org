# The Hachile Project

<div align="center"><img alt="Checks: browser verified" src="https://img.shields.io/badge/checks-browser%20verified-blue"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green"><img alt="Version: 2.0.4" src="https://img.shields.io/badge/version-2.0.4-lightgrey"><img alt="Language: HTML and CSS" src="https://img.shields.io/badge/language-HTML%20%2F%20CSS-orange"></div>

[访问网站](https://site.hachile.org/)

## 目录

- [介绍](#介绍)
- [本地预览](#本地预览)
- [维护](#维护)
- [参与贡献](#参与贡献)
- [许可证](#许可证)

## 介绍

这是 Hachile 站群的目录页，以一棵树串联个人身份、创作、社群和档案。纸色底纹、原创植物线稿和分枝式目录构成页面主体，静态页面托管在 GitHub Pages。

- **枝叶**：52 个站点按四组分枝排列，树上的分组文字可直接跳转到相应目录。
- **根**：保留 Hachile 关于身份、连接、连续性与数字化的宗旨。
- **年轮**：展示最近五次更新，使用原生折叠区域保留全部历史日志。

目录在原位置用纯文字标记隐藏的站点数量，保留总计。新增或调整隐藏项时，同步检查 `_data/hidden-sites.json` 中用于巡检的域名和 `data-hidden-count` 计数。隐藏条目不生成链接，也不能从目录的站内助手中打开。

目录主体使用 HTML、CSS 和本地 SVG，支持手机、键盘导航与减少动态效果的系统偏好，关闭 JavaScript 仍可完整浏览。

## 本地预览

不需要安装依赖。在仓库根目录运行：

```sh
python -m http.server 8000
```

打开 [本地预览](http://localhost:8000/)。目录没有构建步骤。站点助手只接受已收录站点的 HTTPS 来源，本地预览可用 Node.js 运行问答测试。

## 维护

| 文件 | 用途 |
| --- | --- |
| `index.html` | 分组入口、站点目录、宗旨和更新日志 |
| `style.css` | 纸张与植物主题、响应式布局及键盘焦点样式 |
| `assets/hachile-tree.svg` | 首页树形插画 |
| `assets/roots.svg`、`assets/rings.svg`、`assets/leaf.svg` | 树根、年轮和站点图标 |
| `CNAME` | GitHub Pages 自定义域名 |

更新日志与 [Home](https://home.hachile.org/#changelog) 使用相同版本号和内容。新增网站时，将名称、简介和入口加入对应的 `.branch-sites`，并更新目录中的站点数量。新增日志放入 `.recent-releases`，超过五条的记录移入 `.history`，保留已有历史内容。

发布前检查 320、390、768、1024 和 1440 像素宽度下的页面，确认没有横向溢出；检查四个树上入口、所有站点地址、图片加载，以及使用 Tab 和 Enter 展开历史记录的行为。GitHub Pages 从 `main` 分支根目录发布。

### Hachi 站点助手

Home 2.0 的访客可以问 Hachi 哪里能找到精选作品。从门户或 Home 打开 Hachi 提供的 Home 链接时，会保留八种语言对应的路径和手机版路径。助手的对话使用中文或英语。

UniGun 内的助手只展示校园工作台和应用中心收录站点的对话与链接。其他站点的历史仍保存在原浏览器中。调整 UniGun 应用目录时，请同步核对 `guide/sites.mjs` 的 `studentSites`。

使用助手的站点在正文结束前引用同一份带 SHA-384 校验的 `/guide/embed-v1.js`。聊天窗口由 Site 的 `/guide/` 页面提供。新增站点时，先在 `guide/sites.mjs` 登记正式域名、双语简介、常见提问和来源，再在 `guide/robot.mjs` 配置装饰。复用首页的脚本标签，并在发布前运行 `node --test test/guide.test.mjs`。如果修改加载脚本，需同时更新各站的完整性校验值。

同济维权网只在 Site 提供目录入口和双语说明，不在维权网页面嵌入跨站助手，也不加入 UniGun 应用目录。

提问在浏览器内处理。助手先用中英文样例匹配问题，按需读取 Terminal 的公开站点索引或 Status 的检查结果。设备上已有适用的浏览器语言模型时，可根据查到的原文组织回答。索引请求不附带对话、账号、表单内容或页面查询参数。

同一浏览器中的对话存放在 Site 来源的 localStorage 中。打开助手或继续提问时，只读取最近 30 天内的 24 轮对话，并清理过期内容。点击垃圾桶并确认即可清空各站记录。禁用浏览器存储时仅在当前页面保留对话。

## 参与贡献

欢迎通过 [Issues](https://github.com/GPDdev/site.hachile.org/issues) 报告失效入口或说明错误。

## 许可证

页面代码使用 [MIT License](LICENSE)。
