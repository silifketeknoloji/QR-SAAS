'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { useToast } from '@qrmenu/ui';

const steps = [
  { id: 1, title: 'Isletme Bilgileri', description: 'Isletmenizi tanitin' },
  { id: 2, title: 'Ilk Kategori', description: 'Menu kategorisi olusturun' },
  { id: 3, title: 'Ilk Urun', description: 'Bir urun ekleyin' },
  { id: 4, title: 'QR Kod', description: 'QR kodunuzu olusturun' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);

  // Step 1: Business info
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // Step 2: Category
  const [categoryName, setCategoryName] = useState('');
  const [createdCategoryId, setCreatedCategoryId] = useState('');

  // Step 3: Product
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');

  // Step 4: QR
  const [qrLabel, setQrLabel] = useState('');
  const [qrCreated, setQrCreated] = useState(false);

  const handleStep1 = async () => {
    setSaving(true);
    try {
      await apiClient.put('/profile', {
        businessName,
        phone: phone || undefined,
        address: address ? { street: address } : undefined,
      });
      addToast({ type: 'success', title: 'Isletme bilgileri kaydedildi' });
      setCurrentStep(2);
    } catch (err: any) {
      addToast({ type: 'error', title: 'Hata', description: err.message || 'Isletme bilgileri kaydedilemedi' });
    } finally {
      setSaving(false);
    }
  };

  const handleStep2 = async () => {
    setSaving(true);
    try {
      const cat = await apiClient.post<{ id: string }>('/categories', {
        name: { tr: categoryName },
        isVisible: true,
      });
      setCreatedCategoryId(cat.id);
      addToast({ type: 'success', title: 'Kategori olusturuldu' });
      setCurrentStep(3);
    } catch (err: any) {
      addToast({ type: 'error', title: 'Hata', description: err.message || 'Kategori olusturulamadi' });
    } finally {
      setSaving(false);
    }
  };

  const handleStep3 = async () => {
    setSaving(true);
    try {
      await apiClient.post('/products', {
        categoryId: createdCategoryId,
        name: { tr: productName },
        price: parseFloat(productPrice),
        isAvailable: true,
      });
      addToast({ type: 'success', title: 'Urun eklendi' });
      setCurrentStep(4);
    } catch (err: any) {
      addToast({ type: 'error', title: 'Hata', description: err.message || 'Urun eklenemedi' });
    } finally {
      setSaving(false);
    }
  };

  const handleStep4 = async () => {
    setSaving(true);
    try {
      await apiClient.post('/qr-codes', {
        label: qrLabel || 'Ana QR Kod',
      });
      addToast({ type: 'success', title: 'QR kod olusturuldu!' });
      setQrCreated(true);
    } catch (err: any) {
      addToast({ type: 'error', title: 'Hata', description: err.message || 'QR kod olusturulamadi' });
    } finally {
      setSaving(false);
    }
  };

  const handleFinish = () => {
    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Hosgeldiniz!</h1>
        <p className="text-gray-500 mt-2">Menuyu hizlica kurmaniz icin size yardimci olalim.</p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep > step.id
                    ? 'bg-green-500 text-white'
                    : currentStep === step.id
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {currentStep > step.id ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              <span className="text-xs text-gray-500 mt-1 hidden sm:block">{step.title}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`h-0.5 w-12 sm:w-20 mx-2 ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="bg-white rounded-xl p-8 shadow-sm border">
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Isletme Bilgileri</h2>
            <p className="text-sm text-gray-500">Musterilerinize gosterilecek temel bilgileri girin.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Isletme Adi *</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Ornek: Cafe Latte"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="0532 123 45 67"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adres</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Istanbul, Kadikoy"
              />
            </div>
            <button
              onClick={handleStep1}
              disabled={saving || !businessName}
              className="w-full py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 font-medium"
            >
              {saving ? 'Kaydediliyor...' : 'Devam Et'}
            </button>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Ilk Kategorinizi Olusturun</h2>
            <p className="text-sm text-gray-500">Urunlerinizi gruplamak icin bir kategori ekleyin.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Adi *</label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Ornek: Sicak Icecekler"
              />
            </div>
            <button
              onClick={handleStep2}
              disabled={saving || !categoryName}
              className="w-full py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 font-medium"
            >
              {saving ? 'Kaydediliyor...' : 'Devam Et'}
            </button>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Ilk Urun Ekleyin</h2>
            <p className="text-sm text-gray-500">
              &ldquo;{categoryName}&rdquo; kategorisine bir urun ekleyin.
            </p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Urun Adi *</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Ornek: Turk Kahvesi"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fiyat (TRY) *</label>
              <input
                type="number"
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="45.00"
                step="0.01"
                min="0"
              />
            </div>
            <button
              onClick={handleStep3}
              disabled={saving || !productName || !productPrice}
              className="w-full py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 font-medium"
            >
              {saving ? 'Kaydediliyor...' : 'Devam Et'}
            </button>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">QR Kodunuzu Olusturun</h2>
            <p className="text-sm text-gray-500">Musterilerinizin menuye ulasmasi icin bir QR kod olusturun.</p>
            {!qrCreated ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">QR Kod Etiketi</label>
                  <input
                    type="text"
                    value={qrLabel}
                    onChange={(e) => setQrLabel(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Ornek: Ana Giris, Masa 1"
                  />
                </div>
                <button
                  onClick={handleStep4}
                  disabled={saving}
                  className="w-full py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 font-medium"
                >
                  {saving ? 'Olusturuluyor...' : 'QR Kod Olustur'}
                </button>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Tebrikler!</h3>
                <p className="text-gray-500 mt-1">
                  Menunuz hazir. QR Kodlar sayfasindan kodunuzu indirebilirsiniz.
                </p>
                <button
                  onClick={handleFinish}
                  className="mt-6 px-8 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium"
                >
                  Panele Git
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Skip button */}
      {currentStep < 4 && (
        <div className="text-center mt-4">
          <button
            onClick={handleFinish}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            Simdilik atla, sonra yapacagim
          </button>
        </div>
      )}
    </div>
  );
}
