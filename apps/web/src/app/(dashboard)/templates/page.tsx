'use client';

import { useState, useEffect } from 'react';
import { Button, Card, Badge, Spinner, EmptyState } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Template {
  id: string;
  name: string;
  slug: string;
  isSystem: boolean;
  isActive: boolean;
  thumbnailUrl: string | null;
  config: any;
}

export default function TemplatesPage() {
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
      }>('/api/v1/templates');
      setTemplates(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleActivate(id: string) {
    setActivating(id);
    try {
      await apiClient.post(`/api/v1/templates/${id}/activate`, {});
      await loadTemplates();
    } catch (err) {
      console.error(err);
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
        <p className="mt-1 text-sm text-gray-500">Menunuzun gorunumunu ozellestirin</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {allTemplates.map((t) => (
          <Card key={t.id} padding="md">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{t.name}</h3>
              <div className="flex gap-2">
                {t.isSystem && <Badge variant="secondary">Sistem</Badge>}
                {t.isActive && <Badge variant="success">Aktif</Badge>}
              </div>
            </div>
            <div className="mb-4 h-32 rounded-lg bg-gray-100" />
            {!t.isActive && (
              <Button
                size="sm"
                variant="outline"
                fullWidth
                loading={activating === t.id}
                onClick={() => handleActivate(t.id)}
              >
                Bu Sablonu Kullan
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
