'use client';

import { useState, useEffect } from 'react';
import {
  Button,
  Card,
  Badge,
  Spinner,
  EmptyState,
  Modal,
  ModalFooter,
  Input,
} from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface QrCode {
  id: string;
  code: string;
  label: string | null;
  tableNumber: string | null;
  isActive: boolean;
  totalScans: number;
  lastScannedAt: string | null;
}

export default function QrCodesPage() {
  const [qrCodes, setQrCodes] = useState<QrCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ label: '', tableNumber: '' });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadQrCodes();
  }, []);

  async function loadQrCodes() {
    try {
      const data = await apiClient.get<QrCode[]>('/api/v1/qr-codes');
      setQrCodes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      await apiClient.post('/api/v1/qr-codes', {
        label: createForm.label || undefined,
        tableNumber: createForm.tableNumber || undefined,
      });
      setShowCreate(false);
      setCreateForm({ label: '', tableNumber: '' });
      loadQrCodes();
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">QR Kodlar</h1>
          <p className="mt-1 text-sm text-gray-500">QR kodlarinizi yonetin ve takip edin</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>QR Kod Olustur</Button>
      </div>

      {qrCodes.length === 0 ? (
        <EmptyState
          title="Henuz QR kod yok"
          description="Musteri menunuz icin ilk QR kodunuzu olusturun"
          action={<Button onClick={() => setShowCreate(true)}>Ilk QR Kodu Olustur</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {qrCodes.map((qr) => (
            <Card key={qr.id} padding="md">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{qr.label || 'Isimsiz QR'}</h3>
                  <p className="mt-1 font-mono text-xs text-gray-500">{qr.code}</p>
                </div>
                <Badge variant={qr.isActive ? 'success' : 'danger'}>
                  {qr.isActive ? 'Aktif' : 'Pasif'}
                </Badge>
              </div>
              {qr.tableNumber && (
                <p className="mt-2 text-sm text-gray-600">Masa: {qr.tableNumber}</p>
              )}
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="text-sm text-gray-500">{qr.totalScans} tarama</span>
                <span className="text-xs text-gray-400">
                  {qr.lastScannedAt
                    ? `Son: ${new Date(qr.lastScannedAt).toLocaleDateString('tr-TR')}`
                    : 'Henuz taranmadi'}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Yeni QR Kod" size="sm">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Etiket"
            placeholder="orn. Masa 5, Bahce, Paket"
            value={createForm.label}
            onChange={(e) => setCreateForm({ ...createForm, label: e.target.value })}
          />
          <Input
            label="Masa Numarasi"
            placeholder="orn. 5"
            value={createForm.tableNumber}
            onChange={(e) => setCreateForm({ ...createForm, tableNumber: e.target.value })}
          />
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setShowCreate(false)}>
              Iptal
            </Button>
            <Button type="submit" loading={creating}>
              Olustur
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
