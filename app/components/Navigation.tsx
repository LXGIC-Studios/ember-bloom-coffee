"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled ? "bg-cream shadow-[0_1px_0_0_#C9A86C33]" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-center relative">
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/menu"
            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? "text-brown" : "text-cream"
            } hover:text-terracotta`}
          >
            Menu
          </Link>
          <Link
            href="/about"
            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? "text-brown" : "text-cream"
            } hover:text-terracotta`}
          >
            About
          </Link>
        </div>

        <Link
          href="/"
          className={`mx-8 font-[family-name:var(--font-playfair)] text-2xl tracking-wide transition-colors duration-300 ${
            scrolled ? "text-brown" : "text-cream"
          }`}
        >
          Ember & Bloom
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/visit"
            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? "text-brown" : "text-cream"
            } hover:text-terracotta`}
          >
            Visit
          </Link>
          <a
            href="#"
            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? "text-brown" : "text-cream"
            } hover:text-terracotta`}
          >
            Order
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden absolute right-6 top-1/2 -translate-y-1/2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? "bg-brown" : "bg-cream"
                }`}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-gold/20 px-6 py-6 space-y-4 text-center">
          {[
            { href: "/menu", label: "Menu" },
            { href: "/about", label: "About" },
            { href: "/visit", label: "Visit" },
            { href: "#", label: "Order" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block text-sm tracking-widest uppercase text-brown hover:text-terracotta transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
