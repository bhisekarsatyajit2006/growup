import React, { useState } from 'react';
import FoldSend from '@/src/components/ui/FoldSend';
import { INDUSTRIES, SERVICES, WHATSAPP_NUMBER } from '@/src/content/agencyData';
import { ApiRequestError, backendApi } from '@/src/lib/api';

interface ContactAuditFormProps {
  mode?: 'audit' | 'contact';
}

const BUSINESS_CATEGORIES = [
  ...INDUSTRIES.map((ind) => ind.title),
  'Hospitality & Food',
  'Education & Coaching',
  'Local Retail & Services',
  'Other',
];

export const ContactAuditForm: React.FC<ContactAuditFormProps> = ({ mode = 'contact' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [businessUrl, setBusinessUrl] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setSent(false);
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedBusiness = businessName.trim();
    const trimmedUrl = businessUrl.trim();
    const trimmedMessage = message.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (trimmedName.length < 2 || !emailValid || trimmedPhone.length < 8) {
      setError('Please enter your full name, a valid email address, and phone / WhatsApp number.');
      throw new Error('Validation failed');
    }

    if (mode === 'audit' && trimmedBusiness.length < 2) {
      setError('Please enter your business or brand name for the audit.');
      throw new Error('Validation failed');
    }

    if (mode === 'contact' && trimmedMessage.length < 2) {
      setError('Please add a brief message about your project or inquiry.');
      throw new Error('Validation failed');
    }

    try {
      if (mode === 'audit') {
        const isInstagram =
          trimmedUrl.startsWith('@') || trimmedUrl.toLowerCase().includes('instagram.com');

        await backendApi.submitAuditLead({
          fullName: trimmedName,
          businessName: trimmedBusiness,
          mobileNumber: trimmedPhone,
          email: trimmedEmail,
          businessCategory,
          requiredService: service,
          instagramLink: isInstagram ? trimmedUrl : '',
          websiteLink: isInstagram ? '' : trimmedUrl,
          message: trimmedMessage,
        });
      } else {
        await backendApi.submitContactLead({
          fullName: trimmedName,
          mobileNumber: trimmedPhone,
          email: trimmedEmail,
          businessName: trimmedBusiness,
          requiredService: service,
          message: trimmedMessage,
        });
      }

      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setBusinessName('');
      setBusinessUrl('');
      setMessage('');
    } catch (err) {
      const msg =
        err instanceof ApiRequestError
          ? err.message
          : 'Unable to send request right now. Please try again or reach us on WhatsApp.';
      setError(msg);
      throw err;
    }
  };

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mode === 'audit'
      ? 'Hi Grow-Up Digital! I would like to request a Free Business Audit.'
      : 'Hi Grow-Up Digital! I would like to discuss a project.'
  )}`;

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${mode}-name`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            Full Name
          </label>
          <input
            id={`${mode}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
            required
          />
        </div>
        <div>
          <label htmlFor={`${mode}-phone`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${mode}-email`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            Work Email
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
            required
          />
        </div>
        <div>
          <label htmlFor={`${mode}-service`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            Primary Service Needed
          </label>
          <select
            id={`${mode}-service`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={mode === 'audit' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
        <div>
          <label htmlFor={`${mode}-business`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            {mode === 'audit' ? 'Business / Brand Name' : 'Business / Brand Name (Optional)'}
          </label>
          <input
            id={`${mode}-business`}
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Crestline Developers"
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
            required={mode === 'audit'}
          />
        </div>

        {mode === 'audit' && (
          <div>
            <label htmlFor={`${mode}-category`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
              Business Category
            </label>
            <select
              id={`${mode}-category`}
              value={businessCategory}
              onChange={(e) => setBusinessCategory(e.target.value)}
              className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
            >
              {BUSINESS_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {mode === 'audit' && (
        <div>
          <label htmlFor={`${mode}-url`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
            Website or Instagram Handle
          </label>
          <input
            id={`${mode}-url`}
            type="text"
            value={businessUrl}
            onChange={(e) => setBusinessUrl(e.target.value)}
            placeholder="https://yourbrand.com or @yourbrand"
            className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      )}

      <div>
        <label htmlFor={`${mode}-message`} className="block text-xs font-semibold text-[#050E1F] mb-1.5">
          {mode === 'audit' ? 'Growth Goals & Challenges' : 'Project Details'}
        </label>
        <textarea
          id={`${mode}-message`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === 'audit'
              ? 'Tell us your target monthly leads, current channels, or bottlenecks...'
              : 'Tell us about your brand, timeline, and goals...'
          }
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none transition-colors resize-none"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      {sent && (
        <p className="text-xs font-medium text-emerald-700" role="status">
          Request received! Our strategists will reach out within 24 hours.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <FoldSend
          onSend={handleSubmit}
          label={mode === 'audit' ? 'Request Free Audit' : 'Send Inquiry'}
          pendingLabel="Sending"
          successLabel="Received"
          retryLabel="Check fields"
          background="#146EF5"
          color="#ffffff"
          width={210}
          height={48}
        />

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center h-12 px-5 rounded-xl border border-slate-200 text-xs font-semibold text-[#050E1F] hover:border-[#146EF5] hover:text-[#146EF5] transition-colors whitespace-nowrap"
        >
          Or Chat on WhatsApp
        </a>
      </div>
    </form>
  );
};
