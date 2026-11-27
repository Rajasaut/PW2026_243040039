import Link from "next/link";
import { daftarUkm } from "@/data/ukm";
import { getGaya } from "@/data/kategori";
import KartuUkm from "@/components/KartuUkm";

export default function HomePage() {
  const ukmPilihan = daftarUkm.slice(0, 3);
  const kategori = Array.from(new Set(daftarUkm.map((u) => u.kategori)));
  const totalAnggota = daftarUkm.reduce((total, u) => total + u.anggota, 0);

  const statistik = [
    { angka: daftarUkm.length, label: "UKM Aktif" },
    { angka: totalAnggota, label: "Total Anggota" },
    { angka: kategori.length, label: "Kategori" },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-500 to-sky-400 p-8 text-white shadow-lg sm:p-12">
        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
          Unit Kegiatan Mahasiswa
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Temukan UKM yang Cocok Untukmu
        </h1>
        <p className="mt-3 max-w-xl text-indigo-50">
          Jelajahi berbagai UKM di kampus, lihat jadwal latihan, lokasi
          sekretariat, dan kontak yang bisa dihubungi sebelum bergabung.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ukm"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Lihat Daftar UKM
          </Link>
          <Link
            href="/kegiatan"
            className="rounded-lg border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Kegiatan Mendatang
          </Link>
        </div>
      </section>

      {/* Statistik */}
      <section className="grid grid-cols-3 gap-4">
        {statistik.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"
          >
            <p className="text-3xl font-bold text-indigo-600">{s.angka}</p>
            <p className="mt-1 text-xs font-medium text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Kategori */}
      <section>
        <h2 className="text-xl font-bold text-slate-900">Jelajahi Kategori</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {kategori.map((k) => (
            <Link
              key={k}
              href="/ukm"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition hover:scale-105 ${getGaya(k).badge}`}
            >
              {k}
            </Link>
          ))}
        </div>
      </section>

      {/* UKM populer */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">UKM Populer</h2>
          <Link
            href="/ukm"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Semua UKM &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {ukmPilihan.map((ukm) => (
            <KartuUkm key={ukm.id} ukm={ukm} />
          ))}
        </div>
      </section>
    </div>
  );
}
