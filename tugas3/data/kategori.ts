export type GayaKategori = {
  badge: string;
  ikon: string;
  garis: string;
  tombol: string;
};

const gaya: Record<string, GayaKategori> = {
  Seni: {
    badge: "bg-pink-100 text-pink-700",
    ikon: "bg-pink-50",
    garis: "from-pink-500 to-rose-400",
    tombol: "bg-pink-600 hover:bg-pink-700",
  },
  Teknologi: {
    badge: "bg-sky-100 text-sky-700",
    ikon: "bg-sky-50",
    garis: "from-sky-500 to-indigo-500",
    tombol: "bg-sky-600 hover:bg-sky-700",
  },
  Olahraga: {
    badge: "bg-emerald-100 text-emerald-700",
    ikon: "bg-emerald-50",
    garis: "from-emerald-500 to-lime-400",
    tombol: "bg-emerald-600 hover:bg-emerald-700",
  },
};

const bawaan: GayaKategori = {
  badge: "bg-slate-100 text-slate-700",
  ikon: "bg-slate-50",
  garis: "from-slate-500 to-slate-400",
  tombol: "bg-slate-700 hover:bg-slate-800",
};

export function getGaya(kategori: string): GayaKategori {
  return gaya[kategori] ?? bawaan;
}
