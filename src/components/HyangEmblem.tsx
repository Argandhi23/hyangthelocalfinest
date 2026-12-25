interface HyangEmblemProps {
  resolution?: 'sm' | 'lg';
  tone?: 'light' | 'crimson';
  height?: number;
  priority?: boolean;
  className?: string;
  alt?: string;
}

/**
 * Hyang's authentic transparent WebP emblem extracted from the official 2026 Menu PDF.
 * Compact WebP variants keep initial & repeated loads ultra-light (<20 KB for sm).
 */
export function HyangEmblem({
  resolution = 'lg',
  tone = 'light',
  height,
  priority = false,
  className = '',
  alt = 'Lambang resmi Hyang The Local Finest',
}: HyangEmblemProps) {
  const isSmall = resolution === 'sm';
  const src =
    tone === 'crimson'
      ? '/assets/hyang-crest-crimson-sm.webp'
      : isSmall
        ? '/assets/hyang-crest-light-sm.webp'
        : '/assets/hyang-crest-light.webp';

  return (
    <img
      src={src}
      alt={alt}
      width={isSmall || tone === 'crimson' ? 128 : 220}
      height={isSmall || tone === 'crimson' ? 192 : 330}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={height ? { height: `${height}px`, width: 'auto' } : undefined}
      className={`block shrink-0 select-none object-contain ${className}`}
      draggable={false}
    />
  );
}

interface HyangLockupProps {
  tone?: 'light' | 'dark' | 'crimson';
  size?: 'sm' | 'md' | 'monument';
  priority?: boolean;
  className?: string;
}

/**
 * Authentic Hyang roof & Menu PDF architectural lockup:
 * [Gunungan+HYANG Crest] | hyāng.
 *                        | THE LOCAL FINEST
 */
export function HyangLockup({
  tone = 'light',
  size = 'md',
  priority = false,
  className = '',
}: HyangLockupProps) {
  const ink =
    tone === 'crimson'
      ? '#B63B35'
      : tone === 'dark'
        ? '#171513'
        : '#F2EFE9';

  if (size === 'monument') {
    return (
      <span
        className={`inline-flex items-center gap-[clamp(1rem,2.5vw,2.5rem)] select-none ${className}`}
        style={{ color: ink }}
      >
        <HyangEmblem
          resolution="lg"
          priority={priority}
          className="h-[clamp(4.4rem,11.2vw,10.2rem)] w-auto"
        />
        <span
          aria-hidden="true"
          className="h-[clamp(3.9rem,9.8vw,9rem)] w-[clamp(1.5px,0.18vw,2.5px)] shrink-0 opacity-65"
          style={{ backgroundColor: ink }}
        />
        <span className="flex flex-col items-start">
          <span className="font-sans-hyang text-[clamp(2.9rem,8.4vw,7.8rem)] font-bold leading-[0.88] tracking-[-0.04em]">
            hyāng.
          </span>
          <span className="mt-[clamp(0.45rem,1.2vw,1.1rem)] font-sans-hyang text-[clamp(0.68rem,1.95vw,1.82rem)] font-medium uppercase leading-none tracking-[0.2em] opacity-82">
            THE LOCAL FINEST
          </span>
        </span>
      </span>
    );
  }

  const isSm = size === 'sm';

  return (
    <span
      className={`inline-flex items-center select-none ${
        isSm ? 'gap-2.5 sm:gap-3' : 'gap-4'
      } ${className}`}
      style={{ color: ink }}
    >
      <HyangEmblem
        resolution="sm"
        tone={tone === 'crimson' ? 'crimson' : 'light'}
        priority={priority}
        height={isSm ? 36 : 56}
      />
      <span
        aria-hidden="true"
        className={`shrink-0 opacity-60 ${
          isSm ? 'h-[30px] w-px' : 'h-[48px] w-[1.5px]'
        }`}
        style={{ backgroundColor: ink }}
      />
      <span className="flex flex-col items-start">
        <span
          className={`font-sans-hyang font-bold leading-[0.88] tracking-[-0.035em] ${
            isSm ? 'text-[1.28rem]' : 'text-[2.05rem]'
          }`}
        >
          hyāng.
        </span>
        <span
          className={`font-sans-hyang font-medium uppercase leading-none opacity-82 ${
            isSm
              ? 'mt-[4px] text-[0.48rem] tracking-[0.18em]'
              : 'mt-[6px] text-[0.76rem] tracking-[0.18em]'
          }`}
        >
          THE LOCAL FINEST
        </span>
      </span>
    </span>
  );
}

/**
 * Uniform architectural editorial photo stamp matching Hyang's official ARCHITECTURE series
 * (crimson crest + divider + "hyāng. THE LOCAL FINEST" centered quietly at the top of each frame).
 */
export function HyangPhotoStamp({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center bg-gradient-to-b from-black/64 via-black/26 to-transparent pb-9 pt-3.5 sm:pb-11 sm:pt-4.5"
    >
      <span
        className={`inline-flex items-center select-none text-[#D34A3F] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] ${
          compact ? 'gap-2' : 'gap-2.5'
        }`}
      >
        <HyangEmblem
          resolution="sm"
          tone="crimson"
          alt=""
          className={compact ? 'h-[26px] w-auto sm:h-[30px]' : 'h-[30px] w-auto sm:h-[34px]'}
        />
        <span
          className={`shrink-0 bg-[#D34A3F]/80 ${
            compact ? 'h-[22px] w-px sm:h-[26px]' : 'h-[26px] w-px sm:h-[30px]'
          }`}
        />
        <span className="flex flex-col items-start">
          <span
            className={`font-sans-hyang font-bold leading-[0.88] tracking-[-0.035em] ${
              compact ? 'text-[1.02rem] sm:text-[1.15rem]' : 'text-[1.16rem] sm:text-[1.32rem]'
            }`}
          >
            hyāng.
          </span>
          <span
            className={`font-sans-hyang font-medium uppercase leading-none tracking-[0.17em] opacity-90 ${
              compact ? 'mt-[3px] text-[0.38rem] sm:text-[0.42rem]' : 'mt-[4px] text-[0.43rem] sm:text-[0.48rem]'
            }`}
          >
            THE LOCAL FINEST
          </span>
        </span>
      </span>
    </div>
  );
}
