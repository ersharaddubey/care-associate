"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, navMore, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      <div className="bg-brand-dark text-white text-sm py-2">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <span className="flex items-center gap-1.5">Hospital assistance & ambulance service</span>
          <a className="flex items-center gap-1.5 text-white no-underline hover:underline" href={`tel:${site.phoneIn}`}>
            Ambulance · {site.phoneInDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-navy no-underline" aria-label="Care Associate home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-bright to-brand-dark text-sm font-extrabold text-white">
              CA
            </span>
            <span className="hidden sm:block">Care Associate</span>
          </Link>

          <nav className="order-3 hidden w-full gap-5 overflow-x-auto whitespace-nowrap text-sm font-semibold lg:order-none lg:flex lg:w-auto lg:flex-1" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 text-navy no-underline transition-colors hover:text-brand">
                {item.label}
              </Link>
            ))}
            <div className="relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 py-1 text-navy"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
              >
                More
                <span className="text-[10px]">▼</span>
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-full z-50 mt-2 min-w-[200px] rounded-xl border border-line bg-white py-1 shadow-lg">
                  {navMore.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-ink no-underline hover:bg-sky hover:text-brand"
                      onClick={() => setMoreOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <Link
            href="/dashboard?next=book"
            className="ml-auto inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-brand-dark"
          >
            Book assistance
          </Link>

          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-bold text-navy lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            ☰ Menu
          </button>

          {open && (
            <nav className="grid w-full grid-cols-2 gap-1 rounded-xl border border-line bg-white p-3 shadow-lg lg:hidden" aria-label="Mobile">
              {[...nav, ...navMore].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink no-underline hover:bg-sky hover:text-brand"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
