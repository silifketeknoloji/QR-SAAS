'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button, Card, Badge, Spinner, EmptyState } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Category {
  id: string;
  name: Record<string, string>;
  isVisible: boolean;
  sortOrder: number;
  _count?: { products: number };
}

export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const data = await apiClient.get<Category[]>('/api/v1/categories');
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Yonetimi</h1>
          <p className="mt-1 text-sm text-gray-500">Kategorileri ve urunleri yonetin</p>
        </div>
        <div className="flex gap-3">
          <Link href="/menu/categories/new">
            <Button variant="outline">Kategori Ekle</Button>
          </Link>
          <Link href="/menu/products/new">
            <Button>Urun Ekle</Button>
          </Link>
        </div>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          title="Henuz kategori yok"
          description="Menu olusturmaya baslamak icin ilk kategorinizi ekleyin"
          action={
            <Link href="/menu/categories/new">
              <Button>Ilk Kategoriyi Olustur</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/menu/categories/${cat.id}/edit`}>
              <Card hoverable padding="sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                      {cat.sortOrder + 1}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {cat.name.tr || cat.name.en}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={cat.isVisible ? 'success' : 'default'}>
                      {cat.isVisible ? 'Gorunur' : 'Gizli'}
                    </Badge>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
