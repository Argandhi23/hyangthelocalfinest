import { motion } from 'motion/react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { HYANG_INFO } from '../data/hyangData';
import { EASE_HYANG } from '../lib/motionTokens';
import { ArchitecturalCornerTicks } from './HyangOrnaments';

interface MenuPdfSectionProps {
  onOpenMenuBook: (initialPage?: number) => void;
}

/**
 * Act III — Minimal Museum-Grade Menu Book Portal
 * Clean tactile cover + direct Buka Buku Menu & Google Drive actions only.
 */
export function MenuPdfSection({ onOpenMenuBook }: MenuPdfSectionProps) {
  return (
    <section
      id="menu"
      className="relative bg-[#F5F2EB] py-20 text-[#171513] sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Tactile Official Menu Cover with Subtle Paper Stack & Corner Ticks */}
          <div className="flex justify-center lg:col-span-5 lg:justify-start">
            <motion.button
              type="button"
              onClick={() => onOpenMenuBook(1)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.78, ease: EASE_HYANG }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              className="group relative w-full max-w-[356px] cursor-pointer text-left"
              aria-label="Buka Buku Menu Hyang"
            >
              <ArchitecturalCornerTicks tone="dark" className="-inset-3" />

              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2 translate-y-2 border border-[#171513]/12 bg-[#EAE5DC] transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:translate-y-3"
              />

              <div className="relative overflow-hidden border border-[#171513]/12 bg-white shadow-[0_24px_60px_rgba(23,21,19,0.1)]">
                <img
                  src="/images/menu-pdf/page_01_cover.webp"
                  width={560}
                  height={792}
                  alt="Sampul Buku Menu Hyang The Local Finest"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1/1.414] w-full object-cover transition-transform duration-700 group-hover:scale-[1.018]"
                />
              </div>
            </motion.button>
          </div>

          {/* Right: Quiet Editorial Menu Actions Only (Buka Buku Menu + Google Drive) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, ease: EASE_HYANG }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <h2 className="display-section font-serif-editorial">Buku Menu.</h2>
            <p className="mt-4 max-w-[38ch] text-[0.98rem] leading-[1.7] text-[#171513]/72">
              Kopi, heritage elixir, sajian Nusantara, hingga pastry — baca
              langsung tanpa unduh.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenMenuBook(1)}
                className="hyang-cta group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#171513] bg-[#171513] px-6 py-3 text-[0.88rem] font-medium text-[#F5F2EB] transition-[border-color,transform] duration-300 hover:border-[#B63B35]"
              >
                <span aria-hidden="true" className="hyang-cta-fill" />
                <BookOpen className="h-4 w-4" strokeWidth={1.65} />
                <span className="hyang-cta-label-wrap">
                  <span className="hyang-cta-label hyang-cta-label--primary">
                    Buka Buku Menu
                  </span>
                  <span
                    aria-hidden="true"
                    className="hyang-cta-label hyang-cta-label--clone"
                  >
                    Buka Buku Menu
                  </span>
                </span>
              </button>

              <a
                href={HYANG_INFO.links.menuPdfPreview}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[0.88rem] text-[#171513]/78 transition-colors hover:text-[#171513]"
              >
                <span>Google Drive</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
