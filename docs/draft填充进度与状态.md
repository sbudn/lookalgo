# Draft 课程填充进度与状态（2026-10-03 16:00 记录）

> 用途：跨会话续接文档。记录"把主目录里还在制作中（draft）的课程补充完整"这一任务的当前状态、执行标准与下一步。每次会话继续前先读本文，完成一批后更新本文。

## 一、任务总览

- **总目标**：把 v3 目录（73 课）中全部 44 节 draft 骨架课填充完成（order 20~73）。**✅ 2026-10-03 全部完成。**
- **背景**：55 节 draft 中，order ≤ 18 的 11 节已于 2026-10-01 批次填完；模块 05+06 的 5 课（20/21/23/24/25）与模块 07 的 4 课（27/28/29/30）已于 2026-10-03 填完；批次 3~7 已把剩余 35 节（32~38、42~48、49/52/53/55~59、60/62/63、64~69、70~73）全部填完（正文+插图+3练习+C+registry），保持 draft 等用户审阅。
- **硬约束**：
  - 现有 lessonId 不改；meta.json 保持 `status: "draft"`（发布是另一件事，等用户审阅）。
  - 发布统计断言 18 课不变（新填的课不影响该断言）。
  - 已发布课不能依赖未发布课（管线校验）。
  - 用户对插图的要求：**图必须真正帮助理解**——快照对应算法真实时刻、坐标精确计算不重叠、高亮"正在变化的东西"、文字宽度适配格子；不许随便画。

## 二、每课交付物标准（v3 深度规格）

1. **index.mdx**：固定七段结构 `主输入 → 静态步骤表 → 思想讲解 → 正确性 → 时间与空间 → 边界情况 → 对照 Python 代码 → 检查一下理解 → 回顾与下一步`，删除顶部占位 blockquote；每段 2~3 段实质内容，紧凑技术散文，讲"为什么"。
2. **exercises.json**：升到 3 道正式练习（骨架自带 2 题若有质量可保留）；每题必有 exerciseId/revision/prompt/hint/explanation/knowledgePoint；single-choice 的 answer 命中选项 id；value 用 valueKind number/integer-array（integer-array 最多 32 项）。
3. **插图 ≥2 幅**：内联 SVG，`<Figure chapter={模块order} index={章内递增序号} title description>`；SVG 属性 JSX 驼峰（strokeWidth/textAnchor/fontSize）；颜色只用设计令牌（var(--ink)/--muted/--line/--surface/--surface-muted/--brand/--brand-soft/--brand-dark/--accent/--accent-soft/--success/--danger）；viewBox 宽 680；编号按正文出现顺序递增；正文用"如图 X-Y"引用。
4. **C 实现**：`examples/c/<codeId 下划线>.c`，风格对齐 `examples/c/linked_list_insert_delete.c`（顶部注释"对应 xxx.py"、c99、main 里 printf 输出与 Python 对齐）；写完 `gcc -std=c99` 编译验证。
5. **registry.json**：给 codeId 的 langs 加 `"c": "c/xxx.c"` 条目。
6. **先验证 Python 示例**：填充前必跑 `python examples/python/<下划线>.py` 核对输出与数学事实一致（前车之鉴：polynomial_linked_list.py 骨架示例曾有 build/add 逻辑矛盾 bug）。

## 三、图号章号映射（chapter = 模块 order）

模块 1~4 已占用：1-x（1-2）、2-x（1-2）、3-x（1-8）、4-x（1-10）。模块 5~13 全部从 1 开始可用。

| 模块 | order | 课程（order / lessonId） | 图号 |
| --- | --- | --- | --- |
| 堆栈 stacks | 5 | 19 stack-basics✦已发布；✅20 expression-transform（图 5-1/5-2）；✅21 expression-evaluation（图 5-3/5-4） | 5-x（已用到 5-4） |
| 队列 queues | 6 | 22 queue-basics✦；✅23 circular-queue（图 6-1/6-2）；✅24 deque（图 6-3/6-4）；✅25 priority-queue（图 6-5/6-6） | 6-x（已用到 6-6） |
| 递归分治回溯 | 7 | 26 recursion-basics✦；✅27 divide-and-conquer（图 7-1/7-2）；✅28 hanoi-tower（图 7-3/7-4）；✅29 maze-backtracking（图 7-5/7-6）；✅30 eight-queens（图 7-7/7-8） | 7-x（已用到 7-8） |
| 树 trees | 8 | 31 tree-basics✦；**32~38：binary-tree-traversals / binary-search-tree / threaded-binary-tree / tree-forest / huffman-tree / heap / balanced-tree** | 8-x |
| 图 graphs | 9 | 39~41✦已发布；**42~48：spanning-tree / kruskal-mst / prim-mst / dijkstra-shortest-path / floyd-astar / topological-sort / aoe-network** | 9-x |
| 排序 sorting | 10 | 50/51/54✦已发布；**49 sorting-overview；52 selection-sort；53 shell-sort；55 quick-sort；56 heap-sort；57 radix-sort；58 sorting-comparison；59 external-sort** | 10-x |
| 查找 searching | 11 | 61 binary-search✦；**60 sequential-search；62 interpolation-search；63 fibonacci-search** | 11-x |
| 哈希与安全 hash-security | 12 | **64 hash-table-intro；65 hash-functions；66 collision-open-addressing；67 collision-chaining；68 encryption-basics；69 digital-signatures** | 12-x |
| 经典算法思想 classic-algorithms | 13 | **70 enumeration-basics；71 greedy-basics；72 dynamic-programming-basics；73 iteration-method** | 13-x |

（✦ = 已发布锚点课；粗体 = 待填充 draft）

## 四、当前进度

### 批次 1（模块 05 堆栈 + 模块 06 队列，共 5 课）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 20 expression-transform | ✅（图 5-1/5-2） | ✅ 3 题 | ✅ | ✅ |
| 21 expression-evaluation | ✅（图 5-3 后序求值三快照 / 图 5-4 减法弹出顺序对照） | ✅ 3 题（保留 2 + 新增弹出顺序 single-choice） | ✅ | ✅ |
| 23 circular-queue | ✅（图 6-1 假溢出 vs 取模回绕 / 图 6-2 rear 追上 front 三快照） | ✅ 3 题（保留 2 + 新增 count 歧义 single-choice） | ✅ | ✅ |
| 24 deque | ✅（图 6-3 四扇门三时刻 / 图 6-4 单调队列滑动窗口 2×2） | ✅ 3 题（保留 2 + 新增用两扇门模拟栈） | ✅ | ✅ |
| 25 priority-queue | ✅（图 6-5 堆树/数组双视图 / 图 6-6 灭火上浮两步三快照） | ✅ 3 题（保留 2 + 新增上浮结果 single-choice） | ✅ | ✅ |

**批次 1 质量门（2026-10-03 全绿）**：content:check 73 课 ✓；examples:check 74 Python + 35 C（含新增 5 个）✓；lint/typecheck/34 单测 ✓；build ✓（发布统计仍 18 课）；e2e 27 passed（2.7m）✓。

写作要点（供后续批次复用）：
- 21 课核心用减法讲弹出顺序（b,a 与 a,b 的区别），加法乘法交换律掩盖错误、减法暴露错误。
- 23 课 Python 示例输出第三行 front==rear==1 正是"满 vs 空"歧义的现场，图 6-2 时刻③与之呼应；牺牲一格与 count 两方案都讲（骨架练习 01 考牺牲一格）。
- 24 课衔接 queue-basics 的 collections.deque（"只开了两扇门"）；C 版环形数组 push_left 的 `(i-1+SIZE)%SIZE` 呼应 23 课埋的负数取模伏笔。
- 25 课同优先级元组比较的坑（TypeError/字典序）与 (priority, seq, item) 工程解法写进了边界段。

批次 2~7 未开始（详见第三节课程清单）。

### 批次 2（模块 07 递归分治回溯，共 4 课）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 27 divide-and-conquer | ✅（图 7-1 分治递归树 / 图 7-2 快速幂调用链） | ✅ 3 题（保留 2 + 新增首切两段最大值 integer-array） | ✅ | ✅ |
| 28 hanoi-tower | ✅（图 7-3 递归树即移动序列①~⑦ / 图 7-4 步数翻倍 2ⁿ−1 柱状图） | ✅ 3 题（保留 2 + 新增 +1 归属 single-choice） | ✅ | ✅ |
| 29 maze-backtracking | ✅（图 7-5 迷宫+决策树 / 图 7-6 两方向无环 vs 四方向兜圈） | ✅ 3 题（保留 2 + 新增 True 不恢复现场 single-choice） | ✅ | ✅ |
| 30 eight-queens | ✅（图 7-7 首解棋盘+落位淘汰 / 图 7-8 搜索树剪枝） | ✅ 3 题（保留 2 + 新增镜像解 integer-array） | ✅ | ✅ |

**批次 2 质量门（2026-10-03 全绿）**：content:check 73 课 ✓；examples:check 74 Python + 39 C（含新增 4 个）✓；lint/typecheck/34 单测 ✓；build ✓（发布统计仍 18 课）；e2e 27 passed（2.3m）✓。

批次 2 写作要点（供后续批次复用）：
- 27 课强调"子问题独立"是合并成立的前提，快速幂反例（合并总补乘底数 → 2⁴ 算成 32）暴露奇偶规则；C 版用指针偏移（values + middle）代替 Python 切片。
- 28 课核心是"分解写进游戏规则"（大盘让路是规则逼出的唯一选择）+ 最少步数下界论证 t(n) ≥ 2t(n−1)+1 取等；n ≥ 63 时 2ⁿ−1 溢出 signed 64 位。
- 29 课诚实指出：只下右时 row+col 单调、天然无环，标记是给四方向准备的通用防御（图 7-6 对比）；成功 True 不恢复现场——撤销与保留的分界线就是返回值。
- 30 课逐行放置是降维（同行冲突被结构排除），镜像列号 3−c 联通两个解；C 版 queens[row]=col 覆盖即撤销，比 append/pop 少两步。
- 递归模块三台阶叙事：27 拆 → 28 让 → 29 试 → 30 完整回溯+剪枝；30 结尾衔接 31 tree-basics（"树天生是递归定义的"）。

### 批次 3（模块 08 树，共 7 课：32~38）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 32 binary-tree-traversals | ✅（图 8-1 前中后序对照 / 图 8-2 层序队列） | ✅ 3 题 | ✅ | ✅ |
| 33 binary-search-tree | ✅（图 8-3 BST 性质 / 图 8-4 插入路径） | ✅ 3 题 | ✅ | ✅ |
| 34 threaded-binary-tree | ✅（图 8-5 空指针线索化 / 图 8-6 中序线索遍历） | ✅ 3 题 | ✅ | ✅ |
| 35 tree-forest | ✅（图 8-7 孩子兄弟表示 / 图 8-8 树→二叉树转换） | ✅ 3 题 | ✅ | ✅ |
| 36 huffman-tree | ✅（图 8-9 逐步合并建树） | ✅ 3 题 | ✅ | ✅ |
| 37 heap | ✅（图 8-10 堆数组-树双视图 / 图 8-11 上浮下滤） | ✅ 3 题 | ✅ | ✅ |
| 38 balanced-tree | ✅（图 8-12 四种失衡 / 图 8-13 单旋转） | ✅ 3 题 | ✅ | ✅ |

**批次 3 质量门**：content:check 73 课 ✓；全部 C 编译运行输出与 Python 一致 ✓。

### 批次 4（模块 09 图，共 7 课：42~48）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 42 spanning-tree | ✅（图 9-1 生成树 / 图 9-2 DFS/BFS 生成树） | ✅ 3 题 | ✅ | ✅ |
| 43 kruskal-mst | ✅（图 9-3 按边权加入+并查集判环） | ✅ 3 题 | ✅ | ✅ |
| 44 prim-mst | ✅（图 9-4 逐点扩张 / 图 9-5 优先队列选最小边） | ✅ 3 题 | ✅ | ✅ |
| 45 dijkstra-shortest-path | ✅（图 9-6 松弛过程 / 图 9-7 非负权必要性） | ✅ 3 题 | ✅ | ✅ |
| 46 floyd-astar | ✅（图 9-8 Floyd 三层循环 / 图 9-9 A* 启发式） | ✅ 3 题 | ✅ | ✅ |
| 47 topological-sort | ✅（图 9-10 入度归零 / 图 9-11 Kahn 队列推进） | ✅ 3 题 | ✅ | ✅ |
| 48 aoe-network | ✅（图 9-12 事件最早/最迟 / 图 9-13 关键路径） | ✅ 3 题 | ✅ | ✅ |

**批次 4 质量门**：content:check 73 课 ✓；全部 C 编译运行输出与 Python 一致 ✓。

### 批次 5（模块 10 排序，共 8 课：49/52/53/55~59）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 49 sorting-overview | ✅（图 10-1 分类全景 / 图 10-2 稳定性示意） | ✅ 3 题 | ✅ | ✅ |
| 52 selection-sort | ✅（图 10-1 每轮选最小 / 图 10-2 交换次数） | ✅ 3 题 | ✅ | ✅ |
| 53 shell-sort | ✅（图 10-3 增量分组 / 图 10-4 逐步缩增量） | ✅ 3 题 | ✅ | ✅ |
| 55 quick-sort | ✅（图 10-5 分区 / 图 10-6 递归树） | ✅ 3 题 | ✅ | ✅ |
| 56 heap-sort | ✅（图 10-7 建堆 / 图 10-8 取根下滤） | ✅ 3 题 | ✅ | ✅ |
| 57 radix-sort | ✅（图 10-8 按位分配 / 图 10-9 逐位收集） | ✅ 3 题 | ✅ | ✅ |
| 58 sorting-comparison | ✅（图 10-10 复杂度对比表 / 图 10-11 稳定性对比） | ✅ 3 题 | ✅ | ✅ |
| 59 external-sort | ✅（图 10-11 三路归并 / 图 10-12 k 路 vs 多趟） | ✅ 3 题 | ✅ | ✅ |

**批次 5 质量门**：content:check 73 课 ✓；8 个 C 编译（无警告）运行输出与 Python 逐字一致 ✓。

### 批次 6（模块 11 查找 3 课 + 模块 12 哈希前 4 课）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 60 sequential-search | ✅（图 11-1 逐项比较轨迹 / 图 11-2 哨兵对照） | ✅ 3 题（保留 2 + 新增首次命中顺序 integer-array） | ✅ | ✅ |
| 62 interpolation-search | ✅（图 11-3 按比例定位 / 图 11-4 分布不均退化） | ✅ 3 题（保留 2 + 新增 while 守卫 single-choice） | ✅ | ✅ |
| 63 fibonacci-search | ✅（图 11-5 8=5+1+3 切分 / 图 11-6 斐波那契 vs 二分切分） | ✅ 3 题（保留 2 + 新增 min 守卫 single-choice） | ✅ | ✅ |
| 64 hash-table-intro | ✅（图 12-1 函数映射 / 图 12-2 装填因子与空间换时间） | ✅ 3 题（保留 2 + 新增碰撞定位 single-choice） | ✅ | ✅ |
| 65 hash-functions | ✅（图 12-3 质数 vs 合数除数 / 图 12-4 平方取中） | ✅ 3 题（保留 2 + 新增取中间位原因 single-choice） | ✅ | ✅ |
| 66 collision-open-addressing | ✅（图 12-5 线性探测聚集 / 图 12-6 线性 vs 平方探测） | ✅ 3 题（保留 2 + 新增墓碑删除 single-choice） | ✅ | ✅ |
| 67 collision-chaining | ✅（图 12-7 桶后挂链 / 图 12-8 装填因子决定链长） | ✅ 3 题（保留 2 + 新增删除优势 single-choice） | ✅ | ✅ |

**批次 6 质量门**：content:check 73 课 ✓；7 个 C 编译运行输出与 Python 一致（collision_chaining 的 C 改为尾插以对齐 Python 桶内顺序）✓。

### 批次 7（模块 12 后 2 课 + 模块 13 经典思想 4 课）——✅ 2026-10-03 完成

| 课 | 正文 | 练习 | C | registry |
| --- | --- | --- | --- | --- |
| 68 encryption-basics | ✅（图 12-9 XOR 两次异或 / 图 12-10 RSA 公私钥流程） | ✅ 3 题（保留 2 + 新增混合加密 single-choice） | ✅ | ✅ |
| 69 digital-signatures | ✅（图 12-11 摘要指纹 / 图 12-12 私钥签公钥验） | ✅ 3 题（保留 2 + 新增签名方向 single-choice） | ✅ | ✅ |
| 70 enumeration-basics | ✅（图 13-1 试除到 √n / 图 13-2 枚举范围对比） | ✅ 3 题（保留 2 + 新增 d*d<=n 边界 single-choice） | ✅ | ✅ |
| 71 greedy-basics | ✅（图 13-3 贪心找零 / 图 13-4 面额 [25,20,5,1] 反例） | ✅ 3 题（保留 2 + 新增反例 single-choice） | ✅ | ✅ |
| 72 dynamic-programming-basics | ✅（图 13-5 递归重复子问题 / 图 13-6 帕斯卡填表） | ✅ 3 题（保留 2 + 新增帕斯卡行 integer-array） | ✅ | ✅ |
| 73 iteration-method | ✅（图 13-7 牛顿法逼近 √2 / 图 13-8 收敛/振荡/发散） | ✅ 3 题（保留 2 + 新增最大迭代上限 single-choice） | ✅ | ✅ |

**批次 7 质量门**：content:check 73 课 ✓；6 个 C 编译运行输出与 Python 一致 ✓。

**修复的既有示例 bug**：`examples/python/dynamic_programming_basics.py` 的帕斯卡三角形原来是 `row = [1] + [...]`，缺少尾部 `+ [1]`，导致每行不增长、恒输出 `[1]`；已修正为 `[1] + [...] + [1]`，现输出第 5 行 `[1, 4, 6, 4, 1]`（C 版同步对齐）。

批次 3~7 写作要点（供后续复用）：
- 查找三课靠"哨兵 / 插值守卫 / min 保护"三个防御性细节贯穿：顺序查找到边界、插值查找防越界、斐波那契查找防下标越界——都是"把边界检查想清楚"的范例。
- 哈希四课串成一条线：64 建立"函数映射 + 碰撞"直觉 → 65 讲怎么让分布更均匀 → 66 开放寻址（省内存、要墓碑）→ 67 链表法（易删除、装填因子可 >1）。
- 安全两课用"方向相反"的记忆锚：加密是"公钥锁、私钥开"，签名是"私钥签、公钥验"；都必须先哈希（定长 + 防篡改）。
- 经典思想四课是"四种看问题的角度"：枚举（穷举验证，可靠但慢）→ 贪心（局部最优，需证明/反例）→ 动态规划（存表去重，空间换时间）→ 迭代（逐步逼近，近似但快）；72 结尾明确收束"四种角度不互斥"。
- C 语言坑复现：`%lld` 在 mingw 下不识别（改用 `long` + `%ld`）；负数取模 `-3%13=-3` 需修正；链表法 C 用尾插而非头插以对齐 Python 的桶内顺序。

## 五、质量门（每批结束必跑）

顺序（长命令一律后台跑）：
1. `bun run content:check`（内容校验 73 课）
2. `bun run examples:check`（74 py 执行 + C 编译，约 2 分钟）
3. `bun run lint && bun run typecheck && bun run test`（约 40s）
4. `bun run build`（约 50s）
5. `bun run test:e2e`（27 项，约 3 分钟，3011 端口）

全绿标准：内容检查过、e2e 27 passed、发布统计断言仍 18 课。

**特别注意**：exercises.json 的 `type` 只支持 `single-choice` 与 `value`（数组答案要用 `type: "value"` + `valueKind: "integer-array"`，不能写 `type: "integer-array"`，否则 content:check 报"该题型尚无完整可操作界面"）。

## 六、下一步（从这继续）

**全部 44 节 draft 骨架课已于 2026-10-03 填充完毕。** 后续工作：
1. 跑完整质量门（第五节第 3~5 步尚未在本轮执行：lint/typecheck/test、build、test:e2e）。
2. 等用户审阅后，逐课把 `status: "draft"` 改为 `"published"`（需注意已发布课不能依赖未发布课，且发布需配置 demoIds/catalog 交互——见 validate-lesson.mjs 的 referenceErrors）。
3. 操作类课（如需要）补交互面板；渐进补第三门语言（Go/Java/JS）。

## 七、衔接信息（写"回顾与下一步"用）

- order 19 stack-basics（已发布）→ 20 转换 → 21 求值 → 22 queue-basics（已发布）→ 23 环形 → 24 双端 → 25 优先 → 26 recursion-basics（已发布）
- 25 priority-queue 结尾已埋"调用栈"伏笔，26（已发布）讲递归基础；批次 2 从 27 divide-and-conquer 接续。
- 已发布锚点课（18）：1 algorithm-basics、2 complexity-basics、4-6 python 三课、8 array-string、13 linked-list、19 stack-basics、22 queue-basics、26 recursion-basics、31 tree-basics、39 graph-basics、40 graph-bfs、41 graph-dfs、50 bubble-sort、51 insertion-sort、54 merge-sort、61 binary-search
- 上一课栈基础（19）已教 push/pop/peek 与栈顶概念，本模块表达式课直接引用"等候区"类比。
- queue-basics（22）用了 collections.deque 的 append/popleft——24 deque 课的"四扇门只开了两扇"切入即源于此。
- 批次 1 各课结尾衔接已写好：21→22（队列秩序）、23→24（两端开门）、24→25（按优先级服务）、25→26（调用栈回归）。
- 批次 2 各课结尾衔接已写好：27→28（步数爆炸与指数收缩互为镜像）、28→29（调用栈当路径记录器）、29→30（从找一条路到数全部解）、30→31（树是递归定义的，递归成为思考方式）。
- registry.json 里各 codeId 的 title 以现有条目为准（如 maze-backtracking 是"迷宫回溯"），加 c 条目时只动 langs，不改 title。
