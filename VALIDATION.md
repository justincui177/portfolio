# 验证记录

验证日期：2026-12-04。此文件区分本地验证、代码推送和线上部署，发布状态以最近的记录为准。

## 本地构建与资源

- Node.js 24.22.3，Astro 7.4.14，静态输出。
- `npm install` 完成，锁文件已生成；安装报告 0 个已知漏洞。
- `npm run build` 通过：6 个 Astro 页面，另有 Unity 静态游戏入口。
- `npm run check:links` 通过：7 个 HTML、140 个内部引用，校验了本地目标、跨页锚点、base、图片 alt、页面描述、h1 与 Unity 资源。
- 本地开发服务器成功启动，首页、Mystic Clues 案例和 PDF 简历均返回 HTTP 200。
- 以空的 PUBLIC_SITE / PUBLIC_BASE 环境变量模拟 Actions 默认变量，仍正确使用 `/portfolio/`。

## 浏览器检查

- 实际查看桌面布局与 390px 手机布局。
- 手机菜单可以展开、跳转并关闭；首页及 Sealing Agreement 页的文档宽度未超过视口。
- 四个案例在 320px 视口下均检查：文档内容宽度 305px（扣除滚动条），无页面级横向溢出。
- Mystic Clues 滑块经键盘 End / Home 操作验证：5 人全对时 Surveyor 为 0 分，0 人猜对时显示无得分说明。
- 复制邮箱显示 Email copied；本次页面检查没有控制台 error/warn。
- 修正案例目录 ID 与 Markdown 自动标题不一致的问题；构建链接检查已覆盖最终锚点。
- Unity 入口使用明确的 index.html，已在浏览器加载到实际 3D 游戏画面；该次加载未记录控制台 error/warn。
- 未执行 Unity 全流程通关，也不声明触屏操作已支持。
- 英文简历 PDF 已渲染并逐页查看（1 页），未发现裁切、缺字或重叠。

## 内容核对

- 真实项目照片来自提供的项目文档，WBRB 地图标明概念图。
- Sealing Agreement 三轮、每轮 4 人由 PDF 记录支持；未推断独立总人数。
- 未给 Mystic Clues 或 GDIM33 编造测试人数、数值成果、销售或发行记录。
- WBRB 的测试目标、计划、原型记录分别说明；不将未验证的设计目标写成实际成效。
- 冲突日期、规则和署名边界见 TODO_CONTENT.md。

## 发布状态

| 阶段 | 当前状态 |
| --- | --- |
| 本地运行、构建、链接验证 | 通过 |
| 本地 Git 仓库与提交 | 已完成，main 分支 |
| GitHub 公开仓库创建 | 已创建 justincui177/portfolio |
| 远程源码同步 | 尚未成功：本机凭据读取被拒绝；连接器写入返回 403 Resource not accessible by integration |
| GitHub Actions | 工作流已配置，但尚未上传运行 |
| GitHub Pages 发布 | 尚未发布 |
| 线上实际可访问验证 | 尚未执行，不把目标网址当作上线证据 |

用户正在给新仓库添加 GitHub 连接权限。待用户回复“已授权”后，继续同步源码、启用 Pages、等待工作流并验证线上地址。若改为自行发布，请按 GITHUB_GUIDE_ZH.md 操作。
