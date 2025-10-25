"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <div className="border rounded overflow-hidden flex flex-col">
      <Link href={`/shop/${product.slug}`} className="relative h-56">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <Link href={`/shop/${product.slug}`} className="font-medium hover:underline">{product.name}</Link>
        <div className="text-sm text-gray-600 mb-3">${(product.priceCents / 100).toFixed(2)}</div>
        <button onClick={() => addItem(product, 1)} className="mt-auto bg-brand text-white py-2 rounded hover:bg-brand-dark">Add to cart</button>
      </div>
    </div>
  );
}
