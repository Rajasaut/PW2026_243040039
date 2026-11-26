export type Ukm = {
  id: string;
  nama: string;
  kategori: string;
  ikon: string;
  ringkasan: string;
  jadwal: string;
  lokasi: string;
  kontak: string;
  anggota: number;
};

export const daftarUkm: Ukm[] = [
  {
    id: "paduan-suara",
    nama: "Paduan Suara Mahasiswa",
    kategori: "Seni",
    ikon: "🎤",
    ringkasan:
      "Wadah mahasiswa yang suka bernyanyi bersama, tampil di wisuda, acara kampus, dan lomba paduan suara antar universitas.",
    jadwal: "Selasa & Kamis, 16.00 - 18.00 WIB",
    lokasi: "Aula Gedung Kemahasiswaan Lt. 2",
    kontak: "@paduansuara.kampus",
    anggota: 45,
  },
  {
    id: "robotika",
    nama: "Klub Robotika",
    kategori: "Teknologi",
    ikon: "🤖",
    ringkasan:
      "Belajar merakit robot, pemrograman mikrokontroler, dan mengikuti kontes robot tingkat nasional.",
    jadwal: "Rabu, 15.00 - 18.00 WIB",
    lokasi: "Laboratorium Elektronika",
    kontak: "@robotika.kampus",
    anggota: 32,
  },
  {
    id: "basket",
    nama: "UKM Basket",
    kategori: "Olahraga",
    ikon: "🏀",
    ringkasan:
      "Latihan rutin dan sparring antar fakultas, terbuka untuk pemula maupun yang sudah berpengalaman.",
    jadwal: "Senin & Jumat, 16.00 - 18.30 WIB",
    lokasi: "Lapangan Basket Kampus",
    kontak: "@basket.kampus",
    anggota: 28,
  },
  {
    id: "fotografi",
    nama: "Komunitas Fotografi",
    kategori: "Seni",
    ikon: "📷",
    ringkasan:
      "Belajar teknik memotret, editing, dan hunting foto bersama, plus pameran karya tiap semester.",
    jadwal: "Sabtu, 08.00 - 12.00 WIB",
    lokasi: "Studio Multimedia Lt. 1",
    kontak: "@fotografi.kampus",
    anggota: 38,
  },
  {
    id: "pecinta-alam",
    nama: "Mapala (Pecinta Alam)",
    kategori: "Olahraga",
    ikon: "⛰️",
    ringkasan:
      "Kegiatan pendakian, panjat tebing, dan konservasi lingkungan, dengan pelatihan dasar keselamatan.",
    jadwal: "Kamis, 16.00 - 18.00 WIB",
    lokasi: "Sekretariat UKM Lt. 1",
    kontak: "@mapala.kampus",
    anggota: 52,
  },
  {
    id: "coding-club",
    nama: "Coding Club",
    kategori: "Teknologi",
    ikon: "💻",
    ringkasan:
      "Belajar web, mobile, dan data bareng, lengkap dengan workshop mingguan dan hackathon internal.",
    jadwal: "Jumat, 14.00 - 16.00 WIB",
    lokasi: "Lab Komputer 2",
    kontak: "@codingclub.kampus",
    anggota: 60,
  },
];
