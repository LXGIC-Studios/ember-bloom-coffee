"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/visit", label: "Visit" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-tight text-white group">
          EMBER{" "}
          <span className="text-terracotta italic text-3xl font-normal transition-transform duration-500 inline-block group-hover:scale-110">
            &amp;
          </span>{" "}
          BLOOM
        </Link>

        <div className="hidden md:flex gap-12">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[10px] tracking-[0.35em] uppercase text-white/50 hover:text-white transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black border-t border-white/[0.06] px-8 py-8 space-y-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-[10px] tracking-[0.35em] uppercase text-white/50 hover:text-white transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
