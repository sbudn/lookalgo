# WorkBuddy 工作区长期记忆（F:\自建网站）

## 项目：algo-path（F:\自建网站）
- Next.js 16 App Router + MDX + Bun 的中文算法课程网站，无后端；数据流：content/ → scripts/content.mjs → src/generated/content.ts → src/app/。
- **定位升级（2026-09-30 用户确认方向）**：以算法思想为主，代码是思想的载体；支持多语言代码标签栏（Python/C/C++/Java/Go/JS…，类似 hello-algo），首批做 Python+C，标签只显示已提供语言；**现阶段不做网页在线运行代码**（留到大后期，架构上保持代码与 UI 解耦即可）。
- 目录方案：现行 `目录细化方案v3.md`（v3：**13 模块、73 课**，教材二级节≈一课，继承 v2.2 定位只细化粒度；`重构目录方案.md` v2.2 为历史参考）。**2026-10-01 已完成 v3 落地**：13 模块 73 课 curriculum + 41 节新 draft 骨架（22 拆分 + 19 全新）+ registry 74 codeId（19 个 C 版本）+ 保留课 meta 对齐；check 与 e2e 27/27 全通过。后续：逐课填充 55 节 draft 正文（七段结构、每课 ≥2 幅插图、发布门槛 3 道练习）→ 渐进补语言 → 操作类课配面板。
- 硬约束：现有 18 课 lessonId 不得更改（进度存储依赖）；新课全部 draft；已发布课不能依赖未发布课（管线校验）。
- 质量门命令：`bun run check`（内容+Python+lint+类型+单测+构建）、`bun run test:e2e`（3011 端口独立生产服务）。

## 技术栈定论（2026-09-30 用户确认 + 助手建议采纳中）
- 画图分场景：课内交互面板 = 自研快照播放器 + 手写 SVG（主线，不引入 D3/React Flow，现有 14 面板不重写；拖拽编辑按需引 React Flow，D3 只引子模块）；正文教学插图 = 代码画 SVG 内联 MDX（首选），draw.io 仅草稿导出 SVG，Mermaid 只用于开发文档。
- PostgreSQL 推迟到账号/云端进度/在线判题阶段；Nginx 部署阶段加入；在线运行代码大后期。
- 项目实为 TypeScript + React 19 + Next.js 16 + Bun，样式用 globals.css 设计令牌（JSX 不用 Tailwind 工具类）。

## 用户偏好
- Windows 用户，中文沟通；偏好分步骤、有阶段性产出的推进方式；主动验证关键信息。
- 方案先行：先出 md 方案文档评审，确认后再执行改动。
