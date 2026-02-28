'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

interface OverviewData {
  totalScans: number;
  totalScansToday: number;
  scanGrowthPercent: number;
  totalQrCodes: number;
  activeQrCodes: number;
  totalProducts: number;
  topQrCodes: Array<{ id: string; label: string; scans: number }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<OverviewData>('/analytics/overview')
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Toplam Tarama', value: data?.totalScans ?? 0, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Bugunun Taramalari', value: data?.totalScansToday ?? 0, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Aktif QR Kodlar', value: data?.activeQrCodes ?? 0, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Toplam Urun', value: data?.totalProducts ?? 0, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Genel Bakis</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <span className={`text-lg font-bold ${stat.color}`}>
                  {loading ? '-' : stat.value}
                </span>
              </div>
            </div>
            <p className="text-3xl font-bold mt-2">
              {loading ? (
                <span className="inline-block w-16 h-8 bg-gray-100 rounded animate-pulse" />
              ) : (
                stat.value.toLocaleString('tr-TR')
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Top QR Codes */}
      {data?.topQrCodes && data.topQrCodes.length > 0 && (
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">En Cok Taranan QR Kodlar</h3>
            <Link href="/analytics" className="text-sm text-red-500 hover:text-red-600">
              Tum Analizler &rarr;
            </Link>
          </div>
          <div className="space-y-3">
            {data.topQrCodes.map((qr, idx) => (
              <div key={qr.id} className="flex items-center gap-4">
                <span className="w-6 text-center text-sm font-bold text-gray-400">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{qr.label}</p>
                </div>
                <span className="text-sm font-semibold text-gray-700">
                  {qr.scans.toLocaleString('tr-TR')} tarama
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Hizli Islemler</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/menu/categories/new"
            className="p-4 border-2 border-dashed rounded-lg text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors text-center"
          >
            + Kategori Ekle
          </Link>
          <Link
            href="/menu/products/new"
            className="p-4 border-2 border-dashed rounded-lg text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors text-center"
          >
            + Urun Ekle
          </Link>
          <Link
            href="/qr-codes"
            className="p-4 border-2 border-dashed rounded-lg text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors text-center"
          >
            + QR Kod Olustur
          </Link>
        </div>
      </div>
    </div>
  );
}
