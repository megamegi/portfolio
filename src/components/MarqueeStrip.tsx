import { CLIENTS_MARQUEE, TOOLS_MARQUEE } from '../data/portfolioData';

export function MarqueeStrip() {
  return (
    <section
      aria-label="Tools and Clients"
      className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg-elev)] py-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-elev)] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-elev)] to-transparent sm:w-28" />

      <div className="space-y-4">
        <div className="pause-on-hover flex overflow-hidden">
          <div className="animate-marquee will-change-transform flex shrink-0 items-center gap-3 pr-3">
            {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                className="inline-flex items-center gap-2.5 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink-muted)]"
              >
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="pause-on-hover flex overflow-hidden">
          <div className="animate-marquee-reverse will-change-transform flex shrink-0 items-center gap-7 pr-7">
            {[...CLIENTS_MARQUEE, ...CLIENTS_MARQUEE].map((client, index) => (
              <span
                key={`${client}-${index}`}
                className="inline-flex items-center gap-7 font-display text-xs font-medium uppercase tracking-[0.22em] text-[var(--ink-muted)] sm:text-sm"
              >
                <span>{client}</span>
                <span className="text-[var(--line)]">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
