export interface LocalizedText {
  tr?: string;
  en?: string;
}

export interface ProductData {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  price: number;
  imageUrl?: string;
  videoUrl?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  allergens?: string[];
  variants?: Array<{
    id: string;
    name: LocalizedText;
    priceModifier: number;
  }>;
}

export interface CategoryData {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  imageUrl?: string;
  products: ProductData[];
}

export interface BusinessInfo {
  businessName: string;
  description?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  } | string;
  operatingHours?: Array<{
    day: number;
    open: string;
    close: string;
    isClosed: boolean;
  }>;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface TemplateConfig {
  layout: string;
  header: {
    showLogo: boolean;
    logoPosition: string;
    showBusinessName: boolean;
    showDescription: boolean;
    coverImage: {
      enabled: boolean;
      height: string;
      overlay: number;
    };
  };
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    accent: string;
    headerBackground: string;
    headerText: string;
  };
  typography: {
    fontFamily: string;
    headingFont: string;
    baseFontSize: string;
    headingWeight: string;
  };
  categories: {
    layout: string;
    showImages: boolean;
    showCounts: boolean;
  };
  products: {
    layout: string;
    showImages: boolean;
    showDescription: boolean;
    showPrice: boolean;
    showBadges: boolean;
    imageAspectRatio: string;
    columns: {
      mobile: number;
      tablet: number;
      desktop: number;
    };
  };
  footer: {
    showSocialLinks: boolean;
    showOperatingHours: boolean;
    showAddress: boolean;
    poweredByVisible: boolean;
  };
  animations: {
    enabled: boolean;
    type: string;
  };
}

export interface TemplateProps {
  categories: CategoryData[];
  info: BusinessInfo;
  config: TemplateConfig;
  tableNumber?: string;
  onAddToCart?: (product: ProductData, variant?: { id: string; name: { tr?: string; en?: string }; priceModifier: number }) => void;
  isOrderingEnabled?: boolean;
}
