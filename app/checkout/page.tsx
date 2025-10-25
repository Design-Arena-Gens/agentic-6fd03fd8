"use client";
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';

export default function CheckoutPage() {
  const { items, totalCents, removeItem, updateQuantity, clear } = useCart();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  async function placeOrder() {
    setStatus('processing');
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        name,
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setStatus('success');
      clear();
    } else {
      setStatus(data.error || 'failed');
    }
  }

  return (
    <div className="container-narrow py-10">
      <h1 className="text-3xl font-semibold mb-6">Checkout</h1>
      {items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((i) => (
              <div key={i.product.id} className="flex items-center justify-between border p-3 rounded">
                <div>
                  <div className="font-medium">{i.product.name}</div>
                  <div className="text-sm text-gray-600">${(i.product.priceCents / 100).toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={i.quantity}
                    onChange={(e) => updateQuantity(i.product.id, parseInt(e.target.value) || 1)}
                    className="w-16 border rounded px-2 py-1"
                  />
                  <button className="text-sm text-red-600" onClick={() => removeItem(i.product.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="border rounded p-4 h-fit">
            <div className="font-medium mb-2">Order Summary</div>
            <div className="flex justify-between mb-4">
              <span>Total</span>
              <span>${(totalCents / 100).toFixed(2)}</span>
            </div>
            <div className="space-y-3 mb-4">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full border rounded px-3 py-2" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" />
            </div>
            <button onClick={placeOrder} className="w-full bg-brand text-white py-2 rounded hover:bg-brand-dark" disabled={status==='processing'}>
              {status === 'processing' ? 'Processing…' : 'Place Order'}
            </button>
            {status === 'success' && <div className="text-green-700 text-sm mt-3">Order placed successfully! Check your email.</div>}
            {status && status !== 'success' && status !== 'processing' && <div className="text-red-700 text-sm mt-3">{status}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
