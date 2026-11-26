import Link from "next/link";
import { daftarUkm } from "@/data/ukm";

export default function DaftarUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Daftar UKM</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih salah satu UKM untuk melihat jadwal, lokasi, dan kontaknya.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {daftarUkm.map((ukm) => (
          <div
            key={ukm.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-50 text-2xl">
                {ukm.ikon}
              </span>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {ukm.nama}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {ukm.anggota} anggota
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {ukm.ringkasan}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-sky-700">
                {ukm.kategori}
              </span>
              <Link
                href={`/ukm/${ukm.id}`}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
