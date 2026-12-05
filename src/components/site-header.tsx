"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "ہوم", href: "/" },
  { label: "تاریخ", href: "/?cat=Tareekh" },
  { label: "حقائق", href: "/?cat=Haqaiq" },
  { label: "دنیا", href: "/?cat=Duniya" },
  { label: "پاکستان", href: "/?cat=Pakistan" },
  { label: "ہمارے بارے میں", href: "/about" },
];

const FB = "https://www.facebook.com/Raufkipari";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full">
      <div className="bg-[#B80000] text-white">
        <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="shrink-0">
            <h1 className="font-nastaliq text-2xl leading-tight font-bold tracking-tight text-white uppercase sm:text-3xl">
              RF Factscope
            </h1>
          </Link>
          <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
            <p className="font-naskh truncate text-sm text-white/90">
              تاریخ، حقائق اور دنیا بھر کے واقعات، آسان اردو میں
            </p>
          </div>
          <div className="mr-auto flex items-center gap-2 lg:mr-0">
            <form action="/" className="hidden sm:block" role="search">
              <input
                type="search"
                name="q"
                placeholder="تلاش کریں…"
                aria-label="تلاش"
                className="w-40 rounded-none border border-white/40 bg-white px-3 py-1.5 font-naskh text-sm text-black outline-none placeholder:text-neutral-500 focus:border-white md:w-56"
              />
            </form>
            <a
              href={FB}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-none bg-white px-3 py-2 font-naskh text-sm font-semibold text-[#B80000] transition-colors hover:bg-neutral-100"
            >
              فیس بک پر فالو کریں
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="مینو"
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center border border-white/40 text-white lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 4h16M2 10h16M2 16h16" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <nav className="hidden border-b-4 border-[#B80000] bg-white lg:block">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className={`block border-b-2 py-3 font-naskh text-[15px] font-semibold transition-colors hover:text-[#B80000] ${
                    pathname === item.href ? "border-[#B80000] text-[#B80000]" : "border-transparent text-black"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <form action="/" role="search" className="hidden md:block">
            <input
              type="search"
              name="q"
              placeholder="تلاش کریں…"
              aria-label="تلاش"
              className="w-56 rounded-none border border-neutral-300 px-3 py-1.5 font-naskh text-sm text-black outline-none focus:border-[#B80000]"
            />
          </form>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-b-4 border-[#B80000] bg-white lg:hidden">
          <div className="mx-auto max-w-[1200px] px-4 py-3 sm:px-6">
            <form action="/" role="search" className="mb-3 sm:hidden">
              <input
                type="search"
                name="q"
                placeholder="تلاش کریں…"
                aria-label="تلاش"
                className="w-full rounded-none border border-neutral-300 px-3 py-2 font-naskh text-sm text-black outline-none focus:border-[#B80000]"
              />
            </form>
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-neutral-200 py-2.5 font-naskh font-semibold text-black hover:text-[#B80000]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
