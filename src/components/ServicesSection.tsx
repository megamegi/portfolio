import { BrainCircuit, Code2, Database, Server } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getServices, getUiText, type ServiceItem } from '../data/portfolioData';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'server':
      return <Server className="h-4 w-4" />;
    case 'code':
      return <Code2 className="h-4 w-4" />;
    case 'brain':
      return <BrainCircuit className="h-4 w-4" />;
    case 'database':
      return <Database className="h-4 w-4" />;
  }
}

export function ServicesSection() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).services;
  const services = getServices(lang);

  return (
    <section
      id="services"
      className="relative border-b border-[var(--line)] bg-[var(--bg-elev)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            {ui.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            {ui.headingPart1} {ui.headingGold}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {ui.intro}
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.number}
              className="group rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg)] p-6 transition-colors hover:border-[var(--ink-muted)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="font-mono text-xs tracking-[0.2em] text-[var(--ink-muted)]">
                  /{service.number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {service.description}
              </p>

              <ul className="mt-5 grid gap-2 border-t border-[var(--line)] pt-4 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
