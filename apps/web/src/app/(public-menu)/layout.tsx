import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu',
};

export default function PublicMenuLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-white">{children}</div>;
}
