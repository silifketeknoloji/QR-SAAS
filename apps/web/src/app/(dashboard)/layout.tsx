'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAccessToken } from '@/lib/auth';
import { Sidebar, MobileDrawer } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import { ToastProvider } from '@qrmenu/ui';
import { useAuthStore } from '@/stores/auth.store';
import { apiClient } from '@/lib/api-client';

function EmailVerifyBanner() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleResend = async () => {
    setSending(true);
    try {
      await apiClient.post('/auth/send-verification');
      setSent(true);
    } catch {
      // silently fail
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-sm">
      <span className="text-amber-800">
        Email adresiniz henuz dogrulanmadi.
      </span>
      {sent ? (
        <span className="ml-2 font-medium text-green-700">Dogrulama maili gonderildi!</span>
      ) : (
        <button
          onClick={handleResend}
          disabled={sending}
          className="ml-2 font-medium text-amber-900 underline hover:no-underline disabled:opacity-50"
        >
          {sending ? 'Gonderiliyor...' : 'Dogrulama maili gonder'}
        </button>
      )}
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, setAuth } = useAuthStore();

  useEffect(() => {
    if (!getAccessToken()) {
      router.push('/login');
      return;
    }
    if (!user) {
      apiClient
        .get<{
          id: string;
          email: string;
          role: string;
          firstName?: string;
          lastName?: string;
          isEmailVerified: boolean;
          userTenants: { tenant: { id: string; name: string; slug: string; subscriptionTier: string } }[];
        }>('/auth/me')
        .then((data) => {
          const tenant = data.userTenants[0]?.tenant;
          if (tenant) {
            setAuth(
              { id: data.id, email: data.email, role: data.role, firstName: data.firstName, lastName: data.lastName, isEmailVerified: data.isEmailVerified },
              { id: tenant.id, name: tenant.name, slug: tenant.slug, subscriptionTier: tenant.subscriptionTier },
            );
          }
        })
        .catch(() => {
          router.push('/login');
        });
    }
  }, [router, user, setAuth]);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <MobileDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
        <div className="lg:pl-64">
          <Header onMenuToggle={() => setMobileMenuOpen((prev) => !prev)} />
          {user && user.isEmailVerified === false && <EmailVerifyBanner />}
          <main className="px-4 py-6 sm:px-6 sm:py-8">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
}
