import { LocalizedString } from './menu.dto';

export interface AnalyticsOverview {
  totalScans: number;
  totalScansToday: number;
  scanGrowthPercent: number;
  totalQrCodes: number;
  activeQrCodes: number;
  topQrCodes: { id: string; label: string; scans: number }[];
  totalProducts: number;
}

export interface ScanTimeSeriesPoint {
  date: string;
  hour?: number;
  scanCount: number;
  uniqueDevices: number;
}

export interface HeatmapData {
  day: number;
  hour: number;
  value: number;
}

export interface DeviceBreakdown {
  mobile: number;
  tablet: number;
  desktop: number;
  total: number;
}

export interface PopularProduct {
  id: string;
  name: LocalizedString;
  viewCount: number;
  categoryName: LocalizedString;
}

export interface AnalyticsExportRequest {
  startDate: string;
  endDate: string;
  format: 'csv' | 'pdf';
  includeScans?: boolean;
  includeProducts?: boolean;
}
