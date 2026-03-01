export interface LocalizedText {
  tr: string;
  en: string;
}

export interface VariantSeed {
  name: LocalizedText;
  priceModifier: number;
}

export interface ProductSeed {
  name: LocalizedText;
  description?: LocalizedText;
  price: number;
  imageUrl?: string;
  isFeatured?: boolean;
  allergens?: string[];
  tags?: string[];
  variants?: VariantSeed[];
}

export interface CategorySeed {
  name: LocalizedText;
  description?: LocalizedText;
  imageUrl?: string;
  products: ProductSeed[];
}

export interface OperatingHour {
  day: number;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  website?: string;
}

export interface BusinessSeedData {
  tenant: {
    name: string;
    slug: string;
    subscriptionTier: 'basic' | 'pro' | 'premium';
  };
  user: {
    email: string;
    firstName: string;
    lastName: string;
    passwordHash: string;
  };
  profile: {
    businessName: string;
    description: string;
    logoUrl: string;
    coverImageUrl?: string;
    phone: string;
    email: string;
    website?: string;
    currency: string;
    defaultLocale: string;
    operatingHours: OperatingHour[];
    socialLinks: SocialLinks;
  };
  templateSlug: 'classic' | 'modern' | 'minimal';
  categories: CategorySeed[];
  qrCodes: Array<{
    label: string;
    tableNumber?: string;
    location?: string;
  }>;
}
