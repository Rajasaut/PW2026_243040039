import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <p className="text-5xl font-bold text-indigo-600">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">
        Halaman atau UKM Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Maaf, alamat yang kamu buka tidak tersedia atau UKM yang dicari tidak
        ada di direktori.
      </p>
      <Link
        href="/ukm"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Kembali ke Daftar UKM
      </Link>
    </div>
  );
}
