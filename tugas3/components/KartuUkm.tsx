import Link from "next/link";
import type { Ukm } from "@/data/ukm";
import { getGaya } from "@/data/kategori";

export default function KartuUkm({ ukm }: { ukm: Ukm }) {
  const gaya = getGaya(ukm.kategori);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`h-1.5 bg-gradient-to-r ${gaya.garis}`} />
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition group-hover:scale-110 ${gaya.ikon}`}
            >
              {ukm.ikon}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${gaya.badge}`}
            >
              {ukm.kategori}
            </span>
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">{ukm.nama}</h2>
          <p className="mt-0.5 text-xs text-slate-500">{ukm.anggota} anggota</p>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600">
            {ukm.ringkasan}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <Link
            href={`/ukm/${ukm.id}`}
            className={`block rounded-lg px-3 py-2 text-center text-sm font-semibold text-white transition ${gaya.tombol}`}
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
