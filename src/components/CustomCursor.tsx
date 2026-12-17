import { useEffect, useRef, useState } from 'react';

/**
 * Desktop-only 10x16px difference-blend rectangular cursor + floating tag (eugenetkv.com style).
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const curRef = useRef<HTMLDivElement | null>(null);
  const tagRef = useRef<HTMLDivElement | null>(null);
  const [tagText, setTagText] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return;

    setEnabled(true);

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement | null;
      const tagEl = target?.closest('[data-cursor-tag]') as HTMLElement | null;
      setTagText(tagEl?.getAttribute('data-cursor-tag') ?? '');
    };

    const tick = () => {
      cx += (mx - cx) * 0.24;
      cy += (my - cy) * 0.24;
      if (curRef.current) {
        curRef.current.style.transform = `translate3d(${cx - 5}px, ${cy - 8}px, 0)`;
      }
      if (tagRef.current) {
        tagRef.current.style.transform = `translate3d(${cx + 14}px, ${cy - 10}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={curRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99] h-4 w-2.5 bg-white mix-blend-difference"
      />
      <div
        ref={tagRef}
        aria-hidden="true"
        className={`hud-lab pointer-events-none fixed left-0 top-0 z-[99] bg-[var(--ink)] px-2 py-0.5 text-[var(--paper)] transition-opacity duration-150 ${
          tagText ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {tagText}
      </div>
    </>
  );
}
