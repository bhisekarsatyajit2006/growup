import React, { useEffect, useMemo, useRef, useState } from 'react';

export interface CylinderCarouselImage {
  src: string;
  videoSrc?: string;
  alt: string;
  title?: string;
  metric?: string;
  description?: string;
  slug?: string;
}

export interface CylinderCarouselProps {
  images: CylinderCarouselImage[];
  className?: string;
  containerClassName?: string;
  cardClassName?: string;
  duration?: number;
  animationDuration?: number;
  cardWidth?: number;
  cardHeight?: number;
  tiltDeg?: number;
  onCardClick?: (item: CylinderCarouselImage, index: number) => void;
}

export const CylinderCarousel: React.FC<CylinderCarouselProps> = ({
  images,
  className = '',
  containerClassName = '',
  cardClassName = '',
  duration,
  animationDuration = 32,
  cardWidth = 236,
  cardHeight = 312,
  tiltDeg = -7,
  onCardClick,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1100);
  const [inView, setInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dragAngle, setDragAngle] = useState(0);

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startAngle: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startAngle: 0,
    moved: false,
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      if (el.clientWidth > 0) {
        setStageWidth(el.clientWidth);
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              const visible = Boolean(entry?.isIntersecting);
              setInView(visible);
              const videos = el.querySelectorAll('video');
              videos.forEach((v) => {
                if (visible && !document.hidden) {
                  v.play().catch(() => {});
                } else {
                  v.pause();
                }
              });
            },
            { threshold: 0.01, rootMargin: '200px 0px' }
          )
        : null;
    if (io) io.observe(el);
    else setInView(true);

    const onVisibility = () => {
      const videos = el.querySelectorAll('video');
      videos.forEach((v) => {
        if (!document.hidden && inView) v.play().catch(() => {});
        else v.pause();
      });
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [inView]);

  // Ensure enough panels around the 3D cylinder for a seamless, balanced cylindrical ring
  const ringItems = useMemo(() => {
    if (!images.length) return [];
    const targetMin = 8;
    if (images.length >= targetMin) return images;
    const expanded: CylinderCarouselImage[] = [];
    while (expanded.length < targetMin) {
      expanded.push(...images);
    }
    return expanded.slice(0, Math.max(targetMin, images.length * 2));
  }, [images]);

  const effectiveDuration = duration ?? animationDuration;

  const responsiveCardWidth = useMemo(() => {
    if (stageWidth < 480) return Math.min(cardWidth, Math.max(138, Math.round(stageWidth * 0.38)));
    if (stageWidth < 768) return Math.min(cardWidth, Math.max(175, Math.round(stageWidth * 0.3)));
    return cardWidth;
  }, [stageWidth, cardWidth]);

  const responsiveCardHeight = useMemo(
    () => Math.round(responsiveCardWidth * (cardHeight / cardWidth)),
    [responsiveCardWidth, cardHeight, cardWidth]
  );

  const count = ringItems.length || 1;
  const angleStep = 360 / count;
  const gapPx = stageWidth < 640 ? 22 : 34;
  const radius = useMemo(() => {
    if (count <= 2) return 220;
    return Math.max(
      stageWidth < 640 ? 150 : 210,
      Math.round((responsiveCardWidth + gapPx) / (2 * Math.tan(Math.PI / count)))
    );
  }, [count, responsiveCardWidth, gapPx]);

  const stageHeight = Math.max(440, Math.round(responsiveCardHeight * 1.28) + (stageWidth < 640 ? 115 : 155));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startAngle: dragAngle,
      moved: false,
    };
    setIsPaused(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.hypot(dx, dy) > 5) {
      st.moved = true;
    }
    setDragAngle(st.startAngle + dx * 0.25);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsPaused(false);
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore if capture was not active
    }
  };

  if (!ringItems.length) return null;

  const isLowMemoryMobile = stageWidth < 640;

  return (
    <div
      ref={stageRef}
      className={`cylinder-carousel ${className}`.trim()}
      style={
        {
          height: `${stageHeight}px`,
          '--cylinder-duration': `${effectiveDuration}s`,
        } as React.CSSProperties
      }
      data-paused={!inView || isPaused ? 'true' : undefined}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!dragStateRef.current.active) setIsPaused(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <div
        className={`cylinder-carousel__tilt ${containerClassName}`.trim()}
        style={{
          transform: `translate3d(0, -14px, 0) rotateX(${tiltDeg}deg) rotateY(${dragAngle}deg)`,
        }}
      >
        <div
          className="cylinder-carousel__ring"
          style={{
            width: `${responsiveCardWidth}px`,
            height: `${responsiveCardHeight}px`,
          }}
        >
          {ringItems.map((item, idx) => {
            const rotY = idx * angleStep;
            // On mobile, decode at most 2 videos simultaneously to keep GPU scrolling smooth;
            // tapping any card still opens the full video player modal.
            const shouldMountVideo = Boolean(item.videoSrc) && inView && (!isLowMemoryMobile || idx % 2 === 1);
            return (
              <button
                key={`${item.slug ?? item.alt}-${idx}`}
                type="button"
                className={`cylinder-carousel__card group ${cardClassName}`.trim()}
                style={{
                  width: `${responsiveCardWidth}px`,
                  height: `${responsiveCardHeight}px`,
                  transform: `rotateY(${rotY}deg) translateZ(${radius}px)`,
                }}
                onClick={() => {
                  if (dragStateRef.current.moved) return;
                  onCardClick?.(item, idx % images.length);
                }}
                aria-label={item.title || item.alt}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {shouldMountVideo && (
                  <video
                    src={item.videoSrc}
                    poster={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      e.currentTarget.muted = true;
                      e.currentTarget.defaultMuted = true;
                      e.currentTarget.play().catch(() => {});
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050E1F]/95 via-[#050E1F]/25 to-transparent" />
                {(item.title || item.metric) && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-4 pb-4 sm:pb-5 text-left">
                    {item.metric && (
                      <p className="font-mono text-[10px] sm:text-[11px] font-medium text-[#5EA2FF] truncate">
                        {item.metric}
                      </p>
                    )}
                    {item.title && (
                      <p className="font-display text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 mt-0.5">
                        {item.title}
                      </p>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CylinderCarousel;
