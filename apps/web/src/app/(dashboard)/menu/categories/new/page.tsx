'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Textarea, Switch, Card } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

export default function NewCategoryPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nameTr: '',
    nameEn: '',
    descriptionTr: '',
    descriptionEn: '',
    isVisible: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post('/api/v1/categories', {
        name: { tr: form.nameTr, en: form.nameEn },
        description: form.descriptionTr
          ? { tr: form.descriptionTr, en: form.descriptionEn }
          : undefined,
        isVisible: form.isVisible,
      });
      router.push('/menu');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Yeni Kategori</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Iptal
            </Button>
            <Button type="submit" loading={loading}>
              Kaydet
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
