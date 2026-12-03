# 先从这里开始

本地作品集初版已完成：英文滚动首页、四个独立项目案例、可加载的 Unity 原型、英文简历 PDF，以及中文维护和 GitHub 教学文档。

直接访问[已上线的网站](https://justincui177.github.io/portfolio/)，或查看[GitHub 源码仓库](https://github.com/justincui177/portfolio)。

## 在本地查看

在这个文件所在文件夹打开终端：

```powershell
npm ci
npm run dev
```

浏览器访问终端给出的地址，默认是 `http://localhost:4321/portfolio/`。需要 Node.js 24 LTS；如果没有 npm，先安装官方 Node.js。初次安装后建议重新打开终端。

当前电脑的完整交付目录已安装依赖。在 Codex 终端环境也可运行：

```powershell
node scripts/prepare-game.mjs
node node_modules/astro/bin/astro.mjs dev --host 127.0.0.1
```

## 接下来读什么

- 了解项目结构和命令：`README.md`
- 学习 Git、GitHub、自动发布和回退：`GITHUB_GUIDE_ZH.md`
- 修改文字、图片、项目顺序和简历：`CONTENT_GUIDE_ZH.md`
- 查看需要补充、冲突或待确认的资料：`TODO_CONTENT.md`
- 查看本地测试和线上发布各自的状态：`VALIDATION.md`

GitHub 仓库为 `justincui177/portfolio`。源码已同步，Pages 使用 GitHub Actions；首次云端构建、链接检查和部署均成功。后续推送到 main 会自动更新网站。具体检验记录见 VALIDATION.md。
