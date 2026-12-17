import { useState } from 'react';
import { Cpu, Github, Globe, Menu, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isLiteMode: boolean;
  onToggleMode: () => void;
}

export function Navbar({ isLiteMode, onToggleMode }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const ui = getUiText(lang).nav;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: ui.about, href: '#about' },
    { label: ui.projects, href: '#projects' },
    { label: ui.services, href: '#services' },
    { label: ui.contact, href: '#contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[var(--radius-s)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight text-[var(--ink)]"
        >
          <span className="h-7 w-7 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg-elev)]">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Language Switcher ID / EN */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg-elev)] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded-[4px] px-2 py-1 transition-colors ${
                lang === 'id'
                  ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-[4px] px-2 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub: megamegi"
            className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onToggleMode}
            title={isLiteMode ? ui.liteTooltip : ui.webglTooltip}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            {isLiteMode ? (
              <>
                <Cpu className="h-3.5 w-3.5" />
                <span>Lite</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>3D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-s)] border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-[var(--radius-s)] px-3 py-3 font-display text-base font-medium text-[var(--ink)] hover:bg-[var(--bg-elev)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] px-3 pt-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <Github className="h-4 w-4" />
              <span>@megamegi</span>
            </a>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              <Globe className="h-3.5 w-3.5" />
              {lang === 'id' ? 'Bahasa Indonesia' : 'English'}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
