import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { CartProvider } from '@/lib/cart-context';

export const metadata: Metadata = {
  title: 'The Met (Clone) Museum & Shop',
  description: 'Explore art and shop exclusive merchandise',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <CartProvider>
          <header className="border-b">
            <div className="container-narrow flex items-center justify-between h-16">
              <Link href="/" className="text-xl font-bold text-brand">The Met Clone</Link>
              <nav className="flex gap-6">
                <Link href="/explore" className="hover:text-brand">Explore</Link>
                <Link href="/shop" className="hover:text-brand">Shop</Link>
                <Link href="/checkout" className="hover:text-brand">Cart</Link>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t mt-16">
            <div className="container-narrow py-8 text-sm text-gray-600">
              © {new Date().getFullYear()} The Met Clone. Educational demo.
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
