'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import Link from 'next/link';

interface Category {
  id: string;
  name: Record<string, string>;
  description?: Record<string, string>;
  imageUrl?: string;
  sortOrder: number;
  isVisible: boolean;
}

export default function EditCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [nameTr, setNameTr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descTr, setDescTr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      try {
        const data = await apiClient.get<Category>(`/categories/${params.id}`);
        setNameTr(data.name?.tr || '');
        setNameEn(data.name?.en || '');
        setDescTr(data.description?.tr || '');
        setDescEn(data.description?.en || '');
        setIsVisible(data.isVisible);
      } catch {
        alert('Kategori bulunamadi');
        router.push('/menu');
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, [params.id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.patch(`/categories/${params.id}`, {
        name: { tr: nameTr, en: nameEn || undefined },
        description: descTr ? { tr: descTr, en: descEn || undefined } : undefined,
        isVisible,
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
        <span className="text-gray-900">Kategori Duzenle</span>
      </div>

      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold mb-6">Kategori Duzenle</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <h3 className="font-semibold text-gray-900">Kategori Bilgileri</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kategori Adi (TR) *
              </label>
              <input
                type="text"
                value={nameTr}
                onChange={(e) => setNameTr(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kategori Adi (EN)
              </label>
              <input
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Aciklama (TR)
              </label>
              <textarea
                value={descTr}
                onChange={(e) => setDescTr(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Aciklama (EN)
              </label>
              <textarea
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isVisible"
                checked={isVisible}
                onChange={(e) => setIsVisible(e.target.checked)}
                className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
              />
              <label htmlFor="isVisible" className="text-sm text-gray-700">
                Menude gorunur
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving || !nameTr}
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
