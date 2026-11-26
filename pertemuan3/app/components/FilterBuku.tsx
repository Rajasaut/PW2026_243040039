"use client";

import { useState } from "react";
import Link from "next/link";
import { daftarBuku } from "../data/Buku";

type Buku = (typeof daftarBuku)[number];

export default function FilterBuku({ buku }: { buku: Buku[] }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  // Kategori diambil otomatis dari data, jadi pasti cocok
  const daftarKategori = [
    "Semua",
    ...Array.from(new Set(buku.map((item) => item.kategori))),
  ];

  const bukuTampil =
    kategoriAktif === "Semua"
      ? buku
      : buku.filter((item) => item.kategori === kategoriAktif);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
              kategoriAktif === kategori
                ? "bg-indigo-600 text-white"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Menampilkan {bukuTampil.length} buku
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bukuTampil.map((item) => (
          <div
            key={String(item.id)}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-2xl">
                  {item.ikon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    item.status === "Tersedia"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {item.judul}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">{item.penulis}</p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {item.ringkasan}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-sky-700">
                {item.kategori}
              </span>
              <Link
                href={`/buku/${item.id}`}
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
