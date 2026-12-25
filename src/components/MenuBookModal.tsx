import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import { HYANG_INFO, OFFICIAL_MENU_PAGES } from '../data/hyangData';
import { useLenisControl } from '../lib/lenisContext';
import { EASE_HYANG } from '../lib/motionTokens';

interface MenuBookModalProps {
  initialPage: number;
  onClose: () => void;
}

const READER_CHAPTERS = [
  { label: 'Sampul', page: 1 },
  { label: 'Classic', page: 3 },
  { label: 'Kopi Susu', page: 4 },
  { label: 'Mocktails', page: 5 },
  { label: 'Non-Kopi', page: 8 },
  { label: 'Small Bites', page: 10 },
  { label: 'Makanan', page: 15 },
  { label: 'Pastry', page: 19 },
] as const;

const TOTAL_PAGES = OFFICIAL_MENU_PAGES.length;

function getNeighborPages(center: number): number[] {
  const pages: number[] = [];
  for (let p = center - 1; p <= center + 1; p += 1) {
    if (p >= 1 && p <= TOTAL_PAGES) pages.push(p);
  }
  return pages;
}

/**
 * Progressive Windowed In-Browser Menu Reader:
 * Mounts image requests strictly for pages near the reader viewport (saves >85% initial
 * bandwidth on mobile & Vercel Hobby Fast Data Transfer) with zero layout shift.
 */
export function MenuBookModal({ initialPage, onClose }: MenuBookModalProps) {
  const safeInitial = Math.max(1, Math.min(TOTAL_PAGES, initialPage));
  const [activePage, setActivePage] = useState(safeInitial);
  const [mountedPages, setMountedPages] = useState<Set<number>>(
    () => new Set(getNeighborPages(safeInitial)),
  );
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Map<number, HTMLElement>>(new Map());
  const programmaticScrollUntilRef = useRef(0);
  const { stop, start } = useLenisControl();

  const ensurePagesMounted = useCallback((pages: number[]) => {
    setMountedPages((prev) => {
      let changed = false;
      for (const p of pages) {
        if (!prev.has(p)) {
          changed = true;
          break;
        }
      }
      if (!changed) return prev;
      const next = new Set(prev);
      for (const p of pages) next.add(p);
      return next;
    });
  }, []);

  const jumpToPage = useCallback(
    (pageNum: number) => {
      const container = scrollContainerRef.current;
      const el = pageRefs.current.get(pageNum);
      if (!container || !el) return;

      ensurePagesMounted(getNeighborPages(pageNum));

      const containerRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const targetTop = Math.max(
        0,
        container.scrollTop + (elRect.top - containerRect.top) - 16,
      );

      programmaticScrollUntilRef.current = performance.now() + 260;
      setActivePage(pageNum);
      container.scrollTop = targetTop;
    },
    [ensurePagesMounted],
  );

  useEffect(() => {
    stop();
    document.body.style.overflow = 'hidden';
    return () => {
      start();
      document.body.style.overflow = '';
    };
  }, [stop, start]);

  useEffect(() => {
    if (safeInitial <= 1) return;
    const raf = window.requestAnimationFrame(() => {
      jumpToPage(safeInitial);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [safeInitial, jumpToPage]);

  // Active page tracker + tight 450px lookahead image mounter
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root) return;

    const activeObserver = new IntersectionObserver(
      (entries) => {
        if (performance.now() < programmaticScrollUntilRef.current) return;
        let bestPage = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const p = Number(entry.target.getAttribute('data-page'));
            if (!Number.isNaN(p)) {
              bestRatio = entry.intersectionRatio;
              bestPage = p;
            }
          }
        }
        if (bestPage > 0) {
          setActivePage(bestPage);
          ensurePagesMounted(getNeighborPages(bestPage));
        }
      },
      {
        root,
        threshold: [0.25, 0.5, 0.75],
      },
    );

    const mountObserver = new IntersectionObserver(
      (entries) => {
        const toMount: number[] = [];
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const p = Number(entry.target.getAttribute('data-page'));
            if (!Number.isNaN(p)) toMount.push(p);
          }
        }
        if (toMount.length > 0) ensurePagesMounted(toMount);
      },
      {
        root,
        rootMargin: '450px 0px 450px 0px',
        threshold: 0,
      },
    );

    for (const el of pageRefs.current.values()) {
      activeObserver.observe(el);
      mountObserver.observe(el);
    }

    return () => {
      activeObserver.disconnect();
      mountObserver.disconnect();
    };
  }, [ensurePagesMounted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const activeInfo =
    OFFICIAL_MENU_PAGES[activePage - 1] ?? OFFICIAL_MENU_PAGES[0];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Buku Menu Hyang"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: EASE_HYANG }}
      className="fixed inset-0 z-[85] flex flex-col bg-[#131211] text-[#F2EFE9]"
    >
      {/* Top Toolbar */}
      <div className="shrink-0 border-b border-[#F2EFE9]/10 bg-[#0F0E0D]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="tabular-nums text-[0.8rem] text-[#F2EFE9]/50">
              {String(activeInfo.page).padStart(2, '0')} / {TOTAL_PAGES}
            </span>
            <p className="truncate font-serif-editorial text-[1.25rem] sm:text-[1.45rem]">
              {activeInfo.title}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={HYANG_INFO.links.menuPdfPreview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE9]/20 px-3.5 py-1.5 text-[0.78rem] text-[#F2EFE9]/82 transition-colors hover:border-[#F2EFE9]/45 hover:text-[#F2EFE9]"
            >
              <span>Drive</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Buku Menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2EFE9]/22 transition-colors hover:bg-[#F2EFE9]/12"
            >
              <X className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* Chapter Jump Bar */}
        <div className="border-t border-[#F2EFE9]/8 bg-[#141312]">
          <div className="no-scrollbar mx-auto flex max-w-[1040px] items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
            {READER_CHAPTERS.map((chap, idx) => {
              const nextChap = READER_CHAPTERS[idx + 1];
              const isCurrent =
                activePage >= chap.page &&
                (!nextChap || activePage < nextChap.page);
              return (
                <button
                  key={chap.label}
                  type="button"
                  onClick={() => jumpToPage(chap.page)}
                  className={`relative isolate shrink-0 cursor-pointer rounded-full px-3 py-1 text-[0.76rem] transition-colors ${
                    isCurrent
                      ? 'font-medium text-[#F5F2EB]'
                      : 'text-[#F2EFE9]/65 hover:text-[#F2EFE9]'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="hyangReaderChapterPill"
                      transition={{ duration: 0.34, ease: EASE_HYANG }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#B63B35]"
                    />
                  )}
                  <span className="relative z-10">{chap.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Continuous Scrollable A4 Sheets (Progressively Mounted) */}
      <div
        ref={scrollContainerRef}
        data-lenis-prevent
        className="flex-1 overflow-y-auto overscroll-contain px-3 py-5 sm:px-6 sm:py-8"
      >
        <div className="mx-auto flex max-w-[820px] flex-col gap-5 sm:gap-7">
          {OFFICIAL_MENU_PAGES.map((sheet) => {
            const shouldMount = mountedPages.has(sheet.page);
            const isActiveTarget = Math.abs(sheet.page - activePage) <= 1;

            return (
              <article
                key={sheet.page}
                data-page={sheet.page}
                ref={(el) => {
                  if (el) pageRefs.current.set(sheet.page, el);
                  else pageRefs.current.delete(sheet.page);
                }}
                className="scroll-mt-4 overflow-hidden bg-[#F5F2EB] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[1440/2037] w-full bg-[#EAE5DC]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="tabular-nums text-[0.78rem] tracking-[0.12em] text-[#171513]/35">
                      {String(sheet.page).padStart(2, '0')} / {TOTAL_PAGES}
                    </span>
                  </div>

                  {shouldMount && (
                    <img
                      src={sheet.image}
                      alt={`Buku Menu Hyang Halaman ${sheet.page}: ${sheet.title}`}
                      width={1440}
                      height={2037}
                      loading={isActiveTarget ? 'eager' : 'lazy'}
                      fetchPriority={sheet.page === activePage ? 'high' : 'auto'}
                      decoding={isActiveTarget ? 'sync' : 'async'}
                      draggable={false}
                      className="absolute inset-0 z-10 block h-full w-full select-none object-contain"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-[#171513]/10 bg-[#1A1816] px-4 py-2 text-[0.74rem] text-[#F2EFE9]/60">
                  <span>{sheet.title}</span>
                  <span className="tabular-nums">
                    {String(sheet.page).padStart(2, '0')} / {TOTAL_PAGES}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
