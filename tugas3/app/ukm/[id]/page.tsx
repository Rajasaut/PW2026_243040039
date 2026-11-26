import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarUkm } from "@/data/ukm";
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

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        &larr; Kembali ke Daftar UKM
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-sky-50 text-4xl">
            {ukm.ikon}
          </div>
          <div>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              {ukm.kategori}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {ukm.nama}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {ukm.anggota} anggota aktif
            </p>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-slate-700">{ukm.ringkasan}</p>

        <div className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          <p>
            <strong className="text-slate-800">Jadwal:</strong> {ukm.jadwal}
          </p>
          <p>
            <strong className="text-slate-800">Lokasi:</strong> {ukm.lokasi}
          </p>
          <p>
            <strong className="text-slate-800">Kontak:</strong> {ukm.kontak}
          </p>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolFavorit namaUkm={ukm.nama} />
        </div>
      </article>
    </div>
  );
}
