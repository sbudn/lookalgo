import type { Lesson } from '../types';

export const PROGRESS_KEY = 'algo-path:progress:v1';
export type ExerciseProgress = { revision: number; attempts: number; correct: boolean; updatedAt: string };
export type LessonProgress = { completed: boolean; completedAt: string | null; lastVisitedAt: string; updatedAt: string; exercises: Record<string, ExerciseProgress> };
export type Progress = { schemaVersion: 1; lastLessonId: string | null; lastSectionId: string | null; lastVisitedAt: string | null; lessons: Record<string, LessonProgress> };
export type ProgressSnapshot = { status: 'loading' | 'ready' | 'memory'; notice: string; data: Progress };
export const emptyProgress = (): Progress => ({ schemaVersion: 1, lastLessonId: null, lastSectionId: null, lastVisitedAt: null, lessons: {} });
export const serverSnapshot: ProgressSnapshot = { status: 'loading', notice: '', data: emptyProgress() };
type StoragePort = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type Mutation = (data: Progress) => Progress;
const idPattern = /^[a-z][a-z0-9-]{0,99}$/;
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const date = (value: unknown): value is string => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value) && Number.isFinite(Date.parse(value));

export function parseProgress(raw: string | null): Progress {
  if (raw === null) return emptyProgress();
  if (raw.length > 500_000) throw new Error('学习记录体积异常，原记录已保留。可在进度页确认重置。');
  let value: unknown;
  try { value = JSON.parse(raw); } catch { throw new Error('学习记录无法读取，原记录已保留。可在进度页确认重置。'); }
  if (!object(value) || value.schemaVersion !== 1) throw new Error('学习记录版本暂不兼容，原记录已保留。可在进度页确认重置。');
  if (!(value.lastLessonId === null || typeof value.lastLessonId === 'string' && idPattern.test(value.lastLessonId)) || !(value.lastSectionId === null || typeof value.lastSectionId === 'string' && value.lastSectionId.length < 200) || !(value.lastVisitedAt === null || date(value.lastVisitedAt)) || !object(value.lessons)) throw new Error('学习记录格式异常，原记录已保留。可在进度页确认重置。');
  for (const [id, lesson] of Object.entries(value.lessons)) {
    if (!idPattern.test(id) || !object(lesson) || typeof lesson.completed !== 'boolean' || !(lesson.completedAt === null || date(lesson.completedAt)) || !date(lesson.lastVisitedAt) || !date(lesson.updatedAt) || !object(lesson.exercises)) throw new Error('课程记录格式异常，原记录已保留。可在进度页确认重置。');
    for (const [exerciseId, exercise] of Object.entries(lesson.exercises)) {
      if (!idPattern.test(exerciseId) || !object(exercise) || !Number.isSafeInteger(exercise.attempts) || (exercise.attempts as number) < 0 || !Number.isSafeInteger(exercise.revision) || (exercise.revision as number) < 1 || typeof exercise.correct !== 'boolean' || !date(exercise.updatedAt)) throw new Error('练习记录格式异常，原记录已保留。可在进度页确认重置。');
    }
  }
  return value as Progress;
}

function ensureLesson(data: Progress, id: string, now: string): LessonProgress {
  return data.lessons[id] ?? { completed: false, completedAt: null, lastVisitedAt: now, updatedAt: now, exercises: {} };
}

export function createProgressStore(getStorage: () => StoragePort = () => window.localStorage) {
  let snapshot = serverSnapshot;
  let initialized = false;
  let blocked = false;
  let pending: Mutation[] = [];
  const listeners = new Set<() => void>();
  const publish = (next: ProgressSnapshot) => { snapshot = next; listeners.forEach(listener => listener()); };
  const initialize = () => {
    if (initialized) return;
    initialized = true;
    let raw: string | null;
    try { raw = getStorage().getItem(PROGRESS_KEY); } catch {
      publish({ status: 'memory', data: emptyProgress(), notice: '浏览器不允许保存进度。你仍可学习，但刷新后记录可能丢失。' });
      return;
    }
    try { publish({ status: 'ready', notice: '', data: parseProgress(raw) }); } catch (error) {
      blocked = true;
      publish({ status: 'memory', data: emptyProgress(), notice: (error as Error).message });
    }
  };
  const mutate = (mutation: Mutation) => {
    initialize();
    if (blocked) { publish({ ...snapshot, data: mutation(snapshot.data) }); return; }
    let base: Progress;
    try {
      const raw = getStorage().getItem(PROGRESS_KEY);
      try { base = parseProgress(raw); } catch (error) {
        blocked = true;
        publish({ status: 'memory', data: mutation(snapshot.data), notice: (error as Error).message });
        return;
      }
    } catch {
      pending.push(mutation);
      publish({ status: 'memory', data: mutation(snapshot.data), notice: '进度未能保存，当前页面仍可操作；刷新后记录可能丢失。' });
      return;
    }
    const data = [...pending, mutation].reduce((progress, action) => action(progress), base);
    try {
      getStorage().setItem(PROGRESS_KEY, JSON.stringify(data));
      pending = [];
      publish({ status: 'ready', notice: '', data });
    } catch {
      pending.push(mutation);
      publish({ status: 'memory', notice: '进度未能保存，当前页面仍可操作；刷新后记录可能丢失。', data });
    }
  };
  return {
    initialize,
    getSnapshot: () => snapshot,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    visit(id: string, section?: string | null) {
      const now = new Date().toISOString();
      mutate(data => ({ ...data, lastLessonId: id, lastSectionId: section !== undefined ? section : data.lastLessonId === id ? data.lastSectionId : null, lastVisitedAt: now, lessons: { ...data.lessons, [id]: { ...ensureLesson(data, id, now), lastVisitedAt: now, updatedAt: now } } }));
    },
    complete(id: string, completed: boolean) {
      const now = new Date().toISOString();
      mutate(data => ({ ...data, lessons: { ...data.lessons, [id]: { ...ensureLesson(data, id, now), completed, completedAt: completed ? now : null, updatedAt: now } } }));
    },
    answer(lessonId: string, exerciseId: string, revision: number, correct: boolean) {
      const now = new Date().toISOString();
      mutate(data => {
        const lesson = ensureLesson(data, lessonId, now);
        const previous = lesson.exercises[exerciseId];
        const attempts = previous?.revision === revision ? previous.attempts + 1 : 1;
        return { ...data, lessons: { ...data.lessons, [lessonId]: { ...lesson, updatedAt: now, exercises: { ...lesson.exercises, [exerciseId]: { revision, attempts, correct, updatedAt: now } } } } };
      });
    },
    reset() {
      initialize();
      try { getStorage().removeItem(PROGRESS_KEY); } catch {
        publish({ ...snapshot, status: 'memory', notice: '浏览器拒绝清除记录，重置未完成。请检查浏览器的站点存储设置。' });
        return false;
      }
      pending = [];
      blocked = false;
      publish({ status: 'ready', notice: '', data: emptyProgress() });
      return true;
    },
    externalChange(raw: string | null) {
      initialized = true;
      if (raw === null) { pending = []; blocked = false; publish({ status: 'ready', notice: '', data: emptyProgress() }); return; }
      try {
        const data = pending.reduce((progress, action) => action(progress), parseProgress(raw));
        blocked = false;
        publish({ status: pending.length ? 'memory' : 'ready', notice: pending.length ? '当前页面还有尚未保存的操作。' : '', data });
      } catch (error) {
        blocked = true;
        publish({ ...snapshot, status: 'memory', notice: (error as Error).message });
      }
    },
  };
}

export function nextLesson(lessons: Pick<Lesson, 'lessonId'>[], progress: Progress): string | null {
  if (!lessons.length) return null;
  const lastIndex = lessons.findIndex(lesson => lesson.lessonId === progress.lastLessonId);
  if (lastIndex >= 0 && !progress.lessons[lessons[lastIndex].lessonId]?.completed) return lessons[lastIndex].lessonId;
  const candidates = lastIndex < 0 ? lessons : [...lessons.slice(lastIndex + 1), ...lessons.slice(0, lastIndex)];
  return candidates.find(lesson => !progress.lessons[lesson.lessonId]?.completed)?.lessonId ?? null;
}
