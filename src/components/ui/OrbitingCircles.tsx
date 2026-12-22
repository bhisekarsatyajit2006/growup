import React from 'react';
import { cn } from '@/src/lib/utils';

export interface OrbitingCirclesProps {
  className?: string;
  children?: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  radius?: number;
  path?: boolean;
  iconSize?: number;
  speed?: number;
}

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 22,
  radius = 140,
  path = true,
  iconSize = 42,
  speed = 1,
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / speed;
  const items = React.Children.toArray(children);

  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className="stroke-[#146EF5]/20"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
      )}
      {items.map((child, index) => {
        const angle = (360 / items.length) * index;
        return (
          <div
            key={index}
            style={
              {
                '--duration': calculatedDuration,
                '--radius': radius,
                '--angle': angle,
                width: `${iconSize}px`,
                height: `${iconSize}px`,
              } as React.CSSProperties
            }
            className={cn(
              'absolute flex items-center justify-center rounded-full shadow-md border border-slate-200/80 bg-white',
              reverse ? 'animate-orbit-reverse' : 'animate-orbit',
              className
            )}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
