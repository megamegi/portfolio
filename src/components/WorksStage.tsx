import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProjects, type ProjectItem } from '../data/portfolioData';
import { useScrambleText } from '../hooks/useScrambleText';
import { DepthFieldCanvas } from './DepthFieldCanvas';
import { ProjectModal } from './ProjectModal';
import { RollText } from './RollText';

export function WorksStage() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const projects = getProjects(lang);
  const total = projects.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  // Physics & liquid filter refs (zero React re-renders per frame -> locked 60fps)
  const targetFloatRef = useRef(0);
  const currentFloatRef = useRef(0);
  const velocityRef = useRef(0);
  const snapTimerRef = useRef<number | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageTiltRef = useRef<HTMLDivElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const ribbonItemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);

  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const dragStartFloatRef = useRef(0);
  const dragMovedRef = useRef(false);

  const active = projects[activeIndex] ?? projects[0];
  const openProject = projects.find((p) => p.id === openProjectId) ?? null;

  const scrambledCounter = useScrambleText(
    `00${activeIndex + 1} / 00${total}`,
    240
  );
  const scrambledRole = useScrambleText(active.role, 260);
  const scrambledCategory = useScrambleText(active.category, 240);
  const scrambledYear = useScrambleText(`${active.year} ©MEGA`, 220);

  const normalizeIndex = useCallback(
    (val: number) => ((Math.round(val) % total) + total) % total,
    [total]
  );

  const spinToIndex = useCallback(
    (targetIdx: number) => {
      const curr = targetFloatRef.current;
      const currMod = ((Math.round(curr) % total) + total) % total;
      let delta = targetIdx - currMod;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetFloatRef.current = Math.round(curr) + delta;
      setActiveIndex(targetIdx);
    },
    [total]
  );

  const goNext = useCallback(() => {
    targetFloatRef.current = Math.round(targetFloatRef.current) + 1;
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  }, [normalizeIndex]);

  const goPrev = useCallback(() => {
    targetFloatRef.current = Math.round(targetFloatRef.current) - 1;
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  }, [normalizeIndex]);

  // Master 60fps loop: 3D Drum + Cursor-Driven Liquid Displacement + Cursor-Tracking Title Ribbon
  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rx = 0;
    let ry = 0;
    let trx = 0;
    let tryVal = 0;
    let ribbonX = 0;
    let ribbonCursorX = 0;
    let targetRibbonCursorX = 0;
    let lastMx = window.innerWidth / 2;
    let lastMy = window.innerHeight / 2;
    let pointerEnergy = 0;
    let phase = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (isTouch || prefersReduced) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tryVal = nx * 13;
      trx = -ny * 9;

      // Subtle cursor horizontal response (only nudges slightly, main motion comes from scroll/click)
      targetRibbonCursorX = -nx * 70;

      // Accumulate liquid ripple energy from cursor movement speed
      const dx = e.clientX - lastMx;
      const dy = e.clientY - lastMy;
      const dist = Math.hypot(dx, dy);
      pointerEnergy = Math.min(1, pointerEnergy + dist * 0.0085);
      lastMx = e.clientX;
      lastMy = e.clientY;
    };

    const tick = () => {
      const prevFloat = currentFloatRef.current;
      const diff = targetFloatRef.current - prevFloat;
      currentFloatRef.current += diff * (prefersReduced ? 1 : 0.105);

      const instVel = currentFloatRef.current - prevFloat;
      velocityRef.current += (instVel - velocityRef.current) * 0.22;
      const vel = velocityRef.current;
      const absVel = Math.abs(vel);

      // Decay cursor liquid energy smoothly
      pointerEnergy *= 0.91;
      const liquidIntensity = prefersReduced || isTouch
        ? 0
        : Math.min(1, pointerEnergy + absVel * 5.5);

      // Drive SVG Liquid Displacement filter on active card
      if (turbRef.current && dispRef.current && !isTouch && !prefersReduced) {
        if (liquidIntensity > 0.015) {
          phase += 0.045 + liquidIntensity * 0.06;
          const bfX = (0.012 + Math.sin(phase) * 0.004).toFixed(4);
          const bfY = (0.018 + Math.cos(phase * 1.2) * 0.005).toFixed(4);
          turbRef.current.setAttribute('baseFrequency', `${bfX} ${bfY}`);
          dispRef.current.setAttribute(
            'scale',
            (liquidIntensity * 24).toFixed(1)
          );
        } else {
          dispRef.current.setAttribute('scale', '0');
        }
      }

      // Ribbon moves ONLY when user scrolls/drags/clicks (glides smoothly to center the active project title!)
      if (ribbonRef.current) {
        const normIdx = ((Math.round(targetFloatRef.current) % total) + total) % total;
        const activeSpan = ribbonItemRefs.current[normIdx];
        if (activeSpan) {
          const itemCenter = activeSpan.offsetLeft + activeSpan.offsetWidth / 2;
          const targetCenterX = window.innerWidth / 2 - itemCenter;
          if (ribbonX === 0 && Math.abs(targetCenterX) > 10) {
            ribbonX = targetCenterX;
          } else {
            ribbonX += (targetCenterX - ribbonX) * (prefersReduced ? 1 : 0.09);
          }
        }
        ribbonCursorX += (targetRibbonCursorX - ribbonCursorX) * 0.07;
        ribbonRef.current.style.transform = `translate3d(${(ribbonX + ribbonCursorX).toFixed(1)}px, 0, 0)`;
      }

      // 3D cursor tilt on stage
      if (stageTiltRef.current && !isTouch && !prefersReduced) {
        rx += (trx - rx) * 0.08;
        ry += (tryVal - ry) * 0.08;
        stageTiltRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      const cf = currentFloatRef.current;
      const radius = window.innerWidth < 640 ? 340 : 485;
      const stepDeg = 360 / total;

      const pullSkew = prefersReduced ? 0 : Math.max(-8, Math.min(8, vel * 60));
      const pullStretchY = prefersReduced ? 1 : 1 + Math.min(0.14, absVel * 1.15);
      const chromaPx = prefersReduced
        ? 0
        : Math.min(4.2, absVel * 26 + pointerEnergy * 2.2);

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = i - cf;
        rel = ((rel % total) + total) % total;
        if (rel > total / 2) rel -= total;

        const absRel = Math.abs(rel);
        const angleDeg = -rel * stepDeg;
        const angleRad = (angleDeg * Math.PI) / 180;

        const z = Math.cos(angleRad) * radius - radius;
        const y = -Math.sin(angleRad) * radius * 1.08;

        const isVisible = absRel < 2.3;
        const opacity = isVisible ? Math.max(0, 1 - absRel * 0.28) : 0;
        const gray = Math.min(100, Math.round(absRel * 100));
        const scale = Math.max(0.8, 1 - absRel * 0.06);

        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${angleDeg.toFixed(2)}deg) skewX(${pullSkew.toFixed(2)}deg) scale(${scale.toFixed(3)}, ${(scale * pullStretchY).toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);

        const filters: string[] = [];
        if (absRel < 0.35 && liquidIntensity > 0.02 && !isTouch && !prefersReduced) {
          filters.push('url(#liquid-warp)');
        }
        if (gray > 4) filters.push(`grayscale(${gray}%)`);
        if (chromaPx > 0.45) {
          filters.push(
            `drop-shadow(${chromaPx.toFixed(1)}px 0 0 rgba(58,92,255,0.6)) drop-shadow(-${chromaPx.toFixed(1)}px 0 0 rgba(255,80,45,0.45))`
          );
        }
        el.style.filter = filters.length > 0 ? filters.join(' ') : 'none';
        el.style.zIndex = String(Math.round(50 - absRel * 10));
        el.style.pointerEvents = absRel < 1.35 ? 'auto' : 'none';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [total]);

  // Keyboard arrows
  useEffect(() => {
    if (openProjectId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        setOpenProjectId(active.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, openProjectId, active.id]);

  // Smooth elastic wheel spin + auto-snap
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (openProjectId) return;
    targetFloatRef.current += e.deltaY * 0.0034;
    setActiveIndex(normalizeIndex(targetFloatRef.current));

    if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    snapTimerRef.current = window.setTimeout(() => {
      targetFloatRef.current = Math.round(targetFloatRef.current);
      setActiveIndex(normalizeIndex(targetFloatRef.current));
    }, 150);
  };

  // Touch drag specifically for iOS Safari (prevents rubber-band hijack and spins 3D cylinder smoothly)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (openProjectId) return;
    if ((e.target as HTMLElement).closest('a, button[data-mobile-nav]')) return;
    const touch = e.touches[0];
    if (!touch) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartYRef.current = touch.clientY;
    dragStartFloatRef.current = targetFloatRef.current;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const dy = dragStartYRef.current - touch.clientY;
    if (Math.abs(dy) > 6) dragMovedRef.current = true;
    targetFloatRef.current = dragStartFloatRef.current + dy * 0.0085;
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  };

  const handleTouchEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    targetFloatRef.current = Math.round(targetFloatRef.current);
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  };

  // Mouse drag continuous elastic pull
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || openProjectId) return;
    if ((e.target as HTMLElement).closest('a, ul')) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartYRef.current = e.clientY;
    dragStartFloatRef.current = targetFloatRef.current;
  };

  const handlePointerMoveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !isDraggingRef.current) return;
    const dy = dragStartYRef.current - e.clientY;
    if (Math.abs(dy) > 6) dragMovedRef.current = true;
    targetFloatRef.current = dragStartFloatRef.current + dy * 0.0062;
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  };

  const handlePointerUpDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !isDraggingRef.current) return;
    isDraggingRef.current = false;
    targetFloatRef.current = Math.round(targetFloatRef.current);
    setActiveIndex(normalizeIndex(targetFloatRef.current));
  };

  const renderPreviewMedia = (project: ProjectItem) => {
    if (project.coverImage) {
      if (
        project.coverStyle === 'phone-trio' &&
        project.gallery &&
        project.gallery.length >= 3
      ) {
        return (
          <div className="flex h-full w-full items-center justify-center gap-3 bg-[var(--paper)] px-2">
            <img
              src={project.gallery[0].src}
              alt={project.gallery[0].caption}
              className="h-[88%] w-auto max-w-[30%] object-contain opacity-90"
              draggable={false}
            />
            <img
              src={project.gallery[1].src}
              alt={project.gallery[1].caption}
              className="z-10 h-full w-auto max-w-[36%] object-contain"
              draggable={false}
            />
            <img
              src={project.gallery[2].src}
              alt={project.gallery[2].caption}
              className="h-[88%] w-auto max-w-[30%] object-contain opacity-90"
              draggable={false}
            />
          </div>
        );
      }

      if (
        project.coverStyle === 'split-doc' &&
        project.gallery &&
        project.gallery.length >= 2
      ) {
        return (
          <div className="grid h-full w-full grid-cols-12 items-center gap-1.5">
            <div className="col-span-5 h-full overflow-hidden">
              <img
                src={project.gallery[0].src}
                alt={project.gallery[0].caption}
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            </div>
            <div className="col-span-7 h-full overflow-hidden">
              <img
                src={project.gallery[1].src}
                alt={project.gallery[1].caption}
                className="h-full w-full object-cover object-left-top"
                draggable={false}
              />
            </div>
          </div>
        );
      }

      return (
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
      );
    }

    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#ecece8] p-7 text-left text-[#0d0d0d] sm:p-9">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#444]">
          <span>SELF-HOSTED LINUX INFRA</span>
          <span>24/7 AUTOMATION</span>
        </div>
        <p className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[#0d0d0d]">
          Hamdakost.
        </p>
        <div className="flex items-center justify-between border-t border-black/15 pt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-[#333]">
          <span>WA · IG · TIKTOK AI AGENT</span>
          <span>GOOGLE DRIVE BACKUP</span>
        </div>
      </div>
    );
  };

  return (
    <section
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMoveDrag}
      onPointerUp={handlePointerUpDrag}
      onPointerCancel={handlePointerUpDrag}
      className="relative flex h-[100dvh] w-full touch-none select-none flex-col justify-between overflow-hidden"
    >
      {/* Hidden SVG Liquid Displacement Filter (GPU native, 0 KB library) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="liquid-warp" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* 3D Projected Particle Starfield */}
      <DepthFieldCanvas />

      {/* Scroll/Click-Driven Giant Title Ribbon: Moves smoothly ONLY on scroll/drag/click, Active Title Bright White! */}
      <div
        aria-hidden="true"
        className="marq-mask pointer-events-none absolute inset-x-0 top-1/2 z-[5] -translate-y-1/2 overflow-hidden"
      >
        <div
          ref={ribbonRef}
          className="will-change-transform flex w-max shrink-0 items-center whitespace-nowrap font-display text-[clamp(3.6rem,11.5vw,9.4rem)] font-semibold uppercase leading-none tracking-[-0.05em]"
        >
          {projects.map((p, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <span
                key={p.id}
                ref={(el) => {
                  ribbonItemRefs.current[idx] = el;
                }}
                className="inline-flex items-center"
              >
                <span
                  className={`mx-8 transition-colors duration-300 ${
                    isCurrent
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--mute)] opacity-30'
                  }`}
                  style={
                    isCurrent
                      ? {
                          textShadow:
                            '2px 0 18px rgba(58, 92, 255, 0.42), -2px 0 16px rgba(255, 90, 50, 0.28)',
                        }
                      : undefined
                  }
                >
                  {p.title}
                </span>
                <span className="text-[var(--mute)] opacity-25">/</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Left & Right Mid-Edge HUD Stamps (mix-blend-difference so always legible over white text) */}
      <div className="pointer-events-none fixed inset-x-0 top-1/2 z-30 mx-auto hidden max-w-[1440px] -translate-y-1/2 items-center justify-between px-8 mix-blend-difference lg:flex lg:px-10">
        <span className="hud-lab text-white">{scrambledCounter}</span>
        <span className="hud-lab text-white">{scrambledYear}</span>
      </div>

      {/* CENTER STAGE: Full-Viewport 3D Cylindrical Drum */}
      <div
        className="relative z-10 flex h-full w-full items-center justify-center px-4 sm:px-8"
        style={{ perspective: '1450px' }}
      >
        <div
          ref={stageTiltRef}
          className="relative flex h-full w-full max-w-[600px] items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Floating Viewfinder Corner Brackets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 z-40 mx-auto aspect-[16/10] w-[78%] max-w-[300px] sm:w-full sm:max-w-[470px] xl:max-w-[510px]"
            style={{ transform: 'translateZ(52px)' }}
          >
            <span className="absolute -left-2.5 -top-2.5 h-5 w-5 border-l border-t border-[var(--ink)]" />
            <span className="absolute -right-2.5 -top-2.5 h-5 w-5 border-r border-t border-[var(--ink)]" />
            <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l border-[var(--ink)]" />
            <span className="absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b border-r border-[var(--ink)]" />

            <span className="hud-lab absolute -left-2 -top-7 hidden text-[var(--ink)] sm:inline">
              {scrambledRole}
            </span>
            <span className="hud-lab absolute -bottom-7 -right-2 hidden text-[var(--ink)] sm:inline">
              {scrambledCategory}
            </span>
          </div>

          {/* All 9 Frameless Full-Bleed Cards on Continuous Liquid 3D Cylinder */}
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                data-cursor-tag={
                  isActive
                    ? isEn
                      ? 'OPEN PROJECT'
                      : 'BUKA PROYEK'
                    : isEn
                      ? 'FOCUS'
                      : 'PILIH'
                }
                onClick={() => {
                  if (dragMovedRef.current) return;
                  if (isActive) setOpenProjectId(project.id);
                  else spinToIndex(idx);
                }}
                aria-label={isActive ? `Open ${project.title}` : `Focus ${project.title}`}
                className="group absolute aspect-[16/10] w-[78%] max-w-[300px] overflow-hidden bg-transparent p-0 will-change-transform focus:outline-none sm:w-full sm:max-w-[470px] xl:max-w-[510px]"
              >
                {renderPreviewMedia(project)}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM FLOATING HUD (Desktop >= lg only, prevents overlap on mobile/PWA) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-9 z-30 mx-auto hidden w-full max-w-[1440px] gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-12 lg:items-end lg:px-10">
        {/* Bottom-Left: Exact Eugene 3-Col Barcode Index with generous gap from center 3D card */}
        <div className="pointer-events-auto lg:col-span-3">
          <ul className="space-y-0.5">
            {projects.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => spinToIndex(idx)}
                    onMouseEnter={() => spinToIndex(idx)}
                    className={`hud-lab flex w-full items-center gap-1.5 py-[1px] text-left transition-colors ${
                      isActive
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--mute)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span
                      className={`max-w-[66%] truncate px-1 ${
                        isActive
                          ? 'bg-[var(--ink)] font-medium text-[var(--paper)]'
                          : ''
                      }`}
                    >
                      {p.title}
                    </span>
                    <span
                      className={`h-2.5 flex-1 ${
                        isActive ? 'barcode-fill' : 'opacity-0'
                      }`}
                    />
                    <span
                      className={`shrink-0 px-1 ${
                        isActive
                          ? 'bg-[var(--ink)] font-medium text-[var(--paper)]'
                          : ''
                      }`}
                    >
                      {p.category}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom-Right: Editorial Summary */}
        <div className="pointer-events-auto hidden lg:col-span-3 lg:col-start-10 lg:block">
          <p className="text-[14px] leading-[1.42] tracking-[-0.005em] text-[var(--ink)]">
            {active.summary}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setOpenProjectId(active.id)}
              className="hud-lab group inline-flex items-center gap-1.5 text-[var(--ink)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
            >
              <RollText text={isEn ? 'PROJECT INFO' : 'DETAIL PROYEK'} />
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <span className="hud-lab text-[var(--mute)]">SELECTED WORK.</span>
          </div>
        </div>
      </div>

      {/* Mobile & PWA Clean Bottom Bar (includes project description, prev/next, zero overlap) */}
      <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-30 border-t border-[var(--rule)] bg-[var(--paper)]/96 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="hud-lab text-[var(--mute)]">
              {scrambledCounter} · {active.category}
            </p>
            <p className="truncate font-display text-sm font-semibold text-[var(--ink)]">
              {active.title}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              data-mobile-nav="true"
              onClick={goPrev}
              aria-label="Previous project"
              className="hud-lab inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] text-[var(--ink)]"
            >
              ‹
            </button>
            <button
              type="button"
              data-mobile-nav="true"
              onClick={goNext}
              aria-label="Next project"
              className="hud-lab inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] text-[var(--ink)]"
            >
              ›
            </button>
            <button
              type="button"
              data-mobile-nav="true"
              onClick={() => setOpenProjectId(active.id)}
              className="hud-lab inline-flex h-8 items-center gap-1 bg-[var(--accent)] px-3 text-[var(--on-accent)]"
            >
              <span>{isEn ? 'OPEN' : 'BUKA'}</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--mute)]">
          {active.summary}
        </p>
      </div>

      <ProjectModal
        project={openProject}
        onClose={() => setOpenProjectId(null)}
        onNext={() => {
          const nextIdx = (activeIndex + 1) % total;
          spinToIndex(nextIdx);
          setOpenProjectId(projects[nextIdx].id);
        }}
      />
    </section>
  );
}
