'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';

interface Category {
  id: string;
  name: Record<string, string>;
}

interface Product {
  id: string;
  categoryId: string;
  name: Record<string, string>;
  description?: Record<string, string>;
  price: number;
  comparePrice?: number;
  imageUrl?: string;
  isFeatured: boolean;
  isAvailable: boolean;
}

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState('');
  const [nameTr, setNameTr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descTr, setDescTr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [price, setPrice] = useState('');
  const [comparePrice, setComparePrice] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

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
        setIsAvailable(product.isAvailable);
        setIsFeatured(product.isFeatured);
      } catch {
        alert('Urun bulunamadi');
        router.push('/menu');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [params.id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.patch(`/products/${params.id}`, {
        categoryId,
        name: { tr: nameTr, en: nameEn || undefined },
        description: descTr ? { tr: descTr, en: descEn || undefined } : undefined,
        price: parseFloat(price),
        comparePrice: comparePrice ? parseFloat(comparePrice) : undefined,
        isAvailable,
        isFeatured,
      });
      router.push('/menu');
    } catch (err: any) {
      alert(err.message || 'Guncelleme basarisiz');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-red-500" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/menu" className="hover:text-gray-700">Menu Yonetimi</Link>
        <span>/</span>
        <span className="text-gray-900">Urun Duzenle</span>
      </div>

      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold mb-6">Urun Duzenle</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <h3 className="font-semibold text-gray-900">Urun Bilgileri</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
              >
                <option value="">Kategori secin</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name?.tr || cat.name?.en || 'Isimsiz'}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Urun Adi (TR) *</label>
                <input
                  type="text"
                  value={nameTr}
                  onChange={(e) => setNameTr(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Urun Adi (EN)</label>
                <input
                  type="text"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aciklama (TR)</label>
              <textarea
                value={descTr}
                onChange={(e) => setDescTr(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aciklama (EN)</label>
              <textarea
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <h3 className="font-semibold text-gray-900">Fiyat</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fiyat (TRY) *</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  step="0.01"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Karsilastirma Fiyati</label>
                <input
                  type="number"
                  value={comparePrice}
                  onChange={(e) => setComparePrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  step="0.01"
                  min="0"
                  placeholder="Indirimli gosterim icin"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <h3 className="font-semibold text-gray-900">Durum</h3>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isAvailable"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <label htmlFor="isAvailable" className="text-sm text-gray-700">
                  Satista (musteriler gorebilir)
                </label>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <label htmlFor="isFeatured" className="text-sm text-gray-700">
                  One cikan urun
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving || !nameTr || !price || !categoryId}
              className="px-6 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 font-medium"
            >
              {saving ? 'Kaydediliyor...' : 'Kaydet'}
            </button>
            <Link
              href="/menu"
              className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Iptal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
