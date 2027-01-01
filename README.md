# The Hachile Project

<div align="center"><img alt="Checks: browser verified" src="https://img.shields.io/badge/checks-browser%20verified-blue"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green"><img alt="Version: 2.5.2" src="https://img.shields.io/badge/version-2.5.2-lightgrey"><img alt="Language: HTML, CSS and JavaScript" src="https://img.shields.io/badge/language-HTML%20%2F%20CSS%20%2F%20JS-orange"></div>

[开始漫游](https://site.hachile.org/)　[完整站点索引](https://status.hachile.org/#directory)　[更新日志](https://status.hachile.org/#changelog)

## 目录

- [介绍](#介绍)
- [本地预览](#本地预览)
- [维护](#维护)
- [参与贡献](#参与贡献)
- [许可证](#许可证)

## 介绍

清晨，橘猫坐在上海的红瓦屋顶上。午后，梧桐叶落在校园湖面。到了午夜，橘猫在天文台的相册旁睡着了。上下翻过这三页插画，可以直接打开 43 个站点。

| 页面 | 入口 |
| --- | --- |
| [我的各种主页](https://site.hachile.org/#morning) | 14 个，包含实验室、像素车站、地球仪、博客和个人作品 |
| [同济相关](https://site.hachile.org/#campus) | 20 个，包含 UniGun 本站、应用中心的 18 个站点和同济维权网。同济模拟器只列一次 |
| [我的其他站点](https://site.hachile.org/#observatory) | 9 个，包含论坛、社群、社群地图、友人簿、邮箱、日报、[区划图志](https://map.hachile.org/)、项目进度和机器人 |

滚轮、触屏上下滑动、方向键和 Page Up / Page Down 都能翻页。手机上单指慢滑一小段也能翻页。放大文字后，超过一屏的章节可以逐行滚动阅读。点右边的圆点可以直达某一幕，右上角可以暂停动画。使用系统的减少动态效果设置时，动画默认暂停。关闭脚本也能滚动浏览和打开所有展品。

[区划图志](https://map.hachile.org/) 支持切换城市，也可以按地名或代码跨城查询全国各地的街道、乡镇和村居。可切换普通地图和卫星影像，叠加各级区划，或单独查阅历史图层。港澳台按当地公开资料分层收录。上海另有规划资料和部分乡村档案，可以查找部分自然村和村民小组。

最后一幕通往 [Status 的完整目录](https://status.hachile.org/#directory)。站点搜索、运行状态、自述全文和历次更新都在 Status 查看。

## 本地预览

在仓库根目录运行以下命令，再打开 [本地展览](http://localhost:8000/)。

```sh
python -m http.server 8000
```

静态页面无需构建，GitHub Pages 从 `main` 分支根目录发布。站点助手只接受已收录站点的 HTTPS 来源。

## 维护

| 文件 | 用途 |
| --- | --- |
| `index.html` | 三页插画、分组链接和末页的 Status 入口 |
| `style.css` | 原生纵向滚动吸附、插画裁切、排版及淡入动画 |
| `journey.js` | 章节导航、时钟、键盘翻页、暂停和 Canvas 场景动画 |
| `assets/` | WebP 插画、橘猫标志、本地字体与授权文件 |
| `_data/showcase.html` | 供 Status 同步的公开目录、自述全文与更新历史 |
| `_data/hidden-sites.json` | 额外巡检清单，展示页不加载 |
| `CNAME` | GitHub Pages 自定义域名 |

更换入口时，先确认新地址属于公开站点，同步更新 `test/guide.test.mjs` 中的分组和顺序。动效以插画左上角为原点，按 640 × 360 的坐标绘制，随图片的实际尺寸及 `object-position` 对齐。更换标题时请检查 `titles.woff2` 字体子集是否包含全部用字。

新增站点时，将名称、链接和描述加入 `_data/showcase.html` 的相应 `.branch-sites`，并更新总数。隐藏条目仅记录数量，保持 `data-hidden-count` 和隐藏清单一致。新版本和 [Home](https://home.hachile.org/) 使用同一条中文日志，`.recent-releases` 保留最新五条，其余移到 `.history`。保留 `#directory`、`#purpose`、`#changelog` 三个区块供 [Status 的同步脚本](https://github.com/GPDdev/status.hachile.org/blob/main/scripts/sync-showcase.mjs) 读取。展页只加载精选内容。

发布前请运行 `node --test test/guide.test.mjs`，检查各章入口、最后的索引链接、隐私边界和 Hachi 引导。桌面及窄屏下还需测试连续上下翻页、键盘焦点、动效暂停、减少动态效果和无脚本阅读。

### Hachi 站点助手

在 Status 的「认识我」里打开 [Hachile ID](https://id.hachile.org/)，可以翻看五张身份卡。Hachi 在这个站点佩戴名牌，可直接定位到指定卡片。打开助手给出的本站链接时，当前语言和卡片锚点都会保留。

在 Site 或 Home 问 Hachi 怎么申请友链、在哪里留言、如何反馈问题或使用 UniGun 登录，助手会给出 [Hachile Forum](https://forum.hachile.org/) 的对应分区或指南。论坛本身不加载 Hachi。论坛作者可以在[我的帖子](https://forum.hachile.org/#/mine)删除自己的主题。原主页的公开留言已移入论坛，删除迁入的留言请用发布时的浏览器打开 [Home 的「管理我的留言」](https://home.hachile.org/#discussion-archive)。从门户或 Home 打开 Hachi 提供的 Home 链接时，会保留八种语言对应的路径和手机版路径。助手的对话使用中文或英语。

UniGun 内的助手只展示校园工作台和应用中心收录站点的对话与链接。其他站点的历史仍保存在原浏览器中。调整 UniGun 应用目录时，请同步核对 `guide/sites.mjs` 的 `studentSites`。

使用助手的站点在正文结束前引用同一份带 SHA-384 校验的 `/guide/embed-v1.js`。聊天窗口由 Site 的 `/guide/` 页面提供。新增站点时，先在 `guide/sites.mjs` 登记正式域名、双语简介、常见提问和来源，再在 `guide/robot.mjs` 配置装饰。复用首页的脚本标签，并在发布前运行 `node --test test/guide.test.mjs`。如果修改加载脚本，需同时更新各站的完整性校验值。

同济维权网只在 Site 提供目录入口和双语说明，不在维权网页面嵌入跨站助手，也不加入 UniGun 应用目录。

提问在浏览器内处理。助手先用中英文样例匹配问题，按需读取 Terminal 的公开站点索引或 Status 的检查结果。设备上已有适用的浏览器语言模型时，可根据查到的原文组织回答。索引请求不附带对话、账号、表单内容或页面查询参数。

同一浏览器中的对话存放在 Site 来源的 localStorage 中。打开助手或继续提问时，只读取最近 30 天内的 24 轮对话，并清理过期内容。点击垃圾桶并确认即可清空各站记录。禁用浏览器存储时仅在当前页面保留对话。

## 参与贡献

欢迎通过 [Issues](https://github.com/GPDdev/site.hachile.org/issues) 报告失效入口或说明错误。

## 许可证

页面代码使用 [MIT License](LICENSE)。插画由 OpenAI ImageGen 为本站生成。随站提供的 [Noto Serif SC](assets/NotoSerifSC-OFL.txt) 和 [La Belle Aurore](assets/LaBelleAurore-OFL.txt) 字体子集遵循各自的 SIL Open Font License 1.1。
