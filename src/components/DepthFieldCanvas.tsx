import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  z: number; // 0.3 (far) to 1.0 (near)
  r: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
}

/**
 * Abundant, silky-smooth 3D-layered snowfall canvas (60fps on desktop & iOS).
 * Adapts color cleanly to Dark (#0b0b0b) and Light (#b9b9b9) themes and respects prefers-reduced-motion.
 */
export function DepthFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 120 : 250;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakes: Snowflake[] = Array.from({ length: count }, () => {
      const z = 0.28 + Math.random() * 0.72;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        r: (0.8 + Math.random() * 1.9) * z,
        vy: (0.45 + Math.random() * 1.15) * z,
        vx: (Math.random() - 0.5) * 0.35 * z,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.02,
      };
    });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / width - 0.5) * 28;
      pointer.ty = (e.clientY / height - 0.5) * 18;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        const isLight =
          document.documentElement.getAttribute('data-theme') === 'light';
        const snowRgb = isLight ? '255, 255, 255' : '242, 244, 248';
        const accentRgb = isLight ? '19, 61, 251' : '58, 92, 255';

        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          if (!prefersReduced) {
            f.swayPhase += f.swaySpeed;
            f.y += f.vy;
            f.x += f.vx + Math.sin(f.swayPhase) * 0.42 * f.z;

            if (f.y > height + 10) {
              f.y = -10;
              f.x = Math.random() * width;
            }
            if (f.x > width + 10) f.x = -10;
            if (f.x < -10) f.x = width + 10;
          }

          const px = f.x - pointer.x * f.z;
          const py = f.y - pointer.y * f.z;
          const alpha = Math.min(0.92, 0.22 + f.z * 0.68);

          ctx.fillStyle =
            i % 24 === 0
              ? `rgba(${accentRgb}, ${Math.min(0.85, alpha)})`
              : `rgba(${snowRgb}, ${alpha})`;

          ctx.beginPath();
          ctx.arc(px, py, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
