'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { useAuthStore } from '@/stores/auth.store';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface OverviewData {
  totalScans: number;
  totalScansToday: number;
  scanGrowthPercent: number;
  totalQrCodes: number;
  activeQrCodes: number;
  totalProducts: number;
  topQrCodes: Array<{ id: string; label: string; scans: number }>;
}

interface ScanPoint {
  date: string;
  count: number;
}

interface UsageData {
  products: { used: number; limit: number };
  categories: { used: number; limit: number };
  qrCodes: { used: number; limit: number };
}

export default function DashboardPage() {
  const tenant = useAuthStore((s) => s.tenant);
  const [data, setData] = useState<OverviewData | null>(null);
  const [sparkline, setSparkline] = useState<ScanPoint[]>([]);
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const menuUrl = tenant?.slug && origin ? `${origin}/m/${tenant.slug}` : '';

  const handleCopyLink = () => {
    if (menuUrl) {
      navigator.clipboard.writeText(menuUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    Promise.all([
      apiClient.get<OverviewData>('/analytics/overview'),
      apiClient.get<ScanPoint[]>(
        `/analytics/scans?startDate=${new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]}&endDate=${new Date().toISOString().split('T')[0]}`,
      ).catch(() => [] as ScanPoint[]),
      apiClient.get<UsageData>('/subscriptions/usage').catch(() => null),
    ])
      .then(([ov, spark, usg]) => {
        setData(ov);
        setSparkline(spark);
        if (usg) setUsage(usg);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Toplam Tarama', value: data?.totalScans ?? 0, color: 'text-blue-600', bg: 'bg-blue-50', sparkColor: '#3b82f6' },
    { label: 'Bugunun Taramalari', value: data?.totalScansToday ?? 0, color: 'text-green-600', bg: 'bg-green-50', sparkColor: '#22c55e' },
    { label: 'Aktif QR Kodlar', value: data?.activeQrCodes ?? 0, color: 'text-purple-600', bg: 'bg-purple-50', sparkColor: '#a855f7' },
    { label: 'Toplam Urun', value: data?.totalProducts ?? 0, color: 'text-orange-600', bg: 'bg-orange-50', sparkColor: '#f97316' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Genel Bakis</h2>

      {/* Live Menu Card */}
      {tenant?.slug && (
        <div className="mb-6 bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 shadow-sm text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">Canli Menunuz</h3>
              <p className="text-red-100 text-sm mt-1">
                Musterileriniz bu link uzerinden menunuze ulasabilir
              </p>
              <div className="flex items-center gap-2 mt-3 bg-white/10 rounded-lg px-3 py-2">
                <span className="text-sm font-mono truncate max-w-[300px]">{menuUrl}</span>
                <button
                  onClick={handleCopyLink}
                  className="shrink-0 text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded transition-colors"
                >
                  {copied ? 'Kopyalandi!' : 'Kopyala'}
                </button>
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href={`/m/${tenant.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-red-600 px-4 py-2.5 rounded-lg font-medium hover:bg-red-50 transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Menuyu Gor
              </a>
              <Link
                href="/qr-codes"
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2.5 rounded-lg font-medium transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h3v3h-3v-3z" />
                </svg>
                QR Kodlar
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.label}</p>
              {loading ? (
                <div className="w-10 h-10 bg-gray-100 rounded-lg animate-pulse" />
              ) : (
                <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <span className={`text-lg font-bold ${stat.color}`}>{stat.value}</span>
                </div>
              )}
            </div>
            <p className="text-3xl font-bold mt-2">
              {loading ? (
                <span className="inline-block w-24 h-9 bg-gray-100 rounded-lg animate-pulse" />
              ) : (
                stat.value.toLocaleString('tr-TR')
              )}
            </p>
            {/* Mini Sparkline */}
            {idx === 0 && sparkline.length > 0 && (
              <div className="mt-3 h-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparkline}>
                    <defs>
                      <linearGradient id={`spark-${idx}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={stat.sparkColor} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={stat.sparkColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke={stat.sparkColor}
                      strokeWidth={1.5}
                      fill={`url(#spark-${idx})`}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
            {data?.scanGrowthPercent !== undefined && idx === 0 && !loading && (
              <p className={`text-xs mt-1 font-medium ${data.scanGrowthPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {data.scanGrowthPercent >= 0 ? '+' : ''}{data.scanGrowthPercent}% gecen aya gore
              </p>
            )}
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

      {/* Usage Stats */}
      {usage && !loading && (
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Plan Kullanimi</h3>
            <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
              {tenant?.subscriptionTier || 'basic'} Plan
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Urunler', used: usage.products.used, limit: usage.products.limit, icon: '📦' },
              { label: 'Kategoriler', used: usage.categories.used, limit: usage.categories.limit, icon: '📁' },
              { label: 'QR Kodlar', used: usage.qrCodes.used, limit: usage.qrCodes.limit, icon: '📱' },
            ].map((item) => {
              const percent = item.limit > 0 ? Math.min((item.used / item.limit) * 100, 100) : 0;
              const isNearLimit = percent >= 80;
              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{item.icon} {item.label}</span>
                    <span className={`text-sm font-semibold ${isNearLimit ? 'text-orange-600' : 'text-gray-700'}`}>
                      {item.used} / {item.limit}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        isNearLimit ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  {isNearLimit && (
                    <p className="text-xs text-orange-600 mt-1">
                      Limitinize yaklasiyorsunuz.{' '}
                      <Link href="/templates" className="underline font-medium">
                        Yukselt
                      </Link>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Hizli Islemler</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/menu/import"
            className="p-4 border-2 border-dashed rounded-lg text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors text-center"
          >
            Menuden Tara
          </Link>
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
