import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HYANG_INFO } from '../data/hyangData';
import { EASE_HYANG } from '../lib/motionTokens';
import {
  ArchitecturalCornerTicks,
  JogloArchitecturalSvg,
} from './HyangOrnaments';

interface StoryOpeningHeroProps {
  ready: boolean;
  onJumpMenu: () => void;
}

/**
 * Act I — Asymmetric Architectural Editorial Hero
 * Respects the native portrait proportion of Hyang's real Joglo facade on both laptop
 * and phone, animated with a crisp vertical shutter unveil, staggered masked typography,
 * and gentle scroll-linked depth parallax (zero zoomed/cropped widescreen distortion).
 */
export function StoryOpeningHero({ ready, onJumpMenu }: StoryOpeningHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const textY = useTransform(smooth, [0, 1], [0, -34]);
  const plateY = useTransform(smooth, [0, 1], [0, 38]);
  const imageDrift = useTransform(smooth, [0, 1], [1.0, 1.06]);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#0F0E0D] pb-14 pt-24 text-[#F2EFE9] sm:pb-18 sm:pt-28 lg:pb-16 lg:pt-24"
    >
      {/* Whisper-quiet architectural Joglo blueprint line in background negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-8 hidden text-[#F2EFE9]/[0.04] lg:block"
      >
        <JogloArchitecturalSvg
          animateOnView={false}
          showAccentDot={false}
          delay={0.28}
          className="h-auto w-[460px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sculptural Masked Typography & Manifesto */}
          <motion.div
            style={{ y: textY }}
            className="flex flex-col justify-center will-change-transform lg:col-span-6"
          >
            <h1 className="display-hero font-serif-editorial text-[#F5F2EB]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.88, delay: 0.08, ease: EASE_HYANG }}
                  className="block"
                >
                  Merayakan
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em] italic sm:pl-[0.38em]">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={ready ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.9, delay: 0.17, ease: EASE_HYANG }}
                  className="block"
                >
                  Pulang.
                </motion.span>
              </span>
            </h1>

            {/* Expanding Architectural Hairline */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE_HYANG }}
              className="mt-7 h-px w-16 origin-left bg-[#F2EFE9]/28 sm:mt-9"
            />

            {/* Manifesto Line */}
            <div className="mt-6 overflow-hidden sm:mt-7">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={
                  ready ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }
                }
                transition={{ duration: 0.8, delay: 0.34, ease: EASE_HYANG }}
                className="font-serif-editorial text-[1.45rem] italic leading-[1.24] text-[#F2EFE9]/82 sm:text-[1.85rem] lg:text-[2.1rem]"
              >
                {HYANG_INFO.manifestoMain}
              </motion.p>
            </div>

            {/* Quiet Action Row + Minimal Scroll Cue */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.72, delay: 0.44, ease: EASE_HYANG }}
              className="mt-8 flex items-center gap-7 sm:mt-10"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onJumpMenu}
                className="hyang-cta hyang-cta--invert group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F2EFE9]/30 px-5 py-2.5 text-[0.84rem] font-medium text-[#F2EFE9] transition-[border-color,transform] duration-300 hover:border-[#F2EFE9]"
              >
                <span aria-hidden="true" className="hyang-cta-fill" />
                <span className="hyang-cta-label-wrap">
                  <span className="hyang-cta-label hyang-cta-label--primary">
                    Buku Menu
                  </span>
                  <span
                    aria-hidden="true"
                    className="hyang-cta-label hyang-cta-label--clone text-[#0F0E0D]"
                  >
                    Buku Menu
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-colors duration-300 group-hover:text-[#0F0E0D]"
                  strokeWidth={1.65}
                />
              </motion.button>

              <span
                aria-hidden="true"
                className="relative block h-8 w-px overflow-hidden bg-[#F2EFE9]/20"
              >
                <span className="scroll-cue-drop absolute left-0 top-0 h-3 w-full bg-[#F2EFE9]/85" />
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Crisp Native-Proportion Joglo Facade Portrait with Curtain Unveil */}
          <motion.div
            style={{ y: plateY }}
            className="flex justify-center will-change-transform lg:col-span-5 lg:col-start-8 lg:justify-end"
          >
            <div className="relative w-full max-w-[440px] lg:max-w-[460px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE_HYANG }}
              >
                <ArchitecturalCornerTicks tone="light" className="-inset-2.5" />
              </motion.div>

              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={
                  ready
                    ? { clipPath: 'inset(0% 0% 0% 0%)' }
                    : { clipPath: 'inset(100% 0% 0% 0%)' }
                }
                transition={{ duration: 1.05, delay: 0.14, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full max-h-[72svh] bg-[#161513] will-change-[clip-path] sm:aspect-[828/1160] lg:max-h-[76svh]"
              >
                <motion.div
                  initial={{ scale: 1.1 }}
                  animate={ready ? { scale: 1 } : { scale: 1.1 }}
                  transition={{ duration: 1.2, delay: 0.14, ease: EASE_HYANG }}
                  className="h-full w-full"
                >
                  <picture className="block h-full w-full">
                    <source
                      media="(max-width: 767px)"
                      srcSet="/images/real/arch-facade-roof-sm.webp"
                      type="image/webp"
                    />
                    <motion.img
                      src="/images/real/arch-facade-roof.webp"
                      width={828}
                      height={1260}
                      alt="Fasad atap gelap Joglo Hyang dengan lambang merah dan pintu kayu hangat di Madiun"
                      fetchPriority="high"
                      decoding="async"
                      style={{ scale: imageDrift }}
                      className="h-full w-full object-cover object-top will-change-transform"
                    />
                  </picture>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
