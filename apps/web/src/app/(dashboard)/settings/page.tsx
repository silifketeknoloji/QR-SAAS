'use client';

import { useState, useEffect } from 'react';
import {
  Button,
  Input,
  Textarea,
  Select,
  Card,
  CardContent,
  FileUpload,
  Switch,
  Spinner,
  useToast,
} from '@qrmenu/ui';
import { apiClient } from '@/lib/api-client';

interface Address {
  street?: string;
  district?: string;
  city?: string;
  zip?: string;
}

interface OperatingHour {
  day: number;
  open: string;
  close: string;
  isClosed: boolean;
}

interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
}

interface Profile {
  businessName: string;
  description: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  currency: string;
  defaultLocale: string;
  logoUrl: string | null;
  coverImageUrl: string | null;
  address: Address | null;
  operatingHours: OperatingHour[] | null;
  socialLinks: SocialLinks | null;
}

const DAY_NAMES = ['Pazartesi', 'Sali', 'Carsamba', 'Persembe', 'Cuma', 'Cumartesi', 'Pazar'];

const DEFAULT_HOURS: OperatingHour[] = Array.from({ length: 7 }, (_, i) => ({
  day: i,
  open: '09:00',
  close: '22:00',
  isClosed: i === 6,
}));

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingHours, setSavingHours] = useState(false);
  const [savingSocial, setSavingSocial] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const { addToast } = useToast();

  useEffect(() => {
    apiClient
      .get<Profile>('/profile')
      .then(setProfile)
      .catch(() => addToast({ type: 'error', title: 'Profil yuklenemedi' }))
      .finally(() => setLoading(false));
  }, []);

  async function handleUploadLogo(file: File) {
    setUploadingLogo(true);
    try {
      const res = await apiClient.uploadFile<{ url: string }>('/uploads/image', file);
      const updated = { ...profile!, logoUrl: res.url };
      await apiClient.put('/profile', { logoUrl: res.url });
      setProfile(updated);
      addToast({ type: 'success', title: 'Logo guncellendi' });
    } catch {
      addToast({ type: 'error', title: 'Logo yuklenemedi' });
    } finally {
      setUploadingLogo(false);
    }
  }

  async function handleUploadCover(file: File) {
    setUploadingCover(true);
    try {
      const res = await apiClient.uploadFile<{ url: string }>('/uploads/image', file);
      const updated = { ...profile!, coverImageUrl: res.url };
      await apiClient.put('/profile', { coverImageUrl: res.url });
      setProfile(updated);
      addToast({ type: 'success', title: 'Kapak gorseli guncellendi' });
    } catch {
      addToast({ type: 'error', title: 'Kapak gorseli yuklenemedi' });
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSavingProfile(true);
    try {
      await apiClient.put('/profile', {
        businessName: profile.businessName,
        description: profile.description,
        phone: profile.phone,
        email: profile.email,
        website: profile.website,
        currency: profile.currency,
        defaultLocale: profile.defaultLocale,
        address: profile.address,
      });
      addToast({ type: 'success', title: 'Profil kaydedildi' });
    } catch {
      addToast({ type: 'error', title: 'Profil kaydedilemedi' });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleSaveHours() {
    if (!profile) return;
    setSavingHours(true);
    try {
      await apiClient.patch('/profile/operating-hours', {
        hours: profile.operatingHours || DEFAULT_HOURS,
      });
      addToast({ type: 'success', title: 'Calisma saatleri kaydedildi' });
    } catch {
      addToast({ type: 'error', title: 'Calisma saatleri kaydedilemedi' });
    } finally {
      setSavingHours(false);
    }
  }

  async function handleSaveSocial() {
    if (!profile) return;
    setSavingSocial(true);
    try {
      await apiClient.patch('/profile/social-links', {
        links: profile.socialLinks || {},
      });
      addToast({ type: 'success', title: 'Sosyal medya linkleri kaydedildi' });
    } catch {
      addToast({ type: 'error', title: 'Sosyal medya linkleri kaydedilemedi' });
    } finally {
      setSavingSocial(false);
    }
  }

  function updateHour(day: number, field: keyof OperatingHour, value: string | boolean) {
    const hours = [...(profile?.operatingHours || DEFAULT_HOURS)];
    const idx = hours.findIndex((h) => h.day === day);
    if (idx >= 0) {
      hours[idx] = { ...hours[idx], [field]: value } as OperatingHour;
    }
    setProfile({ ...profile!, operatingHours: hours });
  }

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const hours = profile.operatingHours?.length ? profile.operatingHours : DEFAULT_HOURS;
  const social = profile.socialLinks || {};
  const address = profile.address || {};

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Isletme Ayarlari</h1>
        <p className="mt-1 text-sm text-gray-500">
          Isletmenizin profil bilgilerini ve gorunumunu yonetin
        </p>
      </div>

      {/* Logo & Cover */}
      <Card>
        <CardContent>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Gorseller</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700">Logo</p>
              {profile.logoUrl && (
                <div className="mb-3 flex justify-center">
                  <img
                    src={profile.logoUrl}
                    alt="Logo"
                    className="h-20 w-20 rounded-full border-2 border-gray-200 object-cover"
                  />
                </div>
              )}
              <FileUpload
                accept="image/*"
                maxSize={2 * 1024 * 1024}
                onFileSelect={handleUploadLogo}
                onError={(msg) => addToast({ type: 'error', title: msg })}
                hint="PNG, JPG, max 2MB"
                label=""
              />
              {uploadingLogo && (
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                  <Spinner size="sm" /> Yukleniyor...
                </div>
              )}
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-700">Kapak Gorseli</p>
              {profile.coverImageUrl && (
                <div className="mb-3">
                  <img
                    src={profile.coverImageUrl}
                    alt="Cover"
                    className="h-24 w-full rounded-lg border border-gray-200 object-cover"
                  />
                </div>
              )}
              <FileUpload
                accept="image/*"
                maxSize={5 * 1024 * 1024}
                onFileSelect={handleUploadCover}
                onError={(msg) => addToast({ type: 'error', title: msg })}
                hint="PNG, JPG, max 5MB, 1200x400 onerilen"
                label=""
              />
              {uploadingCover && (
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                  <Spinner size="sm" /> Yukleniyor...
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Info + Address */}
      <Card>
        <CardContent>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Isletme Bilgileri</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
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
              hint="Menunuzde ve arama motorlarinda gorunecek kisa aciklama"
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
              hint="https://orneksite.com"
            />

            {/* Address */}
            <div className="border-t border-gray-100 pt-4">
              <p className="mb-3 text-sm font-medium text-gray-700">Adres</p>
              <div className="space-y-3">
                <Input
                  label="Sokak / Cadde"
                  value={address.street || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      address: { ...address, street: e.target.value },
                    })
                  }
                />
                <div className="grid grid-cols-3 gap-3">
                  <Input
                    label="Ilce"
                    value={address.district || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        address: { ...address, district: e.target.value },
                      })
                    }
                  />
                  <Input
                    label="Sehir"
                    value={address.city || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        address: { ...address, city: e.target.value },
                      })
                    }
                  />
                  <Input
                    label="Posta Kodu"
                    value={address.zip || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        address: { ...address, zip: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Regional */}
            <div className="border-t border-gray-100 pt-4">
              <p className="mb-3 text-sm font-medium text-gray-700">Bolgesel Ayarlar</p>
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
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" loading={savingProfile}>
                Profili Kaydet
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Operating Hours */}
      <Card>
        <CardContent>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Calisma Saatleri</h2>
          <div className="space-y-3">
            {hours.map((h) => (
              <div
                key={h.day}
                className="flex items-center gap-3 rounded-lg border border-gray-100 px-4 py-3"
              >
                <span className="w-24 text-sm font-medium text-gray-700">
                  {DAY_NAMES[h.day]}
                </span>
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="time"
                    value={h.open}
                    onChange={(e) => updateHour(h.day, 'open', e.target.value)}
                    disabled={h.isClosed}
                    className="rounded-md border border-gray-300 px-2 py-1.5 text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  />
                  <span className="text-gray-400">&mdash;</span>
                  <input
                    type="time"
                    value={h.close}
                    onChange={(e) => updateHour(h.day, 'close', e.target.value)}
                    disabled={h.isClosed}
                    className="rounded-md border border-gray-300 px-2 py-1.5 text-sm disabled:bg-gray-100 disabled:text-gray-400"
                  />
                </div>
                <Switch
                  size="sm"
                  checked={h.isClosed}
                  onChange={(val) => updateHour(h.day, 'isClosed', val)}
                  label="Kapali"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleSaveHours} loading={savingHours}>
              Saatleri Kaydet
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card>
        <CardContent>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Sosyal Medya</h2>
          <div className="space-y-3">
            <SocialInput
              icon={<InstagramIcon />}
              label="Instagram"
              placeholder="instagram_kullanici_adi"
              value={social.instagram || ''}
              onChange={(val) =>
                setProfile({ ...profile, socialLinks: { ...social, instagram: val } })
              }
            />
            <SocialInput
              icon={<FacebookIcon />}
              label="Facebook"
              placeholder="facebook.com/sayfa"
              value={social.facebook || ''}
              onChange={(val) =>
                setProfile({ ...profile, socialLinks: { ...social, facebook: val } })
              }
            />
            <SocialInput
              icon={<TwitterIcon />}
              label="X (Twitter)"
              placeholder="twitter_kullanici_adi"
              value={social.twitter || ''}
              onChange={(val) =>
                setProfile({ ...profile, socialLinks: { ...social, twitter: val } })
              }
            />
            <SocialInput
              icon={<TikTokIcon />}
              label="TikTok"
              placeholder="tiktok_kullanici_adi"
              value={social.tiktok || ''}
              onChange={(val) =>
                setProfile({ ...profile, socialLinks: { ...social, tiktok: val } })
              }
            />
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleSaveSocial} loading={savingSocial}>
              Sosyal Medyayi Kaydet
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SocialInput({
  icon,
  label,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
        {icon}
      </div>
      <div className="flex-1">
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
          aria-label={label}
        />
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}
