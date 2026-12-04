# Chenwei Cui — Game Design Portfolio

英文招聘作品集，使用 **Astro 7.4.14、Markdown Content Collections、CSS、少量 TypeScript** 静态生成。无运行时服务器、数据库、账号系统或前端框架。内容依据用户提供的 brief、两版简历、四个项目素材整理；未确认内容集中列在 `TODO_CONTENT.md`。

## 快速开始

推荐安装官方 **Node.js 24 LTS**（包含 npm）和 Git。首次打开此文件所在目录的终端：

```powershell
npm ci
npm run dev
```

打开终端输出的地址，默认是 `http://localhost:4321/portfolio/`。请使用 HTTP 预览，不要双击构建后的 HTML，也不要删除 `/portfolio/`。

```powershell
npm run build
npm run check:links
npm run preview
```

`build` 产生 `dist/`；`preview` 检查生成结果。如果终端没有 `npm`，安装 Node.js 后重新打开终端。当前交付目录已有依赖时，也可以使用 `node node_modules/astro/bin/astro.mjs dev --host 127.0.0.1`。

## 页面与结构

```text
src/
  content.config.ts              项目内容校验与集合定义
  content/projects/*.md          四个案例的元信息与正文
  data/profile.ts                姓名、联系地址、教育、工具、简历路径
  components/                    Header、Footer、ProjectCard、ProjectVisual
  layouts/Base.astro             SEO、全局布局、轻量交互
  lib/paths.ts                   为内部路径加部署 base
  pages/index.astro              纵向首页
  pages/projects/[slug].astro    静态项目详情页
  styles/global.css             基础布局、组件与交互样式
  styles/refinements.css        当前视觉主题、排版和响应式细节
  assets/fonts/                 本地托管的 WOFF2 字体
public/
  images/                       项目原始素材提取图、分享图、截图
  documents/                    英文简历 PDF 和两份公开项目文档
  fonts/                        字体的 SIL Open Font License
  play/gdim33/                  原始 Unity 导出的静态托管兼容版本
game-assets/gdim33/             压缩游戏原始资源，构建时自动解压
scripts/check-links.mjs          构建产物、链接、锚点和资源校验
.github/workflows/deploy.yml     main 分支自动部署
astro.config.mjs                 site、base 和静态输出
```

首页依次为 Hero、Selected Projects、Design Thinking、Production & Leadership、Experience、About & Contact。四个项目有可直接访问的独立路径，章节数量按已有实际内容设置，未确认的日期与待补材料提示不显示在网页中。案例目录、下一项目链接、手机菜单、锚点导航、滚动进入过渡、减弱动效偏好和键盘焦点均已实现。Mystic Clues 有规则书计分示例，非测试数据。

视觉主题使用柔和深绿与鼠尾草绿，搭配 Manrope 正文和 Instrument Serif 斜体标题。两份 Latin WOFF2 字体合计 46,660 字节，由网站自身托管并经 Astro 输出哈希路径，访问时无需请求外部字体服务。720px 及以下使用折叠菜单和单栏首屏。

## 发布与维护

已发布到 GitHub 账户 **justincui177**、仓库 **portfolio**。[正式网站](https://justincui177.github.io/portfolio/) 已于 2026-12-04 完成线上访问验证。[首次成功部署记录](https://github.com/justincui177/portfolio/actions/runs/47185086775)。今后仍需检查每次提交对应的 Actions 与线上页面，不把 Push 成功当作部署成功。

配置默认使用该账户和仓库。在 GitHub Actions 中会根据 `GITHUB_REPOSITORY` 自动推导 `site` / `base`，并支持用户网站仓库。自定义域名可通过仓库变量 `PUBLIC_SITE`、`PUBLIC_BASE` 覆盖。所有站内导航和素材均通过 `withBase()` 加前缀。

- [Git 与发布教学](GITHUB_GUIDE_ZH.md)
- [内容维护教学](CONTENT_GUIDE_ZH.md)
- [待补资料和冲突](TODO_CONTENT.md)
- [素材来源与署名边界](ASSET_SOURCES.md)
- [验证记录](VALIDATION.md)

不要提交 `node_modules/`、`dist/`、`.astro/`、私密环境变量或整个团队内部工作目录。站点仅在打开游戏时加载较大的 Unity 资源。

`npm run dev` 和 `npm run build` 会先执行 `scripts/prepare-game.mjs`，将版本控制中的 Brotli 游戏资源解压到 `public/`。生成的大型文件不重复提交；仅源码仓库保留压缩版本，线上仍使用无特殊压缩响应头要求的标准文件。

## 官方参考

2026-12-04 查询：[Astro 安装](https://docs.astro.build/en/install-and-setup/)、[Content Collections](https://docs.astro.build/en/guides/content-collections/)、[Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)、[GitHub Pages Quickstart](https://docs.github.com/en/pages/quickstart)、[Publishing Source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。依赖锁定在 `package-lock.json`，不要随意删除锁文件。
