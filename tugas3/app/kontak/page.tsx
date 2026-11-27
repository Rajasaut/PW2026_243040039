export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kontak Kemahasiswaan
        </h1>
        <p className="mt-2 text-slate-600">
          Punya pertanyaan soal pendaftaran atau kegiatan UKM? Hubungi bagian
          kemahasiswaan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 16.00 WIB</li>
            <li>Sabtu: 09.00 - 12.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Hubungi Kami</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Email: kemahasiswaan@kampus.ac.id</li>
            <li>WhatsApp: 0813-9570-5998</li>
            <li>Lokasi: Gedung Kemahasiswaan Lt.4, di Tamansari UNPAS</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
