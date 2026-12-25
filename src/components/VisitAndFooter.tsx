import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HYANG_INFO } from '../data/hyangData';
import { EASE_HYANG } from '../lib/motionTokens';
import { HyangLockup } from './HyangEmblem';
import {
  JogloArchitecturalSvg,
  JogloInlineDivider,
} from './HyangOrnaments';
import { trackVisitAction } from '../lib/visitTracker';

const CURRENT_YEAR = 2026;

export function VisitAndFooter() {
  const monumentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: monumentRef,
    offset: ['start end', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 115, damping: 28 });
  const monumentY = useTransform(smooth, [0, 1], ['34%', '0%']);
  const monumentOpacity = useTransform(smooth, [0, 0.72], [0.25, 1]);

  return (
    <footer
      id="kunjungan"
      className="relative overflow-hidden bg-[#0F0E0D] pt-20 pb-16 text-[#F2EFE9] sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-14 pb-20 lg:grid-cols-12 lg:pb-28">
          {/* Authoritative Address & Hours — Stated Once Cleanly */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE_HYANG }}
            className="lg:col-span-5"
          >
            <div className="flex items-end justify-between gap-4">
              <h2 className="display-section font-serif-editorial">Singgah.</h2>
              <JogloArchitecturalSvg
                className="mb-1 h-auto w-36 text-[#F2EFE9]/52 sm:w-44"
                delay={0.12}
              />
            </div>

            <dl className="mt-10 space-y-6 text-[0.95rem]">
              <div>
                <dt className="text-[0.78rem] text-[#F2EFE9]/45">Alamat</dt>
                <dd className="mt-1 text-[#F2EFE9]/88">{HYANG_INFO.address}</dd>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-[#F2EFE9]/12 pt-6">
                <div>
                  <dt className="text-[0.78rem] text-[#F2EFE9]/45">Jam Buka</dt>
                  <dd className="mt-1 text-[#F2EFE9]/88">
                    {HYANG_INFO.hours}
                  </dd>
                  <dd className="mt-0.5 text-[0.82rem] text-[#F2EFE9]/52">
                    {HYANG_INFO.closeOrder}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.78rem] text-[#F2EFE9]/45">
                    Reservasi
                  </dt>
                  <dd className="mt-1 tabular-nums text-[#F2EFE9]/88">
                    {HYANG_INFO.whatsapp}
                  </dd>
                </div>
              </div>
            </dl>
          </motion.div>

          {/* 4 Quiet Architectural Action Rows */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_HYANG }}
            className="flex flex-col justify-end lg:col-span-5 lg:col-start-8"
          >
            <div className="divide-y divide-[#F2EFE9]/12 border-y border-[#F2EFE9]/12">
              <motion.a
                whileTap={{ x: 4 }}
                href={HYANG_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackVisitAction('Reservasi WhatsApp')}
                className="group flex items-center justify-between py-5 text-[1.02rem] transition-colors duration-300 hover:text-[#F5F2EB]"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  Reservasi WhatsApp
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#C4514B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </motion.a>

              <motion.a
                whileTap={{ x: 4 }}
                href={HYANG_INFO.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackVisitAction('Google Maps')}
                className="group flex items-center justify-between py-5 text-[1.02rem] text-[#F2EFE9]/88 transition-colors duration-300 hover:text-[#F5F2EB]"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  Google Maps
                </span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-65 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  strokeWidth={1.6}
                />
              </motion.a>

              <motion.a
                whileTap={{ x: 4 }}
                href={HYANG_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackVisitAction('Instagram @hyang.localfinest')}
                className="group flex items-center justify-between py-5 text-[1.02rem] text-[#F2EFE9]/88 transition-colors duration-300 hover:text-[#F5F2EB]"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  @hyang.localfinest
                </span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-65 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  strokeWidth={1.6}
                />
              </motion.a>

              <div className="flex items-center justify-between py-5 text-[0.95rem]">
                <span className="text-[#F2EFE9]/52">Pesan Antar</span>
                <div className="flex items-center gap-6">
                  <a
                    href={HYANG_INFO.links.gofood}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackVisitAction('GoFood')}
                    className="editorial-link"
                  >
                    GoFood
                  </a>
                  <a
                    href={HYANG_INFO.links.shopeefood}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackVisitAction('ShopeeFood')}
                    className="editorial-link"
                  >
                    ShopeeFood
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Joglo Hairline Divider */}
        <JogloInlineDivider tone="light" />

        {/* Rising Monumental hyāng. Signature matching roof & header lockup */}
        <div
          ref={monumentRef}
          className="overflow-hidden pt-14 pb-4 sm:pt-18 sm:pb-6"
        >
          <motion.div
            style={{ y: monumentY, opacity: monumentOpacity }}
            className="flex flex-col items-start justify-between gap-6 will-change-transform sm:flex-row sm:items-end"
          >
            <HyangLockup tone="light" size="monument" />

            <div className="pb-1 text-[0.82rem] text-[#F2EFE9]/48 sm:text-right">
              <span>
                © {CURRENT_YEAR} {HYANG_INFO.wordmark}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
