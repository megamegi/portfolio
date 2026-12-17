import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getProjects,
  getUiText,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = ['All', 'IT & Infra', 'Web', 'AI & Data', 'UI/UX'];

interface ProjectCardProps {
  project: ProjectItem;
  viewLabel: string;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, viewLabel, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] p-5 text-left transition-colors duration-200 hover:border-[var(--ink-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)]">
            {project.number} / {project.year}
          </span>
          {project.badge && (
            <span className="rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {project.badge}
            </span>
          )}
        </div>

        {/* Clean studio media preview — zero glow slop, exact proportions */}
        {project.coverImage ? (
          <div className="mt-4 overflow-hidden rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)]">
            <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-2.5">
              {project.coverStyle === 'phone-trio' &&
              project.gallery &&
              project.gallery.length >= 3 ? (
                <div className="flex h-full w-full items-center justify-center gap-2 px-1">
                  <img
                    src={project.gallery[0].src}
                    alt={project.gallery[0].caption}
                    loading="lazy"
                    decoding="async"
                    className="h-[84%] w-auto max-w-[30%] rounded-[4px] object-contain opacity-85 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <img
                    src={project.gallery[1].src}
                    alt={project.gallery[1].caption}
                    loading="lazy"
                    decoding="async"
                    className="z-10 h-[96%] w-auto max-w-[34%] rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <img
                    src={project.gallery[2].src}
                    alt={project.gallery[2].caption}
                    loading="lazy"
                    decoding="async"
                    className="h-[84%] w-auto max-w-[30%] rounded-[4px] object-contain opacity-85 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </div>
              ) : project.coverStyle === 'split-doc' &&
                project.gallery &&
                project.gallery.length >= 2 ? (
                <div className="grid h-full w-full grid-cols-12 items-center gap-2">
                  <div className="col-span-5 flex h-full items-center justify-center overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--bg-elev)]">
                    <img
                      src={project.gallery[0].src}
                      alt={project.gallery[0].caption}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="col-span-7 flex h-full items-center justify-center overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--bg-elev)] p-1">
                    <img
                      src={project.gallery[1].src}
                      alt={project.gallery[1].caption}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              ) : (
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="mt-4 flex aspect-[16/10] w-full flex-col justify-between rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] p-4 font-mono text-[11px] text-[var(--ink-muted)]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--accent)]">● LIVE SERVICE</span>
              <span>LINUX // 24/7</span>
            </div>
            <div className="space-y-1 text-xs text-[var(--ink)]">
              <p>$ systemctl status hamdakost-agent</p>
              <p className="text-[var(--ink-muted)]">
                webhooks: WA · IG · TikTok · GDrive backup
              </p>
            </div>
          </div>
        )}

        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
            {project.role}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">{project.subtitle}</p>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 border-t border-[var(--line)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-[4px] border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="px-1 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink)] group-hover:text-[var(--accent)]">
          <span>{viewLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  );
}

export function ProjectsSection() {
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
    <section
      id="projects"
      className="relative border-b border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              {ui.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              {ui.headingPart1} {ui.headingGold}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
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
                  className={`rounded-[var(--radius-s)] px-3.5 py-2 font-mono text-xs transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                      : 'border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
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
