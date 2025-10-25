import { NextResponse } from 'next/server';
import { getProductById } from '@/lib/products';
import type { OrderInput, Order } from '@/lib/types';
import crypto from 'node:crypto';

export async function POST(request: Request) {
  const body = (await request.json()) as OrderInput;
  if (!body.email || !body.name || !Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ error: 'Invalid order' }, { status: 400 });
  }

  // Simulate payment processing latency
  await new Promise((r) => setTimeout(r, 800));

  let totalCents = 0;
  const orderItems: Order['items'] = [];
  for (const item of body.items) {
    const product = await getProductById(item.productId);
    if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 400 });
    const quantity = Math.max(1, Math.min(10, item.quantity || 1));
    orderItems.push({ productId: product.id, quantity, priceCents: product.priceCents });
    totalCents += product.priceCents * quantity;
  }

  const order: Order = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    totalCents,
    items: orderItems,
    name: body.name,
    email: body.email,
  };

  // In a real app, save order to DB and send email
  return NextResponse.json({ order });
}
