interface HyangEmblemProps {
  tone?: 'light' | 'dark' | 'crimson' | 'crimson-bright';
  height?: number;
  className?: string;
  alt?: string;
}

const CREST_SRC = {
  light: '/assets/hyang-crest-light.png',
  dark: '/assets/hyang-crest-dark.png',
  crimson: '/assets/hyang-crest-crimson.png',
  'crimson-bright': '/assets/hyang-crest-crimson-bright.png',
} as const;

/**
 * Hyang's authentic transparent PNG emblem extracted directly from the official
 * 2026 Menu PDF (Gunungan/Kala filigree resting above hand-drawn HYANG lettering).
 */
export function HyangEmblem({
  tone = 'light',
  height,
  className = '',
  alt = 'Lambang resmi Hyang The Local Finest',
}: HyangEmblemProps) {
  return (
    <img
      src={CREST_SRC[tone]}
      alt={alt}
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
          tone={tone}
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
      <HyangEmblem tone={tone} height={isSm ? 36 : 56} />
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
