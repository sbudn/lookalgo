type Step = { title: string; lines: string[] };

/** Three explicit states, with room for short labels at mobile scroll size. */
export function StepDiagram({ title, steps }: { title: string; steps: Step[] }) {
  return <svg viewBox="0 0 680 188" role="img" aria-label={title}>
    {steps.map((step, index) => {
      const x = 16 + index * 224;
      return <g key={`${index}-${step.title}`}>
        <rect x={x} y={24} width={200} height={136} rx={10} fill={index === steps.length - 1 ? 'var(--accent-soft)' : 'var(--surface)'} stroke="var(--line)" />
        <text x={x + 100} y={53} textAnchor="middle" fill="var(--brand-dark)" fontSize={14} fontWeight={600}>{step.title}</text>
        {step.lines.map((line, row) => <text key={row} x={x + 100} y={82 + row * 23} textAnchor="middle" fill="var(--ink)" fontSize={11.5}>{line}</text>)}
        {index < steps.length - 1 && <path d={`M${x + 204} 93h15m-5-4 5 4-5 4`} fill="none" stroke="var(--brand)" strokeWidth={1.5} />}
      </g>;
    })}
  </svg>;
}
