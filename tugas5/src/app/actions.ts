"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ: Mengambil daftar kopi, bisa dicari dan difilter favorit
export async function getCoffees(keyword: string = "", onlyFavorite: boolean = false) {
  return await prisma.coffee.findMany({
    where: {
      name: { contains: keyword, mode: "insensitive" },
      ...(onlyFavorite && { favorite: true }),
    },
    orderBy: { createdAt: "desc" },
  });
}

// 1b. READ: Menghitung ringkasan data (total, favorit, rata-rata rating)
export async function getSummary() {
  const total = await prisma.coffee.count();
  const favorit = await prisma.coffee.count({ where: { favorite: true } });
  const rata = await prisma.coffee.aggregate({ _avg: { rating: true } });

  return {
    total,
    favorit,
    rataRating: rata._avg.rating ?? 0,
  };
}

// 2. CREATE: Menyimpan kopi baru ke tabel Coffee
export async function createCoffee(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const shop = String(formData.get("shop") || "").trim();
  const rating = Number(formData.get("rating"));
  const favorite = formData.get("favorite") === "on";

  if (!name || !shop) return;

  await prisma.coffee.create({
    data: { name, shop, rating, favorite },
  });

  revalidatePath("/");
}

// 3. UPDATE: Memperbarui data kopi berdasarkan ID
export async function updateCoffee(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") || "").trim();
  const shop = String(formData.get("shop") || "").trim();
  const rating = Number(formData.get("rating"));
  const favorite = formData.get("favorite") === "on";

  if (!id || !name || !shop) return;

  await prisma.coffee.update({
    where: { id },
    data: { name, shop, rating, favorite },
  });

  revalidatePath("/");
}

// 4. DELETE: Menghapus kopi berdasarkan ID
export async function deleteCoffee(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.coffee.delete({
    where: { id },
  });

  revalidatePath("/");
}