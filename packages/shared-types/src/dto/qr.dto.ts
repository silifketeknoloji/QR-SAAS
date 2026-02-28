export interface CreateQrCodeDto {
  label?: string;
  tableNumber?: string;
  location?: string;
  styleConfig?: QrStyleConfig;
}

export interface UpdateQrCodeDto {
  label?: string;
  tableNumber?: string;
  location?: string;
  styleConfig?: QrStyleConfig;
  isActive?: boolean;
}

export interface QrStyleConfig {
  foreground?: string;
  background?: string;
  logo?: string;
  size?: number;
  errorCorrection?: 'L' | 'M' | 'Q' | 'H';
}

export interface QrCodeResponse {
  id: string;
  code: string;
  label?: string;
  tableNumber?: string;
  location?: string;
  styleConfig?: QrStyleConfig;
  isActive: boolean;
  totalScans: number;
  lastScannedAt?: string;
  trackingUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface QrScanEvent {
  qrCodeId: string;
  tenantId: string;
  code: string;
  userAgent?: string;
  referrer?: string;
  tableNumber?: string;
  ipHash?: string;
  timestamp: string;
}
