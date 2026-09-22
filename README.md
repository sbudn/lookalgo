# algo-path

面向零基础学习者的中文 Python 算法课程网站。课程正文使用 MDX，本地保存学习进度；当前不需要账号、后端服务或在线执行 Python。

当前已发布 18 节课程，预计学习时长 480 分钟，共 50 道即时练习。第 05—18 课各有可操作面板与预测反馈，覆盖复杂度、线性结构、排序查找、递归、树和图。

## 本地启动

前提：Bun `1.4.x`，以及用于示例检查的 Python 3。

```powershell
bun install --frozen-lockfile
bun run dev
```

开发服务启动后访问 [http://127.0.0.1:3010/zh-CN](http://127.0.0.1:3010/zh-CN)。`bun run dev` 会先生成本地课程数据；生成文件位于 `src/generated/`，已被忽略，不应手工编辑或提交。

## 常用命令

| 命令 | 用途 |
| --- | --- |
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

- `/zh-CN`：首屏引导、18 节已发布课程列表、完整路线预览。
- `/zh-CN/learn`：按模块展示学习路线；只有已发布课程可点击。
- `/zh-CN/lessons/[lessonId]`：课程正文、Python 示例、练习、本地完成状态、课程目录和相邻课程导航。
- 14 个课内面板：修改输入、预测与重试、单步与回看、结构编辑与撤销、BFS/DFS 对照；面板不执行任意 Python，不写入正式题目统计。
- 无障碍基础：跳到正文链接、可见焦点、语义导航、响应式目录和减少动画偏好支持。

尚未实现：独立演示页、汇总学习进度页、账号、云端同步、数据库、支付和在线执行 Python。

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
  check_examples.py                # 19 个 Python 示例及图契约检查
src/
  app/                             # 路由和全局样式
  components/                      # 课程、练习、进度和导航组件
  lib/demos/                       # 演示目录、输入校验与不可变算法快照
  lib/                             # 练习判定与本地进度存储
tests/                             # 单元测试与浏览器流程测试
```

## 文档

- [后续14节课开发规划.md](./后续14节课开发规划.md)：第 05—18 课的内容、交互与验收基线，已完成实施。
- [技术栈.md](./技术栈.md)：实际架构、数据流和验证边界。
- [内容.md](./内容.md)：当前课程、完整路线和新增课程标准。
- [网站改版方案.md](./网站改版方案.md)：改版完成情况与后续工作。
