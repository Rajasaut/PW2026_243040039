'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Barang } from '@/lib/inventarisStore';

const KATEGORI_LIST = ['Semua', 'Elektronik', 'Perlengkapan', 'Dokumentasi'];
const IKON: Record<string, string> = {
  Elektronik: '🔌',
  Perlengkapan: '🎒',
  Dokumentasi: '📸',
};

type Toast = { tipe: 'sukses' | 'error'; teks: string };

// Helper kirim request + tangani error jaringan
async function kirim(url: string, init?: RequestInit) {
  try {
    const res = await fetch(url, init);
    const json = await res.json();
    return { ok: res.ok, pesan: (json.pesan as string | undefined) ?? '' };
  } catch {
    return { ok: false, pesan: 'Tidak dapat terhubung ke server.' };
  }
}

export default function InventarisClient() {
  const [daftar, setDaftar] = useState<Barang[]>([]); // hasil setelah cari/filter
  const [semua, setSemua] = useState<Barang[]>([]); // seluruh data (untuk statistik)
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Elektronik');
  const [jumlah, setJumlah] = useState('');
  const [loading, setLoading] = useState(true);
  const [versi, setVersi] = useState(0);
  const [pesanError, setPesanError] = useState('');
  const [toast, setToast] = useState<Toast | null>(null);
  const timerToast = useRef<ReturnType<typeof setTimeout> | null>(null);

  function muatUlang() {
    setVersi((v) => v + 1);
  }

  function tampilToast(tipe: Toast['tipe'], teks: string) {
    if (timerToast.current) clearTimeout(timerToast.current);
    setToast({ tipe, teks });
    timerToast.current = setTimeout(() => setToast(null), 3000);
  }

  // Ambil data: terfilter + semua, dijalankan paralel (Promise.all)
  useEffect(() => {
    let dibatalkan = false;

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams();
        if (cari.trim()) params.set('cari', cari.trim());
        if (filterKategori !== 'Semua') params.set('kategori', filterKategori);

        const [resFilter, resSemua] = await Promise.all([
          fetch(`/api/inventaris?${params.toString()}`),
          fetch('/api/inventaris'),
        ]);
        if (!resFilter.ok || !resSemua.ok) throw new Error('Gagal memuat data inventaris.');

        const jsonFilter: { data: Barang[] } = await resFilter.json();
        const jsonSemua: { data: Barang[] } = await resSemua.json();

        if (!dibatalkan) {
          setDaftar(jsonFilter.data);
          setSemua(jsonSemua.data);
          setPesanError('');
        }
      } catch (err) {
        if (!dibatalkan) {
          setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
        }
      } finally {
        if (!dibatalkan) setLoading(false);
      }
    }, 300);

    return () => {
      dibatalkan = true;
      clearTimeout(timer);
    };
  }, [cari, filterKategori, versi]);

  async function handleTambah(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hasil = await kirim('/api/inventaris', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, jumlah: Number(jumlah) }),
    });

    if (!hasil.ok) {
      tampilToast('error', hasil.pesan || 'Gagal menambahkan barang.');
      return;
    }
    setNama('');
    setJumlah('');
    tampilToast('sukses', hasil.pesan);
    muatUlang();
  }

  async function handleKondisi(barang: Barang) {
    const kondisiBaru = barang.kondisi === 'Baik' ? 'Rusak' : 'Baik';
    const hasil = await kirim(`/api/inventaris/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kondisi: kondisiBaru }),
    });
    tampilToast(
      hasil.ok ? 'sukses' : 'error',
      hasil.ok ? `${barang.nama} ditandai ${kondisiBaru}.` : hasil.pesan
    );
    muatUlang();
  }

  async function handleJumlah(barang: Barang, selisih: number) {
    const jumlahBaru = Math.max(0, barang.jumlah + selisih);
    const hasil = await kirim(`/api/inventaris/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jumlah: jumlahBaru }),
    });
    if (!hasil.ok) tampilToast('error', hasil.pesan);
    muatUlang();
  }

  async function handleHapus(barang: Barang) {
    if (!window.confirm(`Hapus "${barang.nama}" dari inventaris?`)) return;
    const hasil = await kirim(`/api/inventaris/${barang.id}`, { method: 'DELETE' });
    tampilToast(hasil.ok ? 'sukses' : 'error', hasil.pesan);
    muatUlang();
  }

  const totalUnit = semua.reduce((n, b) => n + b.jumlah, 0);
  const totalBaik = semua.filter((b) => b.kondisi === 'Baik').length;
  const totalRusak = semua.length - totalBaik;

  const statistik = [
    { label: 'Jenis Barang', nilai: semua.length, ikon: '📦', warna: 'bg-indigo-50 text-indigo-700' },
    { label: 'Total Unit', nilai: totalUnit, ikon: '🧮', warna: 'bg-sky-50 text-sky-700' },
    { label: 'Kondisi Baik', nilai: totalBaik, ikon: '✅', warna: 'bg-emerald-50 text-emerald-700' },
    { label: 'Rusak', nilai: totalRusak, ikon: '🛠️', warna: 'bg-rose-50 text-rose-700' },
  ];

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200';

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        className="rounded-3xl p-8 text-white shadow-lg"
        style={{ backgroundImage: 'linear-gradient(135deg, #4f46e5, #7c3aed, #c026d3)' }}
      >
        <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          Endpoint: /api/inventaris
        </span>
        <h1 className="mt-3 text-3xl font-extrabold">Inventaris UKM</h1>
        <p className="mt-1 max-w-xl text-sm text-white/80">
          Kelola perlengkapan UKM: tambah barang, atur jumlah, tandai kondisi, dan hapus,
          semuanya lewat Route Handlers buatan sendiri.
        </p>
      </section>

      {/* Statistik */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statistik.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${s.warna}`}>
              {s.ikon}
            </div>
            <div className="mt-3 text-2xl font-extrabold text-slate-900">{s.nilai}</div>
            <div className="text-xs font-semibold text-slate-500">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Form tambah */}
      <form
        onSubmit={handleTambah}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-sm font-bold text-slate-900">
          ➕ Tambah Barang Baru <span className="font-medium text-slate-400">(POST /api/inventaris)</span>
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama barang (mis. Speaker)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className={inputClass}
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className={inputClass}
          >
            <option value="Elektronik">Elektronik</option>
            <option value="Perlengkapan">Perlengkapan</option>
            <option value="Dokumentasi">Dokumentasi</option>
          </select>
          <input
            type="number"
            placeholder="Jumlah"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className={inputClass}
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
          >
            Simpan Barang
          </button>
        </div>
      </form>

      {/* Cari & filter */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          placeholder="🔍 Cari nama barang..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          className={`${inputClass} md:max-w-sm`}
        />
        <div className="flex flex-wrap gap-2">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => setFilterKategori(kat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                filterKategori === kat
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </section>

      {pesanError && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-700">
          {pesanError}
        </p>
      )}

      {/* Daftar barang */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : daftar.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center">
          <div className="text-4xl">📭</div>
          <p className="mt-2 text-sm font-semibold text-slate-600">Tidak ada barang yang cocok.</p>
          <p className="text-xs text-slate-400">Coba ubah kata kunci atau filter kategori.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftar.map((barang) => (
            <article
              key={barang.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                    {IKON[barang.kategori] ?? '📦'}
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                      {barang.kategori}
                    </p>
                    <h3 className="font-bold text-slate-900">{barang.nama}</h3>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    barang.kondisi === 'Baik'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {barang.kondisi}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-xs text-slate-500">Jumlah</p>
                  <p className="text-lg font-extrabold text-slate-900">
                    {barang.jumlah} <span className="text-xs font-medium text-slate-500">unit</span>
                  </p>
                  {barang.jumlah <= 1 && (
                    <p className="text-[11px] font-bold text-amber-600">⚠ Stok menipis</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    aria-label="Kurangi jumlah"
                    onClick={() => handleJumlah(barang, -1)}
                    disabled={barang.jumlah === 0}
                    className="h-9 w-9 rounded-lg border border-slate-200 bg-white text-lg font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    −
                  </button>
                  <button
                    aria-label="Tambah jumlah"
                    onClick={() => handleJumlah(barang, 1)}
                    className="h-9 w-9 rounded-lg border border-slate-200 bg-white text-lg font-bold text-slate-700 transition hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleKondisi(barang)}
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  {barang.kondisi === 'Baik' ? '🛠️ Tandai Rusak' : '✅ Tandai Baik'}
                </button>
                <button
                  onClick={() => handleHapus(barang)}
                  className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                >
                  🗑️ Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xl ${
            toast.tipe === 'sukses' ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          {toast.tipe === 'sukses' ? '✅' : '⚠️'} {toast.teks}
        </div>
      )}
    </div>
  );
}