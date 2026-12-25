import { motion, useTransform, type MotionValue } from 'motion/react';
import { EASE_HYANG } from '../lib/motionTokens';

interface OrnamentProps {
  className?: string;
  animateOnView?: boolean;
  delay?: number;
  showAccentDot?: boolean;
}

/**
 * Elevated Javanese Joglo Pendopo Architectural Elevation SVG.
 * Drafted with authentic structural proportions:
 *  - Stepped mustaka crown finial
 *  - Steep pyramidal brunjung with hip ridges & subtle clay-tile cadence
 *  - Sweeping penanggap / emperan eaves with curved corner tips
 *  - Timber saka-guru colonnade, umpak stone footings & stepped courtyard batur plinth
 */
export function JogloArchitecturalSvg({
  className = 'w-44 h-auto',
  animateOnView = true,
  delay = 0.06,
  showAccentDot = true,
}: OrnamentProps) {
  const drawProps = animateOnView
    ? {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.15 },
      }
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
      };

  return (
    <svg
      viewBox="0 0 260 104"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Mustaka crown finial */}
      <motion.path
        d="M130 6 V11 M125.5 14 L130 10 L134.5 14 L130 18 Z M123 18 H137"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawProps}
        transition={{ duration: 0.65, delay, ease: EASE_HYANG }}
      />

      {/* Steep Brunjung roof outer silhouette & center ridge */}
      <motion.path
        d="M130 18 C122 28 109 41 96 50 H164 C151 41 138 28 130 18 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        {...drawProps}
        transition={{ duration: 0.9, delay: delay + 0.05, ease: EASE_HYANG }}
      />

      {/* Brunjung inner hip ribs & subtle clay-tile cadence */}
      <motion.path
        d="M130 18 L113 50 M130 18 L147 50 M117 31 H143 M108 40.5 H152"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.48"
        strokeLinecap="round"
        {...drawProps}
        transition={{ duration: 0.85, delay: delay + 0.14, ease: EASE_HYANG }}
      />

      {/* Wide sheltering Penanggap / Emperan sweeping eaves */}
      <motion.path
        d="M96 50 C72 59 42 66 12 69.5 C16 71 21 71.5 27 71.5 H233 C239 71.5 244 71 248 69.5 C218 66 188 59 164 50"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...drawProps}
        transition={{ duration: 1.05, delay: delay + 0.1, ease: EASE_HYANG }}
      />

      {/* Subtle rafter & tile rhythm across wide eaves */}
      <motion.path
        d="M73 59 H187 M48 65.5 H212 M96 50 L62 71.5 M164 50 L198 71.5"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.38"
        strokeLinecap="round"
        {...drawProps}
        transition={{ duration: 0.9, delay: delay + 0.2, ease: EASE_HYANG }}
      />

      {/* Timber fascia beam (blandar) + Saka Guru colonnade */}
      <motion.path
        d="M34 75 H226 M48 75 V90 M84 75 V90 M114 75 V90 M146 75 V90 M176 75 V90 M212 75 V90"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.72"
        {...drawProps}
        transition={{ duration: 0.85, delay: delay + 0.22, ease: EASE_HYANG }}
      />

      {/* Subtle sanctuary wooden inner panels & central threshold */}
      <motion.path
        d="M119 78 H141 V90 M130 78 V90"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
        strokeLinecap="round"
        {...drawProps}
        transition={{ duration: 0.7, delay: delay + 0.28, ease: EASE_HYANG }}
      />

      {/* Umpak stone footings + stepped Pendopo courtyard plinth (batur) */}
      <motion.path
        d="M45 90 H51 M81 90 H87 M111 90 H117 M143 90 H149 M173 90 H179 M209 90 H215 M24 91.5 H236 M12 96 H248"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.62"
        {...drawProps}
        transition={{ duration: 0.85, delay: delay + 0.3, ease: EASE_HYANG }}
      />

      {showAccentDot && (
        <motion.circle
          cx="130"
          cy="14"
          r="1.4"
          fill="#B63B35"
          {...(animateOnView
            ? {
                initial: { scale: 0, opacity: 0 },
                whileInView: { scale: 1, opacity: 0.95 },
                viewport: { once: true, amount: 0.15 },
              }
            : {
                initial: { scale: 0, opacity: 0 },
                animate: { scale: 1, opacity: 0.95 },
              })}
          transition={{ duration: 0.45, delay: delay + 0.44, ease: EASE_HYANG }}
        />
      )}
    </svg>
  );
}

/**
 * Modern Architectural Joglo Evening Light-Study (replaces cartoon sun/moon arc).
 * As the visitor scrolls from 17.00 to 21.00, warm pendopo interior bays gently
 * illuminate beneath the Joglo eaves alongside a razor-clean architectural scale bar.
 */
export function JogloEveningStudySvg({
  progress,
  className = 'w-56 sm:w-64',
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  const lanternGlow = useTransform(progress, [0.18, 0.72], [0.06, 0.85]);
  const scaleFill = useTransform(progress, [0.15, 0.8], [0.12, 1]);
  const roofShiftY = useTransform(progress, [0, 1], [3, -3]);

  return (
    <div aria-hidden="true" className={`flex flex-col gap-3 ${className}`}>
      <motion.svg
        viewBox="0 0 260 98"
        fill="none"
        style={{ y: roofShiftY }}
        className="h-auto w-full text-[#F2EFE9]/72 will-change-transform"
      >
        <defs>
          <linearGradient
            id="hyangPendopoWarmLight"
            x1="130"
            y1="72"
            x2="130"
            y2="92"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E6B88A" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#E6B88A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Scroll-lit warm pendopo interior lantern wash under timber eaves */}
        <motion.g style={{ opacity: lanternGlow }}>
          <rect
            x="48"
            y="74"
            width="164"
            height="17"
            fill="url(#hyangPendopoWarmLight)"
          />
          {/* Subtle central chandelier pin light */}
          <line
            x1="130"
            y1="74"
            x2="130"
            y2="80"
            stroke="#E6B88A"
            strokeWidth="0.9"
          />
          <circle cx="130" cy="81.5" r="2.2" fill="#E6B88A" />
        </motion.g>

        {/* Mustaka crown & steep Brunjung elevation */}
        <motion.path
          d="M130 6 V11 M125.5 14 L130 10 L134.5 14 L130 18 Z M130 18 C122 28 109 41 96 50 H164 C151 41 138 28 130 18 Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_HYANG }}
        />

        {/* Inner Brunjung hip lines & clay-tile rhythm */}
        <motion.path
          d="M130 18 L113 50 M130 18 L147 50 M117 31 H143 M108 40.5 H152"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_HYANG }}
        />

        {/* Sweeping Penanggap / Emperan eaves */}
        <motion.path
          d="M96 50 C72 59 42 66 12 69.5 C16 71 21 71.5 27 71.5 H233 C239 71.5 244 71 248 69.5 C218 66 188 59 164 50"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, delay: 0.08, ease: EASE_HYANG }}
        />

        {/* Saka Guru colonnade, threshold & stepped batur plinth */}
        <motion.path
          d="M34 74.5 H226 M48 74.5 V90 M84 74.5 V90 M114 74.5 V90 M146 74.5 V90 M176 74.5 V90 M212 74.5 V90 M24 91 H236 M12 95 H248"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.62"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE_HYANG }}
        />
      </motion.svg>

      {/* Clean architectural elevation timeline scale (17.00 -> 21.00) */}
      <div className="flex items-center gap-3 text-[0.72rem] tabular-nums text-[#F2EFE9]/52">
        <span>17.00</span>
        <span className="relative h-px flex-1 bg-[#F2EFE9]/18">
          <motion.span
            style={{ scaleX: scaleFill }}
            className="absolute inset-0 origin-left bg-[#E6B88A]"
          />
        </span>
        <span className="text-[#E6B88A]">21.00</span>
      </div>
    </div>
  );
}

/**
 * Full-width Architectural Section Transition Bridge.
 * Places a refined Joglo roofline silhouette / Javanese ridge seamlessly across
 * section color boundaries (Dark <-> Warm Chalk).
 */
export function JogloSectionBridge({
  topColor,
  bottomColor,
  strokeTone = 'auto',
  variant = 'gable',
  className = '',
}: {
  topColor: string;
  bottomColor: string;
  strokeTone?: 'light' | 'dark' | 'auto';
  variant?: 'gable' | 'inverted';
  className?: string;
}) {
  const strokeColor =
    strokeTone === 'dark'
      ? 'rgba(23,21,19,0.28)'
      : strokeTone === 'light'
        ? 'rgba(242,239,233,0.24)'
        : bottomColor === '#0F0E0D'
          ? 'rgba(242,239,233,0.24)'
          : 'rgba(23,21,19,0.24)';

  const isInverted = variant === 'inverted';

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 -mb-px w-full overflow-hidden leading-none select-none ${className}`}
      style={
        topColor === 'transparent' ? undefined : { backgroundColor: topColor }
      }
    >
      <svg
        viewBox="0 0 1440 88"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="block h-[54px] w-full sm:h-[74px] lg:h-[86px]"
      >
        {isInverted ? (
          <path
            d="M0 24 H576 C622 24 662 34 686 48 L720 68 L754 48 C778 34 818 24 864 24 H1440 V92 H0 Z"
            fill={bottomColor}
          />
        ) : (
          <path
            d="M0 64 H576 C622 64 662 54 686 40 L720 18 L754 40 C778 54 818 64 864 64 H1440 V92 H0 Z"
            fill={bottomColor}
          />
        )}

        <motion.path
          d={
            isInverted
              ? 'M0 24 H576 C622 24 662 34 686 48 L720 68 L754 48 C778 34 818 24 864 24 H1440'
              : 'M0 64 H576 C622 64 662 54 686 40 L720 18 L754 40 C778 54 818 64 864 64 H1440'
          }
          stroke={strokeColor}
          strokeWidth="1.15"
          initial={{ pathLength: 0, opacity: 0.25 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.15, ease: EASE_HYANG }}
        />

        <motion.path
          d={
            isInverted
              ? 'M642 36 C666 42 688 52 720 75 C752 52 774 42 798 36'
              : 'M642 52 C666 46 688 36 720 11 C752 36 774 46 798 52'
          }
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.65"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE_HYANG }}
        />
        <motion.path
          d={
            isInverted
              ? 'M720 61 L724 68 L720 74 L716 68 Z'
              : 'M720 8 L724 14 L720 20 L716 14 Z'
          }
          stroke="#B63B35"
          strokeWidth="1.1"
          fill={bottomColor}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.28, ease: EASE_HYANG }}
        />
      </svg>
    </div>
  );
}

/**
 * Minimal Inline Joglo Ridge Seam Divider for intra-storyboard section changes.
 */
export function JogloInlineDivider({
  className = '',
  tone = 'dark',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const lineBg = tone === 'dark' ? 'bg-[#171513]/14' : 'bg-[#F2EFE9]/14';
  const stroke = tone === 'dark' ? 'text-[#171513]/45' : 'text-[#F2EFE9]/42';

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-4 sm:gap-6 ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: EASE_HYANG }}
        className={`h-px flex-1 origin-right ${lineBg}`}
      />
      <svg
        viewBox="0 0 120 34"
        fill="none"
        className={`h-6 w-20 shrink-0 sm:h-7 sm:w-24 ${stroke}`}
      >
        <motion.path
          d="M60 4 L63 8.5 L60 12.5 L57 8.5 Z"
          stroke="#B63B35"
          strokeWidth="1"
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 0.9, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.2, ease: EASE_HYANG }}
        />
        <motion.path
          d="M60 12.5 L45 23 H75 Z M45 23 C33 27 19 29.5 4 30.5 H116 C101 29.5 87 27 75 23"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: EASE_HYANG }}
        />
      </svg>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: EASE_HYANG }}
        className={`h-px flex-1 origin-left ${lineBg}`}
      />
    </div>
  );
}

/**
 * Distilled Javanese Kawung four-petal geometric diamond.
 */
export function KawungDiamondSvg({
  className = 'w-3.5 h-3.5',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5C13.9 5.6 13.9 8.9 12 11.4C10.1 8.9 10.1 5.6 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 21.5C13.9 18.4 13.9 15.1 12 12.6C10.1 15.1 10.1 18.4 12 21.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 12C5.6 10.1 8.9 10.1 11.4 12C8.9 13.9 5.6 13.9 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 12C18.4 10.1 15.1 10.1 12.6 12C15.1 13.9 18.4 13.9 21.5 12Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Monoline fine-art pour-over coffee ritual vector.
 */
export function CoffeeRitualSvg({
  className = 'w-20 h-20',
  delay = 0.1,
}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M42 18 C40 14 44 11 42 7 M52 20 C50 16 54 13 52 9"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.55"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: delay + 0.35, ease: EASE_HYANG }}
      />
      <motion.path
        d="M28 28 H66 L52.5 48 H41.5 Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: EASE_HYANG }}
      />
      <motion.path
        d="M35 48 H59 M38 33 L45 44 M56 33 L49 44"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.6"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: delay + 0.15, ease: EASE_HYANG }}
      />
      <motion.path
        d="M39 48 L31 74 C30.2 76.8 32.3 79.5 35.2 79.5 H58.8 C61.7 79.5 63.8 76.8 63 74 L55 48"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: delay + 0.1, ease: EASE_HYANG }}
      />
      <motion.path
        d="M58 55 H68 C71.5 55 73 58 72 62 L69 70 C68.3 72 66.5 73 64 73 H62.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: delay + 0.22, ease: EASE_HYANG }}
      />
      <motion.path
        d="M34.5 65 C41 63 53 67 59.5 65"
        stroke="#B63B35"
        strokeWidth="1.25"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: delay + 0.3, ease: EASE_HYANG }}
      />
      <motion.circle
        cx="47"
        cy="56"
        r="1.4"
        fill="#B63B35"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.9 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: delay + 0.42, ease: EASE_HYANG }}
      />
    </svg>
  );
}

/**
 * Fine-art letterpress / architectural corner registration marks.
 */
export function ArchitecturalCornerTicks({
  className = '',
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const stroke = tone === 'dark' ? '#171513' : '#F2EFE9';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <svg
        className="absolute left-0 top-0 h-3.5 w-3.5"
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M0.75 13.5 V0.75 H13.5"
          stroke={stroke}
          strokeOpacity="0.42"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute right-0 top-0 h-3.5 w-3.5"
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M0.5 0.75 H13.25 V13.5"
          stroke={stroke}
          strokeOpacity="0.42"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 h-3.5 w-3.5"
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M0.75 0.5 V13.25 H13.5"
          stroke={stroke}
          strokeOpacity="0.42"
          strokeWidth="1"
        />
      </svg>
      <svg
        className="absolute bottom-0 right-0 h-3.5 w-3.5"
        viewBox="0 0 14 14"
        fill="none"
      >
        <path
          d="M0.5 13.25 H13.25 V0.5"
          stroke={stroke}
          strokeOpacity="0.42"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
