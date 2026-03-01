import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QR Menu - Dijital Menu Platformu | Ucretsiz Baslat',
  description:
    'Isletmeniz icin modern, hizli ve olceklenebilir dijital QR menu cozumu. QR menu zorunluluguna hemen uyum saglayin. Ucretsiz plan ile hemen baslayin.',
  openGraph: {
    title: 'QR Menu - Dijital Menu Platformu',
    description: 'Isletmeniz icin modern dijital QR menu cozumu. Ucretsiz plan ile hemen baslayin.',
    type: 'website',
    locale: 'tr_TR',
    siteName: 'QR Menu',
  },
};

const FEATURES = [
  {
    title: 'Aninda QR Menu',
    description: 'Menuyu yukleyin, QR kodu bastirin. Musterileriniz telefonlarindan menuyu goruntulesin.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
      </svg>
    ),
  },
  {
    title: 'Ozellestirilebilir Temalar',
    description: '3 farkli template, 9 renk secenegi. Markaniza uygun dijital menu olusturun.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Detayli Analitik',
    description: 'QR tarama istatistikleri, cihaz dagilimi, gunluk trendler. Isletmenizi veriye dayali yonetin.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: 'Self-Servis Siparis',
    description: 'Musterileriniz QR menuden direkt siparis versin. Gercek zamanli mutfak ekraninda takip edin.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Coklu Dil Destegi',
    description: 'Menu iceriginizi Turkce, Ingilizce ve diger dillerde sunun. Turistlere de hitap edin.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
  },
  {
    title: 'AI ile Menu Tara',
    description: 'Mevcut menunuzun fotografini cekin, yapay zeka ile dijital menuye donustursun.',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
];

const PLANS = [
  {
    name: 'Basic',
    price: 'Ucretsiz',
    period: '',
    description: 'Kucuk isletmeler icin ideal',
    features: ['30 urun', '5 kategori', '3 QR kod', 'Temel analitik', '1 template', 'QR menu zorunluluguna uyum'],
    cta: 'Ucretsiz Basla',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '150',
    period: '/ay',
    description: 'Buyuyen isletmeler icin',
    features: [
      '200 urun',
      '20 kategori',
      '10 QR kod',
      'Detayli analitik',
      '3 template',
      'Self-servis siparis',
      'Oncelikli destek',
    ],
    cta: 'Pro\'ya Yukselt',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '350',
    period: '/ay',
    description: 'Zincirler ve buyuk isletmeler',
    features: [
      '1000 urun',
      'Sinirsiz kategori',
      '50 QR kod',
      'Gelismis analitik + raporlar',
      'Tum template\'ler',
      'Self-servis siparis',
      'Custom domain',
      'API erisimi',
    ],
    cta: 'Premium\'a Yukselt',
    highlighted: false,
  },
];

const FAQ = [
  {
    q: 'QR menu zorunlulugu nedir?',
    a: 'Ticaret Bakanligi\'nin yeni yonetmeligi ile restoran, kafe ve benzeri isletmelerde dijital menu sunmak zorunlu hale gelmistir. Her masada QR kod bulunmali ve fiyatlar dijital ortamda guncel tutulmalidir.',
  },
  {
    q: 'Ucretsiz plan ne kadar surecek?',
    a: 'Basic plan kalici olarak ucretsizdir. 30 urune kadar, 3 QR kod ile isletmenizi yonetebilirsiniz. Buyudukce Pro veya Premium planlara gecebilirsiniz.',
  },
  {
    q: 'Mevcut menumu nasil aktaririm?',
    a: 'Menunuzun fotografini cekip AI ile tara ozelligini kullanabilirsiniz. Yapay zeka menunuzu otomatik olarak dijitale donusturur. Alternatif olarak urunleri tek tek de ekleyebilirsiniz.',
  },
  {
    q: 'Self-servis siparis nasil calisiyor?',
    a: 'Pro ve Premium planlarda musterileriniz QR menuyu tararken sepete urun ekleyip siparis verebilir. Siparisler gercek zamanli olarak mutfak ekraninda gorunur.',
  },
  {
    q: 'Destek nasil alabilirim?',
    a: 'Basic plan icin email destegi, Pro ve Premium planlar icin oncelikli destek sunulmaktadir. Ayrica uygulama ici canli sohbet ile aninda yardim alabilirsiniz.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-gray-900">
            <span className="mr-1.5 inline-block rounded-lg bg-red-500 px-2 py-0.5 text-sm text-white">QR</span>
            Menu
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#ozellikler" className="text-sm text-gray-600 hover:text-gray-900">Ozellikler</a>
            <a href="#fiyatlandirma" className="text-sm text-gray-600 hover:text-gray-900">Fiyatlandirma</a>
            <a href="#sss" className="text-sm text-gray-600 hover:text-gray-900">SSS</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Giris Yap
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              Ucretsiz Basla
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 py-20 text-white sm:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <div className="mb-6 inline-block rounded-full bg-red-500/20 px-4 py-1.5 text-sm font-medium text-red-300">
            QR Menu Zorunlulugu Yururlukte
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Dijital Menunuzu <br />
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Dakikalar Icinde
            </span>{' '}
            Olusturun
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
            QR kod ile musterilerinize modern dijital menu sunun. Ozellestirilebilir temalar,
            detayli istatistikler ve self-servis siparis imkani.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="w-full rounded-xl bg-red-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-red-500/25 transition-all hover:bg-red-600 hover:shadow-xl hover:shadow-red-500/30 sm:w-auto"
            >
              Ucretsiz Hesap Olustur
            </Link>
            <Link
              href="/m/demo-kafe"
              className="w-full rounded-xl border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Demo Menuyu Gor
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-400">Kredi karti gerekmez. Hemen baslayin.</p>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b border-gray-100 bg-gray-50 py-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 px-4 text-center text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
            Yasal zorunluluga uyumlu
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
            5 dakikada kurulum
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
            Ucretsiz baslanabilen plan
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
            Mobil uyumlu
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="ozellikler" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-14 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Isletmeniz Icin Ihtiyaciniz Olan Her Sey
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-500">
              QR menu olusturmaktan istatistik takibine, siparis yonetiminden tema ozellestirmeye kadar.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-100 p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="fiyatlandirma" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-14 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Basit ve Seffaf Fiyatlandirma
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-500">
              Isletmenizin boyutuna gore plan secin. Basic plan ile hemen ucretsiz baslayin.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 ${
                  plan.highlighted
                    ? 'border-2 border-red-500 bg-white shadow-xl'
                    : 'border border-gray-200 bg-white'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-red-500 px-4 py-1 text-xs font-bold text-white">
                    EN POPULER
                  </div>
                )}
                <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
                <div className="mt-6 flex items-baseline">
                  {plan.price === 'Ucretsiz' ? (
                    <span className="text-4xl font-extrabold text-gray-900">Ucretsiz</span>
                  ) : (
                    <>
                      <span className="text-4xl font-extrabold text-gray-900">{plan.price} TL</span>
                      <span className="ml-1 text-gray-500">{plan.period}</span>
                    </>
                  )}
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="sss" className="py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Sikca Sorulan Sorular
          </h2>
          <div className="space-y-6">
            {FAQ.map((item, i) => (
              <details key={i} className="group rounded-xl border border-gray-200 bg-white">
                <summary className="flex cursor-pointer items-center justify-between p-5 text-left font-medium text-gray-900">
                  {item.q}
                  <svg
                    className="ml-4 h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-gray-500">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-red-500 to-red-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Dijital Menunuze Hemen Baslayim
          </h2>
          <p className="mb-8 text-lg text-red-100">
            Ucretsiz hesap olusturun, menuyu yukleyin, QR kodu bastirin. Bu kadar basit.
          </p>
          <Link
            href="/register"
            className="inline-block rounded-xl bg-white px-10 py-4 text-lg font-bold text-red-600 shadow-lg transition-all hover:shadow-xl"
          >
            Ucretsiz Hesap Olustur
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} QR Menu. Tum haklari saklidir.
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900">Gizlilik Politikasi</a>
              <a href="#" className="hover:text-gray-900">Kullanim Sartlari</a>
              <a href="mailto:destek@qrmenu.com" className="hover:text-gray-900">Iletisim</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
