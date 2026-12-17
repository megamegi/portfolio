import { useState } from 'react';
import { motion } from 'framer-motion';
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
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#0C0C0C] pt-24 pb-12 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[34rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,162,78,0.14) 0%, transparent 68%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="metallic-border rounded-3xl bg-[#131316] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4A24E]">
                {ui.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {ui.headingPart1}{' '}
                <span className="text-metallic">{ui.headingGold}</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {ui.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4A24E] to-[#E9C174] px-6 py-3.5 font-display text-sm font-semibold text-black shadow-[0_0_28px_rgba(212,162,78,0.28)] transition-transform duration-200 hover:scale-[1.03]"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 font-display text-sm font-medium text-zinc-100 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{ui.sendEmail}</span>
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 font-display text-sm font-medium text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 font-display text-sm font-medium text-zinc-100 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {ui.profilesLabel}
              </p>
              {PROFILE.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-[#D4A24E]/45 hover:bg-white/[0.05]"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-white group-hover:text-[#F0CA7A]">
                      {social.label}
                    </p>
                    <p className="font-mono text-xs text-zinc-400">{social.handle}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F0CA7A]" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name}. {ui.footerText}
          </p>
          <p className="font-mono text-zinc-600">{PROFILE.location}</p>
        </footer>
      </div>
    </section>
  );
}
