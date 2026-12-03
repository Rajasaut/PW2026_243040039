import { NextResponse } from 'next/server';
import { getSemuaInventaris, setSemuaInventaris } from '@/lib/inventarisStore';

type Konteks = { params: Promise<{ id: string }> };

function tidakDitemukan(id: string) {
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

// GET /api/inventaris/:id
export async function GET(_request: Request, { params }: Konteks) {
  const { id } = await params;
  const barang = getSemuaInventaris().find((b) => b.id === Number(id));
  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/inventaris/:id
export async function PATCH(request: Request, { params }: Konteks) {
  const { id } = await params;
  const barang = getSemuaInventaris().find((b) => b.id === Number(id));
  if (!barang) return tidakDitemukan(id);

  try {
    const body = await request.json();
    let adaPerubahan = false;

    if (body.kondisi === 'Baik' || body.kondisi === 'Rusak') {
      barang.kondisi = body.kondisi;
      adaPerubahan = true;
    }
    if (Number.isInteger(body.jumlah) && body.jumlah >= 0) {
      barang.jumlah = body.jumlah;
      adaPerubahan = true;
    }

    if (!adaPerubahan) {
      return NextResponse.json(
        { pesan: 'Kirim kondisi ("Baik"/"Rusak") atau jumlah (bilangan bulat >= 0).' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { pesan: 'Data barang berhasil diperbarui.', data: barang },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/inventaris/:id
export async function DELETE(_request: Request, { params }: Konteks) {
  const { id } = await params;
  const daftar = getSemuaInventaris();
  if (!daftar.some((b) => b.id === Number(id))) return tidakDitemukan(id);

  setSemuaInventaris(daftar.filter((b) => b.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}