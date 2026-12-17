import { Award, Github, GraduationCap, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).about;

  return (
    <section
      id="about"
      className="relative border-b border-[var(--line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
            {ui.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            {ui.headingPart1} {ui.headingGold}
            {ui.headingPart2}
          </h2>
        </div>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Portrait + Education */}
          <div className="space-y-5 lg:col-span-5">
            <div className="group relative overflow-hidden rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)]">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_26%] transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--ink)]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      IT · Software Engineer · AI
                    </p>
                  </div>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)]/90 px-3 py-1.5 font-mono text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>@megamegi</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                    {ui.eduLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--ink)]">
                    {ui.eduDegree}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">{ui.eduInstitution}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio + Credentials */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] p-6">
              <p className="max-w-[62ch] text-base leading-relaxed text-[var(--ink)]">
                {ui.bio1Prefix}{' '}
                <strong className="font-semibold">{PROFILE.name}</strong>
                {ui.bio1Mid}{' '}
                <strong className="font-semibold">Telkom University</strong>
                {ui.bio1Suffix}
              </p>

              <p className="mt-3.5 max-w-[62ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {ui.bio2}
              </p>
            </div>

            <div className="rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="font-display text-base font-semibold text-[var(--ink)]">
                    {ui.credTitle}
                  </h3>
                </div>
                <Terminal className="h-4 w-4 text-[var(--ink-muted)]" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {ui.credentials.map((cred, idx) => (
                  <div
                    key={cred.title}
                    className="rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--ink-muted)]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                      0{idx + 1}
                    </p>
                    <h4 className="mt-1 font-display text-sm font-semibold text-[var(--ink)]">
                      {cred.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {cred.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
