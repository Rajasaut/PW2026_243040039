import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarUkm } from "@/data/ukm";
import { getGaya } from "@/data/kategori";
import TombolFavorit from "@/components/TombolFavorit";

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  const gaya = getGaya(ukm.kategori);

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        &larr; Kembali ke Daftar UKM
      </Link>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          className={`bg-gradient-to-r ${gaya.garis} px-6 py-8 text-white sm:px-8`}
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 text-4xl">
              {ukm.ikon}
            </div>
            <div>
              <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-semibold">
                {ukm.kategori}
              </span>
              <h1 className="mt-2 text-2xl font-bold">{ukm.nama}</h1>
              <p className="mt-1 text-sm text-white/90">
                {ukm.anggota} anggota aktif
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="leading-relaxed text-slate-700">{ukm.ringkasan}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <p className="text-xs font-semibold text-slate-500">🕒 Jadwal</p>
              <p className="mt-1 text-slate-800">{ukm.jadwal}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <p className="text-xs font-semibold text-slate-500">📍 Lokasi</p>
              <p className="mt-1 text-slate-800">{ukm.lokasi}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <p className="text-xs font-semibold text-slate-500">📱 Kontak</p>
              <p className="mt-1 text-slate-800">{ukm.kontak}</p>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <TombolFavorit namaUkm={ukm.nama} />
          </div>
        </div>
      </article>
    </div>
  );
}
