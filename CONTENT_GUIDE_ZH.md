# 作品集内容维护

## 从哪里修改

| 要修改的内容 | 文件 |
| --- | --- |
| 姓名、邮件、社交链接、简历路径、工具 | `src/data/profile.ts` |
| 首页介绍、Process、Production、Experience、About 文案 | `src/pages/index.astro` |
| 项目名称、排序、职位、图片、案例正文 | `src/content/projects/对应项目.md` |
| 项目字段必填规则 | `src/content.config.ts` |
| 卡片布局 | `src/components/ProjectCard.astro` |
| 案例页面布局和计分交互 | `src/pages/projects/[slug].astro` |
| 当前配色、字体、间距、手机适配 | `src/styles/refinements.css` |
| 基础布局与交互样式 | `src/styles/global.css` |
| 本地字体文件与许可 | `src/assets/fonts/`、`public/fonts/` |
| 公开下载文件 | `public/documents/` |

以修改 Markdown 为主，不需要为每个项目复制一份页面组件。

## 修改一个案例

打开 `src/content/projects/sealing-agreement.md`。开头两个 `---` 之间是 frontmatter，控制卡片和页面头部；后面是正文。例如：

```yaml
title: Sealing Agreement
order: 1
role: Solo Game Designer
image: images/sealing-table.webp
imageAlt: A photograph of the tabletop prototype.
visual: photo
```

`order` 越小越靠前，首页前两个项目使用较大的展示。日期、职位、状态必须有来源。不能确认的日期省略 `date` 字段，页面会隐藏 Timeline；不要用“待确认”等文字填充。待补信息只在内部维护记录中整理，不显示到网页。

正文中可以使用 Markdown 的段落、`### 小标题`、列表、加粗和链接。章节按实际材料设置，使用明确 ID：

```html
<h2 id="challenge">Design challenge</h2>

这里写一个具体问题、你如何分析、做了什么取舍。
```

frontmatter 的 `sections` 列表与这些 ID 对应，决定侧边目录。只保留有具体内容的章节；删除空章节时同时删除目录项。无需凑齐固定章节数量，也不展示 TODO、coming soon 或补资料提示。改章节名称只改 `label` 和正文标题文字；保留仍在使用的 ID 能避免链接失效。

## 增加一款游戏

1. 复制一份已有 `.md` 到相同目录，使用英文短横线文件名，例如 `new-puzzle.md`。它将生成 `/projects/new-puzzle/`。
2. 保留 schema 中要求的字段，修改标题、简介、职责、项目性质、时间、工具和方向。填写新 `order`。
3. 替换正文内容与来源说明，删除复制来的旧项目事实。
4. 配置有来源的实际图片。没有图片时省略图片，不展示截图占位块。`visual: map` 是有内容的概念图样式，不应当作实际游戏截图使用。
5. 运行 `npm run build`、`npm run check:links`，检查新页面和首页。

Content Collection 会校验必填字段；缺字段时构建会报错，而不是悄悄生成不完整页面。扩展新的可选字段，需要同时修改 `src/content.config.ts`，并在共用组件中决定如何显示。

## 替换截图

把图片放进 `public/images/`，推荐 WebP 或 JPEG，通常长边 1600–2000 像素即可。文件名使用英文短横线并保持大小写一致。

```yaml
image: images/my-gameplay.webp
imageAlt: A short, accurate English description of what is visible.
imageCaption: Gameplay capture from the current prototype.
visual: photo
```

封面带有标题或边框、需要保留完整画幅时，可以补充以下字段。尺寸应填写实际像素：

```yaml
imageWidth: 1836
imageHeight: 957
imageFit: contain
imageLabel: PROJECT COVER
```

`imageFit: contain` 会让首页卡片和案例封面使用原图比例，避免标题或边缘被裁掉。其他项目未设置时保持原有布局。

路径不写 `public/`，也不手工加 `/portfolio/`；组件统一加部署前缀。图片描述应解释实际画面。原文档照片、概念图、界面示意和游戏截图应分别注明。不要把参考素材或其他游戏画面标成自己的作品。

正文附图可参照 WBRB 案例中的 `<figure class="case-figure">`：图片使用 `../../images/文件名.webp`，从固定的 `/projects/项目名/` 两层目录回到网站根目录，因此根站和 `/portfolio/` 子路径都可使用。填写真实的 width、height、alt 与图注；需要查看细节时，可用同一路径的链接包住图片并在新标签打开。若以后改变项目页面的目录层级，应一起调整这些相对路径。组件中添加的图片仍优先使用 `withBase()`。

## 增加案例章节或可展开文档

在 `sections` 添加：

```yaml
- { id: next-test, label: Next test }
```

正文加入同名 `id` 的 `<h2>`。不要重复 ID。简短的来源或补充材料可使用：

```html
<details>
  <summary>Additional design notes</summary>
  <p>这里放补充说明，不把整份 GDD 平铺在主阅读流程中。</p>
</details>
```

可选 `document` 字段指向 PDF，`play` 字段指向静态可玩入口。没有真实视频、仓库或试玩地址时，省略按钮并把待补项写入 TODO，不使用 `#` 假链接。

## 更新简历和联系方式

替换 `public/documents/chenwei-cui-resume.pdf` 即可保持原链接。若改文件名，同时改 `src/data/profile.ts` 的 `resume`。

本次英文 PDF 从提供的简历与项目证据重新排版；采用 txt 的公开邮箱，不包含生日、性别、私人电话号码或有冲突的 GPA。原来的两份 Word 文件保留在用户原路径，未被修改，也没有发布整份中文简历。

邮件、GitHub、LinkedIn 使用 `profile.ts` 的已确认值。更换后检查 PDF 里的联系方式是否也需要更新。当前首页部分叙述是编辑文字；修改职业方向时，同时查看首页与简历，而不仅修改配置字段。

## 更新配色和动效

`refinements.css` 的 `:root` 是当前背景、文字、强调色、分隔线和字体变量；它位于基础样式之后，覆盖 `global.css` 的默认值。优先在这一文件中调整视觉，基础布局和交互规则仍在 `global.css`。修改前后检查正文对比度，并查看 320px 手机、640px 小平板与桌面布局。720px 及以下会使用折叠菜单。

Manrope 用于正文，Instrument Serif 用于少量斜体标题和字母装饰。字体文件位于 `src/assets/fonts/`，由构建自动生成带哈希的路径；`Base.astro` 预加载正文所需字体，首页另预加载斜体。替换字体时同步 `@font-face`、布局导入和 `public/fonts/` 中的许可证，不直接依赖外部字体链接。

动效仅是淡入和平移，`prefers-reduced-motion` 会禁用它们。内容在没有 JS 时仍应可读。

## Mystic Clues 的交互说明

滑块固定展示五名 Researchers，范围为 0–5 个猜对者。规则为 Surveyor 得分 `2 × 猜对人数`，但全员猜对时是 0。它解释公开规则中的激励关系，不是完整游戏模拟器，也不是实际玩家数据。若更新规则，需同步案例文案与 `[slug].astro` 中的计算和说明。

## Unity 构建的维护

当前游戏入口是 `public/play/gdim33/index.html`。原 `.br` 资源存放在 `game-assets/gdim33/`；`predev` / `prebuild` 脚本自动解压成 `.data`、`.framework.js` 和 `.wasm`，避免 GitHub Pages 不提供 Unity 所需的 Brotli Content-Encoding 头。生成文件已被 Git 忽略。替换 Unity 构建时，建议在 Unity 使用无需特殊服务端压缩头的静态导出，或更新压缩原件并用同一脚本解压。直接执行 Astro CLI 时，先运行 `node scripts/prepare-game.mjs`。

游戏较大，只由用户点击后加载。不要将它自动嵌入首页。网站手机布局适配不等于原 Unity 游戏已经支持触屏；触控支持需要另行实现和验证。

## 每次更新后的检查

运行构建和链接校验，桌面及手机各看一次。关注项目目录跳转、图片 alt、英文换行、PDF 下载、社交地址和复制邮件。新增事实保留来源；新增测试说明参与人数、观察内容、修改和下一轮结果，避免将期望写成结果。
