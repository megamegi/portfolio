import { motion } from 'framer-motion';
import { Award, Github, GraduationCap, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).about;

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4A24E]">
              {ui.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {ui.headingPart1}{' '}
              <span className="text-metallic">{ui.headingGold}</span>
              {ui.headingPart2}
            </h2>

            {/* Portrait Card */}
            <div className="metallic-border group relative mt-6 overflow-hidden rounded-3xl bg-[#141416]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_26%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F0CA7A]">
                      IT · Software Engineer · AI
                    </p>
                  </div>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 backdrop-blur-md transition-colors hover:border-[#D4A24E]/60 hover:text-[#F0CA7A]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>@megamegi</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-zinc-400">
              {ui.bio1Prefix}{' '}
              <strong className="font-medium text-zinc-100">{PROFILE.name}</strong>
              {ui.bio1Mid}{' '}
              <strong className="font-medium text-zinc-100">
                Telkom University
              </strong>
              {ui.bio1Suffix}
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {ui.bio2}
            </p>

            {/* Education Card */}
            <div className="metallic-border mt-8 rounded-2xl bg-[#141416] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A24E]/30 bg-[#D4A24E]/10 text-[#F0CA7A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A24E]">
                    {ui.eduLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {ui.eduDegree}
                  </h3>
                  <p className="text-sm text-zinc-400">{ui.eduInstitution}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Credentials & Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/[0.08] bg-[#131315] p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#D4A24E]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {ui.credTitle}
                  </h3>
                </div>
                <Terminal className="h-4 w-4 text-zinc-500" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {ui.credentials.map((cred, idx) => (
                  <div
                    key={cred.title}
                    className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors duration-200 hover:border-[#D4A24E]/35 hover:bg-white/[0.04]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      0{idx + 1}
                    </p>
                    <h4 className="mt-1.5 font-display text-sm font-semibold text-zinc-100 group-hover:text-[#F0CA7A]">
                      {cred.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {cred.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
