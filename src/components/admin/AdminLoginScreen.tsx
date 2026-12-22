import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { GrowUpBrandMark } from '@/src/components/layout/Navbar';
import { ApiRequestError, BackendUser, backendApi } from '@/src/lib/api';

interface AdminLoginScreenProps {
  onSuccess: (user: BackendUser) => void;
  onNavigate: (path: string) => void;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({ onSuccess, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Enter your administrator email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const { user } = await backendApi.login({ email: email.trim(), password });
      onSuccess(user);
    } catch (err) {
      setError(err instanceof ApiRequestError ? err.message : 'Unable to sign in right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050E1F] text-white flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <GrowUpBrandMark />
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to site</span>
          </a>
        </div>

        <div className="rounded-3xl bg-white text-[#050E1F] p-7 sm:p-9 shadow-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-2xl bg-[#146EF5]/10 text-[#146EF5] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#146EF5]">Restricted Access</p>
              <h1 className="font-display text-2xl font-bold text-[#050E1F]">Admin Sign In</h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#050E1F] mb-1.5">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter administrator email"
                className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-[#050E1F] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] pl-4 pr-11 text-sm text-[#050E1F] focus:border-[#146EF5] focus:bg-white focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#050E1F]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl bg-[#146EF5] hover:bg-[#2575FC] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? 'Verifying...' : 'Sign In to Dashboard'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
