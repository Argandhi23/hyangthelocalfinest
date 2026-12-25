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
 * Act I — Responsive Architectural Editorial Hero
 * - Mobile (< lg): Full-bleed edge-to-edge 100svh portrait showcase of Hyang's real Joglo facade
 *   (roof crest, glowing wooden doorway, and foliage) anchored by bottom editorial typography.
 * - Desktop (lg+): Asymmetric 12-column editorial spread with sculptural typography on the left
 *   and a framed native-proportion architectural portrait on the right.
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

  const textY = useTransform(smooth, [0, 1], [0, -28]);
  const plateY = useTransform(smooth, [0, 1], [0, 24]);
  const imageDrift = useTransform(smooth, [0, 1], [1.0, 1.07]);

  return (
    <section
      id="beranda"
      ref={heroRef}
      className="relative flex min-h-svh w-full flex-col justify-end overflow-hidden bg-[#0F0E0D] pb-20 pt-24 text-[#F2EFE9] sm:pb-24 lg:justify-center lg:pb-16 lg:pt-24"
    >
      {/* Whisper-quiet architectural Joglo blueprint line in desktop negative space */}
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

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12 lg:gap-12">
          {/* Typography & Manifesto — Bottom-anchored over full-bleed photo on mobile, left column on desktop */}
          <motion.div
            style={{ y: textY }}
            className="relative z-20 flex flex-col justify-end will-change-transform lg:col-span-6 lg:justify-center"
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
              className="mt-5 h-px w-14 origin-left bg-[#F2EFE9]/35 sm:mt-8 sm:w-16"
            />

            {/* Manifesto Line */}
            <div className="mt-4 overflow-hidden sm:mt-7">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={
                  ready ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }
                }
                transition={{ duration: 0.8, delay: 0.34, ease: EASE_HYANG }}
                className="font-serif-editorial text-[1.28rem] italic leading-[1.24] text-[#F2EFE9]/88 sm:text-[1.85rem] lg:text-[2.1rem] lg:text-[#F2EFE9]/82"
              >
                {HYANG_INFO.manifestoMain}
              </motion.p>
            </div>

            {/* Action Row + Minimal Scroll Pulse */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.72, delay: 0.44, ease: EASE_HYANG }}
              className="mt-6 flex items-center justify-between gap-6 sm:mt-10 lg:justify-start lg:gap-7"
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onJumpMenu}
                className="hyang-cta hyang-cta--invert group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F2EFE9]/38 bg-[#0F0E0D]/42 px-5 py-2.5 text-[0.84rem] font-medium text-[#F5F2EB] backdrop-blur-xs transition-[border-color,transform] duration-300 hover:border-[#F2EFE9] lg:border-[#F2EFE9]/30 lg:bg-transparent lg:backdrop-blur-none"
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
                className="relative block h-8 w-px overflow-hidden bg-[#F2EFE9]/28 lg:bg-[#F2EFE9]/20"
              >
                <span className="scroll-cue-drop absolute left-0 top-0 h-3 w-full bg-[#F2EFE9]/90" />
              </span>
            </motion.div>
          </motion.div>

          {/* Architectural Portrait — Full-bleed edge-to-edge on mobile, framed right column on desktop */}
          <motion.div
            style={{ y: plateY }}
            className="absolute -inset-y-6 inset-x-0 z-0 will-change-transform lg:static lg:inset-auto lg:z-10 lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end"
          >
            <div className="relative h-full w-full lg:h-auto lg:max-w-[460px]">
              {/* Corner registration ticks on desktop frame only */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE_HYANG }}
                className="hidden lg:block"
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
                transition={{ duration: 1.05, delay: 0.12, ease: EASE_HYANG }}
                className="photo-frame h-full w-full bg-[#161513] will-change-[clip-path] lg:aspect-[828/1160] lg:h-auto lg:max-h-[76svh]"
              >
                <motion.div
                  initial={{ scale: 1.09 }}
                  animate={ready ? { scale: 1 } : { scale: 1.09 }}
                  transition={{ duration: 1.2, delay: 0.12, ease: EASE_HYANG }}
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
                      className="h-full w-full object-cover object-[50%_18%] will-change-transform lg:object-top"
                    />
                  </picture>
                </motion.div>

                {/* Mobile-only architectural top & bottom readability veil */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 lg:hidden"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,14,13,0.72) 0%, rgba(15,14,13,0.12) 20%, rgba(15,14,13,0.06) 44%, rgba(15,14,13,0.68) 72%, rgba(15,14,13,0.96) 100%)',
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
