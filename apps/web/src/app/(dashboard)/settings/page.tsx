'use client';

import { useState, useEffect } from 'react';
import { Button, Input, Textarea, Select, Card, CardTitle, Spinner } from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Profile {
  businessName: string;
  description: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  currency: string;
  defaultLocale: string;
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiClient
      .get<Profile>('/api/v1/profile')
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      await apiClient.put('/api/v1/profile', profile);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Isletme Ayarlari</h1>
      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Isletme Adi"
            value={profile.businessName}
            onChange={(e) => setProfile({ ...profile, businessName: e.target.value })}
            required
          />
          <Textarea
            label="Aciklama"
            value={profile.description || ''}
            onChange={(e) => setProfile({ ...profile, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Telefon"
              value={profile.phone || ''}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={profile.email || ''}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
          </div>
          <Input
            label="Web Sitesi"
            value={profile.website || ''}
            onChange={(e) => setProfile({ ...profile, website: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Para Birimi"
              value={profile.currency}
              onChange={(e) => setProfile({ ...profile, currency: e.target.value })}
              options={[
                { value: 'TRY', label: 'Turk Lirasi (TRY)' },
                { value: 'USD', label: 'ABD Dolari (USD)' },
                { value: 'EUR', label: 'Euro (EUR)' },
              ]}
            />
            <Select
              label="Varsayilan Dil"
              value={profile.defaultLocale}
              onChange={(e) => setProfile({ ...profile, defaultLocale: e.target.value })}
              options={[
                { value: 'tr', label: 'Turkce' },
                { value: 'en', label: 'English' },
              ]}
            />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="submit" loading={saving}>
              Kaydet
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
