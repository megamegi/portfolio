import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { RollText } from './RollText';

export type ActiveView = 'works' | 'about' | 'contact';
export type ThemeMode = 'dark' | 'light';

interface HudHeaderProps {
  view: ActiveView;
  onChangeView: (view: ActiveView) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

function useBandungClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} WIB`);
      } catch {
        const d = new Date();
        setTime(`${d.toTimeString().slice(0, 8)} WIB`);
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function HudHeader({
  view,
  onChangeView,
  theme,
  onToggleTheme,
}: HudHeaderProps) {
  const { lang, setLang } = useLanguage();
  const clock = useBandungClock();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);

  const isEn = lang === 'en';

  const closeMenuAnimated = () => {
    if (!menuOpen || menuClosing) return;
    setMenuClosing(true);
    window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 175);
  };

  const handleNav = (next: ActiveView) => {
    onChangeView(next);
    if (menuOpen) closeMenuAnimated();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        view === 'works'
          ? 'bg-transparent'
          : 'border-b border-[var(--rule)] bg-[var(--paper)]/92 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto grid h-14 max-w-[1440px] grid-cols-6 items-center gap-4 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* Cols 1-3: Brand / Back to Works */}
        <div className="col-span-2 flex items-center gap-2 sm:col-span-3 lg:col-span-3">
          {view === 'works' ? (
            <button
              type="button"
              onClick={() => handleNav('works')}
              className="group flex items-center gap-2 text-left"
            >
              <span className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[var(--rule)]">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_25%]"
                />
              </span>
              <span className="leading-tight">
                <span className="hud-lab block font-medium text-[var(--ink)]">
                  {PROFILE.name}
                </span>
                <span className="hud-lab hidden text-[var(--mute)] sm:block">
                  IT · SOFTWARE · AI
                </span>
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('works')}
              className="hud-lab inline-flex items-center gap-2 text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span>←</span>
              <span>{isEn ? 'BACK TO WORKS' : 'KEMBALI KE PROYEK'}</span>
            </button>
          )}
        </div>

        {/* Cols 4-6: Live Status + Bandung WIB Clock */}
        <div className="hidden items-center gap-3 lg:col-span-4 lg:flex">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--status)]" />
            <span className="hud-lab text-[var(--ink)]">
              {isEn ? 'AVAILABLE FOR ROLES' : 'TERBUKA UNTUK KERJA'}
            </span>
          </span>
          <span className="hud-lab text-[var(--mute)]">/</span>
          <span className="hud-lab text-[var(--mute)]">{clock || 'WIB'}</span>
        </div>

        {/* Cols 8-12: Controls + Nav */}
        <div className="col-span-4 flex items-center justify-end gap-1.5 sm:col-span-3 sm:gap-3 lg:col-span-5">
          {/* Lights On / Off (visible right on mobile & desktop dashboard!) */}
          <button
            type="button"
            onClick={onToggleTheme}
            title="Shortcut: L"
            className="hud-lab group inline-flex shrink-0 border border-[var(--rule)] px-2 py-1 text-[9.5px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:px-2.5 sm:text-[10.5px] sm:text-[var(--mute)] sm:hover:text-[var(--ink)]"
          >
            <RollText text={theme === 'dark' ? 'LIGHTS ON' : 'LIGHTS OFF'} />
          </button>

          {/* ID / EN */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex shrink-0 items-center border border-[var(--rule)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`hud-lab px-1.5 py-0.5 transition-colors ${
                lang === 'id'
                  ? 'bg-[var(--ink)] text-[var(--paper)]'
                  : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`hud-lab px-1.5 py-0.5 transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--ink)] text-[var(--paper)]'
                  : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Desktop View Links */}
          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`hud-lab group hidden px-2 py-1 transition-colors md:inline-flex ${
              view === 'about'
                ? 'text-[var(--accent)] underline underline-offset-4'
                : 'text-[var(--ink)] hover:text-[var(--accent)]'
            }`}
          >
            <RollText text={isEn ? 'ABOUT' : 'TENTANG'} />
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hud-lab group hidden px-3 py-1 transition-colors md:inline-flex ${
              view === 'contact'
                ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                : 'bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]'
            }`}
          >
            <RollText text={isEn ? 'CONTACT' : 'KONTAK'} />
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => (menuOpen ? closeMenuAnimated() : setMenuOpen(true))}
            aria-label="Toggle Menu"
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] text-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer with smooth open/close shutter animation */}
      {menuOpen && (
        <div
          className={`border-t border-[var(--rule)] bg-[var(--paper)] px-5 py-5 md:hidden ${
            menuClosing ? 'drawer-close' : 'drawer-open'
          }`}
        >
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNav('works')}
              className={`text-left font-display text-2xl font-medium tracking-tight ${
                view === 'works' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
              }`}
            >
              01 / {isEn ? 'Selected Works' : 'Proyek Pilihan'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className={`text-left font-display text-2xl font-medium tracking-tight ${
                view === 'about' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
              }`}
            >
              02 / {isEn ? 'About & Capabilities' : 'Tentang & Keahlian'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`text-left font-display text-2xl font-medium tracking-tight ${
                view === 'contact' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
              }`}
            >
              03 / {isEn ? 'Contact' : 'Kontak'}
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--rule)] pt-4">
            <button
              type="button"
              onClick={onToggleTheme}
              className="hud-lab border border-[var(--rule)] px-3 py-1.5 text-[var(--ink)]"
            >
              {theme === 'dark' ? 'LIGHTS ON' : 'LIGHTS OFF'}
            </button>
            <span className="hud-lab text-[var(--mute)]">{clock}</span>
          </div>
        </div>
      )}
    </header>
  );
}
