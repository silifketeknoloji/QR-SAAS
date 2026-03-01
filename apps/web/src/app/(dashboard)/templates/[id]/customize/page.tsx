'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Spinner, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';
import { ColorSection, ToggleSection, PhonePreview } from '@/components/dashboard/template-customizer';
import type { ColorPalette } from '@/components/dashboard/template-customizer';
import type { TemplateConfig, CategoryData, BusinessInfo } from '@/components/public/templates';

interface Template {
  id: string;
  name: string;
  slug: string;
  isSystem: boolean;
  isActive: boolean;
  config: TemplateConfig;
}

export default function TemplateCustomizePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToast } = useToast();

  const [template, setTemplate] = useState<Template | null>(null);
  const [config, setConfig] = useState<TemplateConfig | null>(null);
  const [originalConfig, setOriginalConfig] = useState<string>('');
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [info, setInfo] = useState<BusinessInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'colors' | 'display'>('colors');

  const hasChanges = config && JSON.stringify(config) !== originalConfig;

  useEffect(() => {
    loadData();
  }, [params.id]);

  async function loadData() {
    try {
      const [tmpl, profile] = await Promise.all([
        apiClient.get<Template>(`/templates/${params.id}`),
        apiClient.get<any>('/profile'),
      ]);

      setTemplate(tmpl);
      setConfig(tmpl.config);
      setOriginalConfig(JSON.stringify(tmpl.config));

      // Build BusinessInfo from profile
      setInfo({
        businessName: profile.businessName,
        description: profile.description,
        logoUrl: profile.logoUrl,
        coverImageUrl: profile.coverImageUrl,
        phone: profile.phone,
        email: profile.email,
        website: profile.website,
        operatingHours: profile.operatingHours,
        socialLinks: profile.socialLinks,
      });

      // Load menu data for preview
      const slug = profile.slug || profile.tenantSlug;
      if (slug) {
        try {
          const menuRes = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/public/${slug}/menu`,
          );
          if (menuRes.ok) {
            const menuData = await menuRes.json();
            setCategories(menuData.categories || []);
          }
        } catch {
          // Use demo data if public menu fails
        }
      }

      // If no categories loaded, create demo preview data
      if (categories.length === 0) {
        setCategories(DEMO_CATEGORIES);
      }
    } catch {
      addToast({ type: 'error', title: 'Sablon yuklenemedi' });
      router.push('/templates');
    } finally {
      setLoading(false);
    }
  }

  // After loadData, if categories is still empty set demo
  useEffect(() => {
    if (!loading && categories.length === 0) {
      setCategories(DEMO_CATEGORIES);
    }
  }, [loading]);

  function updateColor(key: string, value: string) {
    if (!config) return;
    setConfig({
      ...config,
      colors: { ...config.colors, [key]: value },
    });
  }

  function applyPalette(palette: ColorPalette) {
    if (!config) return;
    setConfig({
      ...config,
      colors: { ...palette.colors },
    });
  }

  function updateToggle(section: string, key: string, value: boolean) {
    if (!config) return;
    const parts = section.split('.');
    const newConfig = { ...config };

    if (parts.length === 1) {
      const p0 = parts[0]!;
      (newConfig as any)[p0] = {
        ...(newConfig as any)[p0],
        [key]: value,
      };
    } else if (parts.length === 2) {
      const p0 = parts[0]!;
      const p1 = parts[1]!;
      (newConfig as any)[p0] = {
        ...(newConfig as any)[p0],
        [p1]: {
          ...((newConfig as any)[p0]?.[p1] || {}),
          [key]: value,
        },
      };
    }

    setConfig(newConfig);
  }

  async function handleSave() {
    if (!config || !template) return;
    setSaving(true);
    try {
      await apiClient.patch(`/templates/${template.id}`, { config });
      setOriginalConfig(JSON.stringify(config));
      addToast({ type: 'success', title: 'Sablon kaydedildi' });
    } catch {
      addToast({ type: 'error', title: 'Sablon kaydedilemedi' });
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    if (originalConfig) {
      setConfig(JSON.parse(originalConfig));
      addToast({ type: 'info', title: 'Degisiklikler geri alindi' });
    }
  }

  if (loading || !config || !info) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-5rem)] flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/templates')}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">{template?.name}</h1>
            <p className="text-xs text-gray-500">Sablon Ozellestirme</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasChanges && (
            <span className="mr-2 text-xs text-amber-600">Kaydedilmemis degisiklikler</span>
          )}
          <Button size="sm" variant="outline" onClick={handleReset} disabled={!hasChanges}>
            Sifirla
          </Button>
          <Button size="sm" onClick={handleSave} loading={saving} disabled={!hasChanges}>
            Kaydet
          </Button>
        </div>
      </div>

      {/* Main content: settings left, preview right */}
      <div className="flex flex-1 gap-6 overflow-hidden pt-4">
        {/* Left: Settings Panel */}
        <div className="w-[380px] shrink-0 overflow-y-auto">
          {/* Tabs */}
          <div className="mb-4 flex rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setActiveTab('colors')}
              className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                activeTab === 'colors'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Renkler
            </button>
            <button
              onClick={() => setActiveTab('display')}
              className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                activeTab === 'display'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Goruntuleme
            </button>
          </div>

          {activeTab === 'colors' ? (
            <ColorSection
              colors={config.colors}
              onChange={updateColor}
              onApplyPalette={applyPalette}
            />
          ) : (
            <ToggleSection config={config} onToggle={updateToggle} />
          )}
        </div>

        {/* Right: Phone Preview */}
        <div className="flex-1 overflow-y-auto rounded-xl bg-gray-50 p-6">
          <PhonePreview
            config={config}
            categories={categories}
            info={info}
          />
        </div>
      </div>
    </div>
  );
}

// Demo data for preview when real menu is unavailable
const DEMO_CATEGORIES: CategoryData[] = [
  {
    id: 'demo-1',
    name: { tr: 'Sicak Icecekler', en: 'Hot Drinks' },
    products: [
      {
        id: 'demo-p1',
        name: { tr: 'Espresso', en: 'Espresso' },
        description: { tr: 'Yogun ve aromatik', en: 'Rich and aromatic' },
        price: 60,
        isAvailable: true,
        isFeatured: true,
      },
      {
        id: 'demo-p2',
        name: { tr: 'Cappuccino', en: 'Cappuccino' },
        description: { tr: 'Sutlu kopuklu kahve', en: 'Frothy milk coffee' },
        price: 80,
        isAvailable: true,
        isFeatured: false,
      },
      {
        id: 'demo-p3',
        name: { tr: 'Turk Cayi', en: 'Turkish Tea' },
        price: 25,
        isAvailable: true,
        isFeatured: false,
      },
    ],
  },
  {
    id: 'demo-2',
    name: { tr: 'Tatlilar', en: 'Desserts' },
    products: [
      {
        id: 'demo-p4',
        name: { tr: 'Cheesecake', en: 'Cheesecake' },
        description: { tr: 'Klasik New York stili', en: 'Classic New York style' },
        price: 120,
        isAvailable: true,
        isFeatured: true,
      },
      {
        id: 'demo-p5',
        name: { tr: 'Tiramisu', en: 'Tiramisu' },
        price: 110,
        isAvailable: true,
        isFeatured: false,
      },
    ],
  },
];
