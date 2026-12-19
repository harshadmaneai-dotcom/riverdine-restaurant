import { useEffect, useRef, type CSSProperties } from 'react';

export function reveal(direction: 'up' | 'left' | 'right' | 'fade' | 'image', delay = 0) {
  return {
    'data-reveal': direction,
    style: { '--delay': delay + 'ms' } as CSSProperties,
  };
}

export function useScrollReveals(menuFilter: number) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = main.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.setAttribute('data-motion', reduced.matches ? 'done' : 'enter');
        }
      },
      { rootMargin: '0px 0px -80px', threshold: 0.15 },
    );

    // Keep server-rendered content visible until the observer is ready. Do not
    // hide a section already on screen after a deep link or scroll restoration.
    const observe = () => {
      observer.disconnect();
      const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
      for (const item of items) {
        if (reduced.matches) {
          item.dataset.motion = 'done';
        } else if (!item.dataset.motion || item.dataset.motion === 'waiting') {
          const rect = item.getBoundingClientRect();
          if (rect.top < window.innerHeight - 80 && rect.left < window.innerWidth) {
            item.dataset.motion = 'done';
          } else {
            item.dataset.motion = 'waiting';
            observer.observe(item);
          }
        }
      }
    };

    observe();
    reduced.addEventListener('change', observe);
    return () => {
      reduced.removeEventListener('change', observe);
      observer.disconnect();
    };
  }, [menuFilter]);
  return main;
}
