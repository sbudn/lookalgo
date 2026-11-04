# 看见算法

网站显示名称在 `src/lib/site.ts` 的 `siteName` 中统一设置，导航、页脚、关于页面和浏览器标题共用。

网站图标采用“眼睛 + 算法分支节点”，SVG 源文件为 `src/app/icon.svg`，导航与关于页面共用。
浏览器兼容图标为 `src/app/favicon.ico`（16 / 32 / 48 / 64 像素），手机收藏图标为 `src/app/apple-icon.png`；
可复用的 512 像素 PNG 位于 `public/brand/lookalgo-icon-512.png`。

以算法思想为主线的中文数据结构与算法教程网站：正文讲思想、复杂度与正确性，代码是思想的载体，提供 Python / C 多语言标签页。课程正文使用 MDX，本地保存阅读与练习记录；当前不需要账号、后端服务或在线执行 Python。

课程当前共 15 个模块、96 节，均在本地内容中标记为 published（预计 2054 分钟、304 道正式练习、14 个课内交互面板）。2026-10-24 对照教材目录补查知识点，记录见 [知识点检查](docs/知识点检查.md)，当前课表见 [网页内容](网页内容.md)，扩充结果见 [课程扩充实施记录](docs/课程扩充实施记录.md)。15 章复习与三个综合练习位于 `/zh-CN/review`。

正式入口：[看见算法](https://lookalgo.top/zh-CN)。域名、HTTPS 和续期信息见 [域名上线](docs/lookalgo域名上线.md)，本轮修改及上线验收见 [2026-11-04 发布记录](docs/发布记录-2026-11-04.md)。

## 本地启动

前提：Bun `1.4.x`，以及用于示例检查的 Python 3。

开发模式（先生成课程数据，再启动开发服务器）：

```powershell
bun install --frozen-lockfile
bun run env:init
bun run dev
```

开发服务启动后访问 [http://127.0.0.1:3010/zh-CN](http://127.0.0.1:3010/zh-CN)。`bun run dev` 会先生成本地课程数据；生成文件位于 `src/generated/`，已被忽略，不应手工编辑或提交。

生产模式（构建只含已发布课程）：

```powershell
bun run build
bun run start
```

生产服务同样监听 [http://127.0.0.1:3010/zh-CN](http://127.0.0.1:3010/zh-CN)。

环境配置定义在 `config/site-env.mjs`，通过 `bun run env:example` 生成可提交的 `.env.example`。本机使用 `.env.local`，服务器使用独立的 `/opt/algo-path/shared/.env.production`；生产构建要求填写 `SITE_URL`。反馈地址可空（回退到联系邮箱），备案号默认使用已获批的 `湘ICP备2026051425号`。修改公开配置后需重新构建。具体操作见 [环境配置与生产启动](docs/环境配置与生产启动.md)。

当前是 Next.js + Bun 网站，Python 文件用于课程教学。生产命令 `bun run start` 执行 `next start`，由 systemd 常驻运行；没有 FastAPI 后端，启动不需要 `fastapi run`。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `bun run env:example` | 从配置定义生成 `.env.example` |
| `bun run env:init` | 创建本机环境文件，已有文件保持原样 |
| `bun run env:check` | 检查当前站点环境配置 |
| `bun run content:check` | 校验课程目录、路线、前置关系、状态和示例引用 |
| `bun run content:generate` | 生成页面使用的轻量课程数据 |
| `bun run examples:check` | 运行全部 Python 示例 |
| `bun run lint` | 执行 ESLint |
| `bun run typecheck` | 生成路由类型并执行 TypeScript 检查 |
| `bun run test` | 运行单元测试 |
| `bun run build` | 生成生产构建 |
| `bun run test:e2e` | 在完成生产构建后运行浏览器流程测试 |
| `bun run check` | 依次运行内容、示例、Lint、类型、单元测试和生产构建 |

验收范围与结果见 [实施与验收记录](./docs/课程规划/06-实施与验收记录.md)。浏览器测试使用独立的 3011 端口，并启动新的生产服务，避免复用旧预览。

## 当前功能

- `/zh-CN`：留白首页、二分查找示意与八个图解主题入口。
- `/zh-CN/learn`：15 章图解目录，按需展开课程；只有已发布课程可点击。
- `/zh-CN/about`：网站简介、功能亮点、课程规模与联系反馈，联系邮箱为 `1302430558@qq.com`。
- `/zh-CN/lessons/[lessonId]`：限宽阅读正文、多语言代码标签栏（Python / C）、练习、折叠课程目录、本页锚点目录和相邻课程导航；手机默认收起课程目录。手动标记完成已移除，旧浏览器记录兼容保留。
- 14 个课内面板：修改输入、预测与重试、单步与回看、结构编辑与撤销、BFS/DFS 对照；面板不执行任意 Python，不写入正式题目统计。
- 二分查找动态图解：SVG 展示指针移动、候选区间收缩与结果高亮，支持播放／暂停、0.5×—2× 调速和进度拖动；手动步进、回看或重置会暂停播放，手机可在图内横向滚动，并支持减少动画偏好。
- 教学插图：原有 55 节课的内联图继续使用，18 节基础课新增 `ConceptDiagram` 图解；部分状态表和重复说明已由图解替代。首页与章节目录使用一致的 SVG 主题插图。
- 无障碍基础：跳到正文链接、可见焦点、语义导航、响应式目录和减少动画偏好支持。

尚未实现：独立演示页、汇总学习进度页、账号、云端同步、数据库、支付和在线执行 Python。

## 2026-11-04 页面跳转与备案信息

- 根布局声明 `data-scroll-behavior="smooth"`，让 Next.js 在切页时正确处理滚动。从首页、主导航、学习路线、侧栏与相邻课程进入新页面时回到顶部，带锚点的链接仍定位到对应章节。
- 全站页脚显示 `湘ICP备2026051425号`，链接至工信部备案查询；生产配置中的 `ICP_NUMBER` 缺省或为空时使用本站默认值。
- 关于页面移除“设计与开发”及空白署名占位。
- 生产构建（含 TypeScript）和 Lint 通过，4 项配置单元测试、13 项浏览器回归通过；覆盖桌面、手机及两种动画偏好。
- 课程搜索、继续阅读、记录管理及页脚等后续建议见 [网站补齐建议](docs/网站补齐建议-2026-11-04.md)，这些建议尚未实现。


## 2026-10-18 阅读界面调整

参考 Hello 算法的阅读布局，采用白底、留白和较窄正文。首页集中提供主题入口，完整路线按章折叠；课程页只展开当前章，宽屏显示正文锚点目录，手机用按钮按需展开课程目录。新增 18 幅基础课图解；删除手动完成按钮及对应写入方法，阅读与答题记录继续保存。

## 项目结构

```text
content/
  curriculum.json                 # 路线、模块、顺序、前置关系与总课程数
  zh-CN/lessons/<lesson-id>/       # 每节已发布课的元数据、正文和练习
examples/
  python/                          # 经检查的 Python 示例
  registry.json                    # 课程示例的稳定 ID 映射
scripts/
  content.mjs                      # 内容校验与生成
  check_examples.py                # Python 示例及图契约检查
src/
  app/                             # 路由和全局样式
  components/                      # 课程、练习、进度和导航组件
  lib/demos/                       # 演示目录、输入校验与不可变算法快照
  lib/                             # 练习判定与本地进度存储
tests/                             # 单元测试与浏览器流程测试
```

## 技术栈与实现说明

> 技术说明含早期历史记录；环境配置于 2026-10-29 补齐。服务器部署及域名入口状态分别见部署文档，不能依据旧验证记录判断当前线上状态。

### 技术组成

| 范围 | 实现 |
| --- | --- |
| 页面框架 | Next.js 16.3.5（App Router）、React 19.3.0、TypeScript 6.0.3 |
| 内容 | MDX（`@next/mdx` 16.3.5、`@mdx-js/loader|react` 3.1.1）+ JSON；`remark-gfm` 4.0.1、`remark-math` 6.0.0、`rehype-katex` 7.0.1、`rehype-slug` 6.0.0、`katex` 0.18.7 负责表格、公式与标题锚点 |
| 样式 | Tailwind CSS 4.3.3 + `src/app/globals.css`（约 400 行，设计令牌与布局手写） |
| 学习进度 | 浏览器 `localStorage`，自建 store 配合 `useSyncExternalStore` |
| 构建与运行 | Bun 1.4.0，`bun.lock` 已提交，各命令以 `bun --bun` 运行；Webpack 与 SWC 均由 Next 内置，未启用 Turbopack，无 Babel 配置 |
| 质量与测试 | ESLint 9.39.5（`eslint-config-next` 扁平配置）、Vitest 5.0.1、Playwright 1.63.0、Python 3 |

直接依赖共 23 个，版本即上表实际安装值：框架 `next`、`react`、`react-dom`、`server-only`；内容 `@next/mdx`、`@mdx-js/loader`、`@mdx-js/react`、`remark-gfm`、`remark-math`、`rehype-katex`、`rehype-slug`、`katex`；样式 `tailwindcss` 4.3.3、`@tailwindcss/postcss` 4.3.3、`postcss` 8.5.28；类型与质量 `typescript` 6.0.3、`@types/mdx` 2.0.14、`@types/node` 24.13.5、`@types/react`/`@types/react-dom` 19.3.0、`eslint`、`eslint-config-next`、`vitest`、`@playwright/test`。

两点补充：Tailwind 目前只提供 `@import "tailwindcss"` 的基础重置，JSX 中无工具类，也没有 `@apply` 或 `@theme`；`server-only` 用于站点环境配置的服务端边界。

**未使用的技术**：未使用 axios，也未使用任何 HTTP 客户端——`src/` 中没有 `fetch`、XHR 或 WebSocket，课程数据在构建时从本地 `content/` 读取。同样没有 UI 组件库、CSS-in-JS、表单与动画库、数据请求库（SWR、React Query）、图表库、日期库、ORM 或数据库、Jest/Testing Library/Cypress，以及 CI、容器与托管配置。

### 内容数据流

`content/curriculum.json` 定义模块顺序、`totalLessons`、课程顺序与前置关系；每课目录提供 `meta.json`、`index.mdx` 和 `exercises.json`，校验逻辑写在 `scripts/validate-lesson.mjs` 并由 `scripts/content.mjs` 复用。

生成或校验时确保：顺序唯一、模块课程数之和等于总数；目录名与 `lessonId` 一一对应且在路线中声明；前置课程存在、非自环、无循环；已发布课程不依赖未发布课程；元数据、练习字段与答案合法；正文引用的 Python 示例已登记且必须引用本课主 `codeId`；演示已登记、归属本课并与 `meta.demoIds` 一致；带演示的新课恰有三道练习。

通过后生成 `src/generated/content.ts`（课程与 MDX 引用、模块统计、总时长、练习数、示例源码），该文件是构建产物，已被忽略。

### 页面与客户端边界

路由共 5 个：`/`（重定向到 `/zh-CN`）、`/zh-CN`、`/zh-CN/learn`、`/zh-CN/lessons/[lessonId]`、`not-found`。课程页按已发布课程预渲染并逐课生成元信息。页面在服务端读取生成数据；练习提交、进度与交互面板为客户端组件，正文仍可静态阅读。

进度键 `algo-path:progress:v1`（`schemaVersion: 1`）逐字段校验：损坏、超 500 KB 或版本不符时保留原记录并降级为内存态提示；写入失败排队重试，多标签页靠 `storage` 事件同步。它只属于当前浏览器，不是账号数据。

`catalog.ts` 提供 14 个演示入口；`input.ts` 校验输入，`trace.ts`、`merge.ts`、`graphs.ts` 生成确定性快照，`structures.ts` 处理结构操作，撤销依靠保存修改前状态。非法输入保留原运行，预测与步骤绑定，重置清除反馈，面板不写学习记录。外壳与共用控件在 `shared.tsx`，面板分在序列、结构、图三组组件中。

两处约束：校验使用固定正则，只识别 `<PythonCode codeId="..." />` 与 `<LessonDemo demoId="..." />` 自闭合写法，改写法必须同步改解析；判定层已支持 `sequence`/`order`，但校验层拒绝，当前 221 题只用单选、数值与整数数组。

### 运行与验证

dev 先生成含 `draft`/`review` 的预览数据并监听 `127.0.0.1:3010`；生产构建只含 `published`，顺序为 `bun run build` → `bun run start`。

Playwright 在独立 3011 端口新起生产服务（不复用已有服务、强制减少动画），因此需先完成构建。完整验收为：

```powershell
bun run check
bun run test:e2e
```

`check` 依次执行内容校验、示例检查、ESLint、类型检查（先 `next typegen` 再 `tsc --noEmit`）、单元测试和生产构建。

### 当前验证现状

2026-10-24 扩课后：96 课内容、前置顺序与 MDX 检查通过；97 个 Python 执行、97 个 C 编译与图契约通过；新增独立算法验证通过，34 个重点 C 示例编译执行通过；174 图几何检查通过；ESLint、类型检查、34 项单元测试和生产构建通过。53 项浏览器回归中，首轮 52 项通过，复习入口隐藏链接计数的测试定位修正后复验通过。实施清单见 [课程扩充实施记录](docs/课程扩充实施记录.md)。

以下保留早期历史记录：

2026-10-01 实跑（目录细化 v3 后）：内容检查 73 节课程通过；74 个 Python 示例执行与 19 个 C 示例编译、图契约通过；ESLint、TypeScript 通过；Vitest 34 项（3 文件）通过；生产构建通过；Playwright 27 项（2 文件）通过。已发布规模不变：18 节课程、480 分钟、50 道正式练习、14 个课内面板。

### 范围边界

当前没有独立 Python 后端、数据库、账号、支付、统计或在线执行 Python。Ubuntu 安装脚本、systemd 和 Nginx 配置已在 `deploy/ubuntu/` 中提供；站点环境变量通过 `src/lib/site-config.ts` 读取，实际用于元信息地址、各页 canonical、联系反馈和页脚备案链接。`.env.example` 从配置定义生成并提交，真实环境文件不提交。尚未提供 sitemap 或 robots 路由。`types.ts` 的旧 `headings` 字段无引用；宽屏正文目录由渲染后的标题锚点生成。

### 后续方向

2026-10-24 已补齐 15 模块 96 课；章末复习、术语、选型对比和三个综合练习作为独立页面接入 `/zh-CN/review`，不计入正式课数与课程完成率。带交互演示的课至少三题，允许扩展；原 ID 与学习记录继续兼容。新增及加深示例的独立验证可运行 `bun run learning:check`。

## 文档

- [环境配置与生产启动](docs/环境配置与生产启动.md)：配置定义、示例生成、服务器持久化配置及 Next.js 生产启动。
- [GitHub 拉取部署](docs/GitHub拉取部署.md)：从 VS Code 发布仓库，通过 SSH 在服务器拉取并部署。
- [目录细化方案v3.md](./目录细化方案v3.md)：历史目录方案（13 模块 73 课）；现行课表见网页内容与 curriculum.json。
- [重构目录方案.md](./重构目录方案.md)：上一轮方案（v2.2），保留作历史参考。
- [网页内容.md](./网页内容.md)：当前课程事实（96 课全表、发布规则、检查方式）。
