'use client';

import { useState, useEffect } from 'react';
import { Card, CardTitle, Spinner } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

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

export default function AnalyticsPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [devices, setDevices] = useState<DeviceBreakdown | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiClient.get<Overview>('/api/v1/analytics/overview'),
      apiClient.get<DeviceBreakdown>('/api/v1/analytics/devices'),
    ])
      .then(([ov, dev]) => {
        setOverview(ov);
        setDevices(dev);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Analitik</h1>

      {overview && (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <p className="text-sm text-gray-500">Toplam Tarama</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {overview.totalScans.toLocaleString('tr-TR')}
              </p>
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

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardTitle>En Cok Taranan QR Kodlar</CardTitle>
              <div className="mt-4 space-y-3">
                {overview.topQrCodes.map((qr, i) => (
                  <div key={qr.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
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

            {devices && devices.total > 0 && (
              <Card>
                <CardTitle>Cihaz Dagilimi</CardTitle>
                <div className="mt-4 space-y-3">
                  {[
                    { label: 'Mobil', count: devices.mobile, color: 'bg-blue-500' },
                    { label: 'Tablet', count: devices.tablet, color: 'bg-green-500' },
                    { label: 'Masaustu', count: devices.desktop, color: 'bg-purple-500' },
                  ].map((d) => (
                    <div key={d.label}>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{d.label}</span>
                        <span className="font-medium">
                          {Math.round((d.count / devices.total) * 100)}%
                        </span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-gray-100">
                        <div
                          className={`h-2 rounded-full ${d.color}`}
                          style={{ width: `${(d.count / devices.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </>
      )}
    </div>
  );
}
