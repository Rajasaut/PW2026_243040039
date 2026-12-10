import {
  createCoffee,
  deleteCoffee,
  getCoffees,
  getSummary,
  updateCoffee,
} from "./actions";

export const instant = false;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; fav?: string }>;
}) {
  const { q = "", fav } = await searchParams;
  const onlyFavorite = fav === "1";

  const coffees = await getCoffees(q, onlyFavorite);
  const summary = await getSummary();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6 bg-amber-50 min-h-screen">
      <h1 className="text-xl font-bold text-amber-900">
        ☕ Jurnal Kopi (Next.js + Prisma + Supabase)
      </h1>

      {/* RINGKASAN DATA */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-white border border-amber-200 rounded p-3">
          <p className="text-lg font-bold text-amber-800">{summary.total}</p>
          <p className="text-xs text-gray-500">Total Kopi</p>
        </div>
        <div className="bg-white border border-amber-200 rounded p-3">
          <p className="text-lg font-bold text-red-500">{summary.favorit}</p>
          <p className="text-xs text-gray-500">Favorit</p>
        </div>
        <div className="bg-white border border-amber-200 rounded p-3">
          <p className="text-lg font-bold text-yellow-600">
            {summary.rataRating.toFixed(1)}
          </p>
          <p className="text-xs text-gray-500">Rata-rata Rating</p>
        </div>
      </div>

      {/* FORMULIR CREATE (TAMBAH KOPI BARU) */}
      <form
        action={createCoffee}
        className="space-y-3 border border-amber-200 bg-white p-4 rounded"
      >
        <h2 className="font-semibold text-sm text-amber-900">
          Tambah Kopi Baru
        </h2>
        <input
          name="name"
          placeholder="Nama kopi..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <input
          name="shop"
          placeholder="Nama kedai..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <select
          name="rating"
          defaultValue="3"
          className="w-full border p-2 rounded text-sm"
        >
          <option value="1">Rating 1</option>
          <option value="2">Rating 2</option>
          <option value="3">Rating 3</option>
          <option value="4">Rating 4</option>
          <option value="5">Rating 5</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="favorite" />
          Tandai sebagai favorit
        </label>
        <button
          type="submit"
          className="bg-amber-800 text-white px-4 py-2 rounded text-sm"
        >
          Simpan Kopi
        </button>
      </form>

      {/* FORMULIR PENCARIAN & FILTER FAVORIT */}
      <form method="GET" className="flex gap-2 items-center">
        <input
          name="q"
          defaultValue={q}
          placeholder="Cari nama kopi..."
          className="flex-1 border p-2 rounded text-sm bg-white"
        />
        <label className="flex items-center gap-1 text-sm">
          <input
            type="checkbox"
            name="fav"
            value="1"
            defaultChecked={onlyFavorite}
          />
          Favorit
        </label>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
        >
          Cari
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm text-amber-900">
          Daftar Kopi Tersimpan ({coffees.length})
        </h2>

        {coffees.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada data kopi.</p>
        ) : (
          coffees.map((coffee) => (
            <div
              key={coffee.id}
              className="border border-amber-200 bg-white p-4 rounded space-y-2"
            >
              {/* INFORMASI SINGKAT */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-yellow-600">
                  {"★".repeat(coffee.rating)}
                  {"☆".repeat(5 - coffee.rating)}
                </span>
                {coffee.favorite && (
                  <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded">
                    ♥ Favorit
                  </span>
                )}
              </div>

              {/* FORMULIR UPDATE (UBAH KOPI) */}
              <form action={updateCoffee} className="space-y-2">
                <input type="hidden" name="id" value={coffee.id} />
                <input
                  name="name"
                  defaultValue={coffee.name}
                  className="w-full font-semibold border-b pb-1 text-sm"
                />
                <input
                  name="shop"
                  defaultValue={coffee.shop}
                  className="w-full text-sm border p-2 rounded"
                />
                <select
                  name="rating"
                  defaultValue={coffee.rating}
                  className="w-full text-sm border p-2 rounded"
                >
                  <option value="1">Rating 1</option>
                  <option value="2">Rating 2</option>
                  <option value="3">Rating 3</option>
                  <option value="4">Rating 4</option>
                  <option value="5">Rating 5</option>
                </select>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="favorite"
                    defaultChecked={coffee.favorite}
                  />
                  Favorit
                </label>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              {/* FORMULIR DELETE (HAPUS KOPI) */}
              <form action={deleteCoffee}>
                <input type="hidden" name="id" value={coffee.id} />
                <button
                  type="submit"
                  className="text-red-600 text-xs underline"
                >
                  Hapus Kopi
                </button>
              </form>
            </div>
          ))
        )}
      </section>
    </main>
  );
}