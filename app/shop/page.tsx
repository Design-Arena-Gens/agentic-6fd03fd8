import { ProductCard } from '@/components/ProductCard';
import { getAllProducts } from '@/lib/products';

export default async function ShopPage() {
  const products = await getAllProducts();
  return (
    <div className="container-narrow py-10">
      <h1 className="text-3xl font-semibold mb-6">Shop Merchandise</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
