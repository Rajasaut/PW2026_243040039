export default function LoadingReferensi() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-stone-700 animate-pulse">
        Sedang mengambil data dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 rounded-xl bg-stone-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}