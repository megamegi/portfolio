import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Server } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getServices, getUiText, type ServiceItem } from '../data/portfolioData';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'server':
      return <Server className="h-5 w-5" />;
    case 'code':
      return <Code2 className="h-5 w-5" />;
    case 'brain':
      return <BrainCircuit className="h-5 w-5" />;
    case 'database':
      return <Database className="h-5 w-5" />;
  }
}

export function ServicesSection() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).services;
  const services = getServices(lang);

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.07] bg-[#0F0F12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4A24E]">
            {ui.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {ui.headingPart1}{' '}
            <span className="text-metallic">{ui.headingGold}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {ui.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="metallic-border group rounded-3xl bg-[#141417] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4A24E]/30 bg-[#D4A24E]/10 text-[#F0CA7A] transition-colors group-hover:bg-[#D4A24E] group-hover:text-black">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="font-mono text-xs tracking-[0.24em] text-zinc-500">
                  /{service.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-white sm:text-2xl">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {service.description}
              </p>

              <ul className="mt-6 grid gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 font-mono text-[11px] text-zinc-300"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
