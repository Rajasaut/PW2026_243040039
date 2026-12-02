import Link from "next/link";

interface Recipe {
    id: number;
    name: string;
    cuisine: string;
    prepTime: number;
    difficulty: string;
    rating: number;
}

interface RecipeResponse {
    recipes: Recipe[];
}

export default async function HalamanInspirasi() {
    const res = await fetch("https://dummyjson.com/recipes?limit=10", { cache: "no-store" });

    if (!res.ok) {
        throw new Error("Gagal mengambil data resep");
    }

    const hasil: RecipeResponse = await res.json();
    const resep = hasil.recipes;

    return (
        <section className="space-y-6">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-stone-900">
                        Inspirasi Resep Kafe (API Publik Gratis)
                    </h1>
                    <p className="text-sm text-stone-600">
                        Data diambil langsung di Server Component dari dummyjson.com/
                        recipes.
                    </p>
                </div>
                <Link href="/" className="text-sm font-semibold underline text-stone-800">
                    Kembali ke Katalog Menu
                </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                {resep.map((resep) => (
                    <article key={resep.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                        <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                            <span>{resep.cuisine}</span>
                            <span>Rating: {resep.rating}</span>
                        </div>
                        <h2 className="mt-1 text-base font-bold text-stone-900">{resep.name}</h2>
                        <p className="mt-2 text-xs text-stone-600">
                            Persiapan: {resep.prepTime} menit | Level: {resep.difficulty}
                        </p>
                    </article>
                ))}
            </div>
        </section>

    );
}