import Link from 'next/link';

type Produk = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
};

export default async function HalamanReferensi() {
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON.');
  }

  const hasil: { products: Produk[] } = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">
          Referensi Perlengkapan (API Publik Gratis)
        </h1>
        <p className="text-sm text-stone-600">
          Data diambil di Server Component dari dummyjson.com/products.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((produk) => (
          <Link
            key={produk.id}
            href={`/referensi/${produk.id}`}
            className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm hover:bg-stone-50"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span>{produk.category}</span>
              <span>Rating: {produk.rating}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-stone-900">{produk.title}</h2>
            <p className="mt-2 text-xs text-stone-600">
              Harga referensi: ${produk.price} | Stok: {produk.stock}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}