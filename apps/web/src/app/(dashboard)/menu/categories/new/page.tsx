'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Textarea, Switch, Card, FileUpload, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

export default function NewCategoryPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [form, setForm] = useState({
    nameTr: '',
    nameEn: '',
    descriptionTr: '',
    descriptionEn: '',
    isVisible: true,
  });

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
    setLoading(true);
    try {
      await apiClient.post('/categories', {
        name: { tr: form.nameTr, en: form.nameEn || undefined },
        description: form.descriptionTr
          ? { tr: form.descriptionTr, en: form.descriptionEn || undefined }
          : undefined,
        imageUrl: imageUrl || undefined,
        isVisible: form.isVisible,
      });
      addToast({ type: 'success', title: 'Kategori olusturuldu' });
      router.push('/menu');
    } catch {
      addToast({ type: 'error', title: 'Kategori olusturulamadi' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Yeni Kategori</h1>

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
                label="Kategori Adi (Turkce)"
                value={form.nameTr}
                onChange={(e) => setForm({ ...form, nameTr: e.target.value })}
                required
              />
              <Input
                label="Kategori Adi (Ingilizce)"
                value={form.nameEn}
                onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
              />
            </div>
            <Textarea
              label="Aciklama (Turkce)"
              value={form.descriptionTr}
              onChange={(e) => setForm({ ...form, descriptionTr: e.target.value })}
            />
            <Textarea
              label="Aciklama (Ingilizce)"
              value={form.descriptionEn}
              onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
            />
            <Switch
              checked={form.isVisible}
              onChange={(checked) => setForm({ ...form, isVisible: checked })}
              label="Gorunur"
              description="Kapatildiginda bu kategori public menude gosterilmez"
            />
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Iptal
          </Button>
          <Button type="submit" loading={loading}>
            Kaydet
          </Button>
        </div>
      </form>
    </div>
  );
}
