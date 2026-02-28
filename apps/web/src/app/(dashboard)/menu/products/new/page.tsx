'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Textarea, Select, Switch, Card } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Category {
  id: string;
  name: Record<string, string>;
}

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    categoryId: '',
    nameTr: '',
    nameEn: '',
    descriptionTr: '',
    descriptionEn: '',
    price: '',
    isAvailable: true,
    isFeatured: false,
  });

  useEffect(() => {
    apiClient.get<Category[]>('/api/v1/categories').then(setCategories).catch(console.error);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiClient.post('/api/v1/products', {
        categoryId: form.categoryId,
        name: { tr: form.nameTr, en: form.nameEn },
        description: form.descriptionTr
          ? { tr: form.descriptionTr, en: form.descriptionEn }
          : undefined,
        price: parseFloat(form.price),
        isAvailable: form.isAvailable,
        isFeatured: form.isFeatured,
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
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Yeni Urun</h1>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <Input
            label="Fiyat (TRY)"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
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
