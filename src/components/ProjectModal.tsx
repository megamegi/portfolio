import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, type ProjectItem } from '../data/portfolioData';
import { RollText } from './RollText';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNext?: () => void;
}

export function ProjectModal({ project, onClose, onNext }: ProjectModalProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const ui = getUiText(lang).projects.modal;
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeParaIdx, setActiveParaIdx] = useState<number | null>(null);
  const [mediaTilt, setMediaTilt] = useState({ x: 0, y: 0 });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveParaIdx(null);
    setMediaTilt({ x: 0, y: 0 });
    setClosing(false);
  }, [project?.id]);

  const handleMediaMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMediaTilt({ x: -ny * 7, y: nx * 9 });
  };

  const triggerClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 190);
  }, [closing, onClose]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, triggerClose]);

  if (!project) return null;

  return createPortal(
    <div
      onClick={triggerClose}
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-3 sm:p-6 ${
        closing ? 'modal-backdrop-out' : 'modal-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[90dvh] w-full max-w-5xl flex-col border border-[var(--rule)] bg-[var(--paper)] ${
          closing ? 'modal-shutter-out' : 'modal-shutter-in'
        }`}
      >
        {/* Static outer viewfinder corner accents (never overlap scrolled text) */}
        <span className="pointer-events-none absolute -left-1.5 -top-1.5 z-10 h-3.5 w-3.5 border-l-2 border-t-2 border-[var(--ink)]" />
        <span className="pointer-events-none absolute -right-1.5 -top-1.5 z-10 h-3.5 w-3.5 border-r-2 border-t-2 border-[var(--ink)]" />
        <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-10 h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--ink)]" />
        <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 z-10 h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--ink)]" />

        {/* Scrollable inner body */}
        <div className="overflow-y-auto p-5 sm:p-8">

        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-4">
          <div>
            <p className="hud-lab text-[var(--accent)]">
              {ui.caseStudy} // {project.number} · {project.category}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={triggerClose}
            aria-label="Close modal"
            className="hud-lab group inline-flex items-center gap-1.5 border border-[var(--rule)] px-3 py-1.5 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RollText text="CLOSE" />
            <X className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" />
          </button>
        </div>

        {/* Eugene-style 2-Column Split: Left Media Gallery + Right Editorial Info */}
        <div key={project.id} className="mt-6 grid gap-7 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive 3D Tilt Visual Gallery */}
          <div className="modal-reveal-1 lg:col-span-7" style={{ perspective: '1000px' }}>
            {project.gallery && project.gallery.length > 0 ? (
              <div>
                <div
                  onMouseMove={handleMediaMove}
                  onMouseLeave={() => setMediaTilt({ x: 0, y: 0 })}
                  style={{
                    transform: `rotateX(${mediaTilt.x}deg) rotateY(${mediaTilt.y}deg)`,
                    transition: 'transform 0.22s ease-out',
                  }}
                  className="group border border-[var(--rule)] bg-[var(--paper-elev)] transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex max-h-[420px] w-full items-center justify-center overflow-hidden p-2">
                    <img
                      src={project.gallery[activeImageIdx]?.src ?? project.gallery[0].src}
                      alt={project.gallery[activeImageIdx]?.caption ?? project.title}
                      className="max-h-[400px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="border-t border-[var(--rule)] px-3.5 py-2">
                    <p className="hud-lab text-[var(--mute)] transition-colors group-hover:text-[var(--ink)]">
                      {project.gallery[activeImageIdx]?.caption ?? project.gallery[0].caption}
                    </p>
                  </div>
                </div>

                {project.gallery.length > 1 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`overflow-hidden border transition-opacity ${
                          idx === activeImageIdx
                            ? 'border-[var(--accent)] opacity-100'
                            : 'border-[var(--rule)] opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="h-14 w-20 object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] flex-col justify-between border border-[var(--rule)] bg-[var(--paper-elev)] p-6">
                <span className="hud-lab text-[var(--status)]">● 24/7 PRODUCTION SERVER</span>
                <div>
                  <p className="font-display text-2xl font-medium text-[var(--ink)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-[var(--mute)]">{project.summary}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="hud-lab border border-[var(--rule)] px-2 py-0.5 text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Uniform hover-illuminated copy + interactive spec table */}
          <div className="modal-reveal-2 flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-4">
              <p
                onClick={() => setActiveParaIdx((p) => (p === 0 ? null : 0))}
                className={`cursor-pointer text-sm leading-relaxed transition-colors duration-300 hover:text-[var(--ink)] ${
                  activeParaIdx === 0 ? 'text-[var(--ink)]' : 'text-[var(--mute)]'
                }`}
              >
                {project.challenge}
              </p>
              <p
                onClick={() => setActiveParaIdx((p) => (p === 1 ? null : 1))}
                className={`cursor-pointer text-sm leading-relaxed transition-colors duration-300 hover:text-[var(--ink)] ${
                  activeParaIdx === 1 ? 'text-[var(--ink)]' : 'text-[var(--mute)]'
                }`}
              >
                {project.solution}
              </p>

              {/* 3-Row Interactive Monospace Spec Table */}
              <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                <div className="flex items-center justify-between px-1 py-2 transition-colors hover:bg-[var(--paper-elev)]">
                  <span className="hud-lab text-[var(--mute)]">{ui.year}</span>
                  <span className="hud-lab text-[var(--ink)]">{project.year}</span>
                </div>
                <div className="flex items-center justify-between px-1 py-2 transition-colors hover:bg-[var(--paper-elev)]">
                  <span className="hud-lab text-[var(--mute)]">{ui.role}</span>
                  <span className="hud-lab text-right text-[var(--ink)]">{project.role}</span>
                </div>
                <div className="flex items-center justify-between px-1 py-2 transition-colors hover:bg-[var(--paper-elev)]">
                  <span className="hud-lab text-[var(--mute)]">{ui.client}</span>
                  <span className="hud-lab text-right text-[var(--ink)]">{project.client}</span>
                </div>
              </div>

              {/* Results */}
              <div>
                <p className="hud-lab mb-2 text-[var(--accent)]">{ui.results}</p>
                <ul className="space-y-1.5">
                  {project.results.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--mute)] transition-colors duration-200 hover:text-[var(--ink)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="hud-lab border border-[var(--rule)] bg-[var(--paper-elev)] px-2 py-0.5 text-[var(--mute)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links + Next Project */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-4">
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-lab group inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1.5 text-[var(--on-accent)] hover:opacity-90"
                  >
                    <RollText text={link.label} />
                    <ExternalLink className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>

              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  className="hud-lab group inline-flex items-center gap-1.5 border border-[var(--rule)] px-3 py-1.5 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <RollText text={isEn ? 'NEXT PROJECT' : 'PROYEK BERIKUTNYA'} />
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
