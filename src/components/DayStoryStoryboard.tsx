import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { HYANG_INFO, SWARGI_LOTS } from '../data/hyangData';
import { EASE_HYANG } from '../lib/motionTokens';
import { HyangEmblem, HyangPhotoStamp } from './HyangEmblem';
import {
  CoffeeRitualSvg,
  JogloArchitecturalSvg,
  JogloEveningStudySvg,
  JogloInlineDivider,
  KawungDiamondSvg,
} from './HyangOrnaments';

const CRAFT_WORDS = HYANG_INFO.craftQuote.split(' ');

function InkWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.25);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.24em] inline-block">
      {word}
    </motion.span>
  );
}

/**
 * Act II — Architectural Editorial Storyboard ("Satu Hari di Hyang")
 * Grounded in Hyang's official ARCHITECTURE series; every gallery frame carries the
 * unified crimson hyāng. stamp for consistent visual authority.
 */
export function DayStoryStoryboard() {
  const storyRef = useRef<HTMLDivElement>(null);
  const pagiRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const senjaRef = useRef<HTMLDivElement>(null);
  const malamRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: masterScroll } = useScroll({
    target: storyRef,
    offset: ['start 75%', 'end 68%'],
  });
  const smoothMaster = useSpring(masterScroll, { stiffness: 90, damping: 26 });

  const bgColor = useTransform(
    smoothMaster,
    [0, 0.3, 0.5, 0.6, 1],
    ['#F5F2EB', '#F5F2EB', '#EAE5DC', '#0F0E0D', '#0F0E0D'],
  );
  const inkColor = useTransform(
    smoothMaster,
    [0, 0.52, 0.59, 1],
    ['#171513', '#171513', '#F2EFE9', '#F2EFE9'],
  );

  // Scene 01 (09.00): Opposing vertical gallery parallax
  const { scrollYProgress: pagiScroll } = useScroll({
    target: pagiRef,
    offset: ['start end', 'end start'],
  });
  const pagiSmooth = useSpring(pagiScroll, { stiffness: 95, damping: 26 });
  const facadeY = useTransform(pagiSmooth, [0, 1], [30, -36]);
  const verandaY = useTransform(pagiSmooth, [0, 1], [-14, 32]);

  // Scene 02 (14.00): Asymmetric bar diptych drift
  const { scrollYProgress: barScroll } = useScroll({
    target: barRef,
    offset: ['start end', 'end start'],
  });
  const barSmooth = useSpring(barScroll, { stiffness: 95, damping: 26 });
  const barMainY = useTransform(barSmooth, [0, 1], [24, -24]);
  const barSideY = useTransform(barSmooth, [0, 1], [-16, 28]);

  // Scene 03 (17.00 -> 21.00): Grounded Evening Architectural Diptych
  const { scrollYProgress: senjaScroll } = useScroll({
    target: senjaRef,
    offset: ['start end', 'end start'],
  });
  const senjaSmooth = useSpring(senjaScroll, { stiffness: 95, damping: 26 });
  const senjaLeftY = useTransform(senjaSmooth, [0, 1], [22, -24]);
  const senjaRightY = useTransform(senjaSmooth, [0, 1], [-14, 28]);

  // Scene 04: Quote ink illumination & monumental Joglo backdrop parallax
  const { scrollYProgress: malamScroll } = useScroll({
    target: malamRef,
    offset: ['start 84%', 'end 52%'],
  });
  const malamSmooth = useSpring(malamScroll, { stiffness: 115, damping: 28 });
  const jogloBackdropY = useTransform(malamSmooth, [0, 1], [34, -34]);

  return (
    <motion.div
      id="cerita"
      ref={storyRef}
      style={{ backgroundColor: bgColor, color: inkColor }}
      className="relative"
    >
      {/* ═══════════════════════════════════════════════════════════════
          09.00 — PAGI (Asymmetric Architectural Editorial Spread)
         ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={pagiRef}
        className="relative overflow-hidden py-20 sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Quiet typography + elevated Joglo architectural drawing + sunlit sawah window */}
            <div className="flex flex-col lg:col-span-5">
              <div className="flex items-end justify-between gap-4">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 0.58, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: EASE_HYANG }}
                  className="tabular-nums text-[0.82rem]"
                >
                  09.00
                </motion.span>

                <JogloArchitecturalSvg
                  className="h-auto w-40 opacity-68 sm:w-48"
                  delay={0.08}
                />
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, delay: 0.06, ease: EASE_HYANG }}
                className="display-section mt-5 font-serif-editorial"
              >
                Pagi yang tenang di tepi sawah.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 0.76, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EASE_HYANG }}
                className="mt-6 max-w-[36ch] text-[0.98rem] leading-[1.72]"
              >
                Ruang singgah dalam arsitektur Joglo — lapang, teduh, jauh dari
                riuh kota.
              </motion.p>

              <motion.div
                style={{ y: verandaY }}
                className="mt-14 will-change-transform sm:mt-24 lg:mt-32"
              >
                <motion.div
                  initial={{ clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.85 }}
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.9, ease: EASE_HYANG }}
                  className="photo-frame aspect-[4/5] w-full max-w-[460px]"
                >
                  <HyangPhotoStamp />
                  <img
                    src="/images/real/arch-window-sawah.webp"
                    width={828}
                    height={1030}
                    alt="Jendela kayu terbuka menghadap hamparan sawah hijau dengan meja dan kursi rotan di pagi hari"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right column: Full Joglo interior dining hall in natural 4:5 portrait */}
            <motion.div
              style={{ y: facadeY }}
              className="will-change-transform lg:col-span-5 lg:col-start-8 lg:mt-16"
            >
              <motion.div
                initial={{ clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.85 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.95, delay: 0.08, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full"
              >
                <HyangPhotoStamp />
                <img
                  src="/images/real/arch-hero-pendopo.webp"
                  width={828}
                  height={1027}
                  alt="Interior ruang makan Joglo Hyang dengan lampu gantung antik, kaso kayu ekspos, dan jendela kayu"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Joglo Seam between 09.00 Pagi and 14.00 Meja Seduh */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <JogloInlineDivider tone="dark" />
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          14.00 — MEJA SEDUH (Asymmetric Bar Diptych + Craft Triptych)
         ═══════════════════════════════════════════════════════════════ */}
      <section ref={barRef} className="py-20 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-6 pb-12 sm:pb-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="tabular-nums text-[0.82rem] opacity-58">
                14.00
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, ease: EASE_HYANG }}
                className="display-section mt-3 font-serif-editorial"
              >
                Meja seduh terbuka.
              </motion.h2>
            </div>

            <div className="flex items-end justify-between gap-6 lg:col-span-5 lg:col-start-8">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 0.74, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE_HYANG }}
                className="max-w-[34ch] text-[0.95rem] leading-[1.7]"
              >
                Seduhan harian bersama{' '}
                <span className="font-medium opacity-100">
                  @thehiddenswargi.coffee
                </span>{' '}
                dan{' '}
                <span className="font-medium opacity-100">
                  @swargi.roasters
                </span>
                .
              </motion.p>

              <CoffeeRitualSvg
                className="h-16 w-16 shrink-0 opacity-75 sm:h-20 sm:w-20"
                delay={0.1}
              />
            </div>
          </div>

          {/* Focal Diptych */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              style={{ y: barMainY }}
              className="will-change-transform lg:col-span-7"
            >
              <motion.div
                initial={{ clipPath: 'inset(9% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full"
              >
                <HyangPhotoStamp />
                <img
                  src="/images/real/arch-coffee-bar.webp"
                  width={828}
                  height={1030}
                  alt="Meja open coffee bar dengan dinding glass-block terang, mesin espresso, dan kabinet kayu jati"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </motion.div>

            <motion.div
              style={{ y: barSideY }}
              className="will-change-transform lg:col-span-4 lg:col-start-9 lg:mt-28"
            >
              <motion.div
                initial={{ clipPath: 'inset(9% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, delay: 0.08, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full"
              >
                <HyangPhotoStamp compact />
                <img
                  src="/images/real/arch-espresso-craft.webp"
                  width={828}
                  height={1025}
                  alt="Detail mesin espresso dan grinder di bawah kanopi anyaman rotan hangat"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Minimal 3-Photo Architectural Craft Triptych */}
          <div className="no-scrollbar mt-12 flex gap-5 overflow-x-auto pb-2 sm:mt-20 sm:grid sm:grid-cols-3 sm:gap-7 sm:overflow-visible">
            {[
              {
                src: '/images/real/arch-golden-counter.webp',
                label: 'Cahaya & Bar',
                alt: 'Sinar matahari sore melintasi meja marmer hitam dan kursi rotan menghadap taman',
              },
              {
                src: '/images/real/arch-bean-loft.webp',
                label: 'Loteng Biji',
                alt: 'Karung goni biji kopi tersusun di rak loteng besi dan rotan di bawah atap kayu',
              },
              {
                src: '/images/real/arch-timber-1969.webp',
                label: 'Kayu 1969',
                alt: 'Detail ukiran tahun 1969 pada balok kayu jati struktur Joglo Hyang',
              },
            ].map((item, idx) => (
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileTap={{ scale: 0.985 }}
                transition={{
                  duration: 0.68,
                  delay: idx * 0.08,
                  ease: EASE_HYANG,
                }}
                className="w-[72vw] shrink-0 sm:w-auto"
              >
                <div className="photo-frame aspect-[4/5] w-full">
                  <HyangPhotoStamp compact />
                  <img
                    src={item.src}
                    width={828}
                    height={1030}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[0.8rem] opacity-64">
                  {item.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* Quiet Swargi Lot Ticker with Kawung Geometric Separators */}
        <div className="mt-16 overflow-hidden border-y border-current/12 py-5 sm:mt-24">
          <div className="marquee-track items-center gap-10">
            {[...SWARGI_LOTS, ...SWARGI_LOTS].map((lot, i) => (
              <span
                key={`${lot}-${i}`}
                className="flex shrink-0 items-center gap-10"
              >
                <span className="font-serif-editorial text-[1.6rem] italic sm:text-[2.1rem]">
                  {lot}
                </span>
                <KawungDiamondSvg className="h-3.5 w-3.5 opacity-45" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          17.00 — 21.00 — SENJA KE MALAM (Grounded Architectural Diptych)
         ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={senjaRef}
        className="relative overflow-hidden py-24 sm:py-36 lg:py-44"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          {/* Calm Editorial Header + Modern Architectural Joglo Light-Study */}
          <div className="grid grid-cols-1 items-end gap-8 pb-14 sm:pb-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="tabular-nums text-[0.82rem] text-[#E6B88A]">
                17.00 — 21.00
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.78, ease: EASE_HYANG }}
                className="display-section mt-3 font-serif-editorial"
              >
                Dari pelataran ke hangat pendopo.
              </motion.h2>
            </div>

            <div className="flex items-end lg:col-span-5 lg:col-start-8 lg:justify-end">
              <JogloEveningStudySvg progress={senjaSmooth} />
            </div>
          </div>

          {/* Staggered Two-Beat Architectural Gallery */}
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            {/* 17.00 — Courtyard Dusk Plate */}
            <motion.article
              style={{ y: senjaLeftY }}
              className="will-change-transform lg:col-span-6"
            >
              <motion.div
                initial={{ clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.85 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full"
              >
                <HyangPhotoStamp />
                <img
                  src="/images/real/arch-courtyard-senja.webp"
                  width={828}
                  height={1030}
                  alt="Pelataran bangku beton putih, kerikil, pohon tengah, dan bangunan Joglo beratap genteng"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE_HYANG }}
                className="mt-6 border-t border-current/14 pt-5"
              >
                <span className="tabular-nums text-[0.8rem] text-[#E6B88A]">
                  17.00
                </span>
                <h3 className="mt-1.5 font-serif-editorial text-[1.9rem] leading-[1.08] sm:text-[2.3rem]">
                  Senja turun di pelataran.
                </h3>
                <p className="mt-2.5 max-w-[36ch] text-[0.92rem] leading-[1.68] opacity-70">
                  Angin sawah mulai sejuk, bangku semen perlahan terisi.
                </p>
              </motion.div>
            </motion.article>

            {/* 21.00 — Glowing Pendopo & Carved Gebyok Night Plate */}
            <motion.article
              style={{ y: senjaRightY }}
              className="will-change-transform lg:col-span-5 lg:col-start-8 lg:mt-28"
            >
              <motion.div
                initial={{ clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.85 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.95, delay: 0.08, ease: EASE_HYANG }}
                className="photo-frame aspect-[4/5] w-full"
              >
                <HyangPhotoStamp />
                <img
                  src="/images/real/arch-gebyok-night.webp"
                  width={828}
                  height={1038}
                  alt="Suasana hangat malam di dalam pendopo Joglo dengan gebyok kayu ukir dan lampu gantung antik"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.12, ease: EASE_HYANG }}
                className="mt-6 border-t border-current/14 pt-5"
              >
                <span className="tabular-nums text-[0.8rem] text-[#E6B88A]">
                  21.00
                </span>
                <h3 className="mt-1.5 font-serif-editorial text-[1.9rem] leading-[1.08] sm:text-[2.3rem]">
                  Lampu pendopo menyala hangat.
                </h3>
                <p className="mt-2.5 max-w-[36ch] text-[0.92rem] leading-[1.68] opacity-70">
                  Obrolan mengalir pelan hingga tengah malam.
                </p>
              </motion.div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Architectural Joglo Seam entering Etos */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <JogloInlineDivider tone="light" />
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          ETOS — Solitary Quote sheltered by Monumental Joglo Backdrop
         ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={malamRef}
        className="relative overflow-hidden py-28 sm:py-40 lg:py-52"
      >
        {/* Monumental Architectural Joglo Sanctuary Backdrop */}
        <motion.div
          aria-hidden="true"
          style={{ y: jogloBackdropY }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform [mask-image:radial-gradient(ellipse_78%_76%_at_50%_52%,#000_52%,transparent_100%)]"
        >
          <JogloArchitecturalSvg
            showAccentDot={false}
            delay={0.04}
            className="h-auto w-[min(155vw,1160px)] max-w-none text-[#F2EFE9]/[0.085]"
          />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-[940px] px-5 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            whileInView={{ opacity: 0.9, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_HYANG }}
            className="mb-9 flex justify-center sm:mb-11"
          >
            <HyangEmblem
              resolution="lg"
              className="h-20 w-auto sm:h-24"
              alt="Lambang resmi Hyang The Local Finest"
            />
          </motion.div>

          <blockquote className="display-quote font-serif-editorial">
            “
            {CRAFT_WORDS.map((word, idx) => (
              <InkWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={CRAFT_WORDS.length}
                progress={malamSmooth}
              />
            ))}
            ”
          </blockquote>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_HYANG }}
            className="mx-auto mt-10 h-px w-20 origin-center bg-[#F2EFE9]/24"
          />
        </div>
      </section>
    </motion.div>
  );
}
