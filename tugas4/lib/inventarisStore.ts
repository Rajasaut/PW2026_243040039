export type Barang = {
  id: number;
  nama: string;
  kategori: string;
  jumlah: number;
  kondisi: 'Baik' | 'Rusak';
};

const dataAwal: Barang[] = [
  { id: 1, nama: 'Proyektor Epson', kategori: 'Elektronik', jumlah: 2, kondisi: 'Baik' },
  { id: 2, nama: 'Kabel HDMI 10 Meter', kategori: 'Elektronik', jumlah: 5, kondisi: 'Baik' },
  { id: 3, nama: 'Banner Open Recruitment', kategori: 'Perlengkapan', jumlah: 1, kondisi: 'Rusak' },
];

// globalThis supaya data tidak ter-reset saat Hot Reload
const globalStore = globalThis as unknown as {
  daftarInventarisStore?: Barang[];
};

if (!globalStore.daftarInventarisStore) {
  globalStore.daftarInventarisStore = [...dataAwal];
}

export function getSemuaInventaris(): Barang[] {
  return globalStore.daftarInventarisStore ?? [];
}

export function setSemuaInventaris(daftarBaru: Barang[]): void {
  globalStore.daftarInventarisStore = daftarBaru;
}