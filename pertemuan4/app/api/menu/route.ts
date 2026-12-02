import { NextResponse } from "next/server";
import { getSemuaMenu } from "@/app/lib/MenuStore";

// GET /api/menu, /api/menu?cari=latte, atau /api/menu?kategori=Kopi
export async function GET(request: { url: string | URL }) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();

  let hasil = getSemuaMenu() ?? [];

  if (kataKunci) {
    hasil = hasil.filter((m) => m.nama.toLowerCase().includes(kataKunci));
  }

  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter(
      (m) => m.kategori.toLowerCase() === kategori.toLowerCase(),
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 },
  );
}

// POST /api/menu untuk menambah menu baru
export async function POST(request: { json: () => any }) {
  try {
    const body = await request.json();
    const nama = (body.nama || "").trim();
    const kategori = (body.kategori || "Kopi").trim();
    const harga = Number(body.harga);

    if (!nama || !harga || harga <= 0) {
      return NextResponse.json(
        { pesan: "Nama menu dan harga lebih dari 0 wajib diisi." },
        { status: 400 },
      );
    }

    const daftarMenu = getSemuaMenu() ?? [];
    const idBaru =
      daftarMenu.length > 0 ? Math.max(...daftarMenu.map((m) => m.id)) + 1 : 1;

    const menuBaru = {
      id: idBaru,
      nama,
      kategori,
      harga,
      tersedia: true,
    };
    daftarMenu.push(menuBaru);

    return NextResponse.json(
      { pesan: "Menu berhasil ditambahkan.", data: menuBaru },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 },
    );
  }
}
