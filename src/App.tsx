import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { PwaInstallPrompt } from './components/PwaInstallPrompt';
import { ServicesSection } from './components/ServicesSection';
import { LanguageProvider } from './context/LanguageContext';
import { usePerformanceMode } from './hooks/usePerformanceMode';

export function App() {
  const [loaded, setLoaded] = useState(false);
  const { isLiteMode, reason, toggleMode } = usePerformanceMode();

  const handlePreloaderDone = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0C0C0C] text-zinc-100">
        {!loaded && <Preloader onComplete={handlePreloaderDone} />}

        <Navbar isLiteMode={isLiteMode} onToggleMode={toggleMode} />
        <PwaInstallPrompt />

        <main>
          <HeroSection isLiteMode={isLiteMode} fallbackReason={reason} />
          <MarqueeStrip />
          <AboutSection />
          <ProjectsSection isLiteMode={isLiteMode} />
          <ServicesSection />
          <ContactSection />
        </main>
      </div>
    </LanguageProvider>
  );
}

export default App;
