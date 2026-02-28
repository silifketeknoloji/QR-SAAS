'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

interface AnalyticsOverview {
  totalScans: number;
  totalScansToday: number;
  scanGrowthPercent: number;
  totalQrCodes: number;
  activeQrCodes: number;
  totalProducts: number;
  topQrCodes: Array<{ id: string; label: string; scans: number }>;
}

interface ScanTimeSeriesPoint {
  date: string;
  scanCount: number;
  uniqueDevices: number;
}

interface DeviceBreakdown {
  mobile: number;
  tablet: number;
  desktop: number;
  total: number;
}

interface HeatmapPoint {
  day: number;
  hour: number;
  value: number;
}

export function useAnalyticsOverview() {
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiClient.get<AnalyticsOverview>('/analytics/overview');
      setData(result);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Analitik veriler yuklenemedi');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, refetch: fetch };
}

export function useScanTimeSeries(startDate: string, endDate: string) {
  const [data, setData] = useState<ScanTimeSeriesPoint[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiClient.get<ScanTimeSeriesPoint[]>('/analytics/scans', {
        params: { startDate, endDate },
      });
      setData(result);
    } catch {
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, refetch: fetch };
}

export function useDeviceBreakdown() {
  const [data, setData] = useState<DeviceBreakdown | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<DeviceBreakdown>('/analytics/devices')
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}

export function useHeatmap() {
  const [data, setData] = useState<HeatmapPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<HeatmapPoint[]>('/analytics/scans/heatmap')
      .then(setData)
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}
