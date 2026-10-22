'use client';

import { useLayoutEffect } from 'react';

export function LessonScrollReset({ lessonId }: { lessonId: string }) {
  useLayoutEffect(() => {
    // 新课程从页首开始；带章节锚点的链接仍由浏览器定位。
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [lessonId]);

  return null;
}
