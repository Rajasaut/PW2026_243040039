import { NextResponse } from 'next/server';
import { getSemuaInventaris, type Barang } from '@/lib/inventarisStore';

// GET /api/inventaris, ?cari=proyektor, ?kategori=Elektronik
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaInventaris();

  if (kataKunci) {
    hasil = hasil.filter((b) => b.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter((b) => b.kategori.toLowerCase() === kategori.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/inventaris
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nama = String(body.nama || '').trim();
    const kategori = String(body.kategori || 'Elektronik').trim();
    const jumlah = Number(body.jumlah);

    if (!nama || !Number.isInteger(jumlah) || jumlah <= 0) {
      return NextResponse.json(
        { pesan: 'Nama barang wajib diisi dan jumlah harus bilangan bulat lebih dari 0.' },
        { status: 400 }
      );
    }

    const daftar = getSemuaInventaris();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((b) => b.id)) + 1 : 1;
    const barangBaru: Barang = { id: idBaru, nama, kategori, jumlah, kondisi: 'Baik' };
    daftar.push(barangBaru);

    return NextResponse.json(
      { pesan: 'Barang berhasil ditambahkan.', data: barangBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}