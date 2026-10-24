import type { ReactNode } from 'react';

const dots = [[44, 30], [24, 58], [64, 58], [12, 86], [43, 86], [82, 86]];

/** Small, code-native illustrations used consistently across the course. */
export function TopicArt({ topic }: { topic: string }) {
  let drawing: ReactNode;
  if (topic === 'trees' || topic === 'recursion-divide-conquer') {
    drawing = <><path d="M44 30 24 58 12 86 M24 58 43 86 M44 30 64 58 82 86" />{dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" className={i === 0 ? 'art-fill' : 'art-paper'} />)}</>;
  } else if (topic === 'graphs') {
    drawing = <><path d="m19 35 48-13 15 49-52 18-11-54 63 36 M67 22 30 89" />{[[19, 35], [67, 22], [82, 71], [30, 89]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" className={i === 0 ? 'art-fill' : 'art-paper'} />)}</>;
  } else if (topic === 'sorting' || topic === 'classic-algorithms') {
    drawing = <>{[30, 48, 66, 86].map((height, i) => <rect key={i} x={12 + i * 22} y={100 - height} width="13" height={height} rx="3" className={i === 3 ? 'art-fill' : 'art-soft'} />)}</>;
  } else if (topic === 'linked-lists') {
    drawing = <>{[9, 40, 71].map((x, i) => <g key={x}><rect x={x} y={40} width="22" height="30" rx="5" className={i === 1 ? 'art-fill' : 'art-paper'} />{i < 2 && <path d={`M${x + 22} 55h9m-4-4 4 4-4 4`} />}</g>)}</>;
  } else if (topic === 'stacks') {
    drawing = <><path d="M22 28v66h57V28 M50 9v23m-5-5 5 5 5-5" />{[45, 62, 79].map((y, i) => <rect key={y} x="30" y={y} width="41" height="11" rx="2" className={i === 0 ? 'art-fill' : 'art-soft'} />)}</>;
  } else if (topic === 'queues') {
    drawing = <><path d="M7 37h88 M7 77h88 M5 57h12m-5-5 5 5-5 5 M84 57h12m-5-5 5 5-5 5" />{[23, 44, 65].map((x, i) => <rect key={x} x={x} y="46" width="14" height="22" rx="3" className={i === 0 ? 'art-fill' : 'art-soft'} />)}</>;
  } else if (topic === 'sequence-techniques') {
    drawing = <><path d="M10 36h84M10 74h84" />{[17, 35, 53, 71].map((x, i) => <rect key={x} x={x} y="43" width="13" height="24" rx="3" className={i === 1 || i === 2 ? 'art-fill' : 'art-paper'} />)}<path d="M35 27v-9h31v9M35 85v10h31V85" /></>;
  } else if (topic === 'string-matching') {
    drawing = <>{['A', 'B', 'A', 'B'].map((letter, i) => <g key={i}><rect x={8+i*23} y="24" width="20" height="26" rx="3" className="art-paper" /><text x={18+i*23} y="42" textAnchor="middle">{letter}</text></g>)}{['A', 'B'].map((letter, i) => <g key={i}><rect x={31+i*23} y="64" width="20" height="26" rx="3" className="art-soft" /><text x={41+i*23} y="82" textAnchor="middle">{letter}</text></g>)}<path d="M31 98h43m-5-4 5 4-5 4" /></>;
  } else if (topic === 'searching') {
    drawing = <><circle cx="44" cy="43" r="25" className="art-soft" /><path d="m62 62 25 27 M29 43h30 M44 28v30" /><circle cx="44" cy="43" r="6" className="art-fill" /></>;
  } else if (topic === 'hash-security') {
    drawing = <><path d="M14 32h25l13 21h15 M14 81h25l13-28 M67 30h22v47H67z" /><rect x="10" y="24" width="22" height="16" rx="4" className="art-soft" /><rect x="10" y="73" width="22" height="16" rx="4" className="art-soft" /><circle cx="78" cy="53" r="5" className="art-fill" /></>;
  } else if (topic === 'programming-basics') {
    drawing = <><path d="m33 34-21 22 21 22 M68 34l21 22-21 22 M59 20 43 92" /><circle cx="82" cy="22" r="7" className="art-fill" /></>;
  } else if (topic === 'algorithm-thinking') {
    drawing = <><rect x="28" y="10" width="44" height="22" rx="5" className="art-soft" /><path d="M50 32v15 M50 69v16 M50 47 69 58 50 69 31 58z" /><rect x="28" y="85" width="44" height="18" rx="5" className="art-fill" /></>;
  } else {
    drawing = <>{[0, 1, 2, 3].map(i => <g key={i}><rect x={8 + i * 23} y="40" width="22" height="29" rx="3" className={i === 1 ? 'art-fill' : 'art-paper'} /><text x={19 + i * 23} y="84">{i}</text></g>)}</>;
  }
  return <svg className="topic-art" viewBox="0 0 104 114" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{drawing}</svg>;
}

export function HeroIllustration() {
  return (
    <svg className="hero-illustration" viewBox="0 0 480 360" role="img" aria-label="二分查找图解：在有序数组中寻找 9，比较中点 7 后，只在右半区间继续。">
      <path d="M32 54h416M32 308h416" stroke="var(--line)" />
      <text x="32" y="35" className="illustration-label">把一个大问题，一步步变小</text>
      <text x="448" y="35" textAnchor="end" className="illustration-label">01 / 查找</text>
      <g transform="translate(38 84)">
        {[1, 3, 5, 7, 9, 11, 13].map((value, i) => <g key={value} transform={`translate(${i * 58} 0)`}><rect width="48" height="51" rx="6" fill={value === 7 ? 'var(--brand)' : 'var(--surface)'} stroke={value === 7 ? 'var(--brand)' : 'var(--line)'} /><text x="24" y="31" textAnchor="middle" fill={value === 7 ? '#fff' : 'var(--ink)'} fontSize="18">{value}</text><text x="24" y="72" textAnchor="middle" className="illustration-index">{i}</text></g>)}
      </g>
      <path d="M237 167v22h116v22" fill="none" stroke="var(--brand)" strokeWidth="1.5" strokeDasharray="4 5" />
      <text x="32" y="215" className="illustration-label">9 &gt; 7</text>
      <text x="32" y="238" className="illustration-label">只在右半边继续</text>
      {[9, 11, 13].map((v, i) => <g key={v} transform={`translate(${267 + i * 58} 214)`}><rect width="48" height="51" rx="6" fill={v === 9 ? 'var(--brand-soft)' : 'var(--surface)'} stroke={v === 9 ? 'var(--brand)' : 'var(--line)'} /><text x="24" y="32" textAnchor="middle" fontSize="18" fill="var(--brand-dark)">{v}</text></g>)}
      <circle cx="39" cy="334" r="4" fill="var(--brand)" /><text x="53" y="339" className="illustration-label">看见过程，理解每一次选择。</text>
    </svg>
  );
}
