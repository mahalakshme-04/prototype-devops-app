import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Artisan Bakery',
  description: 'Fresh bread daily',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="p-6 border-b-2 border-dashed border-stone-300">
          <h1 className="text-3xl font-bold text-center">🥐 Tiny Artisan Bakery</h1>
        </nav>
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}