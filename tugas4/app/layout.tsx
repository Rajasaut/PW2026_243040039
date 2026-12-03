import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Inventaris UKM, Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-[#FAF8F5] text-stone-900 min-h-screen">
        <nav className="border-b border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
            <span className="font-bold text-stone-900">Inventaris UKM</span>
            <div className="flex gap-6 text-sm font-semibold text-stone-700">
              <Link href="/" className="hover:text-stone-950">Inventaris</Link>
              <Link href="/referensi" className="hover:text-stone-950">Referensi (API Publik)</Link>
              <Link href="/api/inventaris" target="_blank" className="hover:text-stone-950">JSON API</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}