import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { ComponentsShelf } from './components/ComponentsShelf';
import { PlayableHeadline } from './components/PlayableHeadline';
import { ContactFooter } from './components/ContactFooter';
import { ComingSoon } from './components/ComingSoon';
import { setupMagneticElements } from './utils/magnetic';

export function App() {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (showComingSoon) return;
    const cleanup = setupMagneticElements(document);
    return cleanup;
  }, [showComingSoon]);

  const handleOpenComingSoon = () => {
    setShowComingSoon(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleGoBack = () => {
    setShowComingSoon(false);
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (showComingSoon) {
    return <ComingSoon onGoBack={handleGoBack} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main>
        <Hero replayKey={replayKey} />
        <About />
        <Services />
        <Projects onOpenComingSoon={handleOpenComingSoon} />
        <ComponentsShelf />
        <PlayableHeadline />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
