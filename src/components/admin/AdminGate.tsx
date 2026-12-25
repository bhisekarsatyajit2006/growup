import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { AdminLoginScreen } from '@/src/components/admin/AdminLoginScreen';
import { BackendUser, backendApi } from '@/src/lib/api';

const AdminDashboardContent = lazy(() =>
  import('@/src/pages/AdminDashboardPage').then((mod) => ({ default: mod.AdminDashboardPage }))
);

interface AdminGateProps {
  onNavigate: (path: string) => void;
  onReviewsChanged?: () => void;
  onSettingsChanged?: () => void;
}

const isAdminRole = (role?: BackendUser['role']) => role === 'super_admin' || role === 'admin';

export const AdminGate: React.FC<AdminGateProps> = ({ onNavigate, onReviewsChanged, onSettingsChanged }) => {
  const [authChecking, setAuthChecking] = useState(true);
  const [user, setUser] = useState<BackendUser | null>(null);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      try {
        const { user: me } = await backendApi.getCurrentUser();
        if (active) setUser(me);
      } catch {
        try {
          const { user: me } = await backendApi.refreshAccessToken();
          if (active) setUser(me);
        } catch {
          if (active) setUser(null);
        }
      } finally {
        if (active) setAuthChecking(false);
      }
    };
    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    await backendApi.logout();
    setUser(null);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#050E1F] text-white flex items-center justify-center">
        <p className="font-mono text-xs tracking-widest uppercase text-[#3B89FF]">
          Verifying Session...
        </p>
      </div>
    );
  }

  if (!user) {
    return <AdminLoginScreen onSuccess={(loggedUser) => setUser(loggedUser)} onNavigate={onNavigate} />;
  }

  if (!isAdminRole(user.role)) {
    return (
      <div className="min-h-screen bg-[#050E1F] text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl bg-white text-[#050E1F] p-8 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold">Admin Access Only</h1>
          <p className="text-sm text-slate-600">
            This account does not have administrator permissions for this portal.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl bg-[#050E1F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#146EF5] cursor-pointer"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#050E1F] cursor-pointer"
            >
              Public Site
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050E1F] text-white flex items-center justify-center">
          <p className="font-mono text-xs tracking-widest uppercase text-[#3B89FF]">
            Loading Dashboard...
          </p>
        </div>
      }
    >
      <AdminDashboardContent
        user={user}
        onUserUpdated={setUser}
        onLogout={handleLogout}
        onNavigate={onNavigate}
        onReviewsChanged={onReviewsChanged}
        onSettingsChanged={onSettingsChanged}
      />
    </Suspense>
  );
};
