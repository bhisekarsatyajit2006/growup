export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiEnvelope<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
  errors?: ApiFieldError[];
}

export class ApiRequestError extends Error {
  statusCode: number;
  errors: ApiFieldError[];

  constructor(message: string, statusCode = 500, errors: ApiFieldError[] = []) {
    super(message);
    this.name = 'ApiRequestError';
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

function buildUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}/api/v1${normalized}`;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(buildUrl(path), {
    ...options,
    headers,
    credentials: 'include',
  });

  const payload = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok || !payload?.success) {
    const firstFieldError = payload?.errors?.[0];
    const detail = firstFieldError
      ? `${firstFieldError.field}: ${firstFieldError.message}`
      : payload?.message || `Request failed (${response.status})`;
    throw new ApiRequestError(detail, response.status, payload?.errors || []);
  }

  return payload.data;
}

export interface AuditLeadPayload {
  fullName: string;
  businessName: string;
  mobileNumber: string;
  email?: string;
  businessCategory: string;
  requiredService: string;
  instagramLink?: string;
  websiteLink?: string;
  message?: string;
}

export interface ContactLeadPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  businessName?: string;
  requiredService?: string;
  message: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'closed';

export interface BackendLead {
  _id: string;
  inquiryType: 'business_audit' | 'contact';
  fullName: string;
  businessName?: string;
  mobileNumber: string;
  email?: string;
  businessCategory?: string;
  requiredService?: string;
  instagramLink?: string;
  websiteLink?: string;
  message?: string;
  status: LeadStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BackendUser {
  _id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'marketing_manager' | 'sales_manager' | 'content_manager';
  isActive: boolean;
}

export interface BackendTestimonial {
  _id: string;
  clientName: string;
  businessName: string;
  designation?: string;
  rating: number;
  quote: string;
  service?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  createdAt: string;
}

export type BlogSectionType =
  | 'heading_text'
  | 'text'
  | 'bullets'
  | 'callout'
  | 'quote'
  | 'image';

export interface BlogSection {
  id: string;
  type: BlogSectionType;
  heading: string;
  body: string;
  items: string[];
  image: string;
  caption: string;
}

export interface BlogCustomField {
  label: string;
  value: string;
}

export interface BackendBlog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category?: string;
  tags?: string[];
  authorName?: string;
  readingTime?: string;
  sections?: BlogSection[];
  customFields?: BlogCustomField[];
  author?: { name?: string; email?: string } | null;
  isPublished?: boolean;
  publishedAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
}

export interface BackendService {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  deliverables?: string[];
  features?: string[];
  startingPrice?: string;
  isFeatured?: boolean;
  order?: number;
}

export interface BackendPortfolioItem {
  _id: string;
  title: string;
  slug: string;
  clientName: string;
  category: string;
  service: string;
  summary: string;
  images?: string[];
  videoUrl?: string;
  roiResults?: Array<{ label: string; value: string }>;
  isFeatured?: boolean;
  createdAt: string;
}

export interface BackendSettings {
  agencyName?: string;
  domain?: string;
  whatsappNumber?: string;
  whatsappMessageTemplate?: string;
  email?: string;
  address?: string;
  instagramUrl?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
}

export interface VisitorAnalyticsSummary {
  totalVisitors: number;
  totalPageViews: number;
  todayVisitors: number;
  todayPageViews: number;
  last7DaysVisitors: number;
  devices: {
    mobile: number;
    desktop: number;
    tablet: number;
  };
  dailyStats: Array<{
    date: string;
    uniqueVisitors: number;
    pageViews: number;
  }>;
  topPages: Array<{
    path: string;
    views: number;
  }>;
}

export interface AnalyticsOverview {
  leads: {
    total: number;
    byStatus: Record<string, number>;
    byInquiryType: Record<string, number>;
  };
  clients: {
    total: number;
    active: number;
    totalContractValue: number;
  };
  content: {
    activeServices: number;
    portfolioCount: number;
    publishedBlogs: number;
  };
  visitors?: VisitorAnalyticsSummary;
}

export const backendApi = {
  submitAuditLead: (payload: AuditLeadPayload) =>
    apiRequest<{ lead: BackendLead }>('/leads/audit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitContactLead: (payload: ContactLeadPayload) =>
    apiRequest<{ lead: BackendLead }>('/leads/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getTestimonials: () => apiRequest<{ testimonials: BackendTestimonial[] }>('/testimonials'),

  submitPublicTestimonial: (payload: {
    clientName: string;
    businessName: string;
    rating: number;
    quote: string;
  }) =>
    apiRequest<{ testimonial: BackendTestimonial }>('/testimonials/public', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getBlogs: () => apiRequest<{ blogs: BackendBlog[] }>('/blogs?limit=100'),

  getServices: () => apiRequest<{ services: BackendService[] }>('/services'),

  getPortfolio: () => apiRequest<{ portfolio: BackendPortfolioItem[] }>('/portfolio'),

  getSettings: () => apiRequest<{ settings: BackendSettings }>('/settings'),

  recordSiteVisit: (payload: {
    visitorId: string;
    path: string;
    device: 'mobile' | 'desktop' | 'tablet';
  }) => {
    const url = buildUrl('/analytics/visit');
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => null);
  },

  updateSettings: (payload: Partial<BackendSettings>) =>
    apiRequest<{ settings: BackendSettings }>('/settings', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  // Auth & Admin endpoints (authenticated via httpOnly SameSite=Strict cookies)
  login: (payload: { email: string; password: string }) =>
    apiRequest<{ user: BackendUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  logout: () => apiRequest<null>('/auth/logout', { method: 'POST' }).catch(() => null),

  refreshAccessToken: () =>
    apiRequest<{ user: BackendUser }>('/auth/refresh-token', {
      method: 'POST',
      body: JSON.stringify({}),
    }),

  getCurrentUser: () => apiRequest<{ user: BackendUser }>('/auth/me'),

  updateCredentials: (payload: {
    currentPassword: string;
    newEmail?: string;
    newPassword?: string;
  }) =>
    apiRequest<{ user: BackendUser }>('/auth/credentials', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  getAnalyticsOverview: () =>
    apiRequest<AnalyticsOverview>('/analytics/overview', { cache: 'no-store' }),

  getLeads: (params?: { status?: string; inquiryType?: string; search?: string; limit?: number }) => {
    const qs = new URLSearchParams();
    qs.set('limit', String(params?.limit ?? 100));
    if (params?.status) qs.set('status', params.status);
    if (params?.inquiryType) qs.set('inquiryType', params.inquiryType);
    if (params?.search) qs.set('search', params.search);
    return apiRequest<{ leads: BackendLead[] }>(`/leads?${qs.toString()}`);
  },

  updateLead: (id: string, payload: { status?: LeadStatus; adminNotes?: string }) =>
    apiRequest<{ lead: BackendLead }>(`/leads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteLead: (id: string) =>
    apiRequest<null>(`/leads/${id}`, {
      method: 'DELETE',
    }),

  getAllTestimonials: () =>
    apiRequest<{ testimonials: BackendTestimonial[] }>('/testimonials?published=all'),

  createTestimonial: (payload: {
    clientName: string;
    businessName: string;
    designation?: string;
    rating: number;
    quote: string;
    service?: string;
    isFeatured?: boolean;
    isPublished?: boolean;
  }) =>
    apiRequest<{ testimonial: BackendTestimonial }>('/testimonials', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateTestimonial: (
    id: string,
    payload: Partial<{
      clientName: string;
      businessName: string;
      rating: number;
      quote: string;
      isFeatured: boolean;
      isPublished: boolean;
    }>
  ) =>
    apiRequest<{ testimonial: BackendTestimonial }>(`/testimonials/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteTestimonial: (id: string) =>
    apiRequest<null>(`/testimonials/${id}`, {
      method: 'DELETE',
    }),

  getAllBlogs: () => apiRequest<{ blogs: BackendBlog[] }>('/blogs?published=all&limit=100'),

  createBlog: (payload: {
    title: string;
    slug?: string;
    excerpt: string;
    content: string;
    coverImage?: string;
    category?: string;
    tags?: string[];
    authorName?: string;
    readingTime?: string;
    sections?: BlogSection[];
    customFields?: BlogCustomField[];
    isPublished?: boolean;
    seoTitle?: string;
    seoDescription?: string;
  }) =>
    apiRequest<{ blog: BackendBlog }>('/blogs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateBlog: (
    id: string,
    payload: Partial<{
      title: string;
      slug: string;
      excerpt: string;
      content: string;
      coverImage: string;
      category: string;
      tags: string[];
      authorName: string;
      readingTime: string;
      sections: BlogSection[];
      customFields: BlogCustomField[];
      isPublished: boolean;
      seoTitle: string;
      seoDescription: string;
    }>
  ) =>
    apiRequest<{ blog: BackendBlog }>(`/blogs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  toggleBlogPublish: (id: string) =>
    apiRequest<{ blog: BackendBlog }>(`/blogs/${id}/publish`, {
      method: 'PATCH',
    }),

  deleteBlog: (id: string) =>
    apiRequest<null>(`/blogs/${id}`, {
      method: 'DELETE',
    }),
};
