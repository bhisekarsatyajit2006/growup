import { useEffect, useState } from 'react';
import { OrbitingCircles } from './OrbitingCircles';
import logo2Img from '@/src/assets/images/logo2.png.jpeg';

export function SocialMediaOrbit() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(media.matches);
    update();
    if (media.addEventListener) {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener?.(update);
    return () => media.removeListener?.(update);
  }, []);

  return (
    <div className="relative flex h-[300px] sm:h-[380px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#050E1F] border border-white/10">
      {/* Center Grow-Up GU Emblem */}
      <div className="z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white p-2.5 sm:p-3 shadow-xl border border-white/20 overflow-hidden">
        <img
          src={logo2Img}
          alt="Grow-Up Digital Emblem"
          className="h-full w-full object-contain select-none"
          draggable={false}
        />
      </div>

      {/* Inner Ring: Instagram, LinkedIn, YouTube */}
      <OrbitingCircles iconSize={isMobile ? 36 : 42} radius={isMobile ? 72 : 86} speed={1.1}>
        <SocialIcons.instagram />
        <SocialIcons.linkedin />
        <SocialIcons.youtube />
      </OrbitingCircles>

      {/* Outer Ring: Facebook, WhatsApp, X */}
      <OrbitingCircles iconSize={isMobile ? 38 : 46} radius={isMobile ? 118 : 144} reverse speed={0.85}>
        <SocialIcons.facebook />
        <SocialIcons.whatsapp />
        <SocialIcons.x />
        <SocialIcons.instagram />
      </OrbitingCircles>
    </div>
  );
}

export const SocialIcons = {
  instagram: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-label="Instagram">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#ig-grad)" strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4.3" stroke="url(#ig-grad)" strokeWidth="2.1" />
      <circle cx="17.5" cy="6.5" r="1.3" fill="#D6249F" />
    </svg>
  ),
  facebook: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#1877F2" aria-label="Facebook">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  ),
  linkedin: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#0A66C2" aria-label="LinkedIn">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  youtube: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FF0000" aria-label="YouTube">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  ),
  x: () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#050E1F" aria-label="X">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  whatsapp: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#25D366" aria-label="WhatsApp">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.42 1.3-1.96 1.38-.52.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.26.62.88 2.14.96 2.3.08.15.13.34.02.54-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.8 1.31 1.72 2.13 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
    </svg>
  ),
  gmail: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-label="Email">
      <path d="M3 7.5V17.5C3 18.6 3.9 19.5 5 19.5H7.2V11.8L12 15.4L16.8 11.8V19.5H19C20.1 19.5 21 18.6 21 17.5V7.5C21 5.9 19.2 5 17.9 6L12 10.4L6.1 6C4.8 5 3 5.9 3 7.5Z" fill="#EA4335" />
      <path d="M3 7.5V17.5C3 18.6 3.9 19.5 5 19.5H7.2V11.8L3 8.6V7.5Z" fill="#4285F4" />
      <path d="M21 7.5V17.5C21 18.6 20.1 19.5 19 19.5H16.8V11.8L21 8.6V7.5Z" fill="#34A853" />
      <path d="M16.8 11.8V19.5H19C20.1 19.5 21 18.6 21 17.5V7.5C21 5.9 19.2 5 17.9 6L16.8 6.8V11.8Z" fill="#FBBC05" />
    </svg>
  ),
  location: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-label="Location">
      <path
        d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
        fill="#3B89FF"
      />
      <circle cx="12" cy="9" r="3" fill="#FFFFFF" />
    </svg>
  ),
  phone: () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#146EF5" aria-label="Call">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
    </svg>
  ),
};
