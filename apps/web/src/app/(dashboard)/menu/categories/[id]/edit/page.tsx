'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Input, Textarea, Switch, Card, FileUpload, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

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
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [nameTr, setNameTr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descTr, setDescTr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      try {
        const data = await apiClient.get<Category>(`/categories/${params.id}`);
        setNameTr(data.name?.tr || '');
        setNameEn(data.name?.en || '');
        setDescTr(data.description?.tr || '');
        setDescEn(data.description?.en || '');
        setImageUrl(data.imageUrl || null);
        setIsVisible(data.isVisible);
      } catch {
        addToast({ type: 'error', title: 'Kategori bulunamadi' });
        router.push('/menu');
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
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
      await apiClient.patch(`/categories/${params.id}`, {
        name: { tr: nameTr, en: nameEn || undefined },
        description: descTr ? { tr: descTr, en: descEn || undefined } : undefined,
        imageUrl: imageUrl || null,
        isVisible,
      });
      addToast({ type: 'success', title: 'Kategori guncellendi' });
      router.push('/menu');
    } catch {
      addToast({ type: 'error', title: 'Guncelleme basarisiz' });
    } finally {
      setSaving(false);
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
        <span className="text-gray-900">Kategori Duzenle</span>
      </div>

      <h1 className="mb-6 text-2xl font-bold text-gray-900">Kategori Duzenle</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Gorsel */}
        <Card>
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Kategori Gorseli</h3>
            <FileUpload
              label=""
              preview={imageUrl}
              onFileSelect={handleImageUpload}
              onError={(msg) => addToast({ type: 'error', title: msg })}
              hint="PNG, JPG, WebP — Max 5MB"
            />
            {uploading && (
              <p className="text-xs text-gray-500">Yukleniyor...</p>
            )}
            {imageUrl && (
              <button
                type="button"
                onClick={() => setImageUrl(null)}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Gorseli Kaldir
              </button>
            )}
          </div>
        </Card>

        {/* Bilgiler */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Kategori Bilgileri</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Kategori Adi (TR)"
                value={nameTr}
                onChange={(e) => setNameTr(e.target.value)}
                required
              />
              <Input
                label="Kategori Adi (EN)"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
              />
            </div>
            <Textarea
              label="Aciklama (TR)"
              value={descTr}
              onChange={(e) => setDescTr(e.target.value)}
            />
            <Textarea
              label="Aciklama (EN)"
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
            />
            <Switch
              checked={isVisible}
              onChange={setIsVisible}
              label="Gorunur"
              description="Kapatildiginda bu kategori public menude gosterilmez"
            />
          </div>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" loading={saving} disabled={!nameTr}>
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
