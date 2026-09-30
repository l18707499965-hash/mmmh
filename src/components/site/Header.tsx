'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BRAND, NAV_ITEMS } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border-[3px] border-ink bg-paper px-3 py-2.5 transition-shadow duration-200 sm:px-5 ${
          scrolled ? 'comic-shadow' : 'shadow-[3px_3px_0_#1f1a17]'
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${BRAND} 官网首页`}
        >
          <Image
            src="/logo.svg"
            alt={`${BRAND} logo`}
            width={40}
            height={40}
            className="h-10 w-10 rounded-xl border-2 border-ink"
            priority
          />
          <span className="font-display text-2xl leading-none text-ink">
            {BRAND}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="主导航"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 font-display text-lg transition-colors ${
                  active
                    ? 'bg-brand text-ink'
                    : 'text-ink hover:bg-paper-deep'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border-[3px] border-ink bg-brand md:hidden"
          aria-label={open ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="#1f1a17"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="#1f1a17"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border-[3px] border-ink bg-paper p-2 comic-shadow md:hidden"
          aria-label="移动端导航"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg ${
                  active ? 'bg-brand text-ink' : 'text-ink hover:bg-paper-deep'
                }`}
              >
                {item.label}
                <span className="text-xs text-ink-soft">{item.en}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
