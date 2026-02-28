import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-2xl mx-auto text-center px-4">
        <h1 className="text-5xl font-bold mb-6">
          QR Menu
        </h1>
        <p className="text-xl text-slate-300 mb-8">
          Isletmeniz icin modern dijital menu cozumu.
          QR kod ile musterilerinize aninda menu ulastirin.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-3 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition-colors"
          >
            Ucretsiz Baslat
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 border border-white/30 hover:bg-white/10 rounded-lg font-semibold transition-colors"
          >
            Giris Yap
          </Link>
        </div>
      </div>
    </main>
  );
}
