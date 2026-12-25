import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HYANG_INFO } from '../data/hyangData';
import { EASE_HYANG } from '../lib/motionTokens';
import { ArchitecturalCornerTicks } from './HyangOrnaments';

interface StoryOpeningHeroProps {
  ready: boolean;
  onJumpMenu: () => void;
}

/**
 * Act I — Scroll-Expanding Cinema Doorway
 * Pure Instrument Serif split title framing Hyang's real evening Joglo entrance;
 * scrolling on both phone and desktop widens the aperture edge-to-edge.
 */
export function StoryOpeningHero({ ready, onJumpMenu }: StoryOpeningHeroProps) {
  const runwayRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.4,
  });

  const insetY = useTransform(smooth, [0, 0.72], [14, 0]);
  const insetX = useTransform(smooth, [0, 0.72], [17, 0]);
  const frameClip = useTransform(
    [insetY, insetX],
    ([y, x]) => `inset(${y}% ${x}% ${y}% ${x}%)`,
  );
  const imgScale = useTransform(smooth, [0, 1], [1.12, 1.0]);
  const ticksOpacity = useTransform(smooth, [0, 0.32], [1, 0]);

  const topTitleY = useTransform(smooth, [0, 0.56], ['0%', '-115%']);
  const bottomTitleY = useTransform(smooth, [0, 0.56], ['0%', '115%']);
  const titleOpacity = useTransform(smooth, [0, 0.5], [1, 0]);

  const insideOpacity = useTransform(smooth, [0.56, 0.86], [0, 1]);
  const insideY = useTransform(smooth, [0.56, 0.86], [22, 0]);
  const actionOpacity = useTransform(smooth, [0, 0.25], [1, 0]);

  return (
    <section
      id="beranda"
      ref={runwayRef}
      className="relative h-[170svh] w-full bg-[#0F0E0D] text-[#F2EFE9] sm:h-[185svh]"
    >
      <div className="sticky top-0 flex h-svh w-full flex-col justify-between overflow-hidden">
        {/* Expanding Full-Bleed Aperture */}
        <motion.div
          style={{ clipPath: frameClip }}
          className="absolute inset-0 z-10 overflow-hidden bg-[#161513] will-change-[clip-path]"
        >
          <picture className="block h-full w-full">
            <source
              media="(max-width: 767px)"
              srcSet="/images/real/arch-hero-pendopo-sm.webp"
              type="image/webp"
            />
            <motion.img
              src="/images/real/arch-hero-pendopo.webp"
              width={828}
              height={1027}
              alt="Interior pendopo Joglo Hyang Madiun dengan lampu gantung antik dan kaso kayu"
              fetchPriority="high"
              decoding="async"
              style={{ scale: imgScale }}
              className="h-full w-full object-cover object-center will-change-transform"
            />
          </picture>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,14,13,0.44) 0%, rgba(15,14,13,0.12) 46%, rgba(15,14,13,0.72) 100%)',
            }}
          />
        </motion.div>

        {/* Architectural Corner Registration Marks framing the initial doorway */}
        <motion.div
          style={{ opacity: ticksOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14%_17%] z-10"
        >
          <ArchitecturalCornerTicks tone="light" className="-inset-2.5" />
        </motion.div>

        {/* Quiet Sculptural Split Typography */}
        <div className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between px-5 pb-9 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:px-14">
          <motion.div
            style={{ y: topTitleY, opacity: titleOpacity }}
            className="will-change-transform"
          >
            <h1 className="display-hero overflow-hidden font-serif-editorial text-[#F5F2EB]">
              <motion.span
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE_HYANG }}
                className="block"
              >
                Merayakan
              </motion.span>
            </h1>
          </motion.div>

          <motion.div
            style={{ y: bottomTitleY, opacity: titleOpacity }}
            className="flex items-end justify-between gap-4 will-change-transform"
          >
            {/* Minimal wordless scroll pulse */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: actionOpacity }}
              initial={{ opacity: 0, y: 8 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE_HYANG }}
              className="pb-1"
            >
              <span className="relative block h-9 w-px overflow-hidden bg-[#F2EFE9]/22">
                <span className="scroll-cue-drop absolute left-0 top-0 h-3 w-full bg-[#F2EFE9]/85" />
              </span>
            </motion.div>

            <div className="flex flex-col items-end text-right">
              <div className="display-hero overflow-hidden font-serif-editorial italic text-[#F5F2EB]">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.9, delay: 0.18, ease: EASE_HYANG }}
                  className="block"
                >
                  Pulang.
                </motion.span>
              </div>

              <motion.div
                style={{ opacity: actionOpacity }}
                initial={{ opacity: 0, y: 8 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.65, delay: 0.32, ease: EASE_HYANG }}
                className="pointer-events-auto mt-5"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={onJumpMenu}
                  className="editorial-link group cursor-pointer text-[0.86rem] text-[#F2EFE9]/84 transition-colors hover:text-[#F5F2EB]"
                >
                  <span>Buku Menu</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    strokeWidth={1.6}
                  />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Single Manifesto Line once full-bleed */}
        <motion.div
          style={{ opacity: insideOpacity, y: insideY }}
          className="pointer-events-none absolute inset-x-0 bottom-11 z-20 mx-auto max-w-[1400px] px-5 sm:bottom-16 sm:px-8 lg:px-14"
        >
          <p className="font-serif-editorial text-[2rem] italic leading-[1.08] text-[#F5F2EB] sm:text-[3.1rem] lg:text-[3.6rem]">
            {HYANG_INFO.manifestoMain}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
