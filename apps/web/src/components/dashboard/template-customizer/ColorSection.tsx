'use client';

import { PRESET_PALETTES, type ColorPalette } from './PresetPalettes';

interface ColorSectionProps {
  colors: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onApplyPalette: (palette: ColorPalette) => void;
}

const COLOR_LABELS: Record<string, string> = {
  primary: 'Ana Renk',
  secondary: 'Ikincil Renk',
  background: 'Arka Plan',
  surface: 'Yuzey',
  text: 'Yazi',
  textSecondary: 'Ikincil Yazi',
  accent: 'Vurgu',
  headerBackground: 'Baslik Arka Plani',
  headerText: 'Baslik Yazisi',
};

const COLOR_KEYS = [
  'primary',
  'secondary',
  'accent',
  'headerBackground',
  'headerText',
  'background',
  'surface',
  'text',
  'textSecondary',
];

export function ColorSection({ colors, onChange, onApplyPalette }: ColorSectionProps) {
  return (
    <div className="space-y-5">
      {/* Preset Palettes */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Hazir Paletler
        </p>
        <div className="grid grid-cols-5 gap-2">
          {PRESET_PALETTES.map((palette) => (
            <button
              key={palette.name}
              type="button"
              onClick={() => onApplyPalette(palette)}
              className="group flex flex-col items-center gap-1 rounded-lg border border-gray-200 p-2 transition-all hover:border-gray-400 hover:shadow-sm"
              title={palette.description}
            >
              <div className="flex gap-0.5">
                {[palette.colors.primary, palette.colors.headerBackground, palette.colors.accent].map(
                  (c, i) => (
                    <div
                      key={i}
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: c }}
                    />
                  ),
                )}
              </div>
              <span className="text-[10px] font-medium text-gray-600 group-hover:text-gray-900">
                {palette.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Individual Color Pickers */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
          Renkler
        </p>
        <div className="grid grid-cols-3 gap-2">
          {COLOR_KEYS.map((key) => (
            <label
              key={key}
              className="flex items-center gap-2 rounded-lg border border-gray-100 px-2 py-1.5 transition-colors hover:border-gray-300"
            >
              <input
                type="color"
                value={colors[key] || '#000000'}
                onChange={(e) => onChange(key, e.target.value)}
                className="h-6 w-6 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
              />
              <span className="truncate text-[11px] text-gray-600">
                {COLOR_LABELS[key] || key}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
