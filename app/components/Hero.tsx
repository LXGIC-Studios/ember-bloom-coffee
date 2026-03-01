"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-black min-h-[100dvh] overflow-hidden">
      <div className="grid md:grid-cols-12 min-h-[100dvh] items-center">
        {/* Text - left side, offset */}
        <div className="md:col-span-7 px-8 md:px-16 lg:px-24 py-32 md:py-0 relative z-10">
          <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-10 animate-fade-in delay-200">
            Ember &amp; Bloom
          </p>
          <h1 className="font-serif text-7xl md:text-[8rem] lg:text-[11rem] text-white leading-[0.82] tracking-tight animate-slide-left">
            CRAFT
            <br />
            <span className="ml-16 md:ml-32 inline-block animate-slide-left delay-200">
              COFFEE
            </span>
          </h1>
          <div className="mt-16 flex items-center gap-12 animate-fade-up delay-600">
            <a
              href="/menu"
              className="inline-block px-14 py-5 border border-terracotta text-terracotta text-[10px] tracking-[0.35em] uppercase hover:bg-terracotta hover:text-white transition-all duration-500"
            >
              View Menu
            </a>
            <p className="text-white/30 text-sm max-w-[200px] leading-relaxed hidden md:block">
              Single-origin beans.
              Small-batch roasted.
              Poured with intention.
            </p>
          </div>
        </div>

        {/* Image - right side, bleeding off edge */}
        <div className="md:col-span-5 relative h-[50vh] md:h-full md:absolute md:right-0 md:top-0 md:bottom-0 md:w-[42%] animate-fade-in delay-400">
          <Image
            src="/images/hero-coffee.jpg"
            alt="Ember & Bloom Coffee"
            fill
            className="object-cover"
            priority
            sizes="(max-width:768px) 100vw, 42vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent md:block hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-fade-in delay-1000">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-white/30" />
      </div>
    </section>
  );
}
