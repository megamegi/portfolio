import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).contact;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="relative bg-[var(--bg)] pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[var(--radius-l)] border border-[var(--line)] bg-[var(--bg-elev)] p-7 sm:p-11">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                {ui.eyebrow}
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
                {ui.headingPart1} {ui.headingGold}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {ui.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] bg-[var(--accent)] px-5 py-3 font-display text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{ui.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>
                        {ui.copyEmail}: {PROFILE.email}
                      </span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-display text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{ui.sendEmail}</span>
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-display text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-display text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="space-y-2.5 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                {ui.profilesLabel}
              </p>
              {PROFILE.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--ink-muted)]"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {social.label}
                    </p>
                    <p className="font-mono text-xs text-[var(--ink-muted)]">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name}. {ui.footerText}
          </p>
          <p className="font-mono">{PROFILE.location}</p>
        </footer>
      </div>
    </section>
  );
}
