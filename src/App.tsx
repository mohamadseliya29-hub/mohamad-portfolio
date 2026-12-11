import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { IntroOverlay } from './components/intro/IntroOverlay';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { CertificationsSection } from './components/certifications/CertificationsSection';
import { JourneySection } from './components/journey/JourneySection';
import { ContactSection } from './components/contact/ContactSection';
import { CreatorsRoom } from './components/easter-egg/CreatorsRoom';
import { usePrefersDark } from './hooks/usePrefersDark';

export type IntroPhase = 'loading' | 'playing' | 'done';

function App() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>('loading');
  const [introKey, setIntroKey] = useState(0);
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const { dark, toggle } = usePrefersDark();

  // Lock scroll while intro is playing
  useEffect(() => {
    if (introPhase !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introPhase]);

  const handleIntroComplete = useCallback(() => {
    setIntroPhase('done');
    // ensure we're at top when intro finishes
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setEasterEggOpen(false);
    setIntroPhase('loading');
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <div className="app-root">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      {introPhase !== 'done' && (
        <IntroOverlay
          key={introKey}
          onComplete={handleIntroComplete}
        />
      )}

      <Navbar
        onReplayIntro={replayIntro}
        dark={dark}
        onToggleTheme={toggle}
        introDone={introPhase === 'done'}
      />

      <main id="main-content">
        <HeroSection introDone={introPhase === 'done'} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer onOpenEasterEgg={() => setEasterEggOpen(true)} onReplayIntro={replayIntro} />

      <CreatorsRoom open={easterEggOpen} onClose={() => setEasterEggOpen(false)} />
    </div>
  );
}

export default App;
