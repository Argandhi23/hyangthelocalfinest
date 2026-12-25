import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HYANG_INFO } from '../data/hyangData';
import { useLenisControl } from '../lib/lenisContext';
import { EASE_HYANG } from '../lib/motionTokens';
import { HyangLockup } from './HyangEmblem';
import { JogloArchitecturalSvg } from './HyangOrnaments';

interface NavigationProps {
  ready: boolean;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'cerita', label: 'Cerita' },
  { id: 'menu', label: 'Menu' },
  { id: 'kunjungan', label: 'Lokasi' },
] as const;

export function Navigation({ ready, onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpenSeq, setSidebarOpenSeq] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const { stop, start } = useLenisControl();

  const toggleMenu = () => {
    if (!menuOpen) {
      setSidebarOpenSeq((n) => n + 1);
    }
    setMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['beranda', 'cerita', 'menu', 'kunjungan'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      stop();
      document.body.style.overflow = 'hidden';
    } else {
      start();
      document.body.style.overflow = '';
    }
    return () => {
      start();
      document.body.style.overflow = '';
    };
  }, [menuOpen, stop, start]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNav = (id: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    document.body.style.overflow = '';
    start();

    if (wasOpen) {
      window.requestAnimationFrame(() => {
        onNavigate(id);
      });
    } else {
      onNavigate(id);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -12, opacity: 0 }}
        transition={{ duration: 0.68, delay: 0.08, ease: EASE_HYANG }}
        className={`fixed inset-x-0 top-0 z-50 transition-[padding,background-color,border-color] duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-[#F2EFE9]/10 bg-[#0F0E0D]/86 py-3 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-4 sm:py-5'
        } text-[#F2EFE9]`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-14">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              e.currentTarget.blur();
              handleNav('beranda');
            }}
            aria-label="hyāng. — Kembali ke atas"
            className="shrink-0 transition-opacity duration-300 hover:opacity-80 active:scale-[0.98]"
          >
            <HyangLockup tone="light" size="sm" priority />
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-10 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.currentTarget.blur();
                    handleNav(item.id);
                  }}
                  className={`editorial-link relative py-1 text-[0.86rem] tracking-[-0.005em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F2EFE9]'
                      : 'text-[#F2EFE9]/70 hover:text-[#F2EFE9]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="hyangNavMacron"
                      aria-hidden="true"
                      transition={{ duration: 0.42, ease: EASE_HYANG }}
                      className="absolute inset-x-1 -bottom-[3px] h-[1.5px] bg-[#F2EFE9]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Clean Modern Controls: Monochrome Interactive Reservasi + Minimal 3-Line Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={HYANG_INFO.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hyang-cta hyang-cta--invert inline-flex items-center justify-center rounded-full border border-[#F2EFE9]/32 px-4 py-1.5 text-[0.8rem] font-medium tracking-[0.01em] text-[#F2EFE9] transition-[border-color,transform] duration-300 hover:border-[#F2EFE9] sm:px-5 sm:py-2 sm:text-[0.82rem]"
            >
              <span aria-hidden="true" className="hyang-cta-fill" />
              <span className="hyang-cta-label-wrap">
                <span className="hyang-cta-label hyang-cta-label--primary">
                  Reservasi
                </span>
                <span
                  aria-hidden="true"
                  className="hyang-cta-label hyang-cta-label--clone text-[#0F0E0D]"
                >
                  Reservasi
                </span>
              </span>
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="hyang-mobile-sidebar"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#F2EFE9]/[0.08] md:hidden"
            >
              <span
                aria-hidden="true"
                className="relative block h-[13px] w-[20px]"
              >
                <motion.span
                  animate={
                    menuOpen
                      ? { y: 5.75, rotate: 45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={{ duration: 0.32, ease: EASE_HYANG }}
                  className="absolute left-0 top-0 h-[1.5px] w-full origin-center rounded-full bg-[#F2EFE9]"
                />
                <motion.span
                  animate={
                    menuOpen
                      ? { scaleX: 0, opacity: 0 }
                      : { scaleX: 1, opacity: 0.72 }
                  }
                  transition={{ duration: 0.22, ease: EASE_HYANG }}
                  className="absolute right-0 top-[5.75px] h-[1.5px] w-[14px] origin-right rounded-full bg-[#F2EFE9]"
                />
                <motion.span
                  animate={
                    menuOpen
                      ? { y: -5.75, rotate: -45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={{ duration: 0.32, ease: EASE_HYANG }}
                  className="absolute left-0 top-[11.5px] h-[1.5px] w-full origin-center rounded-full bg-[#F2EFE9]"
                />
              </span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Clean Modern Slide-In Architectural Sidebar (Mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Tap-outside subtle backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_HYANG }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs md:hidden"
            />

            <motion.aside
              id="hyang-mobile-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: EASE_HYANG }}
              className="fixed inset-y-0 right-0 z-40 flex w-[min(82vw,320px)] flex-col justify-between border-l border-[#F2EFE9]/10 bg-[#0F0E0D] px-7 pb-8 pt-24 text-[#F2EFE9] will-change-transform md:hidden"
            >
              <nav aria-label="Navigasi seluler" className="mt-4 flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.id);
                      }}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.08 + idx * 0.055,
                        ease: EASE_HYANG,
                      }}
                      whileTap={{ x: 6 }}
                      className={`group flex items-center gap-3.5 border-b border-[#F2EFE9]/10 py-4 font-serif-editorial text-[2.45rem] leading-[1.08] transition-colors ${
                        isActive
                          ? 'text-[#F5F2EB]'
                          : 'text-[#F2EFE9]/74 active:text-[#F5F2EB]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-5 w-[2px] shrink-0 bg-[#B63B35]"
                        />
                      )}
                      <span className={isActive ? 'italic' : ''}>
                        {item.label}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.38, delay: 0.2, ease: EASE_HYANG }}
                className="space-y-5"
              >
                {/* Quiet elevated Joglo architectural drawing — replays cleanly on every open */}
                <JogloArchitecturalSvg
                  key={`sidebar-joglo-${sidebarOpenSeq}`}
                  animateOnView={false}
                  delay={0.26}
                  className="h-auto w-44 text-[#F2EFE9]/40"
                />

                <div className="space-y-1.5 border-t border-[#F2EFE9]/12 pt-5 text-[0.82rem] text-[#F2EFE9]/58">
                  <p className="tabular-nums text-[#F2EFE9]/90">
                    {HYANG_INFO.hours}
                  </p>
                  <p>{HYANG_INFO.address}</p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={HYANG_INFO.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#F2EFE9] px-5 py-2.5 text-[0.84rem] font-medium text-[#0F0E0D] transition-transform active:scale-[0.97]"
                  >
                    Reservasi
                  </a>
                  <a
                    href={HYANG_INFO.links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#F2EFE9]/20 px-5 py-2.5 text-[0.82rem] text-[#F2EFE9]/82 transition-transform active:scale-[0.97]"
                  >
                    Google Maps
                  </a>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
