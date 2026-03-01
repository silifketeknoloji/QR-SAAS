'use client';

import { TemplateRenderer } from '@/components/public/templates';
import type { TemplateConfig, CategoryData, BusinessInfo } from '@/components/public/templates';

interface PhonePreviewProps {
  config: TemplateConfig;
  categories: CategoryData[];
  info: BusinessInfo;
}

export function PhonePreview({ config, categories, info }: PhonePreviewProps) {
  return (
    <div className="flex justify-center">
      {/* Phone frame */}
      <div className="relative w-[360px] overflow-hidden rounded-[2.5rem] border-[8px] border-gray-800 bg-gray-800 shadow-2xl">
        {/* Notch */}
        <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-gray-800" />

        {/* Screen */}
        <div className="h-[680px] overflow-y-auto rounded-[2rem] bg-white">
          <div style={{ paddingTop: '24px' }}>
            <TemplateRenderer
              categories={categories}
              info={info}
              config={config}
            />
          </div>
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-1 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-gray-600" />
      </div>
    </div>
  );
}
