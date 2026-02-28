'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';
import { apiClient } from '@/lib/api-client';
import { getAccessToken, logout as performLogout } from '@/lib/auth';

interface MeResponse {
  user: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };
  tenant: {
    id: string;
    name: string;
    slug: string;
    subscriptionTier: string;
  };
}

export function useAuth() {
  const router = useRouter();
  const { user, tenant, isAuthenticated, setAuth, clearAuth } = useAuthStore();

  const fetchMe = useCallback(async () => {
    const token = getAccessToken();
    if (!token) return;

    try {
      const data = await apiClient.get<MeResponse>('/auth/me');
      setAuth(data.user, data.tenant);
    } catch {
      clearAuth();
    }
  }, [setAuth, clearAuth]);

  useEffect(() => {
    if (!isAuthenticated && getAccessToken()) {
      fetchMe();
    }
  }, [isAuthenticated, fetchMe]);

  const logout = useCallback(async () => {
    await performLogout();
    clearAuth();
    router.push('/login');
  }, [clearAuth, router]);

  return {
    user,
    tenant,
    isAuthenticated,
    logout,
    refetch: fetchMe,
  };
}
