import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Direktori UKM Kampus",
  description:
    "Direktori Unit Kegiatan Mahasiswa menggunakan Next.js dan App Router.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          Direktori UKM Kampus &copy; 2026 - Tugas Modul 3 Praktikum Web ,Raja
          Saut Sihaloho NPM : 243040039
        </footer>
      </body>
    </html>
  );
}
