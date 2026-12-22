import React from 'react';
import { cn } from '@/src/lib/utils';

export interface KineticTextLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string;
}

export function KineticTextLoader({ className, text = 'Loading', ...props }: KineticTextLoaderProps) {
  const letters = text.split('');

  return (
    <div className={cn('relative flex items-center justify-center font-light', className)} {...props}>
      <div className="relative scale-75 md:scale-90 lg:scale-100">
        <div
          className="absolute z-10 top-[36px] left-[76px] w-[7px] h-[7px] bg-[#146EF5] rounded-full"
          style={{ animation: 'ktl-dotMove 1800ms cubic-bezier(0.25,0.25,0.75,0.75) infinite' }}
        />
        <p
          className="relative m-0 whitespace-nowrap text-[3.25rem] sm:text-[3.75rem] font-display font-medium tracking-tight text-white"
          aria-label={text}
        >
          {letters.map((char, index) => {
            if (index === 0 && char.toUpperCase() === 'L') {
              return (
                <span
                  key={index}
                  className="inline-block relative tracking-[7px] transform origin-[100%_70%]"
                  style={{ animation: 'ktl-l-bounce 1800ms cubic-bezier(0.25,0.25,0.75,0.75) infinite' }}
                >
                  {char}
                </span>
              );
            }
            if (index === 4 && char.toLowerCase() === 'i') {
              return (
                <span
                  key={index}
                  className="inline-block relative tracking-[7px] transform origin-[100%_70%]"
                  style={{ animation: 'ktl-letterStretch 1800ms cubic-bezier(0.25,0.23,0.73,0.75) infinite' }}
                >
                  {char === 'i' ? 'ı' : char}
                </span>
              );
            }
            return (
              <span key={index} className="inline-block relative tracking-[7px]">
                {char}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}

export default KineticTextLoader;
