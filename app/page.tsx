import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <section className="bg-gray-50">
        <div className="container-narrow grid md:grid-cols-2 gap-8 py-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">The Met Clone</h1>
            <p className="text-lg text-gray-700 mb-6">Explore masterpieces from around the world and shop curated merchandise inspired by the collection.</p>
            <div className="flex gap-3">
              <Link href="/explore" className="px-5 py-3 bg-gray-900 text-white rounded">Explore Art</Link>
              <Link href="/shop" className="px-5 py-3 bg-brand text-white rounded">Shop Merchandise</Link>
            </div>
          </div>
          <div className="relative h-72 md:h-96">
            <Image src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1200&auto=format&fit=crop" alt="Museum hall" fill className="object-cover rounded" />
          </div>
        </div>
      </section>
    </div>
  );
}
