import React, { useEffect, useRef, useState } from 'react';

interface ViewportVideoProps {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
  rootMargin?: string;
}

export const ViewportVideo: React.FC<ViewportVideoProps> = ({
  src,
  poster,
  className = '',
  eager = false,
  rootMargin = '200px 0px',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        if (visible) {
          setShouldLoad(true);
          if (!document.hidden) {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.01, rootMargin }
    );

    observer.observe(video);

    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        const rect = video.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (rect.bottom >= -150 && rect.top <= vh + 150) {
          video.play().catch(() => {});
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rootMargin]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay={eager}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      className={className}
    />
  );
};
