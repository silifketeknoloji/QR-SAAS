'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Textarea, Select, Switch, Card, FileUpload, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Category {
  id: string;
  name: Record<string, string>;
}

export default function NewProductPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [form, setForm] = useState({
    categoryId: '',
    nameTr: '',
    nameEn: '',
    descriptionTr: '',
    descriptionEn: '',
    price: '',
    videoUrl: '',
    isAvailable: true,
    isFeatured: false,
  });

  useEffect(() => {
    apiClient.get<Category[]>('/categories').then(setCategories).catch(console.error);
  }, []);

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
      await apiClient.post('/products', {
        categoryId: form.categoryId,
        name: { tr: form.nameTr, en: form.nameEn || undefined },
        description: form.descriptionTr
          ? { tr: form.descriptionTr, en: form.descriptionEn || undefined }
          : undefined,
        price: parseFloat(form.price),
        imageUrl: imageUrl || undefined,
        videoUrl: form.videoUrl || undefined,
        isAvailable: form.isAvailable,
        isFeatured: form.isFeatured,
      });
      addToast({ type: 'success', title: 'Urun olusturuldu' });
      router.push('/menu');
    } catch {
      addToast({ type: 'error', title: 'Urun olusturulamadi' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Yeni Urun</h1>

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

        {/* Temel Bilgiler */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Urun Bilgileri</h3>
            <Select
              label="Kategori"
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              options={categories.map((c) => ({
                value: c.id,
                label: c.name.tr || c.name.en || '',
              }))}
              placeholder="Kategori secin"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Urun Adi (Turkce)"
                value={form.nameTr}
                onChange={(e) => setForm({ ...form, nameTr: e.target.value })}
                required
              />
              <Input
                label="Urun Adi (Ingilizce)"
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
          </div>
        </Card>

        {/* Fiyat */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Fiyat</h3>
            <Input
              label="Fiyat (TRY)"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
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
              value={form.videoUrl}
              onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
              hint="YouTube veya Vimeo linki ekleyerek urun tanitim videosu gosterin"
            />
          </div>
        </Card>

        {/* Durum */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Durum</h3>
            <div className="flex gap-6">
              <Switch
                checked={form.isAvailable}
                onChange={(checked) => setForm({ ...form, isAvailable: checked })}
                label="Musait"
              />
              <Switch
                checked={form.isFeatured}
                onChange={(checked) => setForm({ ...form, isFeatured: checked })}
                label="One Cikan"
              />
            </div>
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
