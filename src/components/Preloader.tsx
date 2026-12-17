import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0C0C] px-6"
          aria-label="Loading portfolio"
        >
          <div className="w-full max-w-xs space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#D4A24E]">
                  Initializing
                </p>
                <p className="mt-1 font-display text-xl font-semibold tracking-tight text-white">
                  MEGA BUNAWI
                </p>
              </div>
              <span className="font-mono text-2xl font-semibold tabular-nums text-zinc-200">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8F6B2D] via-[#D4A24E] to-[#38BDF8]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              IT Infrastructure · Software Engineering · AI
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
