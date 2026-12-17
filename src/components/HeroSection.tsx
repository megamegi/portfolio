import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, PROFILE } from '../data/portfolioData';
import { HeroScene3D } from './HeroScene3D';

interface HeroSectionProps {
  isLiteMode: boolean;
  fallbackReason: string | null;
}

export function HeroSection({ isLiteMode, fallbackReason }: HeroSectionProps) {
  const { lang } = useLanguage();
  const ui = getUiText(lang).hero;

  return (
    <section
      id="hero"
      className="relative border-b border-[var(--line)] bg-[var(--bg)] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Corner Editorial Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>{PROFILE.location}</span>
          </span>
          <span>IT INFRASTRUCTURE · FULL-STACK WEB · AI / CV</span>
          <span className="hidden sm:inline">INDEX // 2026</span>
        </div>

        {/* Monumental Edge-to-Edge Swiss Display Typography (No gold, no gradient clip) */}
        <div className="py-6 sm:py-9">
          <h1 className="font-display text-[clamp(3rem,10.5vw,8.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-[var(--ink)]">
            MEGA BUNAWI
          </h1>
        </div>

        {/* Asymmetric 12-Column Editorial Split */}
        <div className="grid gap-8 border-t border-[var(--line)] pt-7 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 cols: Concise human positioning + sharp actions */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {ui.badge}
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
                {ui.subheadline}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] bg-[var(--ink)] px-5 py-3 font-display text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>{ui.ctaPrimary}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] border border-[var(--line)] bg-transparent px-5 py-3 font-display text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <span>{ui.ctaSecondary}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[var(--line)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                <span>{ui.metaCert}</span>
                {fallbackReason && <span>· {fallbackReason}</span>}
              </div>
            </div>
          </div>

          {/* Right 7 cols: Framed Monochrome 3D Topology Canvas (Signature Moment) */}
          <div className="lg:col-span-7">
            <div className="relative h-[260px] w-full overflow-hidden rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] sm:h-[330px]">
              <HeroScene3D isLiteMode={isLiteMode} />

              {/* Technical corner metadata overlay */}
              <div className="pointer-events-none absolute left-4 top-3.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{isLiteMode ? 'LITE TOPOLOGY' : 'LIVE WEBGL // TOPOLOGY'}</span>
              </div>

              <div className="pointer-events-none absolute bottom-3.5 right-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                {ui.scrollCue}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
