import { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getUiText } from '../data/portfolioData';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PwaInstallPrompt() {
  const { lang } = useLanguage();
  const ui = getUiText(lang).pwa;

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  return (
    <>
      {isOffline && (
        <div className="fixed left-1/2 top-16 z-50 flex -translate-x-1/2 items-center gap-2 border border-[var(--accent)] bg-[var(--paper-elev)] px-4 py-2 hud-lab text-[var(--ink)]">
          <WifiOff className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>{ui.offline}</span>
        </div>
      )}

      {!isInstalled && !dismissed && deferredPrompt && (
        <div className="fixed bottom-5 right-5 z-40 w-[calc(100%-2.5rem)] max-w-xs border border-[var(--rule)] bg-[var(--paper-elev)] p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--rule)] bg-[var(--paper)] text-[var(--accent)]">
                <Smartphone className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-medium text-[var(--ink)]">
                  {ui.installTitle}
                </p>
                <p className="text-xs text-[var(--mute)]">{ui.installDesc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss install banner"
              className="p-1 text-[var(--mute)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleInstallClick}
              className="hud-lab inline-flex flex-1 items-center justify-center gap-1.5 bg-[var(--accent)] px-3 py-2 text-[var(--on-accent)] hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.installBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="hud-lab border border-[var(--rule)] bg-[var(--paper)] px-3 py-2 text-[var(--mute)] hover:text-[var(--ink)]"
            >
              {ui.laterBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
