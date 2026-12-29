# The Hachile Project

<div align="center"><img alt="Checks: browser verified" src="https://img.shields.io/badge/checks-browser%20verified-blue"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green"><img alt="Version: 2.4" src="https://img.shields.io/badge/version-2.4-lightgrey"><img alt="Language: HTML, CSS and JavaScript" src="https://img.shields.io/badge/language-HTML%20%2F%20CSS%20%2F%20JS-orange"></div>

[翻看明信片](https://site.hachile.org/)　[写在背面](https://site.hachile.org/#purpose)　[站点索引](https://site.hachile.org/#directory)

## 目录

- [介绍](#介绍)
- [本地预览](#本地预览)
- [维护](#维护)
- [参与贡献](#参与贡献)
- [许可证](#许可证)

## 介绍

从上海的像素车站出发，翻看五张介绍个人网站的插画明信片。选一枚邮票或按左右方向键切换场景，手机上也可以左右滑动。点画面上的车票即可访问原站。

- **写在背面**　读一封给访客的信，看看 Hachile 这个名字的由来。
- **站点索引**　按四个分类浏览，或按名称、域名和简介搜索全部 49 个公开入口。
- **更新日志**　展开后显示最近五次更新，更早的记录保留在内层折叠区。运行情况由 [Status](https://status.hachile.org/) 提供。

全站共收录 56 个站点。目录在原位置用纯文字标记隐藏的站点数量，保留总计。新增或调整隐藏项时，同步检查 `_data/hidden-sites.json` 中用于巡检的域名和 `data-hidden-count` 计数。隐藏条目不生成链接，也不能从目录的站内助手中打开。

静态页面使用本地插画和字体，遵循系统的减少动态效果偏好。关闭 JavaScript 时，五张明信片和四组链接依次排列，仍可阅读、访问和展开日志。

## 本地预览

可在仓库根目录用 Python 启动静态服务器。

```sh
python -m http.server 8000
```

打开 [本地预览](http://localhost:8000/)。目录没有构建步骤。站点助手只接受已收录站点的 HTTPS 来源，本地预览可用 Node.js 运行问答测试。

## 维护

| 文件 | 用途 |
| --- | --- |
| `index.html` | 五张明信片、访客信、分组入口和更新日志 |
| `style.css` | 插画构图、邮票齿孔、航空信封边框、响应式布局和焦点样式 |
| `postcards.js` | 翻页、邮票选择、手势、键盘操作与索引检索 |
| `assets/` | WebP 插画与缩略图、纸飞机和邮戳 SVG、本地字体与授权文件 |
| `guide/sites.mjs` | Hachi 的站点问答，包括 Home 精选内容的刷新方式和论坛分区入口 |
| `CNAME` | GitHub Pages 自定义域名 |

更新日志与 [Home](https://home.hachile.org/#changelog) 使用相同版本号和内容。新增网站时，将名称、简介和入口加入对应的 `.branch-sites`，并更新目录中的站点数量。新增日志放入 `.recent-releases`，超过五条的记录移入 `.history`，保留已有历史内容。

修改展品时，在 `.collection` 下维护 `.scene`，为每张 `name.webp` 配一张同目录的 `name-small.webp`。邮票标签取自标题，明信片背面的邮票跟随当前展品。更换标题时需检查本地字体子集是否包含新字。

[Status 的同步脚本](https://github.com/GPDdev/status.hachile.org/blob/main/scripts/sync-showcase.mjs) 会读取 `#directory`、`#purpose` 和 `#changelog`。请保留分组标题的 ID、`.site-link` 锚点和各节的标题结构。搜索与切换功能只在 Site 加载。

发布前检查手机、平板与桌面布局，确认插画加载、邮票切换、站点搜索、键盘导航、历史记录及无脚本浏览可用。GitHub Pages 从 `main` 分支根目录发布。

### Hachi 站点助手

在「认识我」里打开 [Hachile ID](https://id.hachile.org/)，可以翻看五张身份卡。Hachi 在这个站点佩戴名牌，可直接定位到指定卡片。打开助手给出的本站链接时，当前语言和卡片锚点都会保留。

在 Site 或 Home 问 Hachi 怎么申请友链、在哪里留言、如何反馈问题或使用 UniGun 登录，助手会给出 [Hachile Forum](https://forum.hachile.org/) 的对应分区或指南。论坛本身不加载 Hachi。从门户或 Home 打开 Hachi 提供的 Home 链接时，会保留八种语言对应的路径和手机版路径。助手的对话使用中文或英语。

UniGun 内的助手只展示校园工作台和应用中心收录站点的对话与链接。其他站点的历史仍保存在原浏览器中。调整 UniGun 应用目录时，请同步核对 `guide/sites.mjs` 的 `studentSites`。

使用助手的站点在正文结束前引用同一份带 SHA-384 校验的 `/guide/embed-v1.js`。聊天窗口由 Site 的 `/guide/` 页面提供。新增站点时，先在 `guide/sites.mjs` 登记正式域名、双语简介、常见提问和来源，再在 `guide/robot.mjs` 配置装饰。复用首页的脚本标签，并在发布前运行 `node --test test/guide.test.mjs`。如果修改加载脚本，需同时更新各站的完整性校验值。

同济维权网只在 Site 提供目录入口和双语说明，不在维权网页面嵌入跨站助手，也不加入 UniGun 应用目录。

提问在浏览器内处理。助手先用中英文样例匹配问题，按需读取 Terminal 的公开站点索引或 Status 的检查结果。设备上已有适用的浏览器语言模型时，可根据查到的原文组织回答。索引请求不附带对话、账号、表单内容或页面查询参数。

同一浏览器中的对话存放在 Site 来源的 localStorage 中。打开助手或继续提问时，只读取最近 30 天内的 24 轮对话，并清理过期内容。点击垃圾桶并确认即可清空各站记录。禁用浏览器存储时仅在当前页面保留对话。

## 参与贡献

欢迎通过 [Issues](https://github.com/GPDdev/site.hachile.org/issues) 报告失效入口或说明错误。

## 许可证

页面代码使用 [MIT License](LICENSE)。插画由 OpenAI ImageGen 为本站生成。随站提供的 [Noto Serif SC](assets/NotoSerifSC-OFL.txt) 和 [La Belle Aurore](assets/LaBelleAurore-OFL.txt) 字体子集遵循各自的 SIL Open Font License 1.1。
