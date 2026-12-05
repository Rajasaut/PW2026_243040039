import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ambilDetailProduk } from '@/lib/referensi';

export default async function DetailReferensi({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // wajib await di Next.js 16

  const idProduk = Number(id);
  if (!Number.isInteger(idProduk) || idProduk < 1) notFound();

  const { product: produk, menggunakanContoh } = await ambilDetailProduk(idProduk);
  if (!produk) notFound();

  return (
    <section className="space-y-4">
      <Link href="/referensi" className="text-sm font-semibold underline text-stone-800">
        Kembali ke Referensi
      </Link>
      {menggunakanContoh && (
        <p
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800"
        >
          API DummyJSON tidak dapat dihubungi. Data contoh lokal ditampilkan sementara.
        </p>
      )}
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