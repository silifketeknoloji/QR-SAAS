import { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, Poppins, DM_Sans } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Menu',
    template: '%s | QR Menu',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#E63946',
};

export default function PublicMenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`min-h-screen bg-white ${inter.variable} ${playfair.variable} ${poppins.variable} ${dmSans.variable}`}
    >
      {children}
    </div>
  );
}
