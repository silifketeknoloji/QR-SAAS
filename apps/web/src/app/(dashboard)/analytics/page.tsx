'use client';

import { useState, useEffect } from 'react';
import { Card, CardTitle, Spinner, EmptyState, Button } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

interface Overview {
  totalScans: number;
  totalScansToday: number;
  scanGrowthPercent: number;
  totalQrCodes: number;
  activeQrCodes: number;
  topQrCodes: { id: string; label: string; scans: number }[];
  totalProducts: number;
}

interface DeviceBreakdown {
  mobile: number;
  tablet: number;
  desktop: number;
  total: number;
}

interface ScanPoint {
  date: string;
  count: number;
}

type DateRange = '7d' | '30d' | '90d';

const DEVICE_COLORS = ['#3b82f6', '#10b981', '#8b5cf6'];

export default function AnalyticsPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [devices, setDevices] = useState<DeviceBreakdown | null>(null);
  const [timeSeries, setTimeSeries] = useState<ScanPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<DateRange>('30d');

  useEffect(() => {
    Promise.all([
      apiClient.get<Overview>('/analytics/overview'),
      apiClient.get<DeviceBreakdown>('/analytics/devices'),
    ])
      .then(([ov, dev]) => {
        setOverview(ov);
        setDevices(dev);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadTimeSeries(dateRange);
  }, [dateRange]);

  async function loadTimeSeries(range: DateRange) {
    try {
      const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = new Date(Date.now() - days * 86400000).toISOString().split('T')[0];
      const data = await apiClient.get<ScanPoint[]>(
        `/analytics/scans?startDate=${startDate}&endDate=${endDate}`,
      );
      setTimeSeries(data);
    } catch {
      setTimeSeries([]);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const deviceData = devices && devices.total > 0
    ? [
        { name: 'Mobil', value: devices.mobile },
        { name: 'Tablet', value: devices.tablet },
        { name: 'Masaustu', value: devices.desktop },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Analitik</h1>

      {overview && overview.totalScans === 0 && overview.totalQrCodes === 0 && (
        <EmptyState
          icon={
            <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
          }
          title="Henuz analitik verisi yok"
          description="QR kodlariniz taranmaya basladiginda burada detayli istatistikler goreceksiniz"
          action={
            <Link href="/qr-codes">
              <Button>QR Kod Olustur</Button>
            </Link>
          }
        />
      )}

      {overview && (overview.totalScans > 0 || overview.totalQrCodes > 0) && (
        <>
          {/* Ozet Kartlari */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <p className="text-sm text-gray-500">Toplam Tarama</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {overview.totalScans.toLocaleString('tr-TR')}
              </p>
              {overview.scanGrowthPercent !== 0 && (
                <p className={`mt-1 text-xs font-medium ${overview.scanGrowthPercent > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {overview.scanGrowthPercent > 0 ? '+' : ''}{overview.scanGrowthPercent}% gecen aya gore
                </p>
              )}
            </Card>
            <Card>
              <p className="text-sm text-gray-500">Bugunun Taramalari</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">{overview.totalScansToday}</p>
            </Card>
            <Card>
              <p className="text-sm text-gray-500">Aktif QR Kodlar</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {overview.activeQrCodes}/{overview.totalQrCodes}
              </p>
            </Card>
            <Card>
              <p className="text-sm text-gray-500">Toplam Urun</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">{overview.totalProducts}</p>
            </Card>
          </div>

          {/* Zaman Serisi Grafik */}
          <Card>
            <div className="flex items-center justify-between">
              <CardTitle>Tarama Trendi</CardTitle>
              <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
                {([
                  { key: '7d', label: '7 Gun' },
                  { key: '30d', label: '30 Gun' },
                  { key: '90d', label: '90 Gun' },
                ] as const).map((r) => (
                  <button
                    key={r.key}
                    onClick={() => setDateRange(r.key)}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      dateRange === r.key
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 h-72">
              {timeSeries.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={timeSeries}>
                    <defs>
                      <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(val: string) => {
                        const d = new Date(val);
                        return `${d.getDate()}/${d.getMonth() + 1}`;
                      }}
                      tick={{ fontSize: 11 }}
                      stroke="#9ca3af"
                    />
                    <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" allowDecimals={false} />
                    <Tooltip
                      labelFormatter={(val) =>
                        new Date(String(val)).toLocaleDateString('tr-TR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      }
                      formatter={(val) => [`${val} tarama`, 'Tarama']}
                      contentStyle={{
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb',
                        fontSize: '13px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke="#ef4444"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorScans)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <p className="text-sm text-gray-400">Bu donemde tarama verisi yok</p>
                </div>
              )}
            </div>
          </Card>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* En Cok Taranan QR Kodlar */}
            <Card>
              <CardTitle>En Cok Taranan QR Kodlar</CardTitle>
              <div className="mt-4 space-y-3">
                {overview.topQrCodes.map((qr, i) => (
                  <div key={qr.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-600">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-700">{qr.label}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{qr.scans} tarama</span>
                  </div>
                ))}
                {overview.topQrCodes.length === 0 && (
                  <p className="text-sm text-gray-500">Henuz tarama verisi yok</p>
                )}
              </div>
            </Card>

            {/* Cihaz Dagilimi Pasta Grafik */}
            {deviceData.length > 0 && (
              <Card>
                <CardTitle>Cihaz Dagilimi</CardTitle>
                <div className="mt-4 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name, percent }: { name?: string; percent?: number }) =>
                          `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`
                        }
                      >
                        {deviceData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={DEVICE_COLORS[index % DEVICE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => [`${val} tarama`, '']} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            )}
          </div>
        </>
      )}
    </div>
  );
}
