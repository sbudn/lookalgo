'use client';

import { useEffect, useState } from 'react';

export function LessonToc() {
  const [headings, setHeadings] = useState<{ id: string; title: string }[]>([]);
  const [activeId, setActiveId] = useState('');
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.lesson-content h2[id]'));
    let frame: number | null = null;
    const updateActiveHeading = () => {
      let current = elements[0];
      for (const element of elements) {
        if (element.getBoundingClientRect().top > 120) break;
        current = element;
      }
      setActiveId(current?.id ?? '');
    };
    const onScroll = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        updateActiveHeading();
        frame = null;
      });
    };
    frame = requestAnimationFrame(() => {
      setHeadings(elements.map(element => ({ id: element.id, title: element.textContent ?? '' })));
      updateActiveHeading();
      frame = null;
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
  return <nav className="lesson-toc" aria-label="本页内容"><p>本页内容</p>{headings.map(heading => <a key={heading.id} href={`#${heading.id}`} aria-current={heading.id === activeId ? 'location' : undefined}>{heading.title}</a>)}</nav>;
}
