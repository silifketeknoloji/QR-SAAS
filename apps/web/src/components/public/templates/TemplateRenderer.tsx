import { TemplateProps, TemplateConfig, CategoryData, BusinessInfo, ProductData } from './types';
import { ClassicTemplate } from './ClassicTemplate';
import { ModernTemplate } from './ModernTemplate';
import { MinimalTemplate } from './MinimalTemplate';

type TemplateComponent = (props: TemplateProps) => React.JSX.Element;

const TEMPLATE_MAP: Record<string, TemplateComponent> = {
  classic: ClassicTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

interface TemplateRendererProps {
  categories: CategoryData[];
  info: BusinessInfo;
  config: TemplateConfig | null;
  tableNumber?: string;
  onAddToCart?: (product: ProductData, variant?: { id: string; name: { tr?: string; en?: string }; priceModifier: number }) => void;
  isOrderingEnabled?: boolean;
}

const DEFAULT_CONFIG: TemplateConfig = {
  layout: 'classic',
  header: { showLogo: true, logoPosition: 'center', showBusinessName: true, showDescription: true, coverImage: { enabled: false, height: '200px', overlay: 0.3 } },
  colors: { primary: '#E63946', secondary: '#457B9D', background: '#FFFFFF', surface: '#F8F9FA', text: '#1D3557', textSecondary: '#6C757D', accent: '#F4A261', headerBackground: '#1D3557', headerText: '#FFFFFF' },
  typography: { fontFamily: 'Inter', headingFont: 'Playfair Display', baseFontSize: '16px', headingWeight: '700' },
  categories: { layout: 'horizontal-scroll', showImages: true, showCounts: false },
  products: { layout: 'card', showImages: true, showDescription: true, showPrice: true, showBadges: true, imageAspectRatio: '1:1', columns: { mobile: 1, tablet: 2, desktop: 3 } },
  footer: { showSocialLinks: true, showOperatingHours: true, showAddress: true, poweredByVisible: true },
  animations: { enabled: true, type: 'fade-up' },
};

export function TemplateRenderer({ categories, info, config, tableNumber, onAddToCart, isOrderingEnabled }: TemplateRendererProps) {
  const resolvedConfig = config || DEFAULT_CONFIG;
  const Template = TEMPLATE_MAP[resolvedConfig.layout] || ClassicTemplate;

  return (
    <Template
      categories={categories}
      info={info}
      config={resolvedConfig}
      tableNumber={tableNumber}
      onAddToCart={onAddToCart}
      isOrderingEnabled={isOrderingEnabled}
    />
  );
}
