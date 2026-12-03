import Link from 'next/link';
import { notFound } from 'next/navigation';

type DetailProduk = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
};

export default async function DetailReferensi({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // wajib await di Next.js 16

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Gagal mengambil detail produk.');

  const produk: DetailProduk = await res.json();

  return (
    <section className="space-y-4">
      <Link href="/referensi" className="text-sm font-semibold underline text-stone-800">
        Kembali ke Referensi
      </Link>
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase text-stone-500">{produk.category}</p>
        <h1 className="mt-1 text-2xl font-bold text-stone-900">{produk.title}</h1>
        <p className="mt-3 text-sm text-stone-700">{produk.description}</p>
        <p className="mt-3 text-sm font-semibold text-stone-800">
          Harga: ${produk.price} | Rating: {produk.rating} | Stok: {produk.stock}
        </p>
      </div>
    </section>
  );
}