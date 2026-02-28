'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

interface Category {
  id: string;
  name: Record<string, string>;
  description?: Record<string, string>;
  imageUrl?: string;
  sortOrder: number;
  isVisible: boolean;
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
  sortOrder: number;
  variants?: Variant[];
}

interface Variant {
  id: string;
  name: Record<string, string>;
  priceModifier: number;
  isAvailable: boolean;
  sortOrder: number;
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiClient.get<Category[]>('/categories');
      setCategories(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Kategoriler yuklenemedi');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = useCallback(async (dto: { name: Record<string, string>; description?: Record<string, string>; isVisible?: boolean }) => {
    const data = await apiClient.post<Category>('/categories', dto);
    setCategories((prev) => [...prev, data]);
    return data;
  }, []);

  const updateCategory = useCallback(async (id: string, dto: Partial<Category>) => {
    const data = await apiClient.patch<Category>(`/categories/${id}`, dto);
    setCategories((prev) => prev.map((c) => (c.id === id ? data : c)));
    return data;
  }, []);

  const deleteCategory = useCallback(async (id: string) => {
    await apiClient.delete(`/categories/${id}`);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}

export function useProducts(categoryId?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (categoryId) params.categoryId = categoryId;
      const data = await apiClient.get<Product[]>('/products', { params });
      setProducts(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Urunler yuklenemedi');
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = useCallback(async (dto: any) => {
    const data = await apiClient.post<Product>('/products', dto);
    setProducts((prev) => [...prev, data]);
    return data;
  }, []);

  const updateProduct = useCallback(async (id: string, dto: any) => {
    const data = await apiClient.patch<Product>(`/products/${id}`, dto);
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
    return data;
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    await apiClient.delete(`/products/${id}`);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleAvailability = useCallback(async (id: string) => {
    const data = await apiClient.patch<Product>(`/products/${id}/availability`);
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
  }, []);

  const toggleFeatured = useCallback(async (id: string) => {
    const data = await apiClient.patch<Product>(`/products/${id}/featured`);
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
  }, []);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleAvailability,
    toggleFeatured,
  };
}
