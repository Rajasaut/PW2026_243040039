'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const MENU = [
  { href: '/', label: 'Inventaris' },
  { href: '/referensi', label: 'Referensi (API Publik)' },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 text-sm font-semibold">
      {MENU.map((m) => {
        const aktif = m.href === '/' ? pathname === '/' : pathname.startsWith(m.href);
        return (
          <Link
            key={m.href}
            href={m.href}
            className={`rounded-full px-4 py-2 transition ${
              aktif
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {m.label}
          </Link>
        );
      })}
      <a
        href="/api/inventaris"
        target="_blank"
        rel="noreferrer"
        className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100"
      >
        JSON API ↗
      </a>
    </div>
  );
}