'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Badge, Spinner, useToast } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface TemplateConfig {
  layout: string;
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
  [key: string]: unknown;
}

interface Template {
  id: string;
  name: string;
  slug: string;
  isSystem: boolean;
  isActive: boolean;
  thumbnailUrl: string | null;
  config: TemplateConfig;
}

const LAYOUT_LABELS: Record<string, string> = {
  classic: 'Klasik',
  modern: 'Modern',
  minimal: 'Minimal',
};

const LAYOUT_DESCRIPTIONS: Record<string, string> = {
  classic: 'Sicak, zarif restoran stili',
  modern: 'Bold, renkli kafe stili',
  minimal: 'Temiz, tipografi odakli',
};

export default function TemplatesPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [templates, setTemplates] = useState<{
    tenantTemplates: Template[];
    systemTemplates: Template[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [activating, setActivating] = useState<string | null>(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  async function loadTemplates() {
    try {
      const data = await apiClient.get<{
        tenantTemplates: Template[];
        systemTemplates: Template[];
      }>('/templates');
      setTemplates(data);
    } catch {
      addToast({ type: 'error', title: 'Sablonlar yuklenemedi' });
    } finally {
      setLoading(false);
    }
  }

  async function handleActivate(id: string) {
    setActivating(id);
    try {
      await apiClient.post(`/templates/${id}/activate`, {});
      await loadTemplates();
      addToast({ type: 'success', title: 'Sablon aktif edildi' });
    } catch {
      addToast({ type: 'error', title: 'Sablon aktif edilemedi' });
    } finally {
      setActivating(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const allTemplates = [
    ...(templates?.systemTemplates || []),
    ...(templates?.tenantTemplates || []),
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Sablonlar</h1>
        <p className="mt-1 text-sm text-gray-500">
          Menunuzun gorunumunu secin ve ozellestirin
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allTemplates.map((t) => (
          <TemplateCard
            key={t.id}
            template={t}
            activating={activating === t.id}
            onActivate={() => handleActivate(t.id)}
            onCustomize={() => router.push(`/templates/${t.id}/customize`)}
          />
        ))}
      </div>
    </div>
  );
}

function TemplateCard({
  template: t,
  activating,
  onActivate,
  onCustomize,
}: {
  template: Template;
  activating: boolean;
  onActivate: () => void;
  onCustomize: () => void;
}) {
  const colors = t.config?.colors;
  const layout = t.config?.layout || 'classic';

  return (
    <Card padding="none" className="overflow-hidden">
      {/* Colored Preview */}
      <div
        className="relative h-44 p-4"
        style={{
          background: colors
            ? `linear-gradient(135deg, ${colors.headerBackground}, ${colors.primary})`
            : '#f3f4f6',
        }}
      >
        {/* Mini phone mockup */}
        <div className="absolute inset-x-4 bottom-4 top-4 mx-auto max-w-[140px] overflow-hidden rounded-xl bg-white shadow-lg">
          {/* Mini header */}
          <div
            className="px-3 py-2"
            style={{ backgroundColor: colors?.headerBackground || '#1D3557' }}
          >
            <div
              className="h-2 w-12 rounded-full"
              style={{ backgroundColor: (colors?.headerText || '#fff') + '80' }}
            />
            <div
              className="mt-1 h-1.5 w-8 rounded-full"
              style={{ backgroundColor: (colors?.headerText || '#fff') + '40' }}
            />
          </div>
          {/* Mini content */}
          <div className="space-y-1.5 px-3 py-2" style={{ backgroundColor: colors?.background || '#fff' }}>
            {/* Category pills */}
            <div className="flex gap-1">
              <div
                className="h-2 w-8 rounded-full"
                style={{ backgroundColor: colors?.primary || '#E63946' }}
              />
              <div
                className="h-2 w-6 rounded-full"
                style={{ backgroundColor: (colors?.textSecondary || '#6C757D') + '30' }}
              />
              <div
                className="h-2 w-7 rounded-full"
                style={{ backgroundColor: (colors?.textSecondary || '#6C757D') + '30' }}
              />
            </div>
            {/* Product rows */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div
                  className="h-5 w-5 shrink-0 rounded"
                  style={{ backgroundColor: colors?.surface || '#F8F9FA' }}
                />
                <div className="flex-1">
                  <div
                    className="h-1.5 w-full rounded-full"
                    style={{ backgroundColor: (colors?.text || '#1D3557') + '25' }}
                  />
                  <div
                    className="mt-0.5 h-1 w-3/5 rounded-full"
                    style={{ backgroundColor: (colors?.textSecondary || '#6C757D') + '20' }}
                  />
                </div>
                <div
                  className="h-2 w-4 rounded-full"
                  style={{ backgroundColor: (colors?.primary || '#E63946') + '30' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="absolute right-3 top-3 flex gap-1.5">
          {t.isActive && (
            <span className="rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
              Aktif
            </span>
          )}
          {t.isSystem && (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
              Sistem
            </span>
          )}
        </div>
      </div>

      {/* Info + Actions */}
      <div className="p-4">
        <div className="mb-1 flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">{t.name}</h3>
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-500">
            {LAYOUT_LABELS[layout] || layout}
          </span>
        </div>
        <p className="mb-3 text-xs text-gray-500">
          {LAYOUT_DESCRIPTIONS[layout] || ''}
        </p>

        {/* Color dots preview */}
        {colors && (
          <div className="mb-3 flex gap-1.5">
            {[colors.primary, colors.secondary, colors.headerBackground, colors.accent, colors.background].map(
              (c, i) => (
                <div
                  key={i}
                  className="h-4 w-4 rounded-full border border-gray-200"
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ),
            )}
          </div>
        )}

        <div className="flex gap-2">
          {t.isActive ? (
            <Button size="sm" variant="outline" fullWidth onClick={onCustomize}>
              Ozellestir
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                variant="primary"
                fullWidth
                loading={activating}
                onClick={onActivate}
              >
                Kullan
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
