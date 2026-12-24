import { cn } from '@/src/lib/utils';

export interface MorphTextProps {
  words?: string[];
  interval?: number;
  subtext?: string;
  fontSize?: string;
  align?: 'center' | 'left' | 'responsive-left';
  className?: string;
  textClassName?: string;
  subtextClassName?: string;
}

export function MorphText({
  words = ['GROWTH', 'REELS', 'STRATEGY', 'RESULTS'],
  interval = 2600,
  subtext,
  fontSize = 'clamp(2.25rem, 6vw, 4.75rem)',
  align = 'center',
  className,
  textClassName,
  subtextClassName,
}: MorphTextProps) {
  const totalDuration = (interval / 1000) * words.length;
  const wordDuration = interval / 1000;

  const rootAlign =
    align === 'left'
      ? 'items-start'
      : align === 'responsive-left'
        ? 'items-center lg:items-start'
        : 'items-center';
  const gridAlign =
    align === 'left'
      ? 'justify-items-start'
      : align === 'responsive-left'
        ? 'justify-items-center lg:justify-items-start'
        : 'justify-items-center';

  return (
    <div className={cn('morph-text-root relative flex flex-col', rootAlign, className)}>
      <div
        className={cn('morph-text-container relative select-none font-display font-extrabold tracking-tight', textClassName)}
        style={{
          fontSize,
        }}
      >
        <div
          className={cn('morph-word-rotator inline-grid items-center', gridAlign)}
          style={{ minHeight: '1.15em' }}
        >
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="morph-word will-change-transform"
              style={{
                gridArea: '1 / 1',
                opacity: 0,
                whiteSpace: 'nowrap',
                animationName: 'morph-word-rotate',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationFillMode: 'both',
                animationDelay: `${i * wordDuration}s`,
                animationDuration: `${totalDuration}s`,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {subtext && (
        <p className={cn('mt-3 text-sm sm:text-base tracking-wide text-slate-300', subtextClassName)}>
          {subtext}
        </p>
      )}
    </div>
  );
}

export default MorphText;
