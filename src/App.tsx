import { useCallback, useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import { LenisProvider } from './components/LenisProvider';
import { useLenisControl } from './lib/lenisContext';
import { CinemaPreloader } from './components/CinemaPreloader';
import { Navigation } from './components/Navigation';
import { StoryOpeningHero } from './components/StoryOpeningHero';
import { DayStoryStoryboard } from './components/DayStoryStoryboard';
import { MenuPdfSection } from './components/MenuPdfSection';
import { VisitAndFooter } from './components/VisitAndFooter';
import { MenuBookModal } from './components/MenuBookModal';
import { JogloSectionBridge } from './components/HyangOrnaments';
import { initVisitTracker, trackVisitAction } from './lib/visitTracker';

function HyangExperience() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuBookOpen, setMenuBookOpen] = useState(false);
  const [menuBookPage, setMenuBookPage] = useState(1);
  const { scrollTo } = useLenisControl();

  const { scrollYProgress } = useScroll();
  const smoothBar = useSpring(scrollYProgress, { stiffness: 180, damping: 32 });

  useEffect(() => {
    initVisitTracker();
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      scrollTo(`#${sectionId}`, sectionId === 'beranda' ? 0 : -12);
    },
    [scrollTo],
  );

  const handleOpenMenuBook = useCallback((initialPage = 1) => {
    trackVisitAction('Buka Buku Menu');
    setMenuBookPage(initialPage);
    setMenuBookOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0F0E0D] text-[#F2EFE9]">
      {/* Whisper-thin vermilion scroll hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothBar }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#B63B35]"
      />

      <CinemaPreloader onComplete={handlePreloaderComplete} />

      <Navigation ready={preloaderDone} onNavigate={handleNavigate} />

      <main>
        <StoryOpeningHero
          ready={preloaderDone}
          onJumpMenu={() => handleOpenMenuBook(1)}
        />

        <JogloSectionBridge
          topColor="transparent"
          bottomColor="#F5F2EB"
          strokeTone="dark"
          variant="gable"
          className="-mt-[54px] sm:-mt-[74px] lg:mt-0 lg:bg-[#0F0E0D]"
        />

        <DayStoryStoryboard />

        <JogloSectionBridge
          topColor="#0F0E0D"
          bottomColor="#F5F2EB"
          strokeTone="dark"
          variant="gable"
        />

        <MenuPdfSection onOpenMenuBook={handleOpenMenuBook} />

        <JogloSectionBridge
          topColor="#F5F2EB"
          bottomColor="#0F0E0D"
          strokeTone="light"
          variant="inverted"
        />
      </main>

      <VisitAndFooter />

      <AnimatePresence>
        {menuBookOpen && (
          <MenuBookModal
            key={menuBookPage}
            initialPage={menuBookPage}
            onClose={() => setMenuBookOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <HyangExperience />
      </LenisProvider>
    </MotionConfig>
  );
}

export default App;
