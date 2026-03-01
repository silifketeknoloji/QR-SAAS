'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

interface TenantDetail {
  id: string;
  name: string;
  slug: string;
  status: string;
  subscriptionTier: string;
  createdAt: string;
  updatedAt: string;
  businessProfile?: {
    businessName: string;
    description?: string;
    logoUrl?: string;
    phone?: string;
    email?: string;
    currency: string;
    defaultLocale: string;
  };
  userTenants: Array<{
    role: string;
    user: {
      id: string;
      email: string;
      firstName?: string;
      lastName?: string;
      role: string;
    };
  }>;
  _count: {
    qrCodes: number;
    products: number;
    categories: number;
  };
}

export default function AdminTenantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [tenant, setTenant] = useState<TenantDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const id = params.id as string;

  useEffect(() => {
    apiClient
      .get<TenantDetail>(`/admin/tenants/${id}`)
      .then(setTenant)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const updateStatus = async (newStatus: string) => {
    if (!confirm(`Isletme durumunu "${newStatus}" olarak degistirmek istediginize emin misiniz?`)) {
      return;
    }
    setUpdating(true);
    try {
      await apiClient.patch(`/admin/tenants/${id}/status`, { status: newStatus });
      setTenant((prev) => (prev ? { ...prev, status: newStatus } : prev));
    } catch {
      alert('Durum guncellenemedi');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="bg-gray-800 rounded-xl p-6 animate-pulse h-32" />
        <div className="bg-gray-800 rounded-xl p-6 animate-pulse h-48" />
      </div>
    );
  }

  if (!tenant) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Isletme bulunamadi</p>
        <Link href="/admin/tenants" className="text-red-400 text-sm mt-2 inline-block">
          Listeye Don
        </Link>
      </div>
    );
  }

  const statusActions = [
    { status: 'active', label: 'Aktif Et', disabled: tenant.status === 'active' },
    { status: 'suspended', label: 'Askiya Al', disabled: tenant.status === 'suspended' },
    { status: 'churned', label: 'Churned', disabled: tenant.status === 'churned' },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/tenants" className="text-gray-400 hover:text-white transition-colors">
          &larr; Isletmeler
        </Link>
        <span className="text-gray-600">/</span>
        <h2 className="text-2xl font-bold">
          {tenant.businessProfile?.businessName || tenant.name}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Info */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Genel Bilgiler</h3>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-400">Slug</dt>
                <dd className="mt-1">
                  <code className="text-gray-200">{tenant.slug}</code>
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Durum</dt>
                <dd className="mt-1">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      tenant.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : tenant.status === 'suspended'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {tenant.status}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-gray-400">Plan</dt>
                <dd className="mt-1 capitalize">{tenant.subscriptionTier}</dd>
              </div>
              <div>
                <dt className="text-gray-400">Kayit Tarihi</dt>
                <dd className="mt-1">
                  {new Date(tenant.createdAt).toLocaleDateString('tr-TR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </dd>
              </div>
              {tenant.businessProfile?.phone && (
                <div>
                  <dt className="text-gray-400">Telefon</dt>
                  <dd className="mt-1">{tenant.businessProfile.phone}</dd>
                </div>
              )}
              {tenant.businessProfile?.email && (
                <div>
                  <dt className="text-gray-400">E-posta</dt>
                  <dd className="mt-1">{tenant.businessProfile.email}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Users */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">
              Kullanicilar ({tenant.userTenants.length})
            </h3>
            {tenant.userTenants.length === 0 ? (
              <p className="text-sm text-gray-400">Kullanici bulunamadi</p>
            ) : (
              <div className="space-y-3">
                {tenant.userTenants.map((ut) => (
                  <div
                    key={ut.user.id}
                    className="flex items-center justify-between border-b border-gray-700/50 pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {ut.user.firstName} {ut.user.lastName}
                      </p>
                      <p className="text-xs text-gray-400">{ut.user.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-700 text-gray-300">
                        {ut.role}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-700 text-gray-300">
                        {ut.user.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right - Actions & Stats */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Istatistikler</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Kategori</span>
                <span className="font-medium">{tenant._count.categories}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">Urun</span>
                <span className="font-medium">{tenant._count.products}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">QR Kod</span>
                <span className="font-medium">{tenant._count.qrCodes}</span>
              </div>
            </div>
          </div>

          {/* Status Actions */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Durum Degistir</h3>
            <div className="space-y-2">
              {statusActions.map((action) => (
                <button
                  key={action.status}
                  onClick={() => updateStatus(action.status)}
                  disabled={action.disabled || updating}
                  className={`w-full px-4 py-2 text-sm rounded-lg border transition-colors ${
                    action.disabled
                      ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed'
                      : action.status === 'suspended'
                        ? 'border-red-500/50 text-red-400 hover:bg-red-500/10'
                        : action.status === 'active'
                          ? 'border-green-500/50 text-green-400 hover:bg-green-500/10'
                          : 'border-gray-600 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {updating ? 'Guncelleniyor...' : action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Link */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Baglanti</h3>
            <a
              href={`/m/${tenant.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-red-400 hover:text-red-300 transition-colors"
            >
              Public Menuyu Goruntule &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
