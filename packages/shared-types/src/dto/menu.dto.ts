export interface LocalizedString {
  tr: string;
  en?: string;
  [key: string]: string | undefined;
}

export interface CreateCategoryDto {
  name: LocalizedString;
  description?: LocalizedString;
  imageUrl?: string;
  sortOrder?: number;
  isVisible?: boolean;
}

export interface UpdateCategoryDto {
  name?: LocalizedString;
  description?: LocalizedString;
  imageUrl?: string;
  sortOrder?: number;
  isVisible?: boolean;
}

export interface CategoryResponse {
  id: string;
  name: LocalizedString;
  description?: LocalizedString;
  imageUrl?: string;
  sortOrder: number;
  isVisible: boolean;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDto {
  categoryId: string;
  name: LocalizedString;
  description?: LocalizedString;
  price: number;
  comparePrice?: number;
  imageUrl?: string;
  isFeatured?: boolean;
  isAvailable?: boolean;
  allergens?: string[];
  nutritionalInfo?: Record<string, number>;
  tags?: string[];
  sortOrder?: number;
}

export interface UpdateProductDto {
  categoryId?: string;
  name?: LocalizedString;
  description?: LocalizedString;
  price?: number;
  comparePrice?: number;
  imageUrl?: string;
  isFeatured?: boolean;
  isAvailable?: boolean;
  allergens?: string[];
  nutritionalInfo?: Record<string, number>;
  tags?: string[];
  sortOrder?: number;
}

export interface ProductResponse {
  id: string;
  categoryId: string;
  name: LocalizedString;
  description?: LocalizedString;
  price: number;
  comparePrice?: number;
  imageUrl?: string;
  thumbnailUrl?: string;
  isFeatured: boolean;
  isAvailable: boolean;
  allergens?: string[];
  nutritionalInfo?: Record<string, number>;
  tags: string[];
  sortOrder: number;
  variants?: ProductVariantResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariantResponse {
  id: string;
  name: LocalizedString;
  priceModifier: number;
  isAvailable: boolean;
  sortOrder: number;
}

export interface ReorderDto {
  items: { id: string; sortOrder: number }[];
}
