import Image from 'next/image';

async function fetchMetHighlights() {
  // Public data from The Met Collection API (no key required)
  // Simple hardcoded sample of object IDs to avoid rate-limits during demo
  const ids = [436535, 459055, 436121, 437853, 436105];
  const items = await Promise.all(
    ids.map(async (id) => {
      try {
        const res = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`, { next: { revalidate: 60 * 60 } });
        if (!res.ok) return null;
        const data = await res.json();
        return {
          id,
          title: data.title as string,
          artist: data.artistDisplayName as string,
          image: (data.primaryImageSmall || data.primaryImage) as string,
          objectDate: data.objectDate as string,
        };
      } catch {
        return null;
      }
    })
  );
  return items.filter(Boolean) as Array<{ id: number; title: string; artist: string; image: string; objectDate: string }>;
}

export default async function ExplorePage() {
  const highlights = await fetchMetHighlights();
  return (
    <div className="container-narrow py-10">
      <h1 className="text-3xl font-semibold mb-6">Explore Highlights</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {highlights.map((item) => (
          <div key={item.id} className="bg-white border rounded overflow-hidden">
            {item.image ? (
              <div className="relative h-56">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
            ) : (
              <div className="h-56 bg-gray-100" />
            )}
            <div className="p-4">
              <div className="font-medium">{item.title}</div>
              <div className="text-sm text-gray-600">{item.artist || 'Unknown artist'}</div>
              <div className="text-sm text-gray-500">{item.objectDate}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
