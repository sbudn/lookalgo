import { codeExamples } from '@/generated/content';

export function PythonCode({ codeId }: { codeId: string }) {
  const code = codeExamples[codeId];
  if (!code) return <p className="feedback error">找不到编号为 {codeId} 的 Python 示例。</p>;
  return <pre className="code-block" aria-label="Python 示例代码"><code>{code}</code></pre>;
}
