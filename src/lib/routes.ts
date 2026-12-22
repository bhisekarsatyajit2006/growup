export const ROUTES = {
  home: '/',
  about: '/about-digital-marketing-agency-in-amravati',
  services: '/digital-marketing-services-in-amravati',
  serviceDetail: (slug: string) => `/digital-marketing-services-in-amravati/${slug}`,
  industries: '/what-industries-we-serve',
  work: '/growup-digital-marketing-agency-work',
  workDetail: (slug: string) => `/growup-digital-marketing-agency-work/${slug}`,
  blog: '/blog-on-digital-marketing',
  audit: '/audit',
  contact: '/contact-details-of-digital-marketing-agency-in-amravati',
} as const;

const EXACT_REDIRECTS: Record<string, string> = {
  '/about': ROUTES.about,
  '/services': ROUTES.services,
  '/industries': ROUTES.industries,
  '/work': ROUTES.work,
  '/blog': ROUTES.blog,
  '/contact': ROUTES.contact,
};

export function normalizeRoutePath(rawPath: string): string {
  const clean = (rawPath || '/').replace(/\/+$/, '') || '/';
  if (EXACT_REDIRECTS[clean]) {
    return EXACT_REDIRECTS[clean];
  }
  if (clean.startsWith('/services/')) {
    const slug = clean.slice('/services/'.length);
    return ROUTES.serviceDetail(slug);
  }
  if (clean.startsWith('/work/')) {
    const slug = clean.slice('/work/'.length);
    return ROUTES.workDetail(slug);
  }
  return clean;
}
