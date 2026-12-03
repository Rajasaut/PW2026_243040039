'use client';

import { useEffect, useState, type FormEvent } from 'react';
import type { Barang } from '@/lib/inventarisStore';

const KATEGORI_LIST = ['Semua', 'Elektronik', 'Perlengkapan', 'Dokumentasi'];

export default function InventarisClient() {
  const [daftar, setDaftar] = useState<Barang[]>([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Elektronik');
  const [jumlah, setJumlah] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatData(kata: string = cari, kat: string = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);

      const res = await fetch(`/api/inventaris?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat data inventaris.');
      const json: { data: Barang[] } = await res.json();
      setDaftar(json.data);
    } catch (err) {
      setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/inventaris');
        if (!res.ok) throw new Error('Gagal memuat data inventaris.');
        const json: { data: Barang[] } = await res.json();
        setDaftar(json.data);
      } catch (err) {
        setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesanError('');

    const res = await fetch('/api/inventaris', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, jumlah: Number(jumlah) }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan barang.');
      return;
    }

    setNama('');
    setJumlah('');
    muatData(cari, filterKategori);
  }

  async function handleToggleKondisi(barang: Barang) {
    await fetch(`/api/inventaris/${barang.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kondisi: barang.kondisi === 'Baik' ? 'Rusak' : 'Baik' }),
    });
    muatData(cari, filterKategori);
  }

  async function handleHapus(id: number) {
    await fetch(`/api/inventaris/${id}`, { method: 'DELETE' });
    muatData(cari, filterKategori);
  }

  const totalBaik = daftar.filter((b) => b.kondisi === 'Baik').length;

  return (
    <div className="space-y-6">
      {/* Ringkasan */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Inventaris UKM</h1>
          <p className="text-sm text-stone-600">
            Kelola barang UKM melalui Route Handler /api/inventaris.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{daftar.length}</div>
            <div className="text-[11px] font-semibold text-stone-500">TOTAL BARANG</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{totalBaik}</div>
            <div className="text-[11px] font-semibold text-stone-500">KONDISI BAIK</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">{daftar.length - totalBaik}</div>
            <div className="text-[11px] font-semibold text-stone-500">RUSAK</div>
          </div>
        </div>
      </div>

      {/* Form Tambah */}
      <form
        onSubmit={handleTambah}
        className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm space-y-3"
      >
        <h2 className="text-sm font-bold text-stone-900">Tambah Barang Baru (POST /api/inventaris)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama barang (mis. Speaker)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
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
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            + Simpan Barang
          </button>
        </div>
      </form>

      {/* Pencarian & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama barang..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muatData(cari, filterKategori)}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muatData(cari, kat);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${
                filterKategori === kat
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu */}
      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/inventaris...</p>
      ) : daftar.length === 0 ? (
        <p className="text-sm text-stone-500">Tidak ada barang yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftar.map((barang) => (
            <div
              key={barang.id}
              className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {barang.kategori}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      barang.kondisi === 'Baik'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {barang.kondisi}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-bold text-stone-900">{barang.nama}</h3>
                <p className="text-sm font-semibold text-stone-700">Jumlah: {barang.jumlah} unit</p>
              </div>
              <div className="flex gap-2 border-t border-stone-100 pt-3">
                <button
                  onClick={() => handleToggleKondisi(barang)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  {barang.kondisi === 'Baik' ? 'Tandai Rusak (PATCH)' : 'Tandai Baik (PATCH)'}
                </button>
                <button
                  onClick={() => handleHapus(barang.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}