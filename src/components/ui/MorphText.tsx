import { cn } from '@/src/lib/utils';

export interface MorphTextProps {
  words?: string[];
  interval?: number;
  subtext?: string;
  fontSize?: string;
  className?: string;
  textClassName?: string;
  subtextClassName?: string;
}

export function MorphText({
  words = ['GROWTH', 'REELS', 'STRATEGY', 'RESULTS'],
  interval = 2600,
  subtext,
  fontSize = 'clamp(2.25rem, 6vw, 4.75rem)',
  className,
  textClassName,
  subtextClassName,
}: MorphTextProps) {
  const totalDuration = (interval / 1000) * words.length;
  const wordDuration = interval / 1000;

  return (
    <div className={cn('morph-text-root relative flex flex-col items-center', className)}>
      <div
        className={cn('morph-text-container relative select-none font-display font-extrabold tracking-tight', textClassName)}
        style={{
          fontSize,
        }}
      >
        <div
          className="morph-word-rotator relative flex items-center justify-center"
          style={{ height: '1.15em', minWidth: '10ch' }}
        >
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="morph-word absolute will-change-transform"
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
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
