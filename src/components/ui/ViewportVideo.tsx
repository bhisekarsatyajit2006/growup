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

  const tryPlay = (video: HTMLVideoElement | null) => {
    if (!video || document.hidden) return;
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    video.muted = true;
    video.defaultMuted = true;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      tryPlay(video);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        if (visible) {
          setShouldLoad(true);
          tryPlay(video);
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
          tryPlay(video);
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rootMargin, src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;
    video.load();
    tryPlay(video);
  }, [src, shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay={eager}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      onLoadedData={() => tryPlay(videoRef.current)}
      onCanPlay={() => tryPlay(videoRef.current)}
      className={className}
    />
  );
};
