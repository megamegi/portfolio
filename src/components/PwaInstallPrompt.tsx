import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PwaInstallPrompt() {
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
      {/* Subtle Offline Toast */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-amber-500/40 bg-[#141416]/95 px-4 py-2 font-mono text-xs text-amber-300 shadow-lg backdrop-blur-md"
          >
            <WifiOff className="h-3.5 w-3.5" />
            <span>Mode Offline Aktif — Konten dimuat dari cache PWA</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Install App Floating Card */}
      <AnimatePresence>
        {!isInstalled && !dismissed && deferredPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="metallic-border glass-panel fixed bottom-5 right-5 z-40 w-[calc(100%-2.5rem)] max-w-xs rounded-2xl p-4 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A24E]/40 bg-[#D4A24E]/15 text-[#F0CA7A]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Install Portfolio App
                  </p>
                  <p className="text-xs text-zinc-400">
                    Akses cepat &amp; offline langsung dari home screen.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Tutup banner install"
                className="rounded-lg p-1 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4A24E] to-[#E9C174] px-3.5 py-2 font-display text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Install PWA</span>
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-zinc-400 transition-colors hover:text-zinc-200"
              >
                Nanti
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
