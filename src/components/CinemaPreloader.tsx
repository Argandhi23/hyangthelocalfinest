import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HyangLockup } from './HyangEmblem';
import { EASE_HYANG } from '../lib/motionTokens';

interface CinemaPreloaderProps {
  onComplete: () => void;
}

/**
 * Quiet Cinema Shutter Preloader:
 * Displays only the authentic Gunungan + hyāng. lockup before both obsidian shutters part cleanly.
 */
export function CinemaPreloader({ onComplete }: CinemaPreloaderProps) {
  const [phase, setPhase] = useState<'hold' | 'done'>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'hold',
  );
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (phase === 'done') {
      onCompleteRef.current();
      return;
    }
    const timer = window.setTimeout(() => {
      setPhase('done');
      onCompleteRef.current();
    }, 820);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <AnimatePresence>
      {phase === 'hold' && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] flex flex-col"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.7 } }}
        >
          <motion.div
            className="h-1/2 w-full bg-[#0F0E0D]"
            initial={{ y: '0%' }}
            exit={{
              y: '-100%',
              transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
            }}
          />
          <motion.div
            className="h-1/2 w-full bg-[#0F0E0D]"
            initial={{ y: '0%' }}
            exit={{
              y: '100%',
              transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
            }}
          />

          <motion.div
            className="absolute inset-0 flex items-center justify-center px-6 text-[#F2EFE9]"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.44, ease: EASE_HYANG },
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.24, ease: 'easeIn' },
            }}
          >
            <HyangLockup tone="light" size="md" priority />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
