"use client";

import { useState } from "react";

export default function TombolFavorit({ namaUkm }: { namaUkm: string }) {
  const [favorit, setFavorit] = useState(false);
  const [jumlah, setJumlah] = useState(12);

  function handleKlik() {
    if (favorit) {
      setFavorit(false);
      setJumlah((prev) => prev - 1);
    } else {
      setFavorit(true);
      setJumlah((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          favorit
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white"
        }`}
      >
        {favorit ? "✓ Masuk Daftar Favorit" : "+ Tambah ke Favorit"}
      </button>
      <span className="text-sm text-slate-600">
        {jumlah} mahasiswa tertarik dengan <strong>{namaUkm}</strong>
      </span>
    </div>
  );
}
