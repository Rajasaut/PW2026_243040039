import Link from 'next/link';
import { ambilDaftarProduk } from '@/lib/referensi';

export default async function HalamanReferensi() {
  const { products: daftarProduk, menggunakanContoh } = await ambilDaftarProduk();

  return (
    <section className="space-y-6">
      <div
        className="rounded-3xl p-8 text-white shadow-lg"
        style={{ backgroundImage: 'linear-gradient(135deg, #0ea5e9, #6366f1)' }}
      >
        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          API Publik Gratis: dummyjson.com/products
        </span>
        <h1 className="mt-3 text-3xl font-extrabold">Referensi Perlengkapan</h1>
        <p className="mt-1 text-sm text-white/80">
          Data diambil langsung di Server Component, tanpa useState dan useEffect.
        </p>
      </div>

      {menggunakanContoh && (
        <p
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800"
        >
          API DummyJSON tidak dapat dihubungi. Data contoh lokal ditampilkan sementara.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((produk) => (
          <Link
            key={produk.id}
            href={`/referensi/${produk.id}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold uppercase text-sky-700">
                {produk.category}
              </span>
              <span className="text-xs font-bold text-amber-600">★ {produk.rating}</span>
            </div>
            <h2 className="mt-3 text-base font-bold text-slate-900">{produk.title}</h2>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Harga referensi: ${produk.price}</span>
              <span>Stok: {produk.stock}</span>
            </div>
            <p className="mt-3 text-xs font-bold text-indigo-600">Lihat detail →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}