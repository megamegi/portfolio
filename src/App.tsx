import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { CustomCursor } from './components/CustomCursor';
import { HudHeader, type ActiveView, type ThemeMode } from './components/HudHeader';
import { PwaInstallPrompt } from './components/PwaInstallPrompt';
import { WorksStage } from './components/WorksStage';
import { LanguageProvider } from './context/LanguageContext';

export function App() {
  const [view, setView] = useState<ActiveView>('works');
  const [exiting, setExiting] = useState(false);
  const [wipeKey, setWipeKey] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [bootPct, setBootPct] = useState(0);
  const [bootDone, setBootDone] = useState(false);

  // Unified shutter transition when switching between Works / About / Contact
  const navigateTo = useCallback(
    (next: ActiveView) => {
      if (next === view || exiting) return;
      setExiting(true);
      setWipeKey((k) => k + 1);
      window.setTimeout(() => {
        setView(next);
        setExiting(false);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 155);
    },
    [view, exiting]
  );

  // Snappy ~520ms Eugene-style viewfinder preloader (000 / 100)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBootDone(true);
      return;
    }
    const start = performance.now();
    const duration = 520;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setBootPct(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setBootDone(true), 90);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0b0b' : '#b9b9b9');
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'l' || e.key === 'L') {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <div className="paper-grain min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)]">
        <CustomCursor />

        {/* Subtle 2px top accent wipe on route transitions */}
        {wipeKey > 0 && (
          <div
            key={wipeKey}
            aria-hidden="true"
            className="accent-wipe pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)]"
          />
        )}

        {/* Fast Viewfinder Preloader (000 / 100) */}
        {!bootDone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--paper)]">
            <div className="relative flex h-24 w-48 flex-col items-center justify-center">
              <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[var(--ink)]" />
              <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[var(--ink)]" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[var(--ink)]" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[var(--ink)]" />
              <p className="hud-lab text-[var(--ink)]">
                {String(bootPct).padStart(3, '0')} / 100
              </p>
              <p className="hud-lab mt-1 text-[var(--mute)]">MEGA BUNAWI</p>
            </div>
          </div>
        )}

        <HudHeader
          view={view}
          onChangeView={navigateTo}
          theme={theme}
          onToggleTheme={() => setTheme((p) => (p === 'dark' ? 'light' : 'dark'))}
        />

        <PwaInstallPrompt />

        <main
          id="main-content"
          key={view}
          className={exiting ? 'page-shutter-out' : 'page-shutter-in'}
        >
          {view === 'works' && <WorksStage />}
          {view === 'about' && <AboutView onNavigate={navigateTo} />}
          {view === 'contact' && <ContactView />}
        </main>
      </div>
    </LanguageProvider>
  );
}

export default App;
