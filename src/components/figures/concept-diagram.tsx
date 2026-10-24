import type { ReactNode } from 'react';

function Box({ x, y, label, width = 62, active = false, muted = false }: { x: number; y: number; label: string | number; width?: number; active?: boolean; muted?: boolean }) {
  return <g opacity={muted ? .38 : 1}><rect x={x} y={y} width={width} height="42" rx="6" fill={active ? 'var(--brand-soft)' : '#fff'} stroke={active ? 'var(--brand)' : 'var(--line)'} /><text x={x + width / 2} y={y + 26} textAnchor="middle" fill={active ? 'var(--brand-dark)' : 'var(--ink)'}>{label}</text></g>;
}

function Arrow({ x1, y1, x2, y2, muted = false }: { x1: number; y1: number; x2: number; y2: number; muted?: boolean }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const point = (offset: number) => `${x2 - 7 * Math.cos(angle + offset)},${y2 - 7 * Math.sin(angle + offset)}`;
  return <g stroke={muted ? 'var(--line)' : 'var(--brand)'} fill="none" strokeWidth="1.6"><path d={`M${x1},${y1} L${x2},${y2}`} /><polyline points={`${point(.5)} ${x2},${y2} ${point(-.5)}`} /></g>;
}

function Row({ values, x = 140, y, active = -1, mutedBefore = -1, cell = 57 }: { values: (number | string)[]; x?: number; y: number; active?: number; mutedBefore?: number; cell?: number }) {
  return <>{values.map((value, index) => <Box key={index} x={x + index * cell} y={y} width={cell - 7} label={value} active={index === active} muted={index < mutedBefore} />)}</>;
}

function Label({ x, y, children, subtle = false, anchor = 'start' }: { x: number; y: number; children: ReactNode; subtle?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} textAnchor={anchor} className={subtle ? 'diagram-label subtle' : 'diagram-label'}>{children}</text>;
}

const captions: Record<string, [string, string]> = {
  'algorithm-basics': ['逐个比较，只保留当前最大值', '从第一个元素开始；看完所有元素，记录才是整个列表的最大值。'],
  'complexity-basics': ['同样把 n 翻倍，工作量的增长不同', '固定读取保持 1 次；遍历从 4 次到 8 次；有序位置对从 16 次到 64 次。'],
  'python-values': ['索引指向位置，赋值改变这个位置的值', 'scores[1] 是第二项；先读出的 second 仍然是 80。'],
  'python-control-flow': ['循环处理每一项，条件决定是否保留', '3 和 4 通过筛选；1 仍参与累计，所以总和是 8。'],
  'python-functions': ['参数进入，返回值交给调用者', '每次调用都会重新累计；空列表返回 0。'],
  'array-string': ['双指针从两端向中间靠近', '先比较 l / l，再比较 e / e；指针相遇后，回文检查结束。'],
  'linked-list': ['插入节点：先接后继，再改前驱', '先让 15 指向 20，再让 10 指向 15，原来的后半段始终保留。'],
  'stack-basics': ['后进先出：3 最后进入，也最先离开', '同一个栈顶完成压入和弹出；peek 只读取，不移除。'],
  'queue-basics': ['先进先出：1 先进入，也先被处理', '队尾入队，队首出队；剩余元素保持原来的相对顺序。'],
  'binary-search': ['比较中点，逐轮缩小候选区间', '寻找 9：先排除 7 及左侧，再排除 11 及右侧，最终返回索引 4。'],
  'recursion-basics': ['向下拆问题，向上交回答案', 'n = 0 是出口；每一层拿到子结果后，再加上自己的 n。'],
  'tree-basics': ['同一棵树，两种遍历顺序', '前序先走完一个分支；层序先访问同一深度的节点。'],
  'graph-basics': ['图记录连接，也保留孤立节点', 'A 与 D 不直接相连；E 没有边，但仍是图中的一个节点。'],
  'graph-bfs': ['BFS 按距离逐层展开', 'A 到 D 最少经过 2 条边；E 不可达。队列维持逐层探索的顺序。'],
  'graph-dfs': ['DFS 沿分支深入，再回到分岔处', '按 A 的邻居 B、C 的顺序探索，首次访问顺序为 A → B → D → C。'],
  'bubble-sort': ['一轮相邻交换，把最大值推向末尾', '第一轮结束后，5 的位置已经确定；其余部分还需要继续排序。'],
  'insertion-sort': ['保存新元素，右移，再填回空位', '先把 2 保存在 current，再右移 5；暂时重复的 5 不代表 2 丢失。'],
  'merge-sort': ['每次从两个有序序列的头部取较小值', '依次取 1、2、3；右侧耗尽后，追加左侧的 4。'],
};

function Drawing({ kind }: { kind: string }) {
  switch (kind) {
    case 'algorithm-basics':
      return <>{[[-3, 130], [-1, 300], [-1, 470]].map(([n, x], i) => <g key={i}><Label x={x + 31} y={42} anchor="middle" subtle>{['读取第一项', '比较下一项', '遍历结束'][i]}</Label><Box x={x} y={68} label={n} active={i > 0} /><Label x={x + 31} y={140} anchor="middle">{['largest = −3', '−1 > −3，更新', '返回 −1'][i]}</Label>{i < 2 && <Arrow x1={x + 76} y1={89} x2={x + 144} y2={89} />}</g>)}<Label x={340} y={198} anchor="middle" subtle>始终保持：largest 是已看过的元素中的最大值</Label></>;
    case 'complexity-basics':
      return <>{['固定读取 · O(1)', '完整遍历 · O(n)', '有序位置对 · O(n²)'].map((label, row) => <g key={label}><Label x={28} y={52 + row * 74}>{label}</Label><rect x="235" y={31 + row * 74} width={[5, 24, 96][row]} height="12" rx="3" fill="var(--line)" /><rect x="235" y={51 + row * 74} width={[5, 48, 384][row]} height="12" rx="3" fill="var(--brand)" /><Label x={235 + [5, 24, 96][row] + 10} y={42 + row * 74} subtle>{[1, 4, 16][row]}</Label><Label x={235 + [5, 48, 384][row] + 10} y={62 + row * 74}>{[1, 8, 64][row]}</Label></g>)}<Label x={235} y={268} subtle>浅色：n = 4　　绿色：n = 8</Label></>;
    case 'python-values':
      return <><Label x={35} y={66}>修改前</Label><Row values={[60, 80, 90]} x={194} y={38} active={1} cell={88} /><Label x={35} y={162}>修改后</Label><Row values={[60, 85, 90]} x={194} y={134} active={1} cell={88} /><Arrow x1={323} y1={88} x2={323} y2={123} />{[0, 1, 2].map((v, i) => <Label key={v} x={234 + i * 88} y={204} anchor="middle" subtle>索引 {v}</Label>)}<Label x={522} y={65} subtle>second = 80</Label><Label x={522} y={160} subtle>仍为 80</Label></>;
    case 'python-control-flow':
      return <>{[3, 1, 4].map((v, i) => <g key={v}><Box x={92 + i * 198} y={34} label={v} active={v > 2} /><Arrow x1={123 + i * 198} y1={86} x2={123 + i * 198} y2={120} /><Label x={123 + i * 198} y={149} anchor="middle">{v} &gt; 2：{v > 2 ? '保留' : '跳过'}</Label><Label x={123 + i * 198} y={184} anchor="middle" subtle>total = {[3, 4, 8][i]}</Label>{i < 2 && <Arrow x1={171 + i * 198} y1={55} x2={270 + i * 198} y2={55} />}</g>)}<Label x={340} y={239} anchor="middle">筛选结果 [3, 4]　·　累计结果 8</Label></>;
    case 'python-functions':
      return <><Label x={102} y={52} anchor="middle" subtle>参数 / 输入</Label><Box x={38} y={78} label="[3, 1, 4]" width={128} /><Arrow x1={183} y1={99} x2={247} y2={99} /><Box x={261} y={78} label="sum_values" width={155} active /><Label x={338} y={153} anchor="middle" subtle>0 → 3 → 4 → 8</Label><Arrow x1={430} y1={99} x2={496} y2={99} /><Box x={510} y={78} label="8" width={128} /><Label x={574} y={52} anchor="middle" subtle>return / 输出</Label><Label x={340} y={211} anchor="middle" subtle>再次调用 sum_values([]) → 从 0 开始 → 返回 0</Label></>;
    case 'array-string':
      return <><Row values={['l', 'e', 'v', 'e', 'l']} x={136} y={54} active={2} cell={84} /><Label x={174} y={36} anchor="middle">left</Label><Label x={510} y={36} anchor="middle">right</Label><path d="M174 108v25h336v-25 M258 108v55h168v-55" fill="none" stroke="var(--brand)" strokeWidth="1.5" /><Label x={340} y={205} anchor="middle">l = l　→　e = e　→　指针相遇</Label><Label x={340} y={240} anchor="middle" subtle>只需比较尚未检查的内部区间</Label></>;
    case 'linked-list':
      return <><Label x={30} y={43}>① 新节点先指向原后继</Label>{[10, 20, 30].map((v, i) => <Box key={v} x={150 + i * 140} y={69} label={v} width={70} />)}<Arrow x1={220} y1={90} x2={290} y2={90} /><Arrow x1={360} y1={90} x2={430} y2={90} /><Box x={152} y={151} label="15" active /><Arrow x1={214} y1={172} x2={325} y2={111} /><Label x={360} y={174} subtle>15.next = 20</Label><Label x={30} y={246}>② 前驱再指向新节点</Label>{[10, 15, 20, 30].map((v, i) => <Box key={v} x={150 + i * 113} y={270} label={v} width={66} active={v === 15} />)}{[0, 1, 2].map(i => <Arrow key={i} x1={216 + i * 113} y1={291} x2={263 + i * 113} y2={291} />)}<Arrow x1={555} y1={291} x2={599} y2={291} /><Label x={610} y={297} subtle>None</Label></>;
    case 'stack-basics':
      return <><Label x={115} y={40} anchor="middle">依次压入 1、2、3</Label><path d="M54 60v170h128V60" fill="none" stroke="var(--line)" strokeWidth="2" />{[3, 2, 1].map((v, i) => <Box key={v} x={68} y={72 + i * 48} label={v} width={100} active={v === 3} />)}<Label x={208} y={100}>← 栈顶</Label><Arrow x1={308} y1={93} x2={401} y2={93} /><Box x={425} y={72} label="3" active /><Label x={457} y={147} anchor="middle">先弹出</Label><Label x={457} y={188} anchor="middle" subtle>剩余 [1, 2]</Label><Label x={118} y={260} anchor="middle" subtle>栈底</Label></>;
    case 'queue-basics':
      return <><Label x={340} y={37} anchor="middle">依次入队 1、2、3</Label><Row values={[1, 2, 3]} x={205} y={92} active={0} cell={94} /><Label x={247} y={167} anchor="middle">队首</Label><Label x={435} y={167} anchor="middle">队尾</Label><Arrow x1={188} y1={113} x2={102} y2={113} /><Label x={67} y={116} anchor="middle">1</Label><Label x={67} y={155} anchor="middle" subtle>先出队</Label><Arrow x1={596} y1={113} x2={501} y2={113} /><Label x={596} y={155} anchor="middle" subtle>新元素入队</Label><Label x={340} y={227} anchor="middle" subtle>出队以后：[2, 3]　→　再加入 4：[2, 3, 4]</Label></>;
    case 'binary-search':
      return <>{[0, 1, 2].map(row => <g key={row}><Label x={28} y={64 + row * 81}>{['比较 7', '比较 11', '找到 9'][row]}</Label>{[1, 3, 5, 7, 9, 11, 13].map((v, i) => <Box key={v} x={152 + i * 67} y={38 + row * 81} width={53} label={v} active={i === [3, 5, 4][row]} muted={row === 1 ? i < 4 : row === 2 ? i !== 4 : false} />)}</g>)}<Label x={446} y={293} anchor="middle" subtle>返回索引 4，而不是元素值 9</Label></>;
    case 'recursion-basics':
      return <>{[3, 2, 1, 0].map((n, i) => <g key={n}><Box x={46 + i * 154} y={46 + i * 35} width={124} label={`sum_to(${n})`} active={n === 0} />{i < 3 && <Arrow x1={171 + i * 154} y1={67 + i * 35} x2={195 + i * 154} y2={98 + i * 35} />}</g>)}<Label x={580} y={226} anchor="middle">出口：返回 0</Label><Label x={65} y={226}>6 ← 3 + 3 ← 2 + 1 ← 1 + 0</Label><Label x={340} y={278} anchor="middle" subtle>调用时 n 逐步减小；返回时逐层加回</Label></>;
    case 'tree-basics':
      return <><path d="M152 62 87 126 87 200 M152 62 217 126" stroke="var(--line)" strokeWidth="2" fill="none" />{[['A', 152, 62], ['B', 87, 126], ['C', 217, 126], ['D', 87, 200]].map(([v, x, y]) => <g key={v}><circle cx={x} cy={y} r="22" fill={v === 'A' ? 'var(--brand-soft)' : '#fff'} stroke="var(--brand)" /><text x={x} y={Number(y) + 5} textAnchor="middle">{v}</text></g>)}<Label x={321} y={76}>前序 · 先深入</Label><Row values={['A', 'B', 'D', 'C']} x={321} y={95} cell={73} /><Label x={321} y={192}>层序 · 按层走</Label><Row values={['A', 'B', 'C', 'D']} x={321} y={210} cell={73} /></>;
    case 'graph-basics':
    case 'graph-bfs':
    case 'graph-dfs':
      return <><path d="M119 133 226 63 333 133 226 203z" stroke="var(--line)" fill="none" strokeWidth="2" />{kind === 'graph-dfs' && <path d="M119 133 226 63 333 133 226 203" stroke="var(--brand)" strokeWidth="3" fill="none" strokeDasharray="5 4" />}{[['A', 119, 133], ['B', 226, 63], ['C', 226, 203], ['D', 333, 133], ['E', 555, 66]].map(([v, x, y]) => <g key={v}><circle cx={x} cy={y} r="24" fill={v === 'A' ? 'var(--brand-soft)' : '#fff'} stroke="var(--brand)" /><text x={x} y={Number(y) + 5} textAnchor="middle">{v}</text></g>)}<Label x={555} y={118} anchor="middle" subtle>孤立节点</Label><Label x={470} y={178}>{kind === 'graph-bfs' ? '距离：A=0' : kind === 'graph-dfs' ? '深入 → 回退' : 'A 的邻居'}</Label><Label x={470} y={209} subtle>{kind === 'graph-bfs' ? 'B、C=1，D=2' : kind === 'graph-dfs' ? 'A → B → D → C' : 'B、C'}</Label><Label x={226} y={273} anchor="middle" subtle>{kind === 'graph-bfs' ? '访问：A → B → C → D' : '无向图：每条边两端都记录连接'}</Label></>;
    case 'bubble-sort':
    case 'insertion-sort': {
      const insertion = kind === 'insertion-sort';
      const rows = insertion ? [[5, 2, 4, 1], [5, 5, 4, 1], [2, 5, 4, 1]] : [[5, 1, 4, 2], [1, 5, 4, 2], [1, 4, 5, 2], [1, 4, 2, 5]];
      return <>{rows.map((values, row) => <g key={row}><Label x={30} y={64 + row * 65}>{insertion ? ['保存 2', '5 右移', '填回 2'][row] : ['比较 5、1', '交换后', '继续交换', '一轮结束'][row]}</Label><Row values={values} x={216} y={38 + row * 65} cell={86} active={insertion ? [1, 1, 0][row] : row} /></g>)}{insertion && <><Box x={580} y={38} label="2" active /><Label x={611} y={109} anchor="middle" subtle>current</Label></>}</>;
    }
    case 'merge-sort':
      return <><Label x={137} y={39} anchor="middle" subtle>左侧有序</Label><Row values={[1, 4]} x={61} y={58} active={0} cell={80} /><Label x={543} y={39} anchor="middle" subtle>右侧有序</Label><Row values={[2, 3]} x={467} y={58} cell={80} /><Arrow x1={137} y1={116} x2={266} y2={174} /><Arrow x1={543} y1={116} x2={413} y2={174} /><Row values={[1, 2, 3, 4]} x={182} y={193} cell={80} /><Label x={340} y={281} anchor="middle" subtle>取左 1 → 取右 2 → 取右 3 → 追加左 4</Label></>;
    default: return null;
  }
}

export function ConceptDiagram({ kind }: { kind: string }) {
  const caption = captions[kind];
  if (!caption) return null;
  const tall = ['linked-list', 'binary-search', 'recursion-basics', 'bubble-sort', 'merge-sort'].includes(kind);
  return <figure className="concept-diagram">
    <div className="diagram-scroll" role="region" aria-label={caption[0]} tabIndex={0}>
      <svg viewBox={`0 0 680 ${tall ? 340 : 300}`} role="img" aria-label={`${caption[0]}。${caption[1]}`}><Drawing kind={kind} /></svg>
    </div>
    <figcaption><strong>{caption[0]}</strong><span>{caption[1]}</span></figcaption>
  </figure>;
}
