'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

interface Tenant {
  id: string;
  name: string;
  slug: string;
  status: string;
  subscriptionTier: string;
  createdAt: string;
  businessProfile?: {
    businessName: string;
    logoUrl?: string;
  };
  _count: {
    userTenants: number;
    qrCodes: number;
    products: number;
  };
}

interface TenantsResponse {
  tenants: Tenant[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function AdminTenantsPage() {
  const [data, setData] = useState<TenantsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    apiClient
      .get<TenantsResponse>(`/admin/tenants?page=${page}&limit=20`)
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  const statusColors: Record<string, string> = {
    active: 'bg-green-500/20 text-green-400',
    suspended: 'bg-red-500/20 text-red-400',
    churned: 'bg-gray-500/20 text-gray-400',
  };

  const tierColors: Record<string, string> = {
    basic: 'bg-blue-500/20 text-blue-400',
    pro: 'bg-purple-500/20 text-purple-400',
    premium: 'bg-yellow-500/20 text-yellow-400',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Isletmeler</h2>
        {data && (
          <span className="text-sm text-gray-400">
            Toplam: {data.total} isletme
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 animate-pulse h-20" />
          ))}
        </div>
      ) : !data?.tenants?.length ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Henuz isletme yok</p>
        </div>
      ) : (
        <>
          <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700 text-sm text-gray-400">
                  <th className="text-left px-6 py-3 font-medium">Isletme</th>
                  <th className="text-left px-6 py-3 font-medium">Slug</th>
                  <th className="text-left px-6 py-3 font-medium">Durum</th>
                  <th className="text-left px-6 py-3 font-medium">Plan</th>
                  <th className="text-center px-6 py-3 font-medium">Kullanici</th>
                  <th className="text-center px-6 py-3 font-medium">Urun</th>
                  <th className="text-center px-6 py-3 font-medium">QR</th>
                  <th className="text-left px-6 py-3 font-medium">Kayit</th>
                  <th className="text-left px-6 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {data.tenants.map((tenant) => (
                  <tr
                    key={tenant.id}
                    className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium">
                        {tenant.businessProfile?.businessName || tenant.name}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-sm text-gray-400">{tenant.slug}</code>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          statusColors[tenant.status] || 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {tenant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          tierColors[tenant.subscriptionTier] || 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {tenant.subscriptionTier}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-300">
                      {tenant._count.userTenants}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-300">
                      {tenant._count.products}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-300">
                      {tenant._count.qrCodes}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(tenant.createdAt).toLocaleDateString('tr-TR')}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/tenants/${tenant.id}`}
                        className="text-sm text-red-400 hover:text-red-300 transition-colors"
                      >
                        Detay
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-colors"
              >
                Onceki
              </button>
              <span className="text-sm text-gray-400">
                {data.page} / {data.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
                className="px-4 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-colors"
              >
                Sonraki
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
