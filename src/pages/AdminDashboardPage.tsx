import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  FileText,
  Inbox,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  ExternalLink,
  EyeOff,
  Eye,
  Edit3,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { GrowUpBrandMark } from '@/src/components/layout/Navbar';
import { BlogComposer, BlogComposerPayload } from '@/src/components/admin/BlogComposer';
import { DEFAULT_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '@/src/content/agencyData';
import {
  AnalyticsOverview,
  ApiRequestError,
  BackendBlog,
  BackendLead,
  BackendTestimonial,
  BackendUser,
  LeadStatus,
  backendApi,
} from '@/src/lib/api';

interface AdminDashboardPageProps {
  user: BackendUser;
  onUserUpdated: (user: BackendUser) => void;
  onLogout: () => Promise<void>;
  onNavigate: (path: string) => void;
  onReviewsChanged?: () => void;
  onSettingsChanged?: () => void;
}

type AdminTab = 'inquiries' | 'reviews' | 'blogs' | 'visitors' | 'whatsapp' | 'security';

const LEAD_STATUS_OPTIONS: LeadStatus[] = ['new', 'contacted', 'qualified', 'converted', 'closed'];

const STATUS_BADGE_CLASSES: Record<LeadStatus, string> = {
  new: 'bg-blue-50 text-[#146EF5] border-blue-200',
  contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  qualified: 'bg-purple-50 text-purple-700 border-purple-200',
  converted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  closed: 'bg-slate-100 text-slate-600 border-slate-200',
};

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  user,
  onUserUpdated,
  onLogout,
  onNavigate,
  onReviewsChanged,
  onSettingsChanged,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');

  const [loadingData, setLoadingData] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [leads, setLeads] = useState<BackendLead[]>([]);
  const [reviews, setReviews] = useState<BackendTestimonial[]>([]);
  const [blogs, setBlogs] = useState<BackendBlog[]>([]);

  // Inquiries filters & notes drafts
  const [leadSearch, setLeadSearch] = useState('');
  const [leadTypeFilter, setLeadTypeFilter] = useState<'all' | 'business_audit' | 'contact'>('all');
  const [leadStatusFilter, setLeadStatusFilter] = useState<'all' | LeadStatus>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  // New Review form
  const [revName, setRevName] = useState('');
  const [revCompany, setRevCompany] = useState('');
  const [revDesignation, setRevDesignation] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revQuote, setRevQuote] = useState('');
  const [revPublished, setRevPublished] = useState(true);
  const [savingReview, setSavingReview] = useState(false);

  // Blog editor state
  const [editingBlog, setEditingBlog] = useState<BackendBlog | null>(null);
  const [savingBlog, setSavingBlog] = useState(false);

  // WhatsApp Message Template state
  const [waTemplateDraft, setWaTemplateDraft] = useState(DEFAULT_WHATSAPP_MESSAGE);
  const [savingWaTemplate, setSavingWaTemplate] = useState(false);

  // Security / Credentials state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');
  const [savingCredentials, setSavingCredentials] = useState(false);

  const notify = useCallback((type: 'success' | 'error', text: string) => {
    setBanner({ type, text });
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [ov, leadsRes, revRes, blogsRes, settingsRes] = await Promise.all([
        backendApi.getAnalyticsOverview(),
        backendApi.getLeads({ limit: 100 }),
        backendApi.getAllTestimonials(),
        backendApi.getAllBlogs(),
        backendApi.getSettings().catch(() => null),
      ]);
      setOverview(ov);
      setLeads(leadsRes.leads || []);
      setReviews(revRes.testimonials || []);
      setBlogs(blogsRes.blogs || []);
      if (settingsRes?.settings?.whatsappMessageTemplate) {
        setWaTemplateDraft(settingsRes.settings.whatsappMessageTemplate);
      }
      const drafts: Record<string, string> = {};
      for (const l of leadsRes.leads || []) {
        drafts[l._id] = l.adminNotes || '';
      }
      setNoteDrafts(drafts);
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to load dashboard data.');
    } finally {
      setLoadingData(false);
    }
  }, [notify]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  useEffect(() => {
    const refreshOverviewOnly = () => {
      if (document.hidden) return;
      backendApi
        .getAnalyticsOverview()
        .then((ov) => setOverview(ov))
        .catch(() => {});
    };
    window.addEventListener('focus', refreshOverviewOnly);
    document.addEventListener('visibilitychange', refreshOverviewOnly);
    return () => {
      window.removeEventListener('focus', refreshOverviewOnly);
      document.removeEventListener('visibilitychange', refreshOverviewOnly);
    };
  }, []);

  const handleLogout = async () => {
    setLeads([]);
    setReviews([]);
    setBlogs([]);
    setOverview(null);
    await onLogout();
  };

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    return leads.filter((lead) => {
      if (leadTypeFilter !== 'all' && lead.inquiryType !== leadTypeFilter) return false;
      if (leadStatusFilter !== 'all' && lead.status !== leadStatusFilter) return false;
      if (!q) return true;
      return (
        lead.fullName.toLowerCase().includes(q) ||
        (lead.businessName || '').toLowerCase().includes(q) ||
        (lead.email || '').toLowerCase().includes(q) ||
        lead.mobileNumber.toLowerCase().includes(q) ||
        (lead.requiredService || '').toLowerCase().includes(q)
      );
    });
  }, [leads, leadSearch, leadTypeFilter, leadStatusFilter]);

  const handleLeadStatusChange = async (leadId: string, status: LeadStatus) => {
    try {
      const { lead } = await backendApi.updateLead(leadId, { status });
      setLeads((prev) => prev.map((item) => (item._id === leadId ? lead : item)));
      notify('success', `Inquiry status updated to "${status}".`);
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to update lead status.');
    }
  };

  const handleSaveLeadNote = async (leadId: string) => {
    try {
      const { lead } = await backendApi.updateLead(leadId, { adminNotes: noteDrafts[leadId] ?? '' });
      setLeads((prev) => prev.map((item) => (item._id === leadId ? lead : item)));
      notify('success', 'Admin note saved.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to save admin note.');
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    try {
      await backendApi.deleteLead(leadId);
      setLeads((prev) => prev.filter((item) => item._id !== leadId));
      notify('success', 'Inquiry deleted.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to delete inquiry.');
    }
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (revName.trim().length < 2 || revCompany.trim().length < 2 || revQuote.trim().length < 5) {
      notify('error', 'Client name (2+ chars), business name (2+ chars), and quote (5+ chars) are required.');
      return;
    }
    setSavingReview(true);
    try {
      const { testimonial } = await backendApi.createTestimonial({
        clientName: revName.trim(),
        businessName: revCompany.trim(),
        designation: revDesignation.trim(),
        rating: revRating,
        quote: revQuote.trim(),
        isPublished: revPublished,
      });
      setReviews((prev) => [testimonial, ...prev]);
      setRevName('');
      setRevCompany('');
      setRevDesignation('');
      setRevRating(5);
      setRevQuote('');
      onReviewsChanged?.();
      notify('success', 'Review added.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to add review.');
    } finally {
      setSavingReview(false);
    }
  };

  const handleToggleReviewPublished = async (item: BackendTestimonial) => {
    try {
      const { testimonial } = await backendApi.updateTestimonial(item._id, {
        isPublished: !item.isPublished,
      });
      setReviews((prev) => prev.map((r) => (r._id === item._id ? testimonial : r)));
      onReviewsChanged?.();
      notify('success', testimonial.isPublished ? 'Review published to site.' : 'Review hidden from public site.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to update review.');
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!window.confirm('Delete this review permanently?')) return;
    try {
      await backendApi.deleteTestimonial(id);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      onReviewsChanged?.();
      notify('success', 'Review deleted.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to delete review.');
    }
  };

  const handleSaveBlog = async (payload: BlogComposerPayload) => {
    setSavingBlog(true);
    try {
      if (editingBlog) {
        const { blog } = await backendApi.updateBlog(editingBlog._id, payload);
        setBlogs((prev) => prev.map((b) => (b._id === editingBlog._id ? blog : b)));
        setEditingBlog(null);
        notify('success', 'Blog post updated.');
      } else {
        const { blog } = await backendApi.createBlog(payload);
        setBlogs((prev) => [blog, ...prev]);
        notify('success', blog.isPublished ? 'Blog post published!' : 'Blog draft saved.');
      }
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to save blog post.');
    } finally {
      setSavingBlog(false);
    }
  };

  const handleToggleBlogPublish = async (blog: BackendBlog) => {
    try {
      const { blog: updated } = await backendApi.toggleBlogPublish(blog._id);
      setBlogs((prev) => prev.map((b) => (b._id === blog._id ? updated : b)));
      notify('success', updated.isPublished ? 'Blog published.' : 'Blog moved to drafts.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to toggle publish status.');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm('Delete this blog post permanently?')) return;
    try {
      await backendApi.deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      if (editingBlog?._id === id) setEditingBlog(null);
      notify('success', 'Blog post deleted.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to delete blog post.');
    }
  };

  const handleSaveWaTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = waTemplateDraft.trim();
    if (trimmed.length < 3) {
      notify('error', 'WhatsApp message template must be at least 3 characters.');
      return;
    }
    setSavingWaTemplate(true);
    try {
      const { settings } = await backendApi.updateSettings({ whatsappMessageTemplate: trimmed });
      setWaTemplateDraft(settings.whatsappMessageTemplate || trimmed);
      onSettingsChanged?.();
      notify('success', 'WhatsApp message template updated! Live across your website.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to save WhatsApp template.');
    } finally {
      setSavingWaTemplate(false);
    }
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      notify('error', 'Enter your current password to confirm changes.');
      return;
    }
    const trimmedEmail = newAdminEmail.trim();
    if (!trimmedEmail && !newAdminPassword) {
      notify('error', 'Enter a new email or a new password.');
      return;
    }
    if (newAdminPassword && newAdminPassword !== confirmAdminPassword) {
      notify('error', 'New password and confirmation do not match.');
      return;
    }

    setSavingCredentials(true);
    try {
      const { user: updatedUser } = await backendApi.updateCredentials({
        currentPassword,
        ...(trimmedEmail ? { newEmail: trimmedEmail } : {}),
        ...(newAdminPassword ? { newPassword: newAdminPassword } : {}),
      });
      onUserUpdated(updatedUser);
      setCurrentPassword('');
      setNewAdminEmail('');
      setNewAdminPassword('');
      setConfirmAdminPassword('');
      notify('success', 'Admin credentials updated and active.');
    } catch (err) {
      notify('error', err instanceof ApiRequestError ? err.message : 'Failed to update credentials.');
    } finally {
      setSavingCredentials(false);
    }
  };

  const publishedReviewsCount = reviews.filter((r) => r.isPublished !== false).length;
  const publishedBlogsCount = blogs.filter((b) => b.isPublished).length;
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#050E1F]">
      {/* Private Admin Header */}
      <header className="bg-[#050E1F] text-white border-b border-white/10 sticky top-0 z-40">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GrowUpBrandMark />
            <span className="hidden sm:inline-flex rounded-full bg-[#146EF5]/20 border border-[#3B89FF]/40 px-2.5 py-0.5 font-mono text-[11px] text-[#3B89FF] uppercase">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline-block text-xs text-slate-300">
              {user.name} · <span className="font-mono text-[#3B89FF]">{user.role}</span>
            </span>

            <button
              type="button"
              onClick={loadDashboardData}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/15 border border-red-400/30 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/25 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* KPI Summary */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase">Total Inquiries</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">
              {overview?.leads.total ?? leads.length}
            </p>
            <p className="mt-1 text-xs font-mono text-[#146EF5]">{newLeadsCount} new</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase">Client Reviews</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">{reviews.length}</p>
            <p className="mt-1 text-xs font-mono text-emerald-700">{publishedReviewsCount} live on site</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase">Blog Articles</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums">{blogs.length}</p>
            <p className="mt-1 text-xs font-mono text-slate-600">{publishedBlogsCount} published</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('visitors')}
            className="text-left rounded-2xl bg-white border border-slate-200 hover:border-[#146EF5] p-5 transition-colors cursor-pointer"
          >
            <p className="text-xs font-semibold text-slate-500 uppercase">Website Visitors</p>
            <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#050E1F]">
              {overview?.visitors?.totalVisitors ?? 0}
            </p>
            <p className="mt-1 text-xs font-mono text-[#146EF5]">
              {overview?.visitors?.todayVisitors ?? 0} today · {overview?.visitors?.totalPageViews ?? 0} views
            </p>
          </button>
        </section>

        {/* Status Banner */}
        {banner && (
          <div
            role="status"
            className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-xs font-medium ${
              banner.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            <span>{banner.text}</span>
            <button type="button" onClick={() => setBanner(null)} className="underline cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'inquiries' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Inquiries ({leads.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'reviews' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Reviews ({reviews.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('blogs')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'blogs' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Blogs ({blogs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('visitors')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'visitors' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Visitors ({overview?.visitors?.totalVisitors ?? 0})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('whatsapp')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'whatsapp' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Template</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'security' ? 'bg-[#050E1F] text-white' : 'text-slate-600 hover:text-[#050E1F]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Security</span>
          </button>
        </div>

        {/* TAB 1: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <section className="space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search name, company, phone, email, service..."
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-4 text-sm focus:border-[#146EF5] focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={leadTypeFilter}
                onChange={(e) => setLeadTypeFilter(e.target.value as typeof leadTypeFilter)}
                className="h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold"
              >
                <option value="all">All Types</option>
                <option value="business_audit">Business Audit</option>
                <option value="contact">Contact Inquiry</option>
              </select>
              <select
                value={leadStatusFilter}
                onChange={(e) => setLeadStatusFilter(e.target.value as typeof leadStatusFilter)}
                className="h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold"
              >
                <option value="all">All Statuses</option>
                {LEAD_STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                No inquiries match the current filters.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <article
                    key={lead._id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#050E1F] px-2 py-0.5 font-mono text-[11px] text-white uppercase">
                            {lead.inquiryType === 'business_audit' ? 'Free Audit' : 'Contact'}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                              STATUS_BADGE_CLASSES[lead.status]
                            }`}
                          >
                            {lead.status}
                          </span>
                          <span className="text-xs font-mono text-slate-400">
                            {new Date(lead.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#050E1F]">
                          {lead.fullName}
                          {lead.businessName ? ` — ${lead.businessName}` : ''}
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span>Phone: {lead.mobileNumber}</span>
                          {lead.email && <span>Email: {lead.email}</span>}
                          {lead.requiredService && <span>Service: {lead.requiredService}</span>}
                          {lead.businessCategory && <span>Category: {lead.businessCategory}</span>}
                          {lead.websiteLink && <span>Web: {lead.websiteLink}</span>}
                          {lead.instagramLink && <span>IG: {lead.instagramLink}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${lead.fullName}`}
                          value={lead.status}
                          onChange={(e) => handleLeadStatusChange(lead._id, e.target.value as LeadStatus)}
                          className="h-9 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-semibold"
                        >
                          {LEAD_STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead._id)}
                          aria-label={`Delete inquiry from ${lead.fullName}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {lead.message && (
                      <p className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 text-sm text-slate-700">
                        {lead.message}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={noteDrafts[lead._id] ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [lead._id]: e.target.value }))
                        }
                        placeholder="Add internal follow-up notes..."
                        className="flex-1 h-9 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-xs focus:border-[#146EF5] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveLeadNote(lead._id)}
                        className="h-9 px-4 rounded-xl bg-[#050E1F] text-white text-xs font-semibold hover:bg-[#146EF5] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Save Note
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: REVIEWS */}
        {activeTab === 'reviews' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateReview}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold">Add Client Review</h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Client Name</label>
                <input
                  type="text"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="e.g. Rohan Deshmukh"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Business Name</label>
                  <input
                    type="text"
                    value={revCompany}
                    onChange={(e) => setRevCompany(e.target.value)}
                    placeholder="e.g. Crestline"
                    className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Rating</label>
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Designation (Optional)</label>
                <input
                  type="text"
                  value={revDesignation}
                  onChange={(e) => setRevDesignation(e.target.value)}
                  placeholder="e.g. Founder & CEO"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Review Quote</label>
                <textarea
                  rows={3}
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  placeholder="Write client review..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm resize-none"
                  required
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={revPublished}
                  onChange={(e) => setRevPublished(e.target.checked)}
                />
                <span>Publish immediately on public website</span>
              </label>
              <button
                type="submit"
                disabled={savingReview}
                className="w-full h-10 rounded-xl bg-[#146EF5] hover:bg-[#2575FC] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{savingReview ? 'Saving...' : 'Save Review'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {reviews.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                  No reviews in database yet. Visitor reviews and admin reviews will appear here.
                </div>
              ) : (
                reviews.map((item) => (
                  <article
                    key={item._id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className={`w-3.5 h-3.5 ${
                                  idx < item.rating ? 'fill-[#146EF5] text-[#146EF5]' : 'text-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              item.isPublished !== false
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.isPublished !== false ? 'Published' : 'Hidden'}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display font-bold text-[#050E1F]">
                          {item.clientName} · <span className="font-normal text-slate-600">{item.businessName}</span>
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleReviewPublished(item)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:border-[#146EF5] cursor-pointer"
                        >
                          {item.isPublished !== false ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Publish</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(item._id)}
                          aria-label={`Delete review by ${item.clientName}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-slate-700">“{item.quote}”</p>
                  </article>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 3: BLOGS */}
        {activeTab === 'blogs' && (
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-7">
              <BlogComposer
                editingBlog={editingBlog}
                saving={savingBlog}
                onCancelEdit={() => setEditingBlog(null)}
                onSubmit={handleSaveBlog}
                onValidationError={(msg) => notify('error', msg)}
              />
            </div>

            <div className="xl:col-span-5 space-y-3">
              {blogs.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                  No blog posts yet. Use the composer on the left to publish your first article.
                </div>
              ) : (
                blogs.map((blog) => (
                  <article
                    key={blog._id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-semibold ${
                              blog.isPublished
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {blog.isPublished ? 'Published' : 'Draft'}
                          </span>
                          <span className="font-mono text-slate-500">{blog.category || 'Insights'}</span>
                          <span className="font-mono text-slate-400">
                            {(blog.publishedAt || blog.createdAt).slice(0, 10)}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#050E1F]">{blog.title}</h3>
                        <p className="text-[11px] font-mono text-slate-400">
                          {blog.sections?.length ? `${blog.sections.length} sections` : 'Standard post'}
                          {blog.customFields?.length ? ` · ${blog.customFields.length} custom fields` : ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingBlog(blog)}
                          aria-label={`Edit ${blog.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:border-[#146EF5] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleBlogPublish(blog)}
                          className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:border-[#146EF5] cursor-pointer"
                        >
                          {blog.isPublished ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(blog._id)}
                          aria-label={`Delete ${blog.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{blog.excerpt}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        )}

        {/* TAB 4: WEBSITE VISITORS */}
        {activeTab === 'visitors' && (
          <section className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">Total People Visited</p>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#050E1F]">
                  {overview?.visitors?.totalVisitors ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">Unique visitors (all time)</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">Today’s Visitors</p>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#146EF5]">
                  {overview?.visitors?.todayVisitors ?? 0}
                </p>
                <p className="mt-1 text-xs font-mono text-slate-500">
                  {overview?.visitors?.todayPageViews ?? 0} page views today
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">Last 7 Days</p>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-emerald-700">
                  {overview?.visitors?.last7DaysVisitors ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">Active unique visitors</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5">
                <p className="text-xs font-semibold text-slate-500 uppercase">Total Page Views</p>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#050E1F]">
                  {overview?.visitors?.totalPageViews ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">Public website opens</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 14-Day Traffic Chart */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#050E1F] flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-[#146EF5]" />
                      <span>Last 14 Days Visitors</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Daily unique visitors (blue) vs total page views (soft slate)
                    </p>
                  </div>
                </div>

                {(() => {
                  const daily = overview?.visitors?.dailyStats || [];
                  const maxViews = Math.max(1, ...daily.map((d) => Math.max(d.pageViews, d.uniqueVisitors)));
                  return (
                    <div className="pt-2">
                      <div className="h-52 flex items-end gap-1.5 sm:gap-2 border-b border-slate-200 pb-2">
                        {daily.map((day) => {
                          const viewH = Math.max(4, Math.round((day.pageViews / maxViews) * 100));
                          const uniqueH = Math.max(4, Math.round((day.uniqueVisitors / maxViews) * 100));
                          const shortDate = day.date.slice(5);
                          return (
                            <div
                              key={day.date}
                              title={`${day.date}: ${day.uniqueVisitors} unique visitors, ${day.pageViews} page views`}
                              className="flex-1 flex flex-col items-center justify-end h-full group"
                            >
                              <div className="w-full flex items-end justify-center gap-0.5 h-full">
                                <div
                                  style={{ height: `${day.uniqueVisitors === 0 ? 3 : uniqueH}%` }}
                                  className="w-2.5 sm:w-3 rounded-t-md bg-[#146EF5] group-hover:bg-[#050E1F] transition-colors"
                                />
                                <div
                                  style={{ height: `${day.pageViews === 0 ? 3 : viewH}%` }}
                                  className="w-2 sm:w-2.5 rounded-t-md bg-slate-200 group-hover:bg-slate-400 transition-colors"
                                />
                              </div>
                              <span className="mt-2 font-mono text-[9px] sm:text-[10px] text-slate-400 whitespace-nowrap">
                                {shortDate}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex items-center gap-5 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#146EF5]" />
                          <span>Unique Visitors</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
                          <span>Page Views</span>
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Device Split & Top Pages */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-[#050E1F]">Device Breakdown</h3>
                  {(() => {
                    const devices = overview?.visitors?.devices || { mobile: 0, desktop: 0, tablet: 0 };
                    const totalDev = Math.max(1, devices.mobile + devices.desktop + devices.tablet);
                    return (
                      <div className="space-y-3">
                        {[
                          { label: 'Mobile Phones', count: devices.mobile, color: 'bg-[#146EF5]' },
                          { label: 'Desktop / Laptop', count: devices.desktop, color: 'bg-[#050E1F]' },
                          { label: 'Tablets', count: devices.tablet, color: 'bg-emerald-500' },
                        ].map((row) => {
                          const pct = Math.round((row.count / totalDev) * 100);
                          return (
                            <div key={row.label} className="space-y-1">
                              <div className="flex items-center justify-between text-xs font-medium">
                                <span className="text-slate-700">{row.label}</span>
                                <span className="font-mono text-[#050E1F] tabular-nums">
                                  {row.count} ({devices.mobile + devices.desktop + devices.tablet === 0 ? 0 : pct}%)
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  style={{
                                    width: `${devices.mobile + devices.desktop + devices.tablet === 0 ? 0 : pct}%`,
                                  }}
                                  className={`h-full rounded-full ${row.color}`}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-[#050E1F]">Most Visited Pages</h3>
                  {(overview?.visitors?.topPages || []).length === 0 ? (
                    <p className="text-xs text-slate-500">
                      Page statistics will appear here as visitors browse the website.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {(overview?.visitors?.topPages || []).map((pg) => (
                        <div
                          key={pg.path}
                          className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-3.5 py-2 text-xs"
                        >
                          <span className="font-mono text-[#050E1F] truncate">
                            {pg.path === '/' ? '/ (Home)' : pg.path}
                          </span>
                          <span className="font-mono font-bold text-[#146EF5] shrink-0 tabular-nums">
                            {pg.views} views
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 5: WHATSAPP MESSAGE TEMPLATE */}
        {activeTab === 'whatsapp' && (
          <section className="max-w-2xl rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#050E1F]">WhatsApp Message Template</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Customize the pre-filled WhatsApp message visitors send when clicking the WhatsApp button ({WHATSAPP_DISPLAY}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaTemplateDraft(DEFAULT_WHATSAPP_MESSAGE)}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Reset Default
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  label: 'Default Greeting',
                  text: DEFAULT_WHATSAPP_MESSAGE,
                },
                {
                  label: 'Free Business Audit',
                  text: 'Hello Grow-Up Digital! I would like to book a Free Business Audit for my brand.',
                },
                {
                  label: 'Reels & Ads Inquiry',
                  text: 'Hi Grow-Up Digital Marketing Agency! I want details on Reels Production & Meta/Google Ads.',
                },
                {
                  label: 'Website Development',
                  text: 'Hello Grow-Up Digital! I am interested in developing a new website for my business.',
                },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setWaTemplateDraft(preset.text)}
                  className="rounded-full border border-slate-200 bg-[#F8FAFC] hover:border-[#146EF5] hover:text-[#146EF5] px-3 py-1 text-[11px] font-medium text-slate-600 transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSaveWaTemplate} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="wa-template-input" className="text-xs font-semibold text-[#050E1F]">
                    Pre-filled Visitor Message
                  </label>
                  <span className="font-mono text-[11px] text-slate-400">
                    {waTemplateDraft.length}/500
                  </span>
                </div>
                <textarea
                  id="wa-template-input"
                  rows={4}
                  maxLength={500}
                  value={waTemplateDraft}
                  onChange={(e) => setWaTemplateDraft(e.target.value)}
                  placeholder={DEFAULT_WHATSAPP_MESSAGE}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#050E1F] focus:outline-none focus:border-[#146EF5]"
                  required
                />
              </div>

              <div className="rounded-xl bg-[#F4F7FC] border border-slate-200 p-4 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Live WhatsApp Preview Link
                </p>
                <p className="text-xs text-[#050E1F] bg-white rounded-lg border border-slate-200/80 p-2.5 leading-relaxed">
                  {waTemplateDraft.trim() || DEFAULT_WHATSAPP_MESSAGE}
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    waTemplateDraft.trim() || DEFAULT_WHATSAPP_MESSAGE
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline"
                >
                  <span>Test on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <button
                type="submit"
                disabled={savingWaTemplate}
                className="w-full h-11 rounded-xl bg-[#050E1F] hover:bg-[#146EF5] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                {savingWaTemplate ? 'Saving Template...' : 'Save WhatsApp Template'}
              </button>
            </form>
          </section>
        )}

        {/* TAB 6: SECURITY */}
        {activeTab === 'security' && (
          <section className="max-w-xl rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#050E1F]">Admin Account Security</h2>
              <p className="text-xs text-slate-500 mt-1">
                Current signed-in email: <span className="font-mono text-[#050E1F]">{user.email}</span>
              </p>
            </div>

            <form onSubmit={handleUpdateCredentials} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Current Password</label>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Required to authorize changes"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">New Admin Email (Optional)</label>
                <input
                  type="email"
                  autoComplete="off"
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="Leave blank to keep current email"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  New Strong Password (10+ chars, upper/lower/number/symbol)
                </label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newAdminPassword}
                  onChange={(e) => setNewAdminPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Confirm New Password</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={confirmAdminPassword}
                  onChange={(e) => setConfirmAdminPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={savingCredentials}
                className="w-full h-11 rounded-xl bg-[#050E1F] hover:bg-[#146EF5] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                {savingCredentials ? 'Updating...' : 'Update Credentials'}
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
};
