'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button, Card, Badge, Spinner, EmptyState, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Category {
  id: string;
  name: Record<string, string>;
  imageUrl?: string;
  isVisible: boolean;
  sortOrder: number;
  products?: Product[];
}

interface Product {
  id: string;
  name: Record<string, string>;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  sortOrder: number;
}

function SortableCategoryItem({
  cat,
  products,
  expanded,
  onToggle,
}: {
  cat: Category;
  products: Product[];
  expanded: boolean;
  onToggle: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: cat.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card padding="none">
        <div className="flex items-center gap-3 p-4">
          {/* Drag Handle */}
          <button
            {...attributes}
            {...listeners}
            className="cursor-grab touch-none rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 active:cursor-grabbing"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          </button>

          {/* Kategori Gorseli */}
          {cat.imageUrl && (
            <img
              src={cat.imageUrl}
              alt=""
              className="h-10 w-10 rounded-lg object-cover"
            />
          )}

          {/* Bilgi */}
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900">{cat.name.tr || cat.name.en}</h3>
            <p className="text-xs text-gray-500">{products.length} urun</p>
          </div>

          {/* Badges */}
          <Badge variant={cat.isVisible ? 'success' : 'default'}>
            {cat.isVisible ? 'Gorunur' : 'Gizli'}
          </Badge>

          {/* Genislet/Daralt */}
          <button
            onClick={onToggle}
            className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <svg
              className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Duzenle */}
          <Link
            href={`/menu/categories/${cat.id}/edit`}
            className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </Link>
        </div>
      </Card>
    </div>
  );
}

function SortableProductItem({ product }: { product: Product }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: product.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-3 py-2">
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none rounded p-0.5 text-gray-300 hover:text-gray-500 active:cursor-grabbing"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
        </svg>
      </button>

      {product.imageUrl && (
        <img src={product.imageUrl} alt="" className="h-8 w-8 rounded object-cover" />
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {product.name.tr || product.name.en}
        </p>
      </div>

      <span className="text-sm font-semibold text-gray-700">
        {Number(product.price).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} TL
      </span>

      {!product.isAvailable && (
        <Badge variant="danger">Pasif</Badge>
      )}

      <Link
        href={`/menu/products/${product.id}/edit`}
        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      </Link>
    </div>
  );
}

export default function MenuPage() {
  const { addToast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Record<string, Product[]>>({});
  const [loading, setLoading] = useState(true);
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set());

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [cats, prods] = await Promise.all([
        apiClient.get<Category[]>('/categories'),
        apiClient.get<(Product & { categoryId: string })[]>('/products'),
      ]);
      setCategories(cats);

      // Urunleri kategoriye gore grupla
      const grouped: Record<string, Product[]> = {};
      for (const p of prods) {
        if (!grouped[p.categoryId]) grouped[p.categoryId] = [];
        grouped[p.categoryId]!.push(p);
      }
      // sortOrder'a gore sirala
      for (const key of Object.keys(grouped)) {
        grouped[key]!.sort((a, b) => a.sortOrder - b.sortOrder);
      }
      setProducts(grouped);
    } catch {
      addToast({ type: 'error', title: 'Menu yuklenemedi' });
    } finally {
      setLoading(false);
    }
  }

  function toggleExpand(catId: string) {
    setExpandedCats((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  }

  async function handleCategoryDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = categories.findIndex((c) => c.id === active.id);
    const newIndex = categories.findIndex((c) => c.id === over.id);
    const reordered = arrayMove(categories, oldIndex, newIndex);
    setCategories(reordered);

    try {
      await apiClient.patch('/categories/reorder', {
        items: reordered.map((c, i) => ({ id: c.id, sortOrder: i })),
      });
    } catch {
      addToast({ type: 'error', title: 'Siralama kaydedilemedi' });
      loadData();
    }
  }

  async function handleProductDragEnd(catId: string, event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const catProducts = products[catId] || [];
    const oldIndex = catProducts.findIndex((p) => p.id === active.id);
    const newIndex = catProducts.findIndex((p) => p.id === over.id);
    const reordered = arrayMove(catProducts, oldIndex, newIndex);

    setProducts((prev) => ({ ...prev, [catId]: reordered }));

    try {
      await apiClient.patch('/products/reorder', {
        items: reordered.map((p, i) => ({ id: p.id, sortOrder: i })),
      });
    } catch {
      addToast({ type: 'error', title: 'Siralama kaydedilemedi' });
      loadData();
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
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Yonetimi</h1>
          <p className="mt-1 text-sm text-gray-500">Kategorileri ve urunleri surekleyerek siralayabilirsiniz</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/menu/import">
            <Button variant="outline">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Menuden Tara
              </span>
            </Button>
          </Link>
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
          description="Menu olusturmaya baslamak icin kategori ekleyin veya mevcut menunuzu tarayin"
          action={
            <div className="flex gap-3">
              <Link href="/menu/import">
                <Button variant="outline">Menuden Tara</Button>
              </Link>
              <Link href="/menu/categories/new">
                <Button>Ilk Kategoriyi Olustur</Button>
              </Link>
            </div>
          }
        />
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleCategoryDragEnd}
        >
          <SortableContext items={categories.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {categories.map((cat) => {
                const catProducts = products[cat.id] || [];
                const isExpanded = expandedCats.has(cat.id);

                return (
                  <div key={cat.id}>
                    <SortableCategoryItem
                      cat={cat}
                      products={catProducts}
                      expanded={isExpanded}
                      onToggle={() => toggleExpand(cat.id)}
                    />

                    {/* Urun Listesi */}
                    {isExpanded && catProducts.length > 0 && (
                      <div className="ml-8 mt-2 space-y-1.5">
                        <DndContext
                          sensors={sensors}
                          collisionDetection={closestCenter}
                          onDragEnd={(e) => handleProductDragEnd(cat.id, e)}
                        >
                          <SortableContext
                            items={catProducts.map((p) => p.id)}
                            strategy={verticalListSortingStrategy}
                          >
                            {catProducts.map((product) => (
                              <SortableProductItem key={product.id} product={product} />
                            ))}
                          </SortableContext>
                        </DndContext>
                      </div>
                    )}

                    {isExpanded && catProducts.length === 0 && (
                      <div className="ml-8 mt-2 rounded-lg border border-dashed border-gray-200 p-4 text-center">
                        <p className="text-sm text-gray-400">Bu kategoride henuz urun yok</p>
                        <Link href="/menu/products/new" className="mt-1 text-xs text-red-500 hover:text-red-600">
                          Urun Ekle
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
