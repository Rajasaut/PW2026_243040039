import { daftarUkm } from "@/data/ukm";
import FilterUkm from "@/components/FilterUkm";

export default function DaftarUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Daftar UKM</h1>
      <p className="mt-1 text-sm text-slate-600">
        Cari atau filter UKM sesuai minatmu, lalu buka detailnya.
      </p>

      <FilterUkm daftar={daftarUkm} />
    </div>
  );
}
