import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Images,
  Layers,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();
  const ui = getUiText(lang).projects.modal;
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="metallic-border relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#131316] p-6 shadow-2xl sm:p-8"
          >
            {/* Accent top glow */}
            <div
              className="pointer-events-none absolute -top-20 right-4 h-48 w-48 rounded-full opacity-25"
              style={{
                background: `radial-gradient(circle, ${project.accent} 0%, transparent 70%)`,
              }}
            />

            {/* Header */}
            <div className="relative flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#D4A24E]">
                    {ui.caseStudy} // {project.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="rounded-full border border-[#D4A24E]/35 bg-[#D4A24E]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F0CA7A]">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-[#D4A24E]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Documentation Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-6">
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <Images className="h-3.5 w-3.5 text-[#D4A24E]" /> {ui.visualDocs}
                </p>

                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]">
                  <div className="flex max-h-[380px] w-full items-center justify-center bg-[#09090B] p-2">
                    <img
                      src={project.gallery[activeImageIdx]?.src ?? project.gallery[0].src}
                      alt={project.gallery[activeImageIdx]?.caption ?? project.title}
                      className="max-h-[360px] w-auto max-w-full rounded-xl object-contain"
                    />
                  </div>
                  <div className="border-t border-white/[0.07] px-4 py-2.5">
                    <p className="text-xs text-zinc-300">
                      {project.gallery[activeImageIdx]?.caption ?? project.gallery[0].caption}
                    </p>
                  </div>
                </div>

                {project.gallery.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`overflow-hidden rounded-xl border transition-all ${
                          idx === activeImageIdx
                            ? 'border-[#D4A24E] ring-1 ring-[#D4A24E]/60'
                            : 'border-white/10 opacity-65 hover:opacity-100'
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
            )}

            {/* Meta Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  <User className="h-3 w-3 text-[#D4A24E]" /> {ui.role}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{project.role}</p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  <Calendar className="h-3 w-3 text-[#D4A24E]" /> {ui.year}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{project.year}</p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  <Building2 className="h-3 w-3 text-[#D4A24E]" /> {ui.client}
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-100">{project.client}</p>
              </div>
            </div>

            {/* Stack */}
            <div className="mt-6">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                <Layers className="h-3.5 w-3.5 text-[#38BDF8]" /> {ui.stack}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-[#0F0F11] p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A24E]">
                  {ui.challenge}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#0F0F11] p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                  {ui.solution}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Results */}
            <div className="mt-6 rounded-2xl border border-[#D4A24E]/20 bg-[#D4A24E]/[0.05] p-5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F0CA7A]">
                {ui.results}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.results.map((res) => (
                  <li key={res} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A24E]" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* External Links */}
            {project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4A24E] to-[#E9C174] px-4 py-2 font-display text-xs font-semibold text-black transition-transform hover:scale-[1.03]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
