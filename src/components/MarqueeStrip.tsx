import { CLIENTS_MARQUEE, TOOLS_MARQUEE } from '../data/portfolioData';

export function MarqueeStrip() {
  return (
    <section
      aria-label="Tools and Clients"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#101012] py-10"
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#101012] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#101012] to-transparent sm:w-32" />

      <div className="space-y-6">
        {/* Row 1: Tech Stack & Tools */}
        <div className="pause-on-hover flex overflow-hidden">
          <div className="animate-marquee will-change-transform flex shrink-0 items-center gap-4 pr-4">
            {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                className="inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-mono text-xs tracking-wide text-zinc-300 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A24E]" />
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Row 2: Clients, Institutions & Competitions */}
        <div className="pause-on-hover flex overflow-hidden">
          <div className="animate-marquee-reverse will-change-transform flex shrink-0 items-center gap-8 pr-8">
            {[...CLIENTS_MARQUEE, ...CLIENTS_MARQUEE].map((client, index) => (
              <span
                key={`${client}-${index}`}
                className="inline-flex items-center gap-8 font-display text-sm font-medium uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-zinc-200 sm:text-base"
              >
                <span>{client}</span>
                <span className="text-[#D4A24E]/50">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
