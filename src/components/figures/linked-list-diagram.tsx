import type { ReactNode } from 'react';

type Point = readonly [number, number];
type Tone = 'brand' | 'accent' | 'danger' | 'muted';
const color = (tone: Tone) => `var(--${tone})`;

/** The shaft and arrowhead share one endpoint, including on bent pointers. */
function Pointer({ from, to, via = [], tone = 'brand', dashed = false }: { from: Point; to: Point; via?: Point[]; tone?: Tone; dashed?: boolean }) {
  const last = via.at(-1) ?? from;
  const angle = Math.atan2(to[1] - last[1], to[0] - last[0]);
  const back: Point = [to[0] - 8 * Math.cos(angle), to[1] - 8 * Math.sin(angle)];
  const wing = (side: number) => `${back[0] + side * 4 * Math.sin(angle)},${back[1] - side * 4 * Math.cos(angle)}`;
  return <g data-pointer="" data-from={from.join(',')} data-to={to.join(',')}>
    <path d={`M${from.join(',')} ${via.map(p => `L${p.join(',')}`).join(' ')} L${back.join(',')}`} fill="none" stroke={color(tone)} strokeWidth={2.2} strokeDasharray={dashed ? '5 4' : undefined} strokeLinejoin="round" />
    <polygon points={`${wing(1)} ${to.join(',')} ${wing(-1)}`} fill={color(tone)} />
  </g>;
}

function Text({ x, y, children, tone = 'muted', size = 12, bold = false, anchor = 'middle' }: { x: number; y: number; children: ReactNode; tone?: Tone; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} textAnchor={anchor} fill={color(tone)} fontSize={size} fontWeight={bold ? 600 : undefined}>{children}</text>;
}

function Node({ x, y, value, tone = 'brand', label, dashed = false, width = 80 }: { x: number; y: number; value: string | number; tone?: Tone; label?: string; dashed?: boolean; width?: number }) {
  return <g data-node={value}>
    {label && <Text x={x + width / 2} y={y - 12} tone={tone} bold>{label}</Text>}
    <rect x={x} y={y} width={width} height={48} rx={8} fill={tone === 'accent' ? 'var(--accent-soft)' : tone === 'danger' ? 'var(--surface-muted)' : 'var(--surface)'} stroke={color(tone)} strokeWidth={2} strokeDasharray={dashed ? '6 4' : undefined} />
    <Text x={x + width / 2} y={y + 30} tone={tone} size={18}>{value}</Text>
  </g>;
}

function Heading({ y, children }: { y: number; children: ReactNode }) {
  return <Text x={28} y={y} anchor="start" tone="brand" size={14} bold>{children}</Text>;
}

function Insertion() {
  return <svg viewBox="0 0 680 420" role="img" aria-label="链表插入两步图：先保留原链并让新节点 9 指向 2，再让 1 指向 9">
    <Heading y={30}>① 先接：s.next = p.next</Heading>
    <Node x={60} y={70} value={1} label="p" /><Node x={390} y={70} value={2} /><Node x={520} y={70} value={3} />
    <Pointer from={[140,94]} to={[390,94]} /><Pointer from={[470,94]} to={[520,94]} />
    <Pointer from={[600,94]} to={[624,94]} /><Text x={646} y={98} size={11}>NULL</Text>
    <Node x={220} y={160} value={9} tone="accent" label="s（新节点）" dashed />
    <Pointer from={[300,184]} via={[[430,184]]} to={[430,118]} tone="accent" />
    <Text x={340} y={228}>原来的 1 → 2 → 3 保持连通；9 先保存后继 2</Text>
    <line x1={28} y1={244} x2={652} y2={244} stroke="var(--line)" />
    <Heading y={272}>② 后改：p.next = s</Heading>
    <Node x={60} y={308} value={1} label="p" /><Node x={220} y={308} value={9} tone="accent" label="s" />
    <Node x={390} y={308} value={2} /><Node x={520} y={308} value={3} />
    <Pointer from={[140,332]} to={[220,332]} tone="accent" /><Pointer from={[300,332]} to={[390,332]} tone="accent" />
    <Pointer from={[470,332]} to={[520,332]} /><Pointer from={[600,332]} to={[624,332]} />
    <Text x={646} y={336} size={11}>NULL</Text>
    <Text x={340} y={386}>从 p 出发：1 → 9 → 2 → 3 → NULL，插入完成</Text>
    <Text x={340} y={408} tone="danger" size={11}>顺序不能颠倒：先改 p.next 会覆盖原后继，造成断链。</Text>
  </svg>;
}

function Deletion() {
  return <svg viewBox="0 0 680 386" role="img" aria-label="链表删除图：删除前 1 指向 9 再指向 2，删除后 1 直接指向 2，9 移到链外">
    <Heading y={28}>删除前：先用 s 保存待删节点 9</Heading>
    <Node x={60} y={66} value={1} label="p" /><Node x={270} y={66} value={9} tone="accent" label="s" /><Node x={480} y={66} value={2} />
    <Pointer from={[140,90]} to={[270,90]} /><Pointer from={[350,90]} to={[480,90]} />
    <Pointer from={[560,90]} to={[600,90]} /><Text x={626} y={94}>…</Text>
    <line x1={28} y1={136} x2={652} y2={136} stroke="var(--line)" />
    <Heading y={166}>删除后：p.next = s.next，直接跨过 9</Heading>
    <Node x={60} y={204} value={1} label="p" /><Node x={480} y={204} value={2} />
    <Pointer from={[140,228]} to={[480,228]} /><Pointer from={[560,228]} to={[600,228]} /><Text x={626} y={232}>…</Text>
    <Node x={270} y={294} value={9} tone="danger" label="s（已脱离主链）" dashed />
    <Pointer from={[350,318]} via={[[520,318]]} to={[520,252]} tone="muted" dashed />
    <Text x={340} y={370}>s.next 仍指向 2；主链不再经过 9，C 中随后释放 s。</Text>
  </svg>;
}

function Reversal() {
  return <svg viewBox="0 0 680 472" role="img" aria-label="三指针反转过程图：初始全部向右；一轮后仅 1 指向 NULL，2 仍指向 3；全部完成后 3 指向 2 再指向 1">
    <Heading y={28}>① 初始：prev = NULL，current 指向 1</Heading>
    <Node x={140} y={66} value={1} label="current" /><Node x={330} y={66} value={2} label="nxt（先保存）" /><Node x={520} y={66} value={3} />
    <Pointer from={[220,90]} to={[330,90]} /><Pointer from={[410,90]} to={[520,90]} />
    <Pointer from={[600,90]} to={[624,90]} /><Text x={646} y={94} size={11}>NULL</Text>
    <Text x={65} y={80} tone="accent">prev</Text><Text x={65} y={100}>NULL</Text>
    <line x1={28} y1={140} x2={652} y2={140} stroke="var(--line)" />
    <Heading y={170}>② 一轮后：只把 1 的 next 掉头；2 → 3 仍保持原样</Heading>
    <Node x={140} y={212} value={1} tone="accent" label="prev" /><Node x={330} y={212} value={2} label="current" /><Node x={520} y={212} value={3} />
    <Pointer from={[140,236]} to={[96,236]} tone="accent" /><Text x={65} y={240}>NULL</Text>
    <Pointer from={[410,236]} to={[520,236]} /><Pointer from={[600,236]} to={[624,236]} /><Text x={646} y={240} size={11}>NULL</Text>
    <Text x={340} y={292}>先保存 nxt，再改 current.next，最后移动 prev 与 current。</Text>
    <line x1={28} y1={314} x2={652} y2={314} stroke="var(--line)" />
    <Heading y={344}>③ 全部完成：prev 指向新头 3，current = NULL</Heading>
    <Node x={140} y={384} value={1} tone="accent" /><Node x={330} y={384} value={2} tone="accent" /><Node x={520} y={384} value={3} tone="accent" label="prev（新头）" />
    <Pointer from={[140,408]} to={[96,408]} tone="accent" /><Text x={65} y={412}>NULL</Text>
    <Pointer from={[330,408]} to={[220,408]} tone="accent" /><Pointer from={[520,408]} to={[410,408]} tone="accent" />
    <Text x={340} y={458}>从新头出发：3 → 2 → 1 → NULL</Text>
  </svg>;
}

function Circular({ insert = false }: { insert?: boolean }) {
  const xs = insert ? [60,220,380,540] : [110,300,490];
  const values = insert ? [1,9,2,3] : [1,2,3];
  return <svg viewBox="0 0 680 252" role="img" aria-label={insert ? '环上插入图：1 指向 9，再指向 2、3，最后回到 1' : '环形链表结构图：1 指向 2、3，尾节点 3 指回 1'}>
    <Heading y={28}>{insert ? '先接 s.next = p.next，再改 p.next = s' : '尾节点回到起点，next 不再指向 NULL'}</Heading>
    {xs.map((x,i) => <Node key={x} x={x} y={72} value={values[i]} tone={values[i] === 9 ? 'accent' : 'brand'} label={i === 0 ? 'start / p' : values[i] === 9 ? 's' : undefined} />)}
    {xs.slice(0,-1).map((x,i) => <Pointer key={x} from={[x+80,96]} to={[xs[i+1],96]} tone={values[i] === 9 ? 'accent' : 'brand'} />)}
    <Pointer from={[xs.at(-1)!+40,120]} via={[[xs.at(-1)!+40,164],[xs[0]+40,164]]} to={[xs[0]+40,120]} />
    <Text x={340} y={190} tone="brand">{insert ? '1 → 9 → 2 → 3 → 1' : '1 → 2 → 3 → 1'}</Text>
    <Text x={340} y={224}>{insert ? '新节点进入环，原来的节点 2、3 都保留。' : '沿 next 再次回到 start 时停止，恰好访问一圈。'}</Text>
  </svg>;
}

function Doubly() {
  return <svg viewBox="0 0 680 226" role="img" aria-label="双向链表结构图：绿色 next 向右，橙色 prev 向左，两端指向 NULL">
    <Heading y={28}>每一对相邻节点，同时维护 next 与 prev</Heading>
    {[110,300,490].map((x,i) => <Node key={x} x={x} y={78} value={i+1} />)}
    {[110,300].map(x => <g key={x}>
      <Pointer from={[x+80,92]} to={[x+190,92]} /><Text x={x+135} y={76} tone="brand" size={11}>next</Text>
      <Pointer from={[x+190,112]} to={[x+80,112]} tone="accent" /><Text x={x+135} y={148} tone="accent" size={11}>prev</Text>
    </g>)}
    <Pointer from={[110,112]} to={[68,112]} tone="accent" /><Text x={40} y={116} size={11}>NULL</Text>
    <Pointer from={[570,92]} to={[612,92]} /><Text x={640} y={96} size={11}>NULL</Text>
    <Text x={340} y={188} tone="brand">正向：1 → 2 → 3　　反向：3 → 2 → 1</Text>
    <Text x={340} y={212}>a.next = b 与 b.prev = a 必须成对成立。</Text>
  </svg>;
}

function Polynomial() {
  return <svg viewBox="0 0 680 300" role="img" aria-label="多项式链表表示图：每节点存系数 coef 与指数 exp，两条链均按指数降序">
    <Heading y={28}>一个节点保存一个非零项：左侧系数，右侧指数</Heading>
    {[{ y: 66, name: 'p', terms: [[2,2],[3,0]] },{ y: 174, name: 'q', terms: [[4,2],[1,1]] }].map(row => <g key={row.name}>
      <Text x={40} y={row.y+31} tone="brand" size={18} bold>{row.name}</Text>
      {row.terms.map(([coef,exp],i) => <g key={i}>
        <rect x={90+i*220} y={row.y} width={140} height={50} rx={8} fill="var(--surface)" stroke="var(--brand)" strokeWidth={2} />
        <line x1={160+i*220} y1={row.y} x2={160+i*220} y2={row.y+50} stroke="var(--line)" />
        <Text x={125+i*220} y={row.y+31} tone="brand" size={18}>{coef}</Text><Text x={195+i*220} y={row.y+31} tone="accent" size={18}>{exp}</Text>
        <Text x={125+i*220} y={row.y+72}>coef</Text><Text x={195+i*220} y={row.y+72}>exp</Text>
      </g>)}
      <Pointer from={[230,row.y+25]} to={[310,row.y+25]} /><Pointer from={[450,row.y+25]} to={[506,row.y+25]} />
      <Text x={540} y={row.y+29}>NULL</Text><Text x={600} y={row.y+72} size={11}>exp 降序</Text>
    </g>)}
    <Text x={340} y={282}>零项不建节点：指数再大，也只存实际存在的项。</Text>
  </svg>;
}

export function LinkedListDiagram({ kind }: { kind: 'insert' | 'delete' | 'reverse' | 'circular' | 'circular-insert' | 'doubly' | 'polynomial' }) {
  switch (kind) {
    case 'insert': return <Insertion />;
    case 'delete': return <Deletion />;
    case 'reverse': return <Reversal />;
    case 'circular': return <Circular />;
    case 'circular-insert': return <Circular insert />;
    case 'doubly': return <Doubly />;
    case 'polynomial': return <Polynomial />;
  }
}
