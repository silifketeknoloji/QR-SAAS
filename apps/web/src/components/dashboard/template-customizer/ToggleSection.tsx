'use client';

import { Switch } from '@qrmenu/ui';

interface ToggleSectionProps {
  config: Record<string, any>;
  onToggle: (section: string, key: string, value: boolean) => void;
}

interface ToggleGroup {
  title: string;
  section: string;
  items: Array<{ key: string; label: string; description?: string }>;
}

const TOGGLE_GROUPS: ToggleGroup[] = [
  {
    title: 'Baslik',
    section: 'header',
    items: [
      { key: 'showLogo', label: 'Logo Goster' },
      { key: 'showBusinessName', label: 'Isletme Adi Goster' },
      { key: 'showDescription', label: 'Aciklama Goster' },
    ],
  },
  {
    title: 'Kapak Gorseli',
    section: 'header.coverImage',
    items: [
      { key: 'enabled', label: 'Kapak Gorseli Aktif' },
    ],
  },
  {
    title: 'Kategoriler',
    section: 'categories',
    items: [
      { key: 'showImages', label: 'Gorsel Goster' },
      { key: 'showCounts', label: 'Urun Sayisi Goster' },
    ],
  },
  {
    title: 'Urunler',
    section: 'products',
    items: [
      { key: 'showImages', label: 'Gorsel Goster' },
      { key: 'showDescription', label: 'Aciklama Goster' },
      { key: 'showPrice', label: 'Fiyat Goster' },
      { key: 'showBadges', label: 'Ozel Badge Goster' },
    ],
  },
  {
    title: 'Alt Bilgi',
    section: 'footer',
    items: [
      { key: 'showSocialLinks', label: 'Sosyal Medya Goster' },
      { key: 'showOperatingHours', label: 'Calisma Saatleri Goster' },
      { key: 'showAddress', label: 'Adres Goster' },
      { key: 'poweredByVisible', label: '"Powered by" Goster' },
    ],
  },
  {
    title: 'Animasyonlar',
    section: 'animations',
    items: [
      { key: 'enabled', label: 'Animasyon Aktif' },
    ],
  },
];

function getNestedValue(obj: Record<string, any>, path: string, key: string): boolean {
  const parts = path.split('.');
  let current: any = obj;
  for (const part of parts) {
    if (current && typeof current === 'object') {
      current = current[part];
    } else {
      return false;
    }
  }
  return current?.[key] ?? false;
}

export function ToggleSection({ config, onToggle }: ToggleSectionProps) {
  return (
    <div className="space-y-4">
      {TOGGLE_GROUPS.map((group) => (
        <div key={group.section}>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
            {group.title}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => (
              <div
                key={item.key}
                className="rounded-lg border border-gray-100 px-3 py-2"
              >
                <Switch
                  size="sm"
                  checked={getNestedValue(config, group.section, item.key)}
                  onChange={(val) => onToggle(group.section, item.key, val)}
                  label={item.label}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
