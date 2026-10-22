# 教学插图静态文件目录

按《重构目录方案 v2.2》第 9.5 节约定：

- 脚本生成 / draw.io 导出的静态 SVG 统一放 `public/figures/<moduleId>/`；
- 命名 `fig-<lesson-id>-<两位序号>-<slug>.svg`，如 `fig-bubble-sort-01-pass.svg`；
- draw.io 源文件存 `docs/diagrams-src/`（不参与构建）；
- MDX 中通过 `<Figure chapter={} index={} title="" src="figures/..." />` 引用，
  `scripts/content.mjs` 会校验被引用的文件必须存在。
