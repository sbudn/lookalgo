import { createHash } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const artifactDir = resolve(projectRoot, 'artifacts', 'deploy');
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
const archivePath = resolve(artifactDir, `algo-path-source-${stamp}.tar.gz`);
const manifestPath = `${archivePath}.files`;
const entries = [
  'package.json', 'bun.lock', 'next.config.mjs', 'postcss.config.mjs',
  'tsconfig.json', 'next-env.d.ts', 'mdx-components.tsx', '.env.example',
  'src', 'content', 'examples', 'public', 'deploy', 'config',
  'scripts/content.mjs', 'scripts/validate-lesson.mjs', 'scripts/env.mjs',
];
const files = [];

function collect(relativePath) {
  const name = relativePath.split('/').at(-1);
  if (relativePath === 'src/generated' || (name.startsWith('.env') && relativePath !== '.env.example') || /\.(pem|key|p12|pfx)$/i.test(name)) return;
  if (/[\r\n]/.test(relativePath)) throw new Error(`Unsupported file name: ${relativePath}`);
  const absolutePath = resolve(projectRoot, relativePath);
  const stat = lstatSync(absolutePath);
  if (stat.isSymbolicLink()) throw new Error(`Deployment source must not contain symlinks: ${relativePath}`);
  if (stat.isDirectory()) {
    for (const child of readdirSync(absolutePath).sort()) collect(`${relativePath}/${child}`);
  } else if (stat.isFile()) {
    files.push(`./${relativePath}`);
  }
}

for (const entry of entries) collect(entry);
mkdirSync(artifactDir, { recursive: true });
if (existsSync(archivePath)) throw new Error(`Archive already exists: ${archivePath}`);
writeFileSync(manifestPath, `${files.join('\n')}\n`, 'utf8');
try {
  const result = spawnSync('tar', ['-czf', archivePath, '--no-recursion', '-T', manifestPath], {
    cwd: projectRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || `tar exited with ${result.status}`);
} finally {
  unlinkSync(manifestPath);
}
const archive = readFileSync(archivePath);
const sha256 = createHash('sha256').update(archive).digest('hex');
writeFileSync(`${archivePath}.sha256`, `${sha256}  ${archivePath.split(/[\\/]/).at(-1)}\n`, 'utf8');
console.log(JSON.stringify({ archivePath, files: files.length, bytes: archive.length, sha256 }, null, 2));
