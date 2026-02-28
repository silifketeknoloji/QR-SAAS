export interface TemplateConfig {
  layout: 'classic' | 'modern' | 'minimal';
  header: {
    showLogo: boolean;
    logoPosition: 'left' | 'center';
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
    layout: 'horizontal-scroll' | 'tabs' | 'accordion' | 'vertical-list';
    showImages: boolean;
    showCounts: boolean;
  };
  products: {
    layout: 'card' | 'list' | 'compact';
    showImages: boolean;
    showDescription: boolean;
    showPrice: boolean;
    showBadges: boolean;
    imageAspectRatio: '1:1' | '4:3' | '16:9';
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
    type: 'fade-up' | 'slide-in' | 'none';
  };
  customCss?: string;
}

export interface TemplateResponse {
  id: string;
  name: string;
  slug: string;
  config: TemplateConfig;
  thumbnailUrl?: string;
  isSystem: boolean;
  isActive: boolean;
  minPlan: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateTemplateConfigDto {
  name?: string;
  config?: Partial<TemplateConfig>;
}
