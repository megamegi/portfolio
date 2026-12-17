import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0C0C0C] pt-24 pb-16"
    >
      {/* Subtle architectural grid + zero-blur ambient radial accents (iOS 60fps safe) */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute -top-24 left-0 h-[28rem] w-[28rem] rounded-full sm:left-1/4"
        style={{
          background:
            'radial-gradient(circle, rgba(212,162,78,0.14) 0%, transparent 68%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full sm:right-1/4"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 68%)',
        }}
      />

      {/* Interactive 3D Object / Lite Fallback */}
      <HeroScene3D isLiteMode={isLiteMode} />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A24E]/30 bg-[#D4A24E]/10 px-3.5 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F0CA7A]">
              {ui.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {ui.titlePart1}{' '}
            <span className="text-metallic">{ui.titleGold}</span>{' '}
            {ui.titlePart2}{' '}
            <span className="text-chrome">{ui.titleChrome}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {ui.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4A24E] to-[#E9C174] px-6 py-3.5 font-display text-sm font-semibold text-black shadow-[0_0_30px_rgba(212,162,78,0.28)] transition-all duration-200 hover:scale-[1.03]"
            >
              <span>{ui.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-display text-sm font-medium text-zinc-100 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
            >
              <span>{ui.ctaSecondary}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Meta badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4A24E]" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
              {ui.metaCert}
            </span>
            {fallbackReason && (
              <span className="text-zinc-500">· {fallbackReason}</span>
            )}
          </motion.div>
        </div>

        {/* Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {ui.highlights.map((item) => (
            <div
              key={item.label}
              className="glass-panel rounded-2xl px-4 py-4 sm:px-5"
            >
              <p className="font-display text-2xl font-bold text-[#F0CA7A] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500">
          {ui.scrollCue}
        </span>
        <div className="h-7 w-[1px] bg-gradient-to-b from-[#D4A24E] to-transparent" />
      </div>
    </section>
  );
}
