import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Github, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isLiteMode: boolean;
  onToggleMode: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isLiteMode, onToggleMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white"
        >
          <span className="h-8 w-8 overflow-hidden rounded-full border border-[#D4A24E]/50 bg-[#141416] transition-transform duration-300 group-hover:scale-105">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-display text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-[#F0CA7A]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub: megamegi"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onToggleMode}
            title={
              isLiteMode
                ? 'Aktifkan mode 3D Interaktif'
                : 'Beralih ke Mode Ringan untuk perangkat low-end'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-300 transition-colors hover:border-[#D4A24E]/50 hover:text-[#F0CA7A]"
          >
            {isLiteMode ? (
              <>
                <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Lite</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[#D4A24E]" />
                <span>3D WebGL</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-gradient-to-r from-[#D4A24E] to-[#E6BC6E] px-4 py-1.5 font-display text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.03] sm:inline-flex"
          >
            Hire / Collab
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 font-display text-base font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-[#F0CA7A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
