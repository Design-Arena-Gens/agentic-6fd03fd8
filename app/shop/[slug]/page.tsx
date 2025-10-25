import Image from 'next/image';
import { getAllProducts, getProductBySlug } from '@/lib/products';
import { AddToCartButton } from './parts';

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetail({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return <div className="container-narrow py-10">Product not found</div>;
  return (
    <div className="container-narrow py-10 grid md:grid-cols-2 gap-8">
      <div className="relative h-96">
        <Image src={product.image} alt={product.name} fill className="object-cover rounded" />
      </div>
      <div>
        <h1 className="text-3xl font-semibold mb-2">{product.name}</h1>
        <div className="text-lg text-gray-700 mb-4">${(product.priceCents / 100).toFixed(2)}</div>
        <p className="text-gray-700 mb-6">{product.description}</p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
