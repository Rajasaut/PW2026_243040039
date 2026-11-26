import { daftarBuku } from "../data/Buku";
import FilterBuku from "../components/FilterBuku";

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih salah satu buku di bawah untuk melihat ringkasan dan lokasi
        raknya.
      </p>

      <FilterBuku buku={daftarBuku} />
    </div>
  );
}
