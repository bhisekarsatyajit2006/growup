import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClientReview, DEFAULT_WHATSAPP_MESSAGE } from '@/src/content/agencyData';
import { backendApi } from '@/src/lib/api';
import { ROUTES, normalizeRoutePath } from '@/src/lib/routes';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { FloatingWhatsApp } from '@/src/components/layout/FloatingWhatsApp';
import KineticTextLoader from '@/src/components/ui/KineticTextLoader';
import { HomePage } from '@/src/pages/HomePage';

const AboutPage = lazy(() =>
  import('@/src/pages/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);
const ServicesPage = lazy(() =>
  import('@/src/pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('@/src/pages/ServiceDetailPage').then((mod) => ({ default: mod.ServiceDetailPage }))
);
const IndustriesPage = lazy(() =>
  import('@/src/pages/IndustriesPage').then((mod) => ({ default: mod.IndustriesPage }))
);
const PortfolioPage = lazy(() =>
  import('@/src/pages/PortfolioPage').then((mod) => ({ default: mod.PortfolioPage }))
);
const CaseStudyDetailPage = lazy(() =>
  import('@/src/pages/CaseStudyDetailPage').then((mod) => ({ default: mod.CaseStudyDetailPage }))
);
const BlogPage = lazy(() =>
  import('@/src/pages/BlogPage').then((mod) => ({ default: mod.BlogPage }))
);
const AuditContactPage = lazy(() =>
  import('@/src/pages/AuditContactPage').then((mod) => ({ default: mod.AuditContactPage }))
);

const AdminGate = lazy(() =>
  import('@/src/components/admin/AdminGate').then((mod) => ({ default: mod.AdminGate }))
);

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const ADMIN_PORTAL_PATH = (import.meta.env.VITE_ADMIN_PATH || '/admin').replace(/\/+$/, '') || '/admin';

function matchesAdminRoute(currentPath: string): boolean {
  return currentPath === ADMIN_PORTAL_PATH || currentPath.startsWith(`${ADMIN_PORTAL_PATH}/`);
}

function getOrCreateVisitorId(): string {
  const storageKey = 'growup_visitor_id';
  try {
    const existing = window.localStorage.getItem(storageKey);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof window.crypto?.randomUUID === 'function'
        ? `v_${window.crypto.randomUUID().replace(/-/g, '')}`
        : `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(storageKey, generated);
    return generated;
  } catch {
    return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function detectDeviceType(): 'mobile' | 'desktop' | 'tablet' {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth || 1024;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export default function App() {
  const [path, setPath] = useState<string>(() => normalizeRoutePath(window.location.pathname || '/'));
  const isAdminRoute = matchesAdminRoute(path);
  const [showIntroLoader, setShowIntroLoader] = useState<boolean>(
    () => !matchesAdminRoute(normalizeRoutePath(window.location.pathname || '/'))
  );
  const lenisRef = useRef<Lenis | null>(null);
  const lastTrackedPathRef = useRef<string | null>(null);
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [whatsappMessage, setWhatsappMessage] = useState<string>(DEFAULT_WHATSAPP_MESSAGE);

  useEffect(() => {
    if (!showIntroLoader) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const timer = window.setTimeout(() => setShowIntroLoader(false), reduced ? 150 : 950);
    return () => window.clearTimeout(timer);
  }, [showIntroLoader]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const isCoarseTouch = window.matchMedia?.('(pointer: coarse)')?.matches;
    // Let touch devices use hardware-composited native momentum scrolling without JS interception
    if (reduced || isCoarseTouch) return undefined;

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const raf = window.requestAnimationFrame(refresh);
    const timer = window.setTimeout(refresh, 600);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [path]);

  const scrollToHashTarget = useCallback((hashId: string, attempts = 0) => {
    const el = document.getElementById(hashId);
    if (!el) {
      if (attempts < 20) {
        window.requestAnimationFrame(() => scrollToHashTarget(hashId, attempts + 1));
      }
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.05 });
    } else {
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const normalized = normalizeRoutePath(window.location.pathname || '/');
    const initialHash = window.location.hash?.replace(/^#/, '');
    if (normalized !== window.location.pathname) {
      window.history.replaceState({}, '', `${normalized}${window.location.hash || ''}`);
    }
    if (initialHash) {
      window.setTimeout(() => scrollToHashTarget(initialHash), 180);
    }
    const onPopState = () => {
      const next = normalizeRoutePath(window.location.pathname || '/');
      const nextHash = window.location.hash?.replace(/^#/, '');
      if (next !== window.location.pathname) {
        window.history.replaceState({}, '', `${next}${window.location.hash || ''}`);
      }
      setPath(next);
      if (nextHash) {
        window.requestAnimationFrame(() => scrollToHashTarget(nextHash));
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHashTarget]);

  const navigate = useCallback(
    (nextPath: string) => {
      const [rawRoute, hashId] = nextPath.split('#');
      const resolved = normalizeRoutePath(rawRoute || '/');
      const nextUrl = hashId ? `${resolved}#${hashId}` : resolved;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (nextUrl !== currentUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setPath(resolved);
      window.requestAnimationFrame(() => {
        if (hashId) {
          scrollToHashTarget(hashId);
          return;
        }
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(0, { duration: window.matchMedia('(max-width: 639px)').matches ? 0.75 : 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    [scrollToHashTarget]
  );

  const refreshTestimonials = useCallback(() => {
    return backendApi
      .getTestimonials()
      .then(({ testimonials }) => {
        if (!Array.isArray(testimonials)) return;
        const mapped: ClientReview[] = testimonials.map((t) => ({
          id: t._id,
          name: t.clientName,
          company: t.businessName,
          rating: t.rating,
          review: t.quote,
          createdAt: (t.createdAt || new Date().toISOString()).slice(0, 10),
        }));
        setReviews(mapped);
      })
      .catch(() => {
        setReviews([]);
      });
  }, []);

  const refreshSettings = useCallback(() => {
    return backendApi
      .getSettings()
      .then(({ settings }) => {
        if (settings?.whatsappMessageTemplate?.trim()) {
          setWhatsappMessage(settings.whatsappMessageTemplate.trim());
        } else {
          setWhatsappMessage(DEFAULT_WHATSAPP_MESSAGE);
        }
      })
      .catch(() => {
        setWhatsappMessage((prev) => prev || DEFAULT_WHATSAPP_MESSAGE);
      });
  }, []);

  useEffect(() => {
    refreshTestimonials();
    refreshSettings();
  }, [refreshTestimonials, refreshSettings]);

  useEffect(() => {
    if (isAdminRoute) return;
    if (lastTrackedPathRef.current === path) return;
    lastTrackedPathRef.current = path;
    backendApi.recordSiteVisit({
      visitorId: getOrCreateVisitorId(),
      path,
      device: detectDeviceType(),
    });
  }, [isAdminRoute, path]);

  const handleAddReview = useCallback((newReview: Omit<ClientReview, 'id' | 'createdAt'> & Partial<Pick<ClientReview, 'id' | 'createdAt'>>) => {
    const entry: ClientReview = {
      name: newReview.name,
      company: newReview.company,
      rating: newReview.rating,
      review: newReview.review,
      id: newReview.id || `rev-${Date.now()}`,
      createdAt: newReview.createdAt || new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => {
      return [entry, ...prev.filter((item) => item.id !== entry.id)];
    });
  }, []);

  const renderPage = () => {
    if (path === ROUTES.about) return <AboutPage onNavigate={navigate} />;
    if (path === ROUTES.services) return <ServicesPage onNavigate={navigate} />;
    if (path.startsWith(`${ROUTES.services}/`)) {
      const slug = path.replace(`${ROUTES.services}/`, '').split('/')[0];
      return <ServiceDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (path === ROUTES.industries) return <IndustriesPage onNavigate={navigate} />;
    if (path === ROUTES.work) return <PortfolioPage onNavigate={navigate} />;
    if (path.startsWith(`${ROUTES.work}/`)) {
      const slug = path.replace(`${ROUTES.work}/`, '').split('/')[0];
      return <CaseStudyDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (path === ROUTES.blog) return <BlogPage onNavigate={navigate} />;
    if (path === ROUTES.audit) return <AuditContactPage mode="audit" whatsappMessage={whatsappMessage} />;
    if (path === ROUTES.contact) return <AuditContactPage mode="contact" whatsappMessage={whatsappMessage} />;
    return (
      <HomePage
        onNavigate={navigate}
        reviews={reviews}
        onAddReview={handleAddReview}
        whatsappMessage={whatsappMessage}
      />
    );
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#050E1F] text-white flex items-center justify-center">
            <p className="font-mono text-xs tracking-widest uppercase text-[#3B89FF]">Loading Portal...</p>
          </div>
        }
      >
        <AdminGate
          onNavigate={navigate}
          onReviewsChanged={refreshTestimonials}
          onSettingsChanged={refreshSettings}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#09152B]">
      {/* Non-blocking KineticTextLoader brand splash */}
      {showIntroLoader && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050E1F] text-white transition-opacity duration-500"
          role="status"
          aria-label="Loading Grow-Up Digital Marketing Agency"
        >
          <KineticTextLoader text="Loading" />
          <p className="mt-4 font-mono text-xs tracking-[0.25em] uppercase text-[#3B89FF]">
            Grow-Up Digital
          </p>
        </div>
      )}

      <Navbar currentPath={path} onNavigate={navigate} />

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh] bg-[#050E1F]" />}>
          {renderPage()}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp whatsappMessage={whatsappMessage} />
    </div>
  );
}
