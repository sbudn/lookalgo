import { Fragment } from 'react';
import { codeExamples } from '@/generated/content';
import type { CodeLanguage } from '@/lib/types';

const LANG_LABELS: Record<CodeLanguage, string> = {
  python: 'Python',
  c: 'C',
  cpp: 'C++',
  java: 'Java',
  csharp: 'C#',
  go: 'Go',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  swift: 'Swift',
  dart: 'Dart',
  rust: 'Rust',
  kotlin: 'Kotlin',
  ruby: 'Ruby',
};

const LANG_ORDER: CodeLanguage[] = ['python', 'c', 'cpp', 'java', 'csharp', 'go', 'javascript', 'typescript', 'swift', 'dart', 'rust', 'kotlin', 'ruby'];

const PYTHON_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del',
  'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'match',
  'case', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield', 'self', 'print',
  'len', 'range', 'enumerate', 'sorted', 'max', 'min', 'sum', 'abs', 'int', 'float', 'str', 'list', 'dict', 'set',
]);

const C_FAMILY_KEYWORDS = new Set([
  'auto', 'bool', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern',
  'false', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long', 'main', 'NULL', 'register', 'restrict', 'return',
  'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'true', 'union', 'unsigned', 'void',
  'volatile', 'while', 'size_t', 'printf', 'malloc', 'free', 'NULL',
]);

type TokenKind = 'comment' | 'string' | 'number' | 'keyword';
type Token = { text: string; kind: TokenKind | null };

const PYTHON_PATTERN = /(?<comment>#[^\n]*)|(?<string>"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<number>\b\d+(?:\.\d+)?\b)|(?<word>[A-Za-z_]\w*)/g;
const C_FAMILY_PATTERN = /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<preproc>^[ \t]*#[^\n]*)|(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<number>\b\d+(?:\.\d+)?[fFuUlL]*\b)|(?<word>[A-Za-z_]\w*)/gm;

function tokenize(code: string, lang: CodeLanguage): Token[] {
  const keywords = lang === 'python' ? PYTHON_KEYWORDS : C_FAMILY_KEYWORDS;
  const pattern = lang === 'python' ? PYTHON_PATTERN : C_FAMILY_PATTERN;
  const tokens: Token[] = [];
  let lastIndex = 0;
  for (const match of code.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) tokens.push({ text: code.slice(lastIndex, index), kind: null });
    const groups = match.groups ?? {};
    let kind: TokenKind | null = null;
    if (groups.comment) kind = 'comment';
    else if (groups.string) kind = 'string';
    else if (groups.preproc) kind = 'keyword';
    else if (groups.number) kind = 'number';
    else if (groups.word && keywords.has(groups.word)) kind = 'keyword';
    tokens.push({ text: match[0], kind });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < code.length) tokens.push({ text: code.slice(lastIndex), kind: null });
  return tokens;
}

function renderTokens(code: string, lang: CodeLanguage) {
  return tokenize(code, lang).map((token, index) =>
    token.kind ? (
      <span className={`code-${token.kind}`} key={index}>{token.text}</span>
    ) : (
      <Fragment key={index}>{token.text}</Fragment>
    ),
  );
}

/**
 * 多语言代码标签栏：同一 codeId 展示所有已提供的语言实现。
 * 纯 CSS（radio）切换语言，原生 details 展开代码，无需客户端脚本；
 * 只渲染 registry 中已提供的语言，缺语言不渲染空标签。
 * 组件名保留 PythonCode 以兼容现有 MDX 正文。
 */
export function PythonCode({ codeId }: { codeId: string }) {
  const bundle = codeExamples[codeId];
  if (!bundle) return <p className="feedback error">找不到编号为 {codeId} 的示例代码。</p>;
  const langs = LANG_ORDER.filter(lang => bundle[lang]);
  if (!langs.length) return <p className="feedback error">示例 {codeId} 尚未提供任何语言的实现。</p>;
  const defaultLang = bundle.python ? 'python' : langs[0];
  const groupName = `code-tabs-${codeId}`;
  return (
    <div className="code-tabs" aria-label={`示例代码 ${codeId}（可选语言：${langs.map(lang => LANG_LABELS[lang]).join('、')}）`}>
      {langs.map(lang => (
        <Fragment key={lang}>
          <input
            type="radio"
            className="code-tab-state"
            name={groupName}
            id={`${groupName}-${lang}`}
            value={lang}
            defaultChecked={lang === defaultLang}
          />
          <label className="code-tab-label" htmlFor={`${groupName}-${lang}`}>
            {LANG_LABELS[lang]}
          </label>
        </Fragment>
      ))}
      {langs.map(lang => {
        const example = bundle[lang]!;
        return (
          <div className={`code-panel code-panel-${lang}`} key={lang} aria-label={`${LANG_LABELS[lang]} 示例代码`}>
            <details className="code-disclosure">
              <summary>
                <span className="code-file-name">{example.file}</span>
                <span className="code-disclosure-action">
                  <span className="code-expand-label">展开代码</span>
                  <span className="code-collapse-label">收起代码</span>
                  <span className="code-disclosure-chevron" aria-hidden="true">⌄</span>
                </span>
              </summary>
              <pre className="code-block"><code>{renderTokens(example.code, lang)}</code></pre>
            </details>
          </div>
        );
      })}
    </div>
  );
}
