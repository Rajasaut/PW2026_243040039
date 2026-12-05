import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import './globals.css';
import NavLinks from './components/NavLinks';

export const metadata: Metadata = {
  title: 'Inventaris UKM, Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
            <span className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg">
                📦
              </span>
              Inventaris UKM
            </span>
            <Suspense fallback={<div className="h-9" aria-hidden="true" />}>
              <NavLinks />
            </Suspense>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
        <footer className="pb-8 text-center text-xs text-slate-400">
          Praktikum Web, Modul 4: Data Fetching & Route Handlers (Next.js 16)
        </footer>
      </body>
    </html>
  );
}