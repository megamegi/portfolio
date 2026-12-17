import { useEffect, useState } from 'react';

export interface PerformanceState {
  isLiteMode: boolean;
  isAutoFallback: boolean;
  reason: string | null;
  toggleMode: () => void;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function usePerformanceMode(): PerformanceState {
  const [isLiteMode, setIsLiteMode] = useState(false);
  const [isAutoFallback, setIsAutoFallback] = useState(false);
  const [reason, setReason] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasWebGL = detectWebGLSupport();
    const cpuCores = navigator.hardwareConcurrency ?? 8;
    const navWithMem = navigator as Navigator & { deviceMemory?: number };
    const deviceMemory = navWithMem.deviceMemory ?? 8;
    const isVerySmallMobile = window.innerWidth < 480 && cpuCores <= 4;

    if (!hasWebGL) {
      setIsLiteMode(true);
      setIsAutoFallback(true);
      setReason('WebGL tidak tersedia');
    } else if (prefersReducedMotion) {
      setIsLiteMode(true);
      setIsAutoFallback(true);
      setReason('Reduced Motion aktif');
    } else if (cpuCores <= 2 || deviceMemory <= 2 || isVerySmallMobile) {
      setIsLiteMode(true);
      setIsAutoFallback(true);
      setReason('Mode hemat daya untuk FPS stabil');
    }
  }, []);

  const toggleMode = () => {
    setIsLiteMode((prev) => !prev);
    setIsAutoFallback(false);
    setReason(null);
  };

  return { isLiteMode, isAutoFallback, reason, toggleMode };
}
