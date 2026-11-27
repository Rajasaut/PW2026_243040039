import Link from "next/link";
import { daftarKegiatan } from "@/data/kegiatan";

export default function KegiatanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kegiatan Mendatang
        </h1>
        <p className="mt-2 text-slate-600">
          Jadwal acara dan kegiatan UKM yang bisa kamu ikuti semester ini.
        </p>
      </div>

      <div className="space-y-4">
        {daftarKegiatan.map((k) => (
          <div
            key={k.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                📅 {k.tanggal}
              </span>
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                {k.nama}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{k.deskripsi}</p>
              <p className="mt-2 text-xs text-slate-500">
                📍 {k.tempat} · oleh {k.ukmNama}
              </p>
            </div>
            <Link
              href={`/ukm/${k.ukmId}`}
              className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Lihat UKM
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
