"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navItems, megaMenu, quoteHref } from "@/lib/site";
import { Container } from "./Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-transparent bg-white shadow-sm [border-image:linear-gradient(90deg,#A87A05,#FBE28A,#E0A90F,#FBE28A,#A87A05)_1]">
      <div className="flex h-[104px] w-full items-stretch justify-between gap-6 px-6 md:px-10 xl:px-14">
        <Link href="/" className="flex items-center" aria-label="VIREX home">
          <Image
            src="/logo/virex-badge.png"
            alt="VIREX Powering Every Connection"
            width={1000}
            height={1000}
            priority
            className="h-[88px] w-[88px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-stretch gap-8 text-[15px] xl:gap-12 lg:flex">
          {navItems.map((item) => (
            <div key={item.href} className="group flex items-stretch">
              <Link
                href={item.href}
                className="flex items-center text-[15px] font-semibold text-ink transition-colors hover:text-secondary focus-visible:text-secondary"
              >
                {item.label}
                {item.mega && <span aria-hidden className="ml-1 text-xs">▾</span>}
              </Link>

              {item.mega && (
                <div className="invisible absolute inset-x-0 top-full border-b-4 border-accent bg-white opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <Container className="grid grid-cols-[1fr_2fr_1fr] gap-12 py-9">
                    <div>
                      <p className="mb-4 text-xs font-bold tracking-[0.14em] text-secondary">WIRES</p>
                      <ul className="space-y-3">
                        {megaMenu.wires.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className="font-bold text-primary hover:text-secondary">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-4 text-xs font-bold tracking-[0.14em] text-secondary">CABLES</p>
                      <div className="grid grid-cols-3 gap-8">
                        {megaMenu.cables.map((g) => (
                          <div key={g.group}>
                            <p className="mb-2 text-xs text-muted">{g.group}</p>
                            <ul className="space-y-3">
                              {g.items.map((l) => (
                                <li key={l.href}>
                                  <Link href={l.href} className="text-[15px] font-bold text-primary hover:text-secondary">
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="self-start border-t-[3px] border-accent bg-surface p-5">
                      <p className="mb-1 font-extrabold text-primary">Product catalogue</p>
                      <p className="mb-4 text-sm text-muted">[Version, date]</p>
                      <Link
                        href="/downloads"
                        className="inline-block rounded border-2 border-primary px-4 py-2 text-xs font-extrabold text-primary hover:bg-primary hover:text-white"
                      >
                        DOWNLOAD PDF ↓
                      </Link>
                    </div>
                  </Container>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={quoteHref}
            className="btn-gold hidden rounded border-2 border-transparent px-6 py-3 text-sm font-extrabold tracking-wide text-primary sm:inline-block"
          >
            GET A QUOTE
          </Link>
          <button
            type="button"
            className="rounded border border-line p-2.5 text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <Container className="py-4">
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base font-bold text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={quoteHref}
              onClick={() => setOpen(false)}
              className="btn-gold mt-4 block rounded border-2 border-transparent px-5 py-3.5 text-center text-sm font-extrabold tracking-wide text-primary"
            >
              GET A QUOTE
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
