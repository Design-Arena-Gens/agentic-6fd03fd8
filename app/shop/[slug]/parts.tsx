"use client";
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/lib/types';

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <button onClick={() => addItem(product, 1)} className="bg-brand text-white px-4 py-2 rounded hover:bg-brand-dark">
      Add to cart
    </button>
  );
}
