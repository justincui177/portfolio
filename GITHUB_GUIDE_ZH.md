# 用这个作品集学习 Git、GitHub 与发布

## 从修改一句话开始理解整个流程

假设你在 `src/content/projects/sealing-agreement.md` 里补充了一次真实测试。浏览器的线上页面不会马上改变。你需要先在本地预览，然后记录修改、推送代码，让自动化流程生成新的静态页面并部署：

```text
本地修改 Markdown
  → npm run dev 预览
  → git commit 记录版本
  → git push 上传到 GitHub
  → GitHub Actions 安装依赖并构建
  → GitHub Pages 部署 dist 内容
  → 浏览器通过 HTTPS 访问新页面
```

浏览器得到的是构建好的 HTML、CSS、JS、图片和 PDF。Astro 在构建时工作，访问者不需要运行 Node.js。GitHub 仓库中的 `.astro` 和 Markdown 源码经过构建，才成为网页。

## Git 与 GitHub 分别做什么

**Git** 是本地版本记录工具。在没有网络时也能记录“补充第三轮测试”“替换游戏截图”等版本。你可以查看修改前后，查到某句话是何时改变的。

**GitHub** 是存放远程仓库和协作的平台。`git push` 把本地版本上传；别人或另一台电脑可以拉取同一份历史。它还提供 Actions 和 Pages，但这两项服务有各自的执行状态。

**Repository（仓库）** 是项目及其历史。这个项目的仓库根目录应该直接包含 `package.json`、`src/` 和 `.github/`，而不是外面再套一层 `portfolio/`。本地 `.git/` 是历史数据库；不要手工修改里面的文件。

**Commit（提交）** 是你对一组修改建立的版本记录。例如只修改作品文案和一张图片，可以提交为 `Add Sealing Agreement test evidence`。Commit 并不自动上传或发布。提交前执行 `git diff`，确认没有混入别的修改。

**Branch（分支）** 可以让你在不影响主线的情况下试验新方向。本项目的正式分支是 `main`。尝试新配色时可新建 `try-new-colors`，预览后再决定合并。

**Push** 把本地提交传到 GitHub。**Pull** 获取并整合远程修改。换电脑继续编辑前先拉取，能减少冲突。Pull 可能需要处理冲突，不要遇到错误就使用强制推送。

**GitHub Actions** 是自动执行的工作流程。这个仓库收到对 `main` 的推送后，按照 `.github/workflows/deploy.yml` 安装依赖、构建、检查链接并发布。

**GitHub Pages** 是静态网站托管服务。它把构建产物放到可被浏览器访问的 HTTPS 地址。上传源码成功、Actions 成功和页面真的可访问，是不同的检查项。

## 首次发布

本次已确定账户为 `justincui177`，仓库名为 `portfolio`。如果本次自动发布未完成，按下面步骤继续；若仓库已创建，直接使用该仓库，不要重复新建。

1. 在该 GitHub 账户下创建 `portfolio` 仓库。若希望使用 GitHub Free 免费 Pages，选择公开仓库。新建空仓库即可，不必额外生成 README。
2. 在项目目录打开 PowerShell。先检查 `git status`；如果已经是仓库，不必再次初始化。
3. 如果不是 Git 仓库，运行：

```powershell
git init -b main
git add .
git commit -m "Build Chenwei Cui game design portfolio"
```

4. 检查 `git remote -v`。没有 `origin` 时才运行：

```powershell
git remote add origin https://github.com/justincui177/portfolio.git
git push -u origin main
```

如果 `origin` 指向别的项目，先确认当前目录，不要直接改掉另一项目的远程地址。GitHub 登录请使用浏览器授权或凭据管理器；不要把密码或 token 写进仓库。

5. 打开仓库 **Settings → Pages → Build and deployment → Source → GitHub Actions**。选择后无需选 `dist` 分支；产物由工作流上传。
6. 打开 **Actions → Deploy portfolio to GitHub Pages**。第一次如尚未触发，可选择 **Run workflow**。等待 build、deploy 两个任务都成功。
7. 在 **Settings → Pages** 查看 GitHub 返回的正式网址，并打开首页和任一案例详情页。

本仓库的目标网址是 `https://justincui177.github.io/portfolio/`。确认 CSS、项目照片、PDF 和项目详情均能打开，才算发布完成。GitHub Free 的 Pages 来源需要公开仓库，实际功能也受账户方案和组织策略影响。[GitHub 官方说明](https://docs.github.com/en/pages/quickstart)。

## Codex 的 GitHub 连接没有新仓库权限时

浏览器登录 GitHub、Git 命令行登录和 Codex 连接授权是三个独立入口。浏览器能创建仓库，并不代表连接器已经能写入该仓库。遇到 `403 Resource not accessible by integration` 时：

1. 打开 [ChatGPT Codex Connector 授权入口](https://github.com/apps/chatgpt-codex-connector/installations/select_target)。
2. 选择真正拥有作品集仓库的 `justincui177` 账户，而不是其他账户。
3. 选择 **Only select repositories**，在 **Select repositories** 中勾选 `portfolio`。
4. 按页面提示点击 **Install** 或 **Save**。如果显示应用列表，先找到对应应用并点击 **Configure**。
5. 返回 Codex，确认已完成授权，再继续同步。不要把密码或 token 粘贴到聊天或代码文件。

也可以从 GitHub 头像 → Settings → Applications → Installed GitHub Apps → Configure 进入。[GitHub 官方操作说明](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps)。

## 用户网站与项目网站的区别

| 形式 | 仓库 | 地址 | base |
| --- | --- | --- | --- |
| 用户网站 | `justincui177.github.io` | `https://justincui177.github.io/` | `/` |
| 本次项目网站 | `portfolio` | `https://justincui177.github.io/portfolio/` | `/portfolio/` |

`site` 是域名来源，例如 `https://justincui177.github.io`；`base` 是路径前缀，例如 `/portfolio/`。如果把项目站当作根站写死 `/images/a.webp`，浏览器会去账户根路径找图，导致 404。这个项目通过 `withBase()` 处理内部链接和静态资源。GitHub Actions 根据实际仓库推导路径，不会假定每个仓库都叫 portfolio。[Astro 部署文档](https://docs.astro.build/en/guides/deploy/github/)。

## 日常更新的具体操作

进入项目目录，检查并同步远程，再开始修改：

```powershell
git status
git pull --ff-only
npm ci
npm run dev
```

浏览器打开终端显示的本地网址。修改 Markdown 或 CSS 后会自动刷新。完成后，在另一个终端运行：

```powershell
npm run build
npm run check:links
git diff
git add src/content/projects/sealing-agreement.md
git commit -m "Document final Sealing Agreement playtest"
git push
```

新增图片时也要 `git add public/images/文件名.webp`。不要机械使用 `git add .` 将不相关文件全部提交。Push 之后，在 GitHub Actions 查看本次提交对应的运行记录。点击红色任务可查看日志；先修复错误再重推。

本地预览停止时，在运行 dev 的终端按 `Ctrl+C`。若端口被占用，Astro 会给出另一个端口，请使用它打印的地址。

## 如何安全尝试新修改

```powershell
git switch -c improve-case-study
# 修改、预览、构建和检查
git add src/content/projects/mystic-clues.md
git commit -m "Expand Mystic Clues design analysis"
git push -u origin improve-case-study
```

在 GitHub 发起 Pull Request，确认差异后合并到 `main`。该项目仅 `main` 的推送会自动发布。分支本身不会变成第二个公开网站。

## 如何回退

已提交并发布的错误，推荐新增一条反向提交：

```powershell
git log --oneline -8
git revert 要撤销的提交SHA
git push
```

这样历史保留，Actions 会重新部署恢复后的版本。尚未提交的错误先用 `git diff` 查看；`git restore 文件路径` 会丢弃该文件未提交的修改，确认不需要后再用。不要为了回退普通内容使用 `git reset --hard` 或 `git push --force`。

## 常见失败与定位

| 现象 | 检查 |
| --- | --- |
| npm 找不到 | 安装官方 Node.js 24 LTS，重开终端，运行 `node -v`、`npm -v` |
| 构建失败 | 查看 Content Collection 字段是否缺失、Markdown frontmatter 是否正确 |
| 线上 CSS 或图片 404 | 检查 base 和 `withBase()`；不要用 file:// 打开 HTML |
| 项目页面刷新后 404 | URL 使用生成的 `/projects/项目名/`，确认 Pages 已部署最新提交 |
| Git push 被拒绝 | 确认账户权限和 remote；远程有新提交时先处理同步 |
| deploy 报 Pages 未启用 | Settings → Pages 选择 GitHub Actions；再重跑工作流 |
| 本地成功但 Actions 失败 | 查看出错任务日志；确认锁文件已提交、文件名大小写一致 |
| 游戏加载很慢 | WebGL 按需下载数十 MB 资源；它不会随首页自动加载 |

## 将来接入自定义域名

当前无需购买域名。将来有域名后：

1. 在仓库变量设置 `PUBLIC_SITE=https://你的域名`、`PUBLIC_BASE=/`，并在 `public/CNAME` 写入域名本身，不带协议和路径。
2. 在 GitHub **Settings → Pages → Custom domain** 填入域名并保存。
3. 在域名服务商配置 DNS。子域名通常配置 CNAME 指向 `justincui177.github.io`；根域名按照 GitHub 当时官方文档配置 A / AAAA 或服务商支持的 ALIAS / ANAME。不要将仓库路径写入 DNS。
4. 等待 DNS 验证和证书签发后，开启 **Enforce HTTPS**，重新部署并检查链接。

DNS 地址可能更新，操作时查看[GitHub 自定义域名官方文档](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)。更换域名不会自动调整源码链接，所以要同时更新 `site` / `base` 并重建。

参考：[Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。本指南于 2026-12-04 按官方文档整理。
