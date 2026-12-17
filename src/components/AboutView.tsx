import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getServices,
  getUiText,
  PROFILE,
  TOOLS_MARQUEE,
} from '../data/portfolioData';
import { useScrambleText } from '../hooks/useScrambleText';
import { DepthFieldCanvas } from './DepthFieldCanvas';
import type { ActiveView } from './HudHeader';
import { RollText } from './RollText';

interface AboutViewProps {
  onNavigate: (view: ActiveView) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const about = getUiText(lang).about;
  const services = getServices(lang);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeBioIdx, setActiveBioIdx] = useState<number | null>(null);
  const [portraitTilt, setPortraitTilt] = useState({ x: 0, y: 0 });

  const eyebrow = useScrambleText(
    isEn ? '02 // APPROACH & PROFILE' : '02 // TENTANG & PENDEKATAN',
    280
  );

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPortraitTilt({ x: -ny * 10, y: nx * 12 });
  };

  return (
    <section className="relative min-h-[100dvh] w-full overflow-x-hidden pt-24 pb-16">
      <DepthFieldCanvas />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Heading */}
        <div className="border-b border-[var(--rule)] pb-6">
          <p className="hud-lab text-[var(--accent)]">{eyebrow}</p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--ink)]">
            {about.headingPart1} {about.headingGold}
            {about.headingPart2}
          </h1>
        </div>

        {/* Main 12-Col Split */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 4 Cols: Interactive 3D Tilt Viewfinder Portrait + Education */}
          <div
            className="modal-reveal-1 min-w-0 space-y-5 lg:col-span-4"
            style={{ perspective: '1000px' }}
          >
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setPortraitTilt({ x: 0, y: 0 })}
              style={{
                transform: `rotateX(${portraitTilt.x}deg) rotateY(${portraitTilt.y}deg)`,
                transition: 'transform 0.22s ease-out',
              }}
              className="group relative border border-[var(--rule)] bg-[var(--paper-elev)] p-2 transition-colors hover:border-[var(--accent)]"
            >
              <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[var(--ink)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[var(--ink)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--ink)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--ink)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />

              <div className="aspect-[4/4.6] w-full overflow-hidden">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_24%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="hud-lab font-medium text-[var(--ink)]">{PROFILE.name}</p>
                  <p className="hud-lab text-[var(--mute)]">{PROFILE.location}</p>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud-lab inline-flex items-center gap-1 border border-[var(--rule)] px-2 py-1 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3 w-3" /> @megamegi
                </a>
              </div>
            </div>

            {/* Education Spec Card */}
            <div className="border border-[var(--rule)] bg-[var(--paper-elev)] p-4 transition-colors hover:border-[var(--ink)]/40">
              <p className="hud-lab text-[var(--accent)]">{about.eduLabel}</p>
              <p className="mt-1.5 font-display text-base font-medium text-[var(--ink)]">
                {about.eduDegree}
              </p>
              <p className="mt-0.5 text-sm text-[var(--mute)]">{about.eduInstitution}</p>
            </div>
          </div>

          {/* Right 8 Cols: Bio + Interactive Accordion Services + Certifications + Kinetic Tech Strip */}
          <div className="modal-reveal-2 min-w-0 space-y-8 lg:col-span-8">
            {/* Bio: uniform resting color, illuminates cleanly on hover or tap */}
            <div className="space-y-4 border-b border-[var(--rule)] pb-7">
              <p
                onClick={() => setActiveBioIdx((p) => (p === 0 ? null : 0))}
                className={`max-w-[65ch] cursor-pointer text-base leading-relaxed transition-colors duration-300 hover:text-[var(--ink)] sm:text-lg ${
                  activeBioIdx === 0 ? 'text-[var(--ink)]' : 'text-[var(--mute)]'
                }`}
              >
                {about.bio1Prefix}{' '}
                <strong className="font-semibold text-current">{PROFILE.name}</strong>
                {about.bio1Mid}{' '}
                <strong className="font-semibold text-current">Telkom University</strong>
                {about.bio1Suffix}
              </p>
              <p
                onClick={() => setActiveBioIdx((p) => (p === 1 ? null : 1))}
                className={`max-w-[65ch] cursor-pointer text-base leading-relaxed transition-colors duration-300 hover:text-[var(--ink)] sm:text-lg ${
                  activeBioIdx === 1 ? 'text-[var(--ink)]' : 'text-[var(--mute)]'
                }`}
              >
                {about.bio2}
              </p>
            </div>

            {/* Interactive Hover/Click Services Rows */}
            <div>
              <p className="hud-lab mb-3 text-[var(--mute)]">
                {isEn ? 'CAPABILITIES & SERVICES (HOVER / TAP)' : 'LAYANAN & KEAHLIAN (HOVER / KLIK)'}
              </p>
              <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {services.map((svc, idx) => {
                  const isOpen = idx === activeServiceIdx;
                  return (
                    <button
                      key={svc.number}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className={`group relative block w-full py-4 pl-3 text-left transition-colors ${
                        isOpen ? 'bg-[var(--paper-elev)]/70' : 'hover:bg-[var(--paper-elev)]/35'
                      }`}
                    >
                      <span
                        className={`absolute inset-y-0 left-0 w-[2px] transition-all duration-300 ${
                          isOpen ? 'bg-[var(--accent)] opacity-100' : 'bg-transparent opacity-0'
                        }`}
                      />
                      <div className="grid gap-y-2 gap-x-6 pr-3 sm:grid-cols-12 sm:items-start">
                        <span className="hud-lab pt-1 text-[var(--accent)] sm:col-span-1">
                          /{svc.number}
                        </span>
                        <h3
                          className={`font-display text-base font-medium leading-snug transition-all duration-200 group-hover:translate-x-1 sm:col-span-4 ${
                            isOpen ? 'text-[var(--ink)]' : 'text-[var(--mute)] group-hover:text-[var(--ink)]'
                          }`}
                        >
                          {svc.title}
                        </h3>
                        <p
                          className={`text-xs leading-relaxed transition-colors duration-200 sm:col-span-7 sm:text-sm ${
                            isOpen ? 'text-[var(--ink)]' : 'text-[var(--mute)] group-hover:text-[var(--ink)]'
                          }`}
                        >
                          {svc.description}
                        </p>
                      </div>

                      {isOpen && (
                        <div className="mt-3 flex flex-wrap gap-1.5 pl-0 pr-3 sm:pl-[8.33%]">
                          {svc.capabilities.map((cap) => (
                            <span
                              key={cap}
                              className="hud-lab border border-[var(--accent)]/40 bg-[var(--paper)] px-2 py-0.5 text-[var(--ink)]"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Certifications & Milestones with Tactile Hover */}
            <div>
              <p className="hud-lab mb-3 text-[var(--mute)]">{about.credTitle}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {about.credentials.map((cred, idx) => (
                  <div
                    key={cred.title}
                    className="group relative border border-[var(--rule)] bg-[var(--paper-elev)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  >
                    <p className="hud-lab text-[var(--mute)] group-hover:text-[var(--accent)]">
                      0{idx + 1}
                    </p>
                    <h4 className="mt-1 font-display text-sm font-medium text-[var(--ink)]">
                      {cred.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--mute)]">
                      {cred.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kinetic Infinite Tech Stack Marquee */}
            <div>
              <p className="hud-lab mb-3 text-[var(--mute)]">
                {isEn ? 'STACK & INFRASTRUCTURE' : 'STACK & TOOLS'}
              </p>
              <div className="pause-on-hover overflow-hidden border-y border-[var(--rule)] py-3">
                <div className="animate-marquee will-change-transform flex w-max shrink-0 items-center gap-2.5 pr-2.5">
                  {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, i) => (
                    <span
                      key={`${tool}-${i}`}
                      className="hud-lab border border-[var(--rule)] bg-[var(--paper-elev)] px-3 py-1 text-[var(--ink)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6">
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="hud-lab group inline-flex items-center gap-1.5 text-[var(--mute)] transition-colors hover:text-[var(--ink)]"
              >
                <span>←</span>
                <RollText
                  text={isEn ? 'BACK TO SELECTED WORKS' : 'KEMBALI KE PROYEK PILIHAN'}
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 font-display text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
              >
                <RollText
                  text={
                    isEn
                      ? 'Open to opportunities — Contact Mega'
                      : 'Terbuka untuk peluang — Hubungi Mega'
                  }
                />
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
