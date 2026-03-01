'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!token) {
    return (
      <div className="rounded-xl bg-white p-8 shadow-lg text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <h1 className="mb-2 text-xl font-bold text-gray-900">Gecersiz Link</h1>
        <p className="mb-6 text-sm text-gray-500">
          Sifre sifirlama linki gecersiz veya eksik.
        </p>
        <Link href="/forgot-password" className="text-sm font-medium text-red-500 hover:text-red-600">
          Yeni link iste
        </Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="rounded-xl bg-white p-8 shadow-lg text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mb-2 text-xl font-bold text-gray-900">Sifre Degistirildi</h1>
        <p className="mb-6 text-sm text-gray-500">
          Sifreniz basariyla degistirildi. Yeni sifrenizle giris yapabilirsiniz.
        </p>
        <Link
          href="/login"
          className="inline-block rounded-lg bg-red-500 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-red-600"
        >
          Giris Yap
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Sifre en az 6 karakter olmali');
      return;
    }

    if (password !== confirmPassword) {
      setError('Sifreler eslesmiyor');
      return;
    }

    setLoading(true);

    try {
      await apiClient.post('/auth/reset-password', { token, password });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata olustu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-center text-2xl font-bold">Yeni Sifre Belirle</h1>
      <p className="mb-6 text-center text-sm text-gray-500">
        Hesabiniz icin yeni bir sifre belirleyin.
      </p>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Yeni Sifre</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-transparent focus:ring-2 focus:ring-red-500"
            placeholder="En az 6 karakter"
            required
            minLength={6}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Sifre Tekrar</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-lg border px-4 py-2 outline-none focus:border-transparent focus:ring-2 focus:ring-red-500"
            placeholder="Sifrenizi tekrar girin"
            required
            minLength={6}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-red-500 py-3 font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-50"
        >
          {loading ? 'Kaydediliyor...' : 'Sifreyi Degistir'}
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="rounded-xl bg-white p-8 shadow-lg text-center"><p>Yukleniyor...</p></div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
