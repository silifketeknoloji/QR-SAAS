'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, FileUpload, Input, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface ParsedProduct {
  name: string;
  description?: string;
  price: number;
}

interface ParsedCategory {
  name: string;
  products: ParsedProduct[];
}

type Step = 'upload' | 'review' | 'done';

export default function MenuImportPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [step, setStep] = useState<Step>('upload');
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<ParsedCategory[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  async function handleImageSelect(file: File) {
    setAnalyzing(true);
    setPreviewUrl(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append('file', file);

      const token = (apiClient as any).getToken?.();
      const baseUrl = (apiClient as any).baseUrl || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

      const res = await fetch(`${baseUrl}/menu/import-from-image`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Analiz basarisiz');
      }

      const data = await res.json();
      if (!data.categories || data.categories.length === 0) {
        addToast({ type: 'error', title: 'Menude urun bulunamadi. Daha net bir fotograf deneyin.' });
        return;
      }

      setCategories(data.categories);
      setStep('review');
      addToast({ type: 'success', title: `${data.categories.length} kategori ve urunler tespit edildi` });
    } catch (error: any) {
      addToast({ type: 'error', title: error.message || 'Menu analizi basarisiz' });
    } finally {
      setAnalyzing(false);
    }
  }

  function updateCategory(catIdx: number, field: string, value: string) {
    setCategories((prev) => {
      const next = [...prev];
      next[catIdx] = { ...next[catIdx]!, [field]: value };
      return next;
    });
  }

  function updateProduct(catIdx: number, prodIdx: number, field: string, value: string | number) {
    setCategories((prev) => {
      const next = [...prev];
      const cat = { ...next[catIdx]! };
      const products = [...cat.products];
      products[prodIdx] = { ...products[prodIdx]!, [field]: value };
      cat.products = products;
      next[catIdx] = cat;
      return next;
    });
  }

  function removeProduct(catIdx: number, prodIdx: number) {
    setCategories((prev) => {
      const next = [...prev];
      const cat = { ...next[catIdx]! };
      cat.products = cat.products.filter((_, i) => i !== prodIdx);
      next[catIdx] = cat;
      return next;
    });
  }

  function removeCategory(catIdx: number) {
    setCategories((prev) => prev.filter((_, i) => i !== catIdx));
  }

  async function handleSave() {
    // Bos kategorileri filtrele
    const filtered = categories.filter((c) => c.products.length > 0);
    if (filtered.length === 0) {
      addToast({ type: 'error', title: 'Kaydedilecek urun yok' });
      return;
    }

    setSaving(true);
    try {
      await apiClient.post('/menu/import-bulk', { categories: filtered });
      addToast({ type: 'success', title: 'Menu basariyla iceri aktarildi!' });
      setStep('done');
      setTimeout(() => router.push('/menu'), 1500);
    } catch {
      addToast({ type: 'error', title: 'Kaydetme basarisiz' });
    } finally {
      setSaving(false);
    }
  }

  const totalProducts = categories.reduce((sum, c) => sum + c.products.length, 0);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Menuden Tara</h1>
        <p className="mt-1 text-sm text-gray-500">
          Basili menunuzun fotografini yukleyin, AI otomatik olarak kategorileri ve urunleri cikarsin
        </p>
      </div>

      {/* Adim Gostergesi */}
      <div className="mb-8 flex items-center gap-4">
        {[
          { key: 'upload', label: '1. Gorsel Yukle' },
          { key: 'review', label: '2. Kontrol Et' },
          { key: 'done', label: '3. Kaydet' },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                step === s.key
                  ? 'bg-red-500 text-white'
                  : i < ['upload', 'review', 'done'].indexOf(step)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-500'
              }`}
            >
              {i < ['upload', 'review', 'done'].indexOf(step) ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                i + 1
              )}
            </div>
            <span
              className={`text-sm font-medium ${
                step === s.key ? 'text-gray-900' : 'text-gray-400'
              }`}
            >
              {s.label}
            </span>
            {i < 2 && <div className="mx-2 h-px w-8 bg-gray-200" />}
          </div>
        ))}
      </div>

      {/* ADIM 1: Gorsel Yukle */}
      {step === 'upload' && (
        <Card>
          <div className="space-y-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Menu Fotografini Yukleyin</h3>
              <p className="mt-1 text-sm text-gray-500">
                Basili menunuzun fotografini cekin veya mevcut bir gorsel yukleyin. AI kategorileri, urunleri ve fiyatlari otomatik olarak cikaracak.
              </p>
            </div>

            <FileUpload
              label=""
              onFileSelect={handleImageSelect}
              onError={(msg) => addToast({ type: 'error', title: msg })}
              hint="PNG, JPG, WebP — Max 10MB"
              accept="image/jpeg,image/png,image/webp"
            />

            {analyzing && (
              <div className="flex flex-col items-center gap-3 py-6">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-red-500" />
                <div className="text-center">
                  <p className="font-medium text-gray-900">Menu analiz ediliyor...</p>
                  <p className="text-sm text-gray-500">AI menunuzu okuyor, birkaç saniye surebilir</p>
                </div>
              </div>
            )}

            {previewUrl && !analyzing && (
              <div className="flex justify-center">
                <img
                  src={previewUrl}
                  alt="Menu onizleme"
                  className="max-h-64 rounded-lg border border-gray-200 object-contain"
                />
              </div>
            )}
          </div>
        </Card>
      )}

      {/* ADIM 2: Sonuclari Incele */}
      {step === 'review' && (
        <div className="space-y-6">
          {/* Ozet */}
          <div className="flex items-center justify-between rounded-lg bg-green-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-green-800">
                {categories.length} kategori, {totalProducts} urun tespit edildi
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStep('upload');
                setCategories([]);
                setPreviewUrl(null);
              }}
            >
              Tekrar Tara
            </Button>
          </div>

          {/* Kategori ve Urun Listesi */}
          {categories.map((cat, catIdx) => (
            <Card key={catIdx}>
              <div className="space-y-4">
                {/* Kategori Baslik */}
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <Input
                      label="Kategori Adi"
                      value={cat.name}
                      onChange={(e) => updateCategory(catIdx, 'name', e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => removeCategory(catIdx)}
                    className="mt-6 rounded-lg p-2 text-red-400 hover:bg-red-50 hover:text-red-600"
                    title="Kategoriyi kaldir"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                {/* Urunler Tablosu */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 text-left text-xs uppercase tracking-wider text-gray-500">
                        <th className="pb-2 pr-4">Urun Adi</th>
                        <th className="pb-2 pr-4">Aciklama</th>
                        <th className="pb-2 pr-4 text-right">Fiyat (TL)</th>
                        <th className="pb-2 w-10"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {cat.products.map((prod, prodIdx) => (
                        <tr key={prodIdx}>
                          <td className="py-2 pr-4">
                            <input
                              type="text"
                              value={prod.name}
                              onChange={(e) => updateProduct(catIdx, prodIdx, 'name', e.target.value)}
                              className="w-full rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                          </td>
                          <td className="py-2 pr-4">
                            <input
                              type="text"
                              value={prod.description || ''}
                              onChange={(e) => updateProduct(catIdx, prodIdx, 'description', e.target.value)}
                              placeholder="Opsiyonel"
                              className="w-full rounded border border-gray-200 px-2 py-1.5 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                          </td>
                          <td className="py-2 pr-4">
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={prod.price}
                              onChange={(e) => updateProduct(catIdx, prodIdx, 'price', parseFloat(e.target.value) || 0)}
                              className="w-24 rounded border border-gray-200 px-2 py-1.5 text-right text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                            />
                          </td>
                          <td className="py-2">
                            <button
                              onClick={() => removeProduct(catIdx, prodIdx)}
                              className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-500"
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {cat.products.length === 0 && (
                  <p className="py-4 text-center text-sm text-gray-400">Bu kategoride urun kalmadi</p>
                )}
              </div>
            </Card>
          ))}

          {/* Kaydet Butonlari */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => {
                setStep('upload');
                setCategories([]);
                setPreviewUrl(null);
              }}
            >
              Iptal
            </Button>
            <Button onClick={handleSave} loading={saving} disabled={totalProducts === 0}>
              {totalProducts} Urunu Kaydet
            </Button>
          </div>
        </div>
      )}

      {/* ADIM 3: Tamamlandi */}
      {step === 'done' && (
        <Card>
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Menu Basariyla Aktarildi!</h3>
            <p className="mt-1 text-sm text-gray-500">
              {categories.length} kategori ve {totalProducts} urun sisteme eklendi
            </p>
            <div className="mt-6">
              <Button onClick={() => router.push('/menu')}>Menu Yonetimine Git</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
