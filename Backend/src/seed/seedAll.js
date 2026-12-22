require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const { User } = require('../models/User');
const Service = require('../models/Service');
const Settings = require('../models/Settings');

const SERVICES = [
  {
    title: 'Social Media Marketing',
    slug: 'social-media-marketing',
    shortDescription: 'End-to-end Instagram, Facebook & LinkedIn growth management.',
    description: 'Strategic content calendars, community management, and brand storytelling tailored for regional and national audiences.',
    order: 1,
    isFeatured: true,
  },
  {
    title: 'Performance Marketing & Paid Ads',
    slug: 'performance-marketing-paid-ads',
    shortDescription: 'ROI-focused Meta Ads and Google Ads campaigns.',
    description: 'Full-funnel paid acquisition campaigns engineered for lead generation, e-commerce ROAS, and local footfall.',
    order: 2,
    isFeatured: true,
  },
  {
    title: 'Search Engine Optimization (SEO)',
    slug: 'search-engine-optimization',
    shortDescription: 'Technical, on-page, and off-page SEO for sustainable organic traffic.',
    description: 'Keyword strategy, site speed optimization, schema markup, and authority backlinks that rank on page one.',
    order: 3,
    isFeatured: true,
  },
  {
    title: 'Website Design & Development',
    slug: 'website-design-development',
    shortDescription: 'Fast, conversion-ready websites and landing pages.',
    description: 'Custom responsive websites, Next.js storefronts, and high-converting lead funnels built for speed and SEO.',
    order: 4,
    isFeatured: true,
  },
  {
    title: 'Reels & Short-Form Video Production',
    slug: 'reels-short-form-video-production',
    shortDescription: 'Scroll-stopping Instagram Reels and YouTube Shorts.',
    description: 'Scripting, shooting, editing, and motion graphics designed to maximize organic reach and brand recall.',
    order: 5,
  },
  {
    title: 'Branding & Graphic Design',
    slug: 'branding-graphic-design',
    shortDescription: 'Visual identities, logos, packaging, and ad creatives.',
    description: 'Cohesive brand guidelines, high-CTR ad creatives, and social media visual systems.',
    order: 6,
  },
  {
    title: 'Local SEO & Google Business Profile',
    slug: 'local-seo-google-business-profile',
    shortDescription: 'Dominate local search and Google Maps across Amravati & MH.',
    description: 'GBP optimization, local citation building, review velocity strategies, and geo-targeted visibility.',
    order: 7,
  },
  {
    title: 'WhatsApp & CRM Automation',
    slug: 'whatsapp-crm-automation',
    shortDescription: 'Automated lead capture, follow-ups, and WhatsApp Cloud workflows.',
    description: 'Instant lead routing, drip follow-up sequences, and CRM pipelines that convert inquiries faster.',
    order: 8,
  },
  {
    title: 'E-Commerce Growth & Marketplace Scaling',
    slug: 'ecommerce-growth-marketplace-scaling',
    shortDescription: 'Scale D2C stores with catalog ads, retention, and CRO.',
    description: 'Product feed optimization, checkout conversion improvements, and retention marketing for online brands.',
    order: 9,
  },
];

const seedAll = async () => {
  await connectDB();

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
    if (existingAdmin) {
      existingAdmin.name = 'Super Admin';
      existingAdmin.password = adminPassword;
      existingAdmin.role = 'super_admin';
      existingAdmin.isActive = true;
      existingAdmin.failedLoginAttempts = 0;
      existingAdmin.lockUntil = null;
      await existingAdmin.save();
    } else {
      await User.create({
        name: 'Super Admin',
        email: adminEmail.toLowerCase(),
        password: adminPassword,
        role: 'super_admin',
        isActive: true,
      });
    }
    console.log(`Configured Super Admin: ${adminEmail.toLowerCase()}`);
  } else {
    console.log('Skipping admin seed (SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set)');
  }

  for (const svc of SERVICES) {
    await Service.findOneAndUpdate({ slug: svc.slug }, svc, { upsert: true, new: true });
  }
  console.log(`Seeded ${SERVICES.length} services`);

  await Settings.findOneAndUpdate(
    { key: 'global' },
    {
      $setOnInsert: {
        key: 'global',
        agencyName: 'GROWUP DIGITAL',
        domain: 'growupdigitalagency.com',
        whatsappNumber: '+91 9325992755',
        address: 'Amravati, Maharashtra, India',
      },
    },
    { upsert: true, new: true }
  );
  console.log('Seeded default Settings');
};

seedAll()
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
  });
