import heroIntroVideo from '@/src/assets/images/Brand_intro_animation.mp4';
import mobileHeroIntroVideo from '@/src/assets/images/Brand_intro_animation_whenmobile responsive.mp4';
import growUpOfficeVideo from '@/src/assets/images/GrowUp_Office_NoText.mp4';
import founderPortrait from '@/src/assets/images/founder-portrait.png';
import img1Asset from '@/src/assets/images/img1.png';
import img2Asset from '@/src/assets/images/img2.png';
import img3Asset from '@/src/assets/images/img3.png';
import img4Asset from '@/src/assets/images/img4.png';
import oipIndustryImage from '@/src/assets/images/OIP.jpg';
import vid1Asset from '@/src/assets/images/vid1.mp4';
import vid2Asset from '@/src/assets/images/vid2.mp4';
import vid3Asset from '@/src/assets/images/vid3.mp4';
import vid4Asset from '@/src/assets/images/vid4.mp4';

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  deliverables: string[];
  outcomes: { label: string; value: string }[];
  process: { step: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  highlightSocial?: boolean;
}

export interface IndustryItem {
  slug: string;
  title: string;
  sector: string;
  summary: string;
  outcome: string;
  image: string;
  highlights: string[];
}

export interface PortfolioItem {
  slug: string;
  title: string;
  client: string;
  category: 'Performance' | 'Web Dev' | 'Reels & Video' | 'Branding';
  metric: string;
  timeframe: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  video?: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ClientReview {
  id: string;
  name: string;
  company: string;
  rating: number;
  review: string;
  createdAt: string;
}

export const WHATSAPP_NUMBER = '918698591447';
export const WHATSAPP_DISPLAY = '+91 86985 91447';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Grow-Up Digital Marketing Agency! I would like to discuss growing my business.';
export const AGENCY_EMAIL = 'growupdigital.mh27@gmail.com';
export const AGENCY_LOCATION = 'Amravati, Maharashtra, India';
export const INSTAGRAM_URL =
  'https://www.instagram.com/growupdigital_mh27?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==';
export const INSTAGRAM_HANDLE = '@growupdigital_mh27';

/**
 * Replace HERO_VIDEO_URL with your .mp4 or .webm URL/path when ready
 * (e.g. "/assets/hero-reel.mp4") and the hero section will automatically
 * play your video behind the headline.
 */
export const HERO_VIDEO_URL = heroIntroVideo;
export const MOBILE_HERO_VIDEO_URL = mobileHeroIntroVideo;
export const HERO_POSTER_IMAGE = '/src/assets/images/hero_agency_studio_1797433601180.jpg';
export const ABOUT_TEAM_IMAGE = '/src/assets/images/about_creative_team_1797433603684.jpg';
export const OFFICE_VIDEO_URL = growUpOfficeVideo;
export const LOGO_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-15_at_10.03.38_PM_0b2a6757.jpeg';

/**
 * Set FOUNDER_INFO.image to your founder portrait path/import when ready
 * (e.g. "/src/assets/images/founder.jpg").
 */
export const FOUNDER_INFO = {
  name: 'Rn Naik',
  title: 'Founder & CEO of Grow-Up Digital',
  role: 'Grow-Up Digital Marketing Agency',
  location: 'Amravati, Maharashtra',
  quote:
    'We built Grow-Up Digital so ambitious brands never have to choose between standout creative storytelling and measurable performance ROI.',
  image: founderPortrait,
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Creative Strategy',
    subtitle: 'Research-led positioning before a single ad runs',
    description:
      'Every campaign starts with audience mapping, competitor tear-downs, and sharp messaging angles engineered to stop scrolls and earn attention.',
  },
  {
    index: '02',
    title: 'Professional Team',
    subtitle: 'Strategists, filmmakers, designers, and engineers under one roof',
    description:
      'No hand-off gaps between freelancers. Your account is driven by dedicated creative directors, performance media buyers, and full-stack developers.',
  },
  {
    index: '03',
    title: 'Quality Content',
    subtitle: 'Studio-grade visuals, reels, and conversion copywriting',
    description:
      'From 4K vertical reels and commercial product shoots to high-trust brand identities, we craft assets built for modern feeds and buyer psychology.',
  },
  {
    index: '04',
    title: 'Growth-Focused Approach',
    subtitle: 'Revenue, qualified leads, and measurable ROI first',
    description:
      'We track cost per qualified lead, conversion rate, and pipeline velocity every week—optimizing budgets toward channels that actually scale revenue.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'digital-marketing',
    index: '01',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Full-funnel omnichannel growth engines built for compounding demand.',
    summary:
      'Search engine optimization, conversion funnels, email automation, and local visibility engineered to turn search intent into steady revenue.',
    description:
      'We unify technical SEO, local search dominance across Amravati and Maharashtra, content architecture, and automated lead nurturing so your brand captures demand at every stage of the buyer journey.',
    deliverables: [
      'Technical & Local SEO Architecture',
      'Conversion Rate Optimization (CRO)',
      'Search & Funnel Analytics Tracking',
      'Automated WhatsApp & Email Lead Flows',
    ],
    outcomes: [
      { label: 'Organic Traffic Growth', value: '+210% in 6 Months' },
      { label: 'Inbound Lead Conversion', value: '3.2x Funnel Lift' },
    ],
    process: [
      { step: '01', title: 'Audit & Opportunity Mapping', detail: 'Full technical crawl, keyword gap analysis, and competitor funnel breakdown.' },
      { step: '02', title: 'Funnel & Content Architecture', detail: 'Restructure landing pages, schema markup, and high-intent search hubs.' },
      { step: '03', title: 'Compounding Execution', detail: 'Weekly authority building, conversion testing, and transparent ROI reporting.' },
    ],
    faqs: [
      {
        q: 'How soon do we see measurable traction from digital marketing?',
        a: 'Paid and CRO adjustments deliver measurable lead flow within 2–3 weeks, while organic SEO compounds steadily across months 2 through 6.',
      },
      {
        q: 'Do you handle local SEO for regional businesses?',
        a: 'Yes. We optimize Google Business Profiles, regional landing pages, and structured local schema for businesses across Amravati, Nagpur, Pune, and pan-India.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    index: '02',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    tagline: 'Consistent brand authority across Instagram, Facebook, LinkedIn, YouTube, and X.',
    summary:
      'End-to-end content calendars, community management, and platform-native storytelling that build loyal audiences and inbound DMs.',
    description:
      'We turn scattered social profiles into cohesive media channels. Our team manages content planning, carousel design, caption hooks, posting cadence, and audience engagement across every major social platform.',
    highlightSocial: true,
    deliverables: [
      'Monthly Content Calendars & Hook Scripting',
      'Instagram, LinkedIn & Facebook Management',
      'YouTube Shorts & Channel Optimization',
      'Community Replies, DM Routing & Monthly Insights',
    ],
    outcomes: [
      { label: 'Monthly Organic Reach', value: '4.5x Account Reach' },
      { label: 'Profile-to-Inquiry Rate', value: '+175% Inbound DMs' },
    ],
    process: [
      { step: '01', title: 'Voice & Content Pillars', detail: 'Define 4–5 repeatable formats tailored to your audience and industry.' },
      { step: '02', title: 'Production & Design Sprints', detail: 'Batch-produce carousels, static creatives, and short-form video hooks.' },
      { step: '03', title: 'Publish & Community Growth', detail: 'Consistent scheduling, trend adaptation, and monthly engagement diagnostics.' },
    ],
    faqs: [
      {
        q: 'Which social media platforms do you manage?',
        a: 'We manage Instagram, Facebook, LinkedIn, YouTube, X (Twitter), and WhatsApp Business channels tailored to where your buyers spend time.',
      },
      {
        q: 'Do you handle both design and copywriting?',
        a: 'Yes—everything from visual layouts and motion graphics to hooks, captions, and hashtag strategy is handled in-house.',
      },
    ],
  },
  {
    slug: 'reels-video-production',
    index: '03',
    title: 'Reels & Video Production',
    shortTitle: 'Reels & Video',
    tagline: 'Scroll-stopping short-form reels and brand films built for retention.',
    summary:
      'Concept scripting, studio & on-location shoots, kinetic editing, color grading, and sound design built for high watch-time.',
    description:
      'Attention is won in the first 1.5 seconds. Our production crew plans, shoots, and edits crisp vertical reels, founder authority videos, and commercial product films that drive shares, saves, and buyer trust.',
    deliverables: [
      'Hook Scripting & Shot Storyboarding',
      '4K Cinema Camera & Gimbal Production',
      'Dynamic Retention Editing & Captions',
      'Color Grading & Commercial Sound Design',
    ],
    outcomes: [
      { label: 'Average 3-Second Hold Rate', value: '74% Viewer Retention' },
      { label: 'Campaign Reel Views', value: '1.2M+ Organic Views' },
    ],
    process: [
      { step: '01', title: 'Hook & Script Lab', detail: 'Write punchy 30–60 second scripts anchored around customer pain points and proof.' },
      { step: '02', title: 'Production Shoot Day', detail: 'Capture crisp lighting, stabilized movement, and multi-angle B-roll efficiently.' },
      { step: '03', title: 'Post-Production & Delivery', detail: 'Fast-paced cuts, custom typography, color grade, and platform-ready exports.' },
    ],
    faqs: [
      {
        q: 'Can you produce reels even if our team is camera-shy?',
        a: 'Absolutely. We provide teleprompter-friendly prompts, guided direction on set, and visual B-roll formats that look natural and confident.',
      },
    ],
  },
  {
    slug: 'branding-graphic-design',
    index: '04',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding & Design',
    tagline: 'Memorable visual identities, packaging, and campaign design systems.',
    summary:
      'Logo architecture, typography & color systems, packaging design, and high-impact ad creatives that command category authority.',
    description:
      'Strong brands lower acquisition costs because customers trust them at first glance. We craft cohesive identity systems—from geometric logos and brand guidelines to print collateral and high-CTR ad creatives.',
    deliverables: [
      'Logo Systems & Brand Identity Guidelines',
      'Packaging & Print Collateral Design',
      'High-CTR Static & Motion Ad Creatives',
      'Pitch Decks & Corporate Stationery',
    ],
    outcomes: [
      { label: 'Ad Creative Click-Through', value: '2.6x Industry Avg CTR' },
      { label: 'Brand Recall Consistency', value: '100% Unified System' },
    ],
    process: [
      { step: '01', title: 'Brand Positioning & Moodboards', detail: 'Align on visual tone, category differentiation, and target perception.' },
      { step: '02', title: 'Identity & Design Language', detail: 'Build primary marks, color tokens, typographic pairing, and layout grids.' },
      { step: '03', title: 'Asset Rollout Kit', detail: 'Deliver print-ready files, social templates, and full vector source packages.' },
    ],
    faqs: [
      {
        q: 'Do we receive editable source files and brand guidelines?',
        a: 'Yes, every branding engagement includes vector source files, web formats, font specifications, and a clear usage guide.',
      },
    ],
  },
  {
    slug: 'performance-marketing',
    index: '05',
    title: 'Performance Marketing',
    shortTitle: 'Performance Ads',
    tagline: 'ROI-obsessed Meta Ads and Google Ads engineered for predictable scale.',
    summary:
      'Structured campaign testing, creative iteration, pixel & conversion API tracking, and disciplined ROAS optimization.',
    description:
      'We treat ad spend like capital allocation. Through rapid creative testing, hyper-targeted Meta and Google Search campaigns, and server-side conversion tracking, we generate qualified leads and profitable e-commerce sales.',
    deliverables: [
      'Meta (Instagram & Facebook) Ad Campaigns',
      'Google Search, Shopping & YouTube Ads',
      'Conversion API & GA4 Event Attribution',
      'Weekly Creative Refresh & ROAS Scaling',
    ],
    outcomes: [
      { label: 'Blended Campaign ROAS', value: '4.2x Return on Spend' },
      { label: 'Cost Per Qualified Lead', value: '-38% Lower CPA' },
    ],
    process: [
      { step: '01', title: 'Tracking & Offer Audit', detail: 'Verify pixel/CAPI signals, clean landing page speed, and sharpen the lead offer.' },
      { step: '02', title: 'Creative & Audience Matrix', detail: 'Launch structured ad sets pairing video hooks, static proof, and intent keywords.' },
      { step: '03', title: 'Scale & Prune Weekly', detail: 'Cut wasted spend fast and scale winning ad combinations with weekly reporting.' },
    ],
    faqs: [
      {
        q: 'What ad budget do we need to get started?',
        a: 'We tailor media plans to your market—whether testing local lead generation or scaling national D2C sales—ensuring every rupee is tracked.',
      },
    ],
  },
  {
    slug: 'website-development',
    index: '06',
    title: 'Website Development',
    shortTitle: 'Website Dev',
    tagline: 'High-converting, lightning-fast custom websites & landing pages engineered for revenue.',
    summary:
      'Custom React, Next.js, and conversion-focused business websites built for sub-second speed, SEO structure, and lead capture.',
    description:
      'Your website is your highest-leverage salesperson. We architect and engineer fast, mobile-first corporate websites, high-converting ad landing pages, and scalable web apps designed to turn clicks into booked calls and orders.',
    deliverables: [
      'Custom React / Next.js Web Engineering',
      'High-Converting Ad Landing Pages',
      'Mobile-First UI & Speed Optimization',
      'WhatsApp, CRM & Analytics Integration',
    ],
    outcomes: [
      { label: 'Core Web Vitals Speed', value: '99+ Performance Score' },
      { label: 'Landing Conversion Lift', value: '+140% Lead Conversions' },
    ],
    process: [
      { step: '01', title: 'UX Wireframe & Funnel Architecture', detail: 'Map visitor journeys, trust proof, and clear call-to-action flows before writing code.' },
      { step: '02', title: 'Custom Build & Interactive Motion', detail: 'Develop clean, responsive interfaces with crisp animations and fast asset delivery.' },
      { step: '03', title: 'Tracking, SEO & Launch QA', detail: 'Wire Meta Pixel, GA4, technical schema, and speed tests before going live.' },
    ],
    faqs: [
      {
        q: 'Do you build custom-coded websites or CMS sites?',
        a: 'We specialize in custom React/Next.js and high-speed modern web builds, alongside tailored CMS dashboards when your team needs frequent content publishing.',
      },
      {
        q: 'Will my website be optimized for mobile devices and SEO?',
        a: 'Yes—every site is engineered mobile-first with semantic structure, clean technical SEO, and fast asset delivery out of the box.',
      },
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'real-estate',
    title: 'Real Estate & Architecture',
    sector: 'Property & Developers',
    summary: 'Walkthrough reels, project launch websites, and high-intent Meta & Google lead generation.',
    outcome: '+190 Qualified Site Visits in 90 Days',
    image: '/src/assets/images/work_real_estate_campaign_1797433601547.jpg',
    highlights: ['3D & Twilight Walkthrough Reels', 'Verified Buyer Lead Forms', 'Location SEO Pages'],
  },
  {
    slug: 'ecommerce-d2c',
    title: 'E-Commerce & D2C Brands',
    sector: 'Retail & Consumer Goods',
    summary: 'Studio product shoots, high-converting storefronts, and profitable Meta + Google Shopping ads.',
    outcome: '4.4x Blended ROAS Across Paid Channels',
    image: '/src/assets/images/work_ecommerce_brand_1797433600842.jpg',
    highlights: ['Product Packaging & Identity', 'UGC & Studio Ad Creatives', 'Checkout Speed Optimization'],
  },
  {
    slug: 'healthcare-clinics',
    title: 'Healthcare & Aesthetic Clinics',
    sector: 'Medical & Wellness',
    summary: 'Trust-building doctor reels, local search visibility, and seamless WhatsApp appointment booking.',
    outcome: '+140% Monthly Patient Consultations',
    image: oipIndustryImage,
    highlights: ['Educational Doctor Video Series', 'Local Map Pack Dominance', 'Instant WhatsApp Booking'],
  },
  {
    slug: 'saas-b2b-tech',
    title: 'Technology & B2B Services',
    sector: 'Software & Enterprises',
    summary: 'Custom React web platforms, LinkedIn authority systems, and qualified demo pipeline campaigns.',
    outcome: '+220% Qualified Demo Requests',
    image: '/src/assets/images/work_web_platform_1797433602431.jpg',
    highlights: ['Conversion-Focused Web Apps', 'LinkedIn Executive Positioning', 'High-Intent Search Ads'],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: 'nanda-traders-solar-campaign',
    title: 'Nanda Traders Solar Launch Creative',
    client: 'Nanda Traders · Solar & Hardware',
    category: 'Branding',
    metric: '+165% Local Solar Inquiries',
    timeframe: 'Amravati Campaign',
    summary: 'Regional Marathi social creative and direct-response Meta ad system for residential solar installations.',
    challenge: 'Low homeowner awareness of monthly electricity bill savings and weak local inquiry volume.',
    solution: 'Crafted high-trust regional Marathi ad creatives highlighting clean energy savings with direct call & WhatsApp CTAs.',
    results: ['+165% qualified local homeowner calls', '3.9x return on local Meta ad spend', 'Consistent daily lead flow in Amravati'],
    image: img1Asset,
  },
  {
    slug: 'nanda-traders-bill-savings-ads',
    title: 'Nanda Traders Zero-Bill Ad Funnel',
    client: 'Nanda Traders · Solar & Hardware',
    category: 'Performance',
    metric: '3.9x Local Ad ROAS',
    timeframe: '8-Week Sprint',
    summary: 'Targeted regional social campaign addressing electricity bill pain points with benefit-led visual storytelling.',
    challenge: 'Generic hardware ads failed to differentiate rooftop solar ROI for Amravati families.',
    solution: 'Designed bold yellow-and-green Marathi hook creatives paired with geo-targeted Instagram and Facebook lead ads.',
    results: ['42% lower cost per solar inquiry', '2.8x higher ad click-through rate', 'Full pipeline across Katora Naka & Amravati'],
    image: img2Asset,
  },
  {
    slug: 'wasurekha-loan-services-identity',
    title: 'Wasurekha All-Loan Services Creative',
    client: 'Wasurekha Property & Loans',
    category: 'Branding',
    metric: '+210% Loan Consultations',
    timeframe: 'Amravati Campaign',
    summary: 'Structured multi-product financial creative uniting home, business, MSME, and vehicle loan offers in one visual grid.',
    challenge: 'Prospects did not realize Wasurekha offered used-car, LAP, MSME, and commercial vehicle financing under one roof.',
    solution: 'Built a crisp icon-led service showcase in forest green, maroon, and gold with instant call-now attribution.',
    results: ['+210% inbound phone inquiries', 'Clear multi-product recall on WhatsApp & Instagram', 'High local trust across Jawahar Road'],
    image: img3Asset,
  },
  {
    slug: 'wasurekha-dream-home-campaign',
    title: 'Wasurekha Dream Home Finance Campaign',
    client: 'Wasurekha Property & Loans',
    category: 'Performance',
    metric: '4.1x Lead Conversion Lift',
    timeframe: '6-Week Launch',
    summary: 'Aspirational home-ownership campaign pairing architectural visuals with transparent loan options.',
    challenge: 'Homebuyers hesitated due to complex loan paperwork and unclear eligibility.',
    solution: 'Launched trust-first social creatives spotlighting fast home loans, LAP, and MSME support with direct consultation CTAs.',
    results: ['4.1x lift in qualified borrower calls', '35% faster lead-to-application turnaround', 'Strong repeat shares on WhatsApp Business'],
    image: img4Asset,
  },
  {
    slug: 'crestline-residences-campaign',
    title: 'Crestline Luxury Villas Reel Campaign',
    client: 'Crestline Developers',
    category: 'Reels & Video',
    metric: '190+ Site Visits Booked',
    timeframe: '8-Week Launch Sprint',
    summary: 'Twilight architectural film production paired with hyper-targeted local buyer lead funnels.',
    challenge: 'Low lead quality from unverified property portals and sluggish inquiry follow-up.',
    solution: 'Produced cinema walkthrough reels and deployed a fast mobile funnel with direct WhatsApp qualification.',
    results: ['190+ qualified site visits scheduled', '1.1M+ organic and paid regional video views', '62% faster lead-to-visit response'],
    image: '/src/assets/images/work_real_estate_campaign_1797433601547.jpg',
    video: vid1Asset,
  },
  {
    slug: 'verve-studio-reel-series',
    title: 'Verve Viral Reel Engine',
    client: 'Verve Culinary Group',
    category: 'Reels & Video',
    metric: '1.8M Organic Views',
    timeframe: 'Ongoing Retainer',
    summary: 'Kinetic short-form reel series engineered for high 3-second retention, shares, and local footfall.',
    challenge: 'Strong in-person experience that needed scroll-stopping vertical video hooks on Instagram.',
    solution: 'Established a cohesive visual system and shot 4K kinetic reels every fortnight.',
    results: ['1.8M+ organic reel views in 4 months', '+85% weekend bookings', '3.1x follower-to-visit growth'],
    image: '/src/assets/images/work_reels_production_1797433601803.jpg',
    video: vid2Asset,
  },
  {
    slug: 'studio-commercial-reel-production',
    title: '4K Studio Commercial Film & Reels',
    client: 'Grow-Up Production House',
    category: 'Reels & Video',
    metric: '74% Viewer Retention',
    timeframe: 'Studio Production',
    summary: 'High-contrast studio shoots, dynamic motion edits, and commercial product films built for modern feeds.',
    challenge: 'Brands needed studio-grade video hooks without multi-agency coordination delays.',
    solution: 'Produced full script-to-edit commercial reels under one roof for Instagram Reels and YouTube Shorts.',
    results: ['74% average 3-second hold rate', '3.4x hook retention vs. static posts', 'Multi-platform vertical & widescreen delivery'],
    image: '/src/assets/images/hero_agency_studio_1797433601180.jpg',
    video: vid3Asset,
  },
  {
    slug: 'brand-growth-motion-showcase',
    title: 'Brand Motion & Social Reel Showcase',
    client: 'Grow-Up Digital Clients',
    category: 'Reels & Video',
    metric: '4.4x Campaign Engagement',
    timeframe: 'Featured Reel',
    summary: 'High-energy brand storytelling reel combining motion graphics, product highlights, and conversion pacing.',
    challenge: 'Standing out in crowded regional social feeds required sharper pacing and brand-consistent motion.',
    solution: 'Engineered custom motion-led reel edits tailored for Instagram explore and Meta paid retargeting.',
    results: ['4.4x higher engagement rate', '2.6x ad click-through lift', 'Ready-to-scale ad creative library'],
    image: '/src/assets/images/work_ecommerce_brand_1797433600842.jpg',
    video: vid4Asset,
  },
];

