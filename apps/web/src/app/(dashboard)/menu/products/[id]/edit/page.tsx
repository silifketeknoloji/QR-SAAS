'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Input, Textarea, Select, Switch, Card, FileUpload, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Category {
  id: string;
  name: Record<string, string>;
}

interface Variant {
  id: string;
  name: Record<string, string>;
  priceModifier: number;
  isAvailable: boolean;
  sortOrder: number;
}

interface Product {
  id: string;
  categoryId: string;
  name: Record<string, string>;
  description?: Record<string, string>;
  price: number;
  comparePrice?: number;
  imageUrl?: string;
  videoUrl?: string;
  isFeatured: boolean;
  isAvailable: boolean;
  variants?: Variant[];
}

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const [categoryId, setCategoryId] = useState('');
  const [nameTr, setNameTr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descTr, setDescTr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [price, setPrice] = useState('');
  const [comparePrice, setComparePrice] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  // Varyant State
  const [variants, setVariants] = useState<Variant[]>([]);
  const [showAddVariant, setShowAddVariant] = useState(false);
  const [newVariant, setNewVariant] = useState({ nameTr: '', nameEn: '', priceModifier: '', isAvailable: true });
  const [addingVariant, setAddingVariant] = useState(false);
  const [editingVariantId, setEditingVariantId] = useState<string | null>(null);
  const [editVariant, setEditVariant] = useState({ nameTr: '', nameEn: '', priceModifier: '', isAvailable: true });
  const [savingVariant, setSavingVariant] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [product, cats] = await Promise.all([
          apiClient.get<Product>(`/products/${params.id}`),
          apiClient.get<Category[]>('/categories'),
        ]);
        setCategories(cats);
        setCategoryId(product.categoryId);
        setNameTr(product.name?.tr || '');
        setNameEn(product.name?.en || '');
        setDescTr(product.description?.tr || '');
        setDescEn(product.description?.en || '');
        setPrice(String(product.price));
        setComparePrice(product.comparePrice ? String(product.comparePrice) : '');
        setImageUrl(product.imageUrl || null);
        setVideoUrl(product.videoUrl || '');
        setIsAvailable(product.isAvailable);
        setIsFeatured(product.isFeatured);
        setVariants(product.variants || []);
      } catch {
        addToast({ type: 'error', title: 'Urun bulunamadi' });
        router.push('/menu');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [params.id]);

  async function handleImageUpload(file: File) {
    setUploading(true);
    try {
      const res = await apiClient.uploadFile<{ url: string }>('/uploads/image', file);
      setImageUrl(res.url);
      addToast({ type: 'success', title: 'Gorsel yuklendi' });
    } catch {
      addToast({ type: 'error', title: 'Gorsel yuklenemedi' });
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.patch(`/products/${params.id}`, {
        categoryId,
        name: { tr: nameTr, en: nameEn || undefined },
        description: descTr ? { tr: descTr, en: descEn || undefined } : undefined,
        price: parseFloat(price),
        comparePrice: comparePrice ? parseFloat(comparePrice) : undefined,
        imageUrl: imageUrl || null,
        videoUrl: videoUrl || null,
        isAvailable,
        isFeatured,
      });
      addToast({ type: 'success', title: 'Urun guncellendi' });
      router.push('/menu');
    } catch {
      addToast({ type: 'error', title: 'Guncelleme basarisiz' });
    } finally {
      setSaving(false);
    }
  }

  // --- Varyant CRUD ---
  async function handleAddVariant() {
    setAddingVariant(true);
    try {
      const created = await apiClient.post<Variant>(`/products/${params.id}/variants`, {
        name: { tr: newVariant.nameTr, en: newVariant.nameEn || undefined },
        priceModifier: parseFloat(newVariant.priceModifier) || 0,
        isAvailable: newVariant.isAvailable,
      });
      setVariants((prev) => [...prev, created]);
      setNewVariant({ nameTr: '', nameEn: '', priceModifier: '', isAvailable: true });
      setShowAddVariant(false);
      addToast({ type: 'success', title: 'Varyant eklendi' });
    } catch {
      addToast({ type: 'error', title: 'Varyant eklenemedi' });
    } finally {
      setAddingVariant(false);
    }
  }

  function startEditVariant(v: Variant) {
    setEditingVariantId(v.id);
    setEditVariant({
      nameTr: v.name?.tr || '',
      nameEn: v.name?.en || '',
      priceModifier: String(v.priceModifier),
      isAvailable: v.isAvailable,
    });
  }

  async function handleSaveVariant(variantId: string) {
    setSavingVariant(true);
    try {
      const updated = await apiClient.patch<Variant>(`/products/${params.id}/variants/${variantId}`, {
        name: { tr: editVariant.nameTr, en: editVariant.nameEn || undefined },
        priceModifier: parseFloat(editVariant.priceModifier) || 0,
        isAvailable: editVariant.isAvailable,
      });
      setVariants((prev) => prev.map((v) => (v.id === variantId ? updated : v)));
      setEditingVariantId(null);
      addToast({ type: 'success', title: 'Varyant guncellendi' });
    } catch {
      addToast({ type: 'error', title: 'Varyant guncellenemedi' });
    } finally {
      setSavingVariant(false);
    }
  }

  async function handleDeleteVariant(variantId: string) {
    try {
      await apiClient.delete(`/products/${params.id}/variants/${variantId}`);
      setVariants((prev) => prev.filter((v) => v.id !== variantId));
      addToast({ type: 'success', title: 'Varyant silindi' });
    } catch {
      addToast({ type: 'error', title: 'Varyant silinemedi' });
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/menu" className="hover:text-gray-700">Menu Yonetimi</Link>
        <span>/</span>
        <span className="text-gray-900">Urun Duzenle</span>
      </div>

      <h1 className="mb-6 text-2xl font-bold text-gray-900">Urun Duzenle</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Gorsel */}
        <Card>
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Urun Gorseli</h3>
            <FileUpload
              label=""
              preview={imageUrl}
              onFileSelect={handleImageUpload}
              onError={(msg) => addToast({ type: 'error', title: msg })}
              hint="PNG, JPG, WebP — Max 5MB"
            />
            {uploading && <p className="text-xs text-gray-500">Yukleniyor...</p>}
            {imageUrl && (
              <button type="button" onClick={() => setImageUrl(null)} className="text-xs text-red-500 hover:text-red-700">
                Gorseli Kaldir
              </button>
            )}
          </div>
        </Card>

        {/* Urun Bilgileri */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Urun Bilgileri</h3>
            <Select
              label="Kategori"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              options={categories.map((c) => ({
                value: c.id,
                label: c.name?.tr || c.name?.en || 'Isimsiz',
              }))}
              placeholder="Kategori secin"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Urun Adi (TR)" value={nameTr} onChange={(e) => setNameTr(e.target.value)} required />
              <Input label="Urun Adi (EN)" value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
            </div>
            <Textarea label="Aciklama (TR)" value={descTr} onChange={(e) => setDescTr(e.target.value)} />
            <Textarea label="Aciklama (EN)" value={descEn} onChange={(e) => setDescEn(e.target.value)} />
          </div>
        </Card>

        {/* Fiyat */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Fiyat</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Fiyat (TRY)" type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} required />
              <Input label="Karsilastirma Fiyati" type="number" step="0.01" min="0" value={comparePrice} onChange={(e) => setComparePrice(e.target.value)} hint="Indirimli gosterim icin" />
            </div>
          </div>
        </Card>

        {/* Varyantlar */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Varyantlar</h3>
              {!showAddVariant && (
                <button type="button" onClick={() => setShowAddVariant(true)} className="text-sm font-medium text-red-500 hover:text-red-600">
                  + Varyant Ekle
                </button>
              )}
            </div>

            {variants.length > 0 && (
              <div className="space-y-2">
                {variants.map((v) => (
                  <div key={v.id} className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                    {editingVariantId === v.id ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <input type="text" value={editVariant.nameTr} onChange={(e) => setEditVariant({ ...editVariant, nameTr: e.target.value })} placeholder="Varyant adi (TR)" className="rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                          <input type="text" value={editVariant.nameEn} onChange={(e) => setEditVariant({ ...editVariant, nameEn: e.target.value })} placeholder="Varyant adi (EN)" className="rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                        </div>
                        <div className="flex items-center gap-3">
                          <input type="number" step="0.01" value={editVariant.priceModifier} onChange={(e) => setEditVariant({ ...editVariant, priceModifier: e.target.value })} placeholder="Fiyat farki" className="w-28 rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                          <label className="flex items-center gap-1.5 text-sm">
                            <input type="checkbox" checked={editVariant.isAvailable} onChange={(e) => setEditVariant({ ...editVariant, isAvailable: e.target.checked })} className="rounded border-gray-300" />
                            Musait
                          </label>
                          <div className="flex-1" />
                          <button type="button" onClick={() => setEditingVariantId(null)} className="text-xs text-gray-500 hover:text-gray-700">Iptal</button>
                          <button type="button" onClick={() => handleSaveVariant(v.id)} disabled={savingVariant} className="text-xs font-medium text-red-500 hover:text-red-600 disabled:opacity-50">{savingVariant ? 'Kaydediliyor...' : 'Kaydet'}</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-900">{v.name?.tr || v.name?.en}</span>
                          {Number(v.priceModifier) !== 0 && (
                            <span className="rounded bg-blue-50 px-1.5 py-0.5 text-xs font-medium text-blue-700">
                              {Number(v.priceModifier) > 0 ? '+' : ''}{Number(v.priceModifier).toFixed(2)} TL
                            </span>
                          )}
                          {!v.isAvailable && <span className="rounded bg-red-50 px-1.5 py-0.5 text-xs text-red-600">Pasif</span>}
                        </div>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => startEditVariant(v)} className="text-xs text-gray-500 hover:text-gray-700">Duzenle</button>
                          <button type="button" onClick={() => handleDeleteVariant(v.id)} className="text-xs text-red-500 hover:text-red-700">Sil</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {showAddVariant && (
              <div className="rounded-lg border border-dashed border-gray-300 p-3 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" value={newVariant.nameTr} onChange={(e) => setNewVariant({ ...newVariant, nameTr: e.target.value })} placeholder="Varyant adi (TR) — orn: Kucuk" className="rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                  <input type="text" value={newVariant.nameEn} onChange={(e) => setNewVariant({ ...newVariant, nameEn: e.target.value })} placeholder="Varyant adi (EN) — orn: Small" className="rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                </div>
                <div className="flex items-center gap-3">
                  <input type="number" step="0.01" value={newVariant.priceModifier} onChange={(e) => setNewVariant({ ...newVariant, priceModifier: e.target.value })} placeholder="Fiyat farki (TL)" className="w-32 rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none" />
                  <label className="flex items-center gap-1.5 text-sm">
                    <input type="checkbox" checked={newVariant.isAvailable} onChange={(e) => setNewVariant({ ...newVariant, isAvailable: e.target.checked })} className="rounded border-gray-300" />
                    Musait
                  </label>
                  <div className="flex-1" />
                  <button type="button" onClick={() => setShowAddVariant(false)} className="text-xs text-gray-500 hover:text-gray-700">Iptal</button>
                  <button type="button" onClick={handleAddVariant} disabled={!newVariant.nameTr || addingVariant} className="text-xs font-medium text-red-500 hover:text-red-600 disabled:opacity-50">{addingVariant ? 'Ekleniyor...' : 'Ekle'}</button>
                </div>
              </div>
            )}

            {variants.length === 0 && !showAddVariant && (
              <p className="text-sm text-gray-400">Henuz varyant eklenmemis. Boyut veya ozellik secenekleri icin varyant ekleyin.</p>
            )}
          </div>
        </Card>

        {/* Video */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Video</h3>
            <Input
              label="Video Linki"
              type="url"
              placeholder="https://youtube.com/watch?v=... veya https://vimeo.com/..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              hint="YouTube veya Vimeo linki ekleyerek urun tanitim videosu gosterin"
            />
          </div>
        </Card>

        {/* Durum */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Durum</h3>
            <div className="flex gap-6">
              <Switch checked={isAvailable} onChange={setIsAvailable} label="Satista" description="Kapatildiginda musteriler goremez" />
              <Switch checked={isFeatured} onChange={setIsFeatured} label="One Cikan" description="Menude ozel olarak vurgulanir" />
            </div>
          </div>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" loading={saving} disabled={!nameTr || !price || !categoryId}>
            Kaydet
          </Button>
          <Button type="button" variant="outline" onClick={() => router.push('/menu')}>
            Iptal
          </Button>
        </div>
      </form>
    </div>
  );
}
