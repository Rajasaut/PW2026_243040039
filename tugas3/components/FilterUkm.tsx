"use client";

import { useState } from "react";
import type { Ukm } from "@/data/ukm";
import KartuUkm from "@/components/KartuUkm";

export default function FilterUkm({ daftar }: { daftar: Ukm[] }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");

  const daftarKategori = [
    "Semua",
    ...Array.from(new Set(daftar.map((u) => u.kategori))),
  ];

  const hasil = daftar.filter((u) => {
    const cocokKategori =
      kategoriAktif === "Semua" || u.kategori === kategoriAktif;
    const cocokNama = u.nama.toLowerCase().includes(kataKunci.toLowerCase());
    return cocokKategori && cocokNama;
  });

  return (
    <div>
      <input
        type="text"
        value={kataKunci}
        onChange={(e) => setKataKunci(e.target.value)}
        placeholder="🔍 Cari nama UKM..."
        className="mt-6 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
              kategoriAktif === kategori
                ? "bg-indigo-600 text-white shadow-sm"
                : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Menampilkan {hasil.length} dari {daftar.length} UKM
      </p>

      {hasil.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Tidak ada UKM yang cocok dengan pencarianmu.
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((ukm) => (
            <KartuUkm key={ukm.id} ukm={ukm} />
          ))}
        </div>
      )}
    </div>
  );
}
