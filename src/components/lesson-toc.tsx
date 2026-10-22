'use client';

import { useEffect, useState } from 'react';

export function LessonToc() {
  const [headings, setHeadings] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.lesson-content h2[id]'));
    setHeadings(elements.map(element => ({ id: element.id, title: element.textContent ?? '' })));
  }, []);
  return <nav className="lesson-toc" aria-label="本页内容"><p>本页内容</p>{headings.map(heading => <a key={heading.id} href={`#${heading.id}`}>{heading.title}</a>)}</nav>;
}
