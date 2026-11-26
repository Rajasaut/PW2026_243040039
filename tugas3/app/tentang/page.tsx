import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Tentang Direktori UKM
        </h1>
        <p className="mt-2 text-slate-600">
          Direktori ini membantu mahasiswa baru maupun lama menemukan Unit
          Kegiatan Mahasiswa sesuai minat, mulai dari seni, olahraga, hingga
          teknologi.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Apa itu UKM?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Unit Kegiatan Mahasiswa adalah organisasi di kampus untuk
            mengembangkan minat, bakat, dan kemampuan di luar perkuliahan.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Cara Bergabung</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>1. Pilih UKM di halaman Daftar UKM</li>
            <li>2. Datang ke jadwal kegiatan</li>
            <li>3. Hubungi kontak yang tersedia</li>
          </ul>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Jelajahi Daftar UKM
      </Link>
    </div>
  );
}
