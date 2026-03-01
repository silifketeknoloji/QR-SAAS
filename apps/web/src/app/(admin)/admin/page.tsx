'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

interface PlatformStats {
  totalTenants: number;
  totalUsers: number;
  totalProducts: number;
  totalScans: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<PlatformStats>('/admin/analytics/platform')
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Toplam Isletme', value: stats?.totalTenants ?? 0, color: 'bg-blue-500' },
    { label: 'Toplam Kullanici', value: stats?.totalUsers ?? 0, color: 'bg-green-500' },
    { label: 'Toplam Urun', value: stats?.totalProducts ?? 0, color: 'bg-purple-500' },
    { label: 'Toplam Tarama', value: stats?.totalScans ?? 0, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Platform Yonetimi</h2>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${card.color}`} />
              <p className="text-sm text-gray-400">{card.label}</p>
            </div>
            <p className="text-3xl font-bold mt-3">
              {loading ? (
                <span className="inline-block w-16 h-8 bg-gray-700 rounded animate-pulse" />
              ) : (
                card.value.toLocaleString('tr-TR')
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Hizli Erisim</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/tenants"
            className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-gray-500 transition-colors"
          >
            <p className="font-medium">Isletme Yonetimi</p>
            <p className="text-sm text-gray-400 mt-1">Tum isletmeleri goruntule ve yonet</p>
          </Link>
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 opacity-50">
            <p className="font-medium">Kullanici Yonetimi</p>
            <p className="text-sm text-gray-400 mt-1">Yakinda...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
