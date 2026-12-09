"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getNotes() {
  return await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function createNote(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "Umum").trim();
  if (!title || !content) return;

  await prisma.note.create({
    data: { title, content, category },
  });
  revalidatePath("/");
}

export async function updateNote(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: { title, content },
  });
  revalidatePath("/");
}

export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.note.delete({
    where: { id },
  });
  revalidatePath("/");
}