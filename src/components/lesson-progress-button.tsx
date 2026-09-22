'use client';

import { useEffect } from 'react';
import { useProgress } from '@/components/progress-provider';

export function LessonProgressButton({ lessonId }: { lessonId: string }) {
  const { data, store } = useProgress();
  const completed = data.lessons[lessonId]?.completed ?? false;

  useEffect(() => {
    store.visit(lessonId);
  }, [lessonId, store]);

  return (
    <button aria-pressed={completed} className={completed ? 'button progress-button is-complete' : 'button progress-button'} type="button" onClick={() => store.complete(lessonId, !completed)}>
      {completed ? '已完成本课 · 点击撤销' : '标记本课已完成'}
    </button>
  );
}
