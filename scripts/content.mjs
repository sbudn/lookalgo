import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoCatalog } from '../src/lib/demos/catalog.ts';
import { exerciseErrors, referenceErrors } from './validate-lesson.mjs';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDir, '..');
const contentRoot = resolve(projectRoot, 'content', 'zh-CN', 'lessons');
const curriculumPath = resolve(projectRoot, 'content', 'curriculum.json');
const registryPath = resolve(projectRoot, 'examples', 'registry.json');
const outputPath = resolve(projectRoot, 'src', 'generated', 'content.ts');
const preview = process.argv.includes('--preview');
const generate = process.argv.includes('--generate');
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(`${relative(projectRoot, path)}：无法读取 JSON（${error instanceof Error ? error.message : String(error)}）`);
    return null;
  }
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function requireString(record, key, source) {
  if (typeof record[key] !== 'string' || !record[key].trim()) {
    fail(`${source}：${key} 必须是非空字符串。`);
    return '';
  }
  return record[key];
}

function importPath(from, to) {
  const path = relative(dirname(from), to).split(sep).join('/');
  return path.startsWith('.') ? path : `./${path}`;
}

const KNOWN_LANGS = new Set(['python', 'c', 'cpp', 'java', 'csharp', 'go', 'javascript', 'typescript', 'swift', 'dart', 'rust', 'kotlin', 'ruby']);
const registry = readJson(registryPath);
if (!isRecord(registry)) fail('examples/registry.json：顶层必须是对象。');
else for (const [id, entry] of Object.entries(registry)) {
  if (!isRecord(entry) || !isRecord(entry.langs)) {
    fail(`examples/registry.json：${id} 必须是含 langs 语言映射的对象。`);
    continue;
  }
  const langEntries = Object.entries(entry.langs);
  if (langEntries.length < 1) fail(`examples/registry.json：${id} 至少需要一种语言的实现。`);
  for (const [lang, file] of langEntries) {
    if (!KNOWN_LANGS.has(lang)) {
      fail(`examples/registry.json：${id} 的语言 ${lang} 不受支持。`);
      continue;
    }
    if (typeof file !== 'string' || !new RegExp(`^${lang}/[a-zA-Z0-9_][a-zA-Z0-9_.-]*$`).test(file)) {
      fail(`examples/registry.json：${id} 的 ${lang} 路径必须位于 examples/${lang}/ 目录下。`);
      continue;
    }
    if (!statSync(resolve(projectRoot, 'examples', file), { throwIfNoEntry: false })?.isFile()) {
      fail(`examples/registry.json：${id} 的示例文件 examples/${file} 不存在。`);
    }
  }
}

const curriculum = readJson(curriculumPath);
const modulesById = new Map();
const curriculumLessonsById = new Map();

if (!isRecord(curriculum)) {
  fail('content/curriculum.json：顶层必须是对象。');
} else {
  if (!Number.isSafeInteger(curriculum.totalLessons) || curriculum.totalLessons < 1) {
    fail('content/curriculum.json：totalLessons 必须是正整数。');
  }
  if (!Array.isArray(curriculum.modules) || curriculum.modules.length < 1) {
    fail('content/curriculum.json：modules 至少需要一个模块。');
  } else {
    const orders = new Set();
    for (const moduleEntry of curriculum.modules) {
      if (!isRecord(moduleEntry)) {
        fail('content/curriculum.json：模块必须是对象。');
        continue;
      }
      const moduleId = requireString(moduleEntry, 'moduleId', 'content/curriculum.json');
      if (modulesById.has(moduleId)) fail(`content/curriculum.json：模块 ID 重复：${moduleId}。`);
      modulesById.set(moduleId, moduleEntry);
      requireString(moduleEntry, 'title', 'content/curriculum.json');
      requireString(moduleEntry, 'summary', 'content/curriculum.json');
      if (!Number.isSafeInteger(moduleEntry.order) || moduleEntry.order < 1 || orders.has(moduleEntry.order)) {
        fail(`content/curriculum.json：模块 ${moduleId} 的 order 必须是唯一的正整数。`);
      }
      orders.add(moduleEntry.order);
      if (!Number.isSafeInteger(moduleEntry.lessonCount) || moduleEntry.lessonCount < 1) {
        fail(`content/curriculum.json：模块 ${moduleId} 的 lessonCount 必须是正整数。`);
      }
    }
    const plannedTotal = curriculum.modules.reduce((sum, moduleEntry) => sum + (isRecord(moduleEntry) && Number.isSafeInteger(moduleEntry.lessonCount) ? moduleEntry.lessonCount : 0), 0);
    if (Number.isSafeInteger(curriculum.totalLessons) && plannedTotal !== curriculum.totalLessons) {
      fail(`content/curriculum.json：模块 lessonCount 总和 (${plannedTotal}) 必须等于 totalLessons (${curriculum.totalLessons})。`);
    }
  }
  if (!Array.isArray(curriculum.lessons)) {
    fail('content/curriculum.json：lessons 必须是数组。');
  } else {
    const orders = new Set();
    for (const entry of curriculum.lessons) {
      if (!isRecord(entry)) {
        fail('content/curriculum.json：课程路线项必须是对象。');
        continue;
      }
      const lessonId = requireString(entry, 'lessonId', 'content/curriculum.json');
      if (curriculumLessonsById.has(lessonId)) fail(`content/curriculum.json：课程路线 ID 重复：${lessonId}。`);
      curriculumLessonsById.set(lessonId, entry);
      if (!modulesById.has(entry.moduleId)) fail(`content/curriculum.json：${lessonId} 引用了不存在的模块 ${String(entry.moduleId)}。`);
      if (!Number.isSafeInteger(entry.order) || entry.order < 1 || orders.has(entry.order)) {
        fail(`content/curriculum.json：${lessonId} 的 order 必须是唯一的正整数。`);
      }
      orders.add(entry.order);
      if (!Array.isArray(entry.prerequisites) || entry.prerequisites.some(prerequisite => typeof prerequisite !== 'string' || !prerequisite.trim())) {
        fail(`content/curriculum.json：${lessonId} 的 prerequisites 必须是字符串数组。`);
      }
    }
    for (const [lessonId, entry] of curriculumLessonsById) {
      for (const prerequisite of Array.isArray(entry.prerequisites) ? entry.prerequisites : []) {
        if (!curriculumLessonsById.has(prerequisite)) fail(`content/curriculum.json：${lessonId} 的前置课程 ${prerequisite} 不存在。`);
        if (prerequisite === lessonId) fail(`content/curriculum.json：${lessonId} 不能依赖自身。`);
      }
    }
    const visiting = new Set();
    const visited = new Set();
    const visit = lessonId => {
      if (visiting.has(lessonId)) {
        fail(`content/curriculum.json：课程前置关系存在循环，涉及 ${lessonId}。`);
        return;
      }
      if (visited.has(lessonId)) return;
      visiting.add(lessonId);
      const entry = curriculumLessonsById.get(lessonId);
      for (const prerequisite of Array.isArray(entry?.prerequisites) ? entry.prerequisites : []) visit(prerequisite);
      visiting.delete(lessonId);
      visited.add(lessonId);
    };
    for (const lessonId of curriculumLessonsById.keys()) visit(lessonId);
  }
}

const lessonDirectories = readdirSync(contentRoot, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name)
  .sort((a, b) => {
    const aOrder = curriculumLessonsById.get(a)?.order;
    const bOrder = curriculumLessonsById.get(b)?.order;
    return (Number.isSafeInteger(aOrder) ? aOrder : Number.MAX_SAFE_INTEGER) - (Number.isSafeInteger(bOrder) ? bOrder : Number.MAX_SAFE_INTEGER) || a.localeCompare(b);
  });
const lessons = [];
const lessonIds = new Set();

for (const directoryName of lessonDirectories) {
  const directory = resolve(contentRoot, directoryName);
  const metaPath = resolve(directory, 'meta.json');
  const exercisesPath = resolve(directory, 'exercises.json');
  const mdxPath = resolve(directory, 'index.mdx');
  const source = relative(projectRoot, metaPath);
  if (!statSync(mdxPath, { throwIfNoEntry: false })) {
    fail(`${relative(projectRoot, mdxPath)}：缺少课程正文。`);
    continue;
  }
  const meta = readJson(metaPath);
  const exercises = readJson(exercisesPath);
  if (!isRecord(meta) || !Array.isArray(exercises)) continue;

  const lessonId = requireString(meta, 'lessonId', source);
  if (lessonId !== directoryName) fail(`${source}：lessonId 必须与目录名 ${directoryName} 一致。`);
  if (lessonIds.has(lessonId)) fail(`${source}：课程 ID 重复：${lessonId}。`);
  lessonIds.add(lessonId);
  const curriculumLesson = curriculumLessonsById.get(lessonId);
  if (!curriculumLesson) fail(`${source}：课程必须在 content/curriculum.json 的 lessons 中声明。`);
  if (meta.locale !== 'zh-CN') fail(`${source}：locale 必须是 zh-CN。`);
  requireString(meta, 'title', source);
  requireString(meta, 'summary', source);
  if (!Number.isSafeInteger(meta.estimatedMinutes) || meta.estimatedMinutes < 1) fail(`${source}：estimatedMinutes 必须是正整数。`);
  if (!Array.isArray(meta.objectives) || meta.objectives.length < 2 || meta.objectives.some(item => typeof item !== 'string' || !item.trim())) fail(`${source}：objectives 至少需要两条非空目标。`);
  if (meta.codeLanguage !== 'python') fail(`${source}：首版仅支持 python 示例。`);
  const codeId = requireString(meta, 'codeId', source);
  if (!Array.isArray(meta.demoIds) || meta.demoIds.some(demoId => !Object.hasOwn(demoCatalog, demoId))) fail(`${source}：demoIds 包含未知演示。`);
  if (!['draft', 'review', 'published'].includes(meta.status)) fail(`${source}：status 不受支持。`);
  if (typeof meta.updatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(meta.updatedAt)) fail(`${source}：updatedAt 必须是 YYYY-MM-DD。`);
  if (!isRecord(registry) || !isRecord(registry[codeId])) {
    fail(`${source}：codeId ${codeId} 未在 examples/registry.json 登记。`);
  } else if (Object.keys(registry[codeId].langs ?? {}).length < 1) {
    fail(`${source}：codeId ${codeId} 在 examples/registry.json 中没有任何语言实现。`);
  }
  for (const error of exerciseErrors(exercises)) fail(`${source}：${error}`);
  for (const error of referenceErrors({ mdx: readFileSync(mdxPath, 'utf8'), meta, registry: registry ?? {}, catalog: demoCatalog })) fail(`${source}：${error}`);
  if (Object.hasOwn(demoCatalog, lessonId) && exercises.length < 3) fail(`${source}：带交互演示的课程至少需要三道正式练习。`);

  lessons.push({ meta, exercises, mdxPath, directoryName, curriculumLesson });
}

const lessonsById = new Map(lessons.map(lesson => [lesson.meta.lessonId, lesson]));
for (const lessonId of curriculumLessonsById.keys()) {
  if (!lessonsById.has(lessonId)) fail(`content/curriculum.json：课程 ${lessonId} 缺少对应的内容目录。`);
}
for (const lesson of lessons) {
  const route = lesson.curriculumLesson;
  if (!route) continue;
  if (lesson.meta.status === 'published') {
    for (const prerequisite of route.prerequisites) {
      const prerequisiteLesson = lessonsById.get(prerequisite);
      if (!prerequisiteLesson || prerequisiteLesson.meta.status !== 'published') {
        fail(`content/zh-CN/lessons/${lesson.directoryName}/meta.json：已发布课程不能依赖未发布课程 ${prerequisite}。`);
      }
    }
  }
}
for (const [moduleId, moduleEntry] of modulesById) {
  const assignedLessons = lessons.filter(lesson => lesson.curriculumLesson?.moduleId === moduleId);
  if (assignedLessons.length > moduleEntry.lessonCount) {
    fail(`content/curriculum.json：模块 ${moduleId} 的已声明课程数不能超过 lessonCount。`);
  }
}

if (errors.length) {
  console.error(`内容检查失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`内容检查通过：${lessons.length} 节课程。`);
}

if (generate && !errors.length) {
  const selected = preview ? lessons : lessons.filter(({ meta }) => meta.status === 'published');
  const imports = selected.map(({ mdxPath }, index) => `import LessonContent${index} from '${importPath(outputPath, mdxPath)}';`).join('\n');
  const codeExamples = Object.fromEntries(Object.entries(registry).map(([id, entry]) => [id, Object.fromEntries(Object.entries(entry.langs).map(([lang, file]) => [lang, { file, code: readFileSync(resolve(projectRoot, 'examples', file), 'utf8') }]))]));
  const generatedLessons = selected.map(({ meta, exercises, curriculumLesson }) => ({
    lessonId: meta.lessonId,
    locale: meta.locale,
    title: meta.title,
    summary: meta.summary,
    estimatedMinutes: meta.estimatedMinutes,
    objectives: meta.objectives,
    codeLanguage: meta.codeLanguage,
    codeId: meta.codeId,
    demoIds: meta.demoIds,
    status: meta.status,
    updatedAt: meta.updatedAt,
    moduleId: curriculumLesson.moduleId,
    order: curriculumLesson.order,
    prerequisites: curriculumLesson.prerequisites,
    exercises,
  }));
  const generatedModules = [...modulesById.values()]
    .sort((a, b) => a.order - b.order)
    .map(moduleEntry => {
      const moduleLessons = lessons.filter(lesson => lesson.curriculumLesson?.moduleId === moduleEntry.moduleId);
      const publishedLessons = moduleLessons.filter(lesson => lesson.meta.status === 'published');
      return {
        moduleId: moduleEntry.moduleId,
        order: moduleEntry.order,
        title: moduleEntry.title,
        summary: moduleEntry.summary,
        totalLessons: moduleEntry.lessonCount,
        publishedLessons: publishedLessons.length,
        publishedMinutes: publishedLessons.reduce((sum, lesson) => sum + lesson.meta.estimatedMinutes, 0),
        lessons: curriculum.lessons
          .filter(entry => entry.moduleId === moduleEntry.moduleId)
          .map(entry => {
            const diskLesson = lessonsById.get(entry.lessonId);
            return {
              lessonId: entry.lessonId,
              order: entry.order,
              title: diskLesson?.meta.title ?? entry.lessonId,
              estimatedMinutes: diskLesson?.meta.estimatedMinutes ?? null,
              status: diskLesson?.meta.status ?? 'draft',
            };
          }),
      };
    });
  const courseStats = {
    totalLessons: curriculum.totalLessons,
    publishedLessons: lessons.filter(lesson => lesson.meta.status === 'published').length,
    publishedMinutes: lessons.filter(lesson => lesson.meta.status === 'published').reduce((sum, lesson) => sum + lesson.meta.estimatedMinutes, 0),
    publishedExercises: lessons.filter(lesson => lesson.meta.status === 'published').reduce((sum, lesson) => sum + lesson.exercises.length, 0),
  };
  const serialized = JSON.stringify(generatedLessons, null, 2);
  const content = `/* This file is generated by scripts/content.mjs. Do not edit manually. */\n${imports}\n\nimport type { ComponentType } from 'react';\nimport type { MDXComponents } from 'mdx/types';\nimport type { Exercise } from '@/lib/types';\n\nexport type GeneratedLesson = {\n  lessonId: string;\n  locale: 'zh-CN';\n  title: string;\n  summary: string;\n  estimatedMinutes: number;\n  objectives: string[];\n  codeLanguage: 'python';\n  codeId: string;\n  demoIds: string[];\n  status: 'draft' | 'review' | 'published';\n  updatedAt: string;\n  moduleId: string;\n  order: number;\n  prerequisites: string[];\n  exercises: Exercise[];\n  Content: ComponentType<{ components?: MDXComponents }>;\n};\n\nexport type CourseModuleLesson = {\n  lessonId: string;\n  order: number;\n  title: string;\n  estimatedMinutes: number | null;\n  status: 'draft' | 'review' | 'published';\n};\n\nexport type CourseModule = {\n  moduleId: string;\n  order: number;\n  title: string;\n  summary: string;\n  totalLessons: number;\n  publishedLessons: number;\n  publishedMinutes: number;\n  lessons: CourseModuleLesson[];\n};\n\nexport type CourseStats = {\n  totalLessons: number;\n  publishedLessons: number;\n  publishedMinutes: number;\n  publishedExercises: number;\n};\n\nconst lessonData = ${serialized} as Omit<GeneratedLesson, 'Content'>[];\n\nexport const lessons: GeneratedLesson[] = lessonData.map((lesson, index) => ({ ...lesson, Content: [${selected.map((_, index) => `LessonContent${index}`).join(', ')}][index] }));\nexport const lessonsById: Readonly<Record<string, GeneratedLesson>> = Object.fromEntries(lessons.map(lesson => [lesson.lessonId, lesson]));\nexport const curriculum: CourseModule[] = ${JSON.stringify(generatedModules, null, 2)};\nexport const curriculumById: Readonly<Record<string, CourseModule>> = Object.fromEntries(curriculum.map(module => [module.moduleId, module]));\nexport const courseStats: CourseStats = ${JSON.stringify(courseStats, null, 2)};\nexport const codeExamples: Readonly<Record<string, Readonly<Record<string, { file: string; code: string }>>>> = ${JSON.stringify(codeExamples, null, 2)};\n`;
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, content, 'utf8');
  console.log(`已生成 ${relative(projectRoot, outputPath)}（${selected.length} 节${preview ? '预览' : '已发布'}课程）。`);
}
