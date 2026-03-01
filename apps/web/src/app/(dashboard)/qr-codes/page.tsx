'use client';

import { useState, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';
import {
  Button,
  Card,
  Badge,
  Spinner,
  EmptyState,
  Modal,
  ModalFooter,
  Input,
  Switch,
  useToast,
} from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

interface QrCodeItem {
  id: string;
  code: string;
  label: string | null;
  tableNumber: string | null;
  isActive: boolean;
  totalScans: number;
  lastScannedAt: string | null;
}

export default function QrCodesPage() {
  const { addToast } = useToast();
  const [qrCodes, setQrCodes] = useState<QrCodeItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Create modal
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ label: '', tableNumber: '' });
  const [creating, setCreating] = useState(false);

  // Edit modal
  const [editItem, setEditItem] = useState<QrCodeItem | null>(null);
  const [editForm, setEditForm] = useState({ label: '', tableNumber: '', isActive: true });
  const [saving, setSaving] = useState(false);

  // Delete modal
  const [deleteItem, setDeleteItem] = useState<QrCodeItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  // QR SVG cache
  const [qrSvgs, setQrSvgs] = useState<Record<string, string>>({});

  useEffect(() => {
    loadQrCodes();
  }, []);

  async function loadQrCodes() {
    try {
      const data = await apiClient.get<QrCodeItem[]>('/qr-codes');
      setQrCodes(data);
      generateQrSvgs(data);
    } catch {
      addToast({ type: 'error', title: 'QR kodlar yuklenemedi' });
    } finally {
      setLoading(false);
    }
  }

  const generateQrSvgs = useCallback(async (codes: QrCodeItem[]) => {
    const svgs: Record<string, string> = {};
    for (const qr of codes) {
      try {
        const url = `${APP_URL}/m?qr=${qr.code}${qr.tableNumber ? `&t=${qr.tableNumber}` : ''}`;
        svgs[qr.id] = await QRCode.toString(url, {
          type: 'svg',
          width: 160,
          margin: 1,
          color: { dark: '#1f2937', light: '#ffffff' },
        });
      } catch {
        // skip
      }
    }
    setQrSvgs(svgs);
  }, []);

  // --- Create ---
  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      await apiClient.post('/qr-codes', {
        label: createForm.label || undefined,
        tableNumber: createForm.tableNumber || undefined,
      });
      setShowCreate(false);
      setCreateForm({ label: '', tableNumber: '' });
      addToast({ type: 'success', title: 'QR kod olusturuldu' });
      loadQrCodes();
    } catch {
      addToast({ type: 'error', title: 'QR kod olusturulamadi' });
    } finally {
      setCreating(false);
    }
  }

  // --- Edit ---
  function openEdit(qr: QrCodeItem) {
    setEditItem(qr);
    setEditForm({
      label: qr.label || '',
      tableNumber: qr.tableNumber || '',
      isActive: qr.isActive,
    });
  }

  async function handleEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editItem) return;
    setSaving(true);
    try {
      await apiClient.patch(`/qr-codes/${editItem.id}`, {
        label: editForm.label || null,
        tableNumber: editForm.tableNumber || null,
        isActive: editForm.isActive,
      });
      setEditItem(null);
      addToast({ type: 'success', title: 'QR kod guncellendi' });
      loadQrCodes();
    } catch {
      addToast({ type: 'error', title: 'Guncelleme basarisiz' });
    } finally {
      setSaving(false);
    }
  }

  // --- Delete ---
  async function handleDelete() {
    if (!deleteItem) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/qr-codes/${deleteItem.id}`);
      setDeleteItem(null);
      addToast({ type: 'success', title: 'QR kod silindi' });
      loadQrCodes();
    } catch {
      addToast({ type: 'error', title: 'Silme basarisiz' });
    } finally {
      setDeleting(false);
    }
  }

  // --- Download ---
  async function handleDownload(qr: QrCodeItem, format: 'png' | 'svg') {
    try {
      const token = (apiClient as any).getToken?.();
      const baseUrl = (apiClient as any).baseUrl || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${baseUrl}/qr-codes/${qr.id}/download?format=${format}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Download failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qr-${qr.code}.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      addToast({ type: 'success', title: `${format.toUpperCase()} indirildi` });
    } catch {
      addToast({ type: 'error', title: 'Indirme basarisiz' });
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
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">QR Kodlar</h1>
          <p className="mt-1 text-sm text-gray-500">QR kodlarinizi yonetin, indirin ve takip edin</p>
        </div>
        <Button onClick={() => setShowCreate(true)}>QR Kod Olustur</Button>
      </div>

      {/* Empty State */}
      {qrCodes.length === 0 ? (
        <EmptyState
          title="Henuz QR kod yok"
          description="Musteri menunuz icin ilk QR kodunuzu olusturun"
          action={<Button onClick={() => setShowCreate(true)}>Ilk QR Kodu Olustur</Button>}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qrCodes.map((qr) => (
            <Card key={qr.id} padding="none">
              <div className="p-5">
                {/* QR Gorseli */}
                <div className="mb-4 flex justify-center">
                  <div
                    className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
                    dangerouslySetInnerHTML={{ __html: qrSvgs[qr.id] || '' }}
                  />
                </div>

                {/* Bilgiler */}
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {qr.label || 'Isimsiz QR'}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-gray-400">{qr.code}</p>
                  </div>
                  <Badge variant={qr.isActive ? 'success' : 'danger'}>
                    {qr.isActive ? 'Aktif' : 'Pasif'}
                  </Badge>
                </div>

                {qr.tableNumber && (
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Masa {qr.tableNumber}
                  </div>
                )}

                {/* Istatistikler */}
                <div className="mb-4 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{qr.totalScans}</p>
                    <p className="text-[10px] uppercase tracking-wider text-gray-500">Tarama</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {qr.lastScannedAt
                        ? new Date(qr.lastScannedAt).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'Henuz taranmadi'}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-gray-500">Son Tarama</p>
                  </div>
                </div>

                {/* Indirme Butonlari */}
                <div className="mb-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDownload(qr, 'png')}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    PNG Indir
                  </button>
                  <button
                    onClick={() => handleDownload(qr, 'svg')}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    SVG Indir
                  </button>
                </div>

                {/* Aksiyon Butonlari */}
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(qr)}
                    className="flex-1 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200"
                  >
                    Duzenle
                  </button>
                  <button
                    onClick={() => setDeleteItem(qr)}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Modal */}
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

      {/* Edit Modal */}
      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="QR Kodu Duzenle"
        size="sm"
      >
        <form onSubmit={handleEdit} className="space-y-4">
          <Input
            label="Etiket"
            placeholder="orn. Masa 5, Bahce"
            value={editForm.label}
            onChange={(e) => setEditForm({ ...editForm, label: e.target.value })}
          />
          <Input
            label="Masa Numarasi"
            placeholder="orn. 5"
            value={editForm.tableNumber}
            onChange={(e) => setEditForm({ ...editForm, tableNumber: e.target.value })}
          />
          <Switch
            checked={editForm.isActive}
            onChange={(checked) => setEditForm({ ...editForm, isActive: checked })}
            label="Aktif"
            description="Pasif QR kodlar tarandiginda calismaz"
          />
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setEditItem(null)}>
              Iptal
            </Button>
            <Button type="submit" loading={saving}>
              Kaydet
            </Button>
          </ModalFooter>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deleteItem}
        onClose={() => setDeleteItem(null)}
        title="QR Kodu Sil"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            <strong>{deleteItem?.label || deleteItem?.code}</strong> QR kodunu silmek istediginize emin misiniz?
            Bu islem geri alinamaz.
          </p>
          <ModalFooter>
            <Button variant="outline" onClick={() => setDeleteItem(null)}>
              Iptal
            </Button>
            <Button variant="danger" onClick={handleDelete} loading={deleting}>
              Sil
            </Button>
          </ModalFooter>
        </div>
      </Modal>
    </div>
  );
}
