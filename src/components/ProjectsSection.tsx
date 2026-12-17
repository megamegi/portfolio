import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getProjects,
  getUiText,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  isLiteMode: boolean;
}

const CATEGORIES: ProjectCategory[] = ['All', 'IT & Infra', 'Web', 'AI & Data', 'UI/UX'];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isLiteMode: boolean;
  viewLabel: string;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  isLiteMode,
  viewLabel,
  onSelect,
}: ProjectCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const isTouchDevice =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: none)').matches;
  const disable3D = isLiteMode || isTouchDevice;

  const colPosition = index % 3;
  const baseRotateY = disable3D ? 0 : colPosition === 0 ? 4 : colPosition === 2 ? -4 : 0;
  const baseTranslateY = disable3D ? 0 : colPosition === 1 ? -10 : 0;

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (disable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      style={disable3D ? undefined : { perspective: 1100 }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={() => !disable3D && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: disable3D
            ? undefined
            : hovered
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-6px) scale(1.015)`
              : `rotateY(${baseRotateY}deg) translateY(${baseTranslateY}px)`,
          transition: hovered ? 'transform 0.08s ease-out' : 'transform 0.4s ease-out',
        }}
        className="group metallic-border relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#131316] p-6 text-left shadow-[0_14px_36px_rgba(0,0,0,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A24E]"
      >
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 transition-opacity duration-300 group-hover:opacity-45"
          style={{
            background: `radial-gradient(circle, ${project.accent} 0%, transparent 70%)`,
          }}
        />

        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#D4A24E]">
              {project.number} // {project.year}
            </span>
            {project.badge && (
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                {project.badge}
              </span>
            )}
          </div>

          {project.coverImage ? (
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]">
              <div
                className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-3"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${project.accent}26 0%, #0A0A0D 72%)`,
                }}
              >
                {project.coverStyle === 'phone-trio' &&
                project.gallery &&
                project.gallery.length >= 3 ? (
                  <div className="flex h-full w-full items-center justify-center gap-2.5 px-2">
                    <img
                      src={project.gallery[0].src}
                      alt={project.gallery[0].caption}
                      loading="lazy"
                      decoding="async"
                      className="h-[84%] w-auto max-w-[30%] rounded-lg object-contain opacity-90 shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
                    />
                    <img
                      src={project.gallery[1].src}
                      alt={project.gallery[1].caption}
                      loading="lazy"
                      decoding="async"
                      className="z-10 h-[96%] w-auto max-w-[34%] rounded-lg object-contain shadow-2xl transition-transform duration-500 group-hover:scale-105"
                    />
                    <img
                      src={project.gallery[2].src}
                      alt={project.gallery[2].caption}
                      loading="lazy"
                      decoding="async"
                      className="h-[84%] w-auto max-w-[30%] rounded-lg object-contain opacity-90 shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>
                ) : project.coverStyle === 'split-doc' &&
                  project.gallery &&
                  project.gallery.length >= 2 ? (
                  <div className="grid h-full w-full grid-cols-12 items-center gap-2.5">
                    <div className="col-span-5 flex h-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/50">
                      <img
                        src={project.gallery[0].src}
                        alt={project.gallery[0].caption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-7 flex h-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0E0E12] p-1">
                      <img
                        src={project.gallery[1].src}
                        alt={project.gallery[1].caption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0E0E12] p-1">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
              </div>

              <div className="border-t border-white/[0.06] bg-[#0D0D10] px-4 pb-4 pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  {project.role}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F0CA7A]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{project.subtitle}</p>
              </div>
            </div>
          ) : (
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0D0D10] px-4 py-5">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  background: `radial-gradient(circle at 20% 20%, ${project.accent}55, transparent 65%)`,
                }}
              />
              <p className="relative font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                {project.role}
              </p>
              <h3 className="relative mt-1.5 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F0CA7A]">
                {project.title}
              </h3>
              <p className="relative mt-1 text-xs text-zinc-400">{project.subtitle}</p>
            </div>
          )}

          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 border-t border-white/[0.07] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between font-display text-xs font-semibold text-zinc-200 transition-colors group-hover:text-[#F0CA7A]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A24E]" />
              {viewLabel}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function ProjectsSection({ isLiteMode }: ProjectsSectionProps) {
  const { lang } = useLanguage();
  const ui = getUiText(lang).projects;
  const projects = getProjects(lang);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4A24E]">
              {ui.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {ui.headingPart1}{' '}
              <span className="text-metallic">{ui.headingGold}</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {ui.intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const label = category === 'All' ? ui.allLabel : category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-all duration-200 ${
                    isActive
                      ? 'bg-[#D4A24E] font-semibold text-black shadow-[0_0_20px_rgba(212,162,78,0.3)]'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-[#D4A24E]/40 hover:text-zinc-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isLiteMode={isLiteMode}
              viewLabel={ui.viewCaseStudy}
              onSelect={(p) => setSelectedProjectId(p.id)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
