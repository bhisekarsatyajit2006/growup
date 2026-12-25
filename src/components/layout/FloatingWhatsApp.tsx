import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/src/content/agencyData';

interface FloatingWhatsAppProps {
  whatsappMessage?: string;
}

export function FloatingWhatsApp({ whatsappMessage }: FloatingWhatsAppProps) {
  const resolvedMessage = (whatsappMessage || '').trim() || DEFAULT_WHATSAPP_MESSAGE;
  const message = encodeURIComponent(resolvedMessage);
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  const callHref = `tel:+${WHATSAPP_NUMBER}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={callHref}
        aria-label={`Call Grow-Up Digital (${WHATSAPP_DISPLAY})`}
        className="group flex items-center justify-center gap-2 rounded-full bg-[#146EF5] text-white shadow-[0_12px_30px_rgba(20,110,245,0.38)] hover:bg-[#0F5AD0] hover:scale-105 active:scale-95 transition-all duration-200 p-3.5 sm:px-4 focus-visible:outline-2 focus-visible:outline-[#050E1F] focus-visible:outline-offset-2"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-5 sm:h-5 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
        </svg>
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide whitespace-nowrap">
          Call Now
        </span>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with Grow-Up Digital (${WHATSAPP_DISPLAY})`}
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.38)] hover:bg-[#1ebe5d] hover:scale-105 active:scale-95 transition-all duration-200 p-3.5 sm:pr-4 sm:pl-3.5 focus-visible:outline-2 focus-visible:outline-[#050E1F] focus-visible:outline-offset-2"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.42 1.3-1.96 1.38-.52.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.26.62.88 2.14.96 2.3.08.15.13.34.02.54-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.8 1.31 1.72 2.13 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.79.84 2.1 1 .3.15.51.23.58.35.08.13.08.73-.16 1.41z" />
        </svg>
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
