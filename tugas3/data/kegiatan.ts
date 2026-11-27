export type Kegiatan = {
  id: number;
  nama: string;
  tanggal: string;
  tempat: string;
  ukmId: string;
  ukmNama: string;
  deskripsi: string;
};

export const daftarKegiatan: Kegiatan[] = [
  {
    id: 1,
    nama: "Open Recruitment Semester Genap",
    tanggal: "5 Februari 2027",
    tempat: "Lapangan Utama Kampus",
    ukmId: "coding-club",
    ukmNama: "Coding Club",
    deskripsi: "Pengenalan seluruh UKM dan pendaftaran anggota baru.",
  },
  {
    id: 2,
    nama: "Workshop Dasar Fotografi",
    tanggal: "12 Februari 2027",
    tempat: "Studio Multimedia Lt. 1",
    ukmId: "fotografi",
    ukmNama: "Komunitas Fotografi",
    deskripsi: "Belajar komposisi, pencahayaan, dan editing foto dasar.",
  },
  {
    id: 3,
    nama: "Turnamen Basket Antar Fakultas",
    tanggal: "20 Februari 2027",
    tempat: "Lapangan Basket Kampus",
    ukmId: "basket",
    ukmNama: "UKM Basket",
    deskripsi: "Pertandingan persahabatan antar fakultas, terbuka untuk umum.",
  },
  {
    id: 4,
    nama: "Konser Paduan Suara Akhir Tahun",
    tanggal: "27 Februari 2027",
    tempat: "Aula Gedung Kemahasiswaan",
    ukmId: "paduan-suara",
    ukmNama: "Paduan Suara Mahasiswa",
    deskripsi:
      "Penampilan perdana lagu-lagu baru dari anggota angkatan terbaru.",
  },
];
