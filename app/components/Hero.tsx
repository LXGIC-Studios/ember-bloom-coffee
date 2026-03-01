import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-black min-h-[100vh] overflow-hidden">
      <div className="grid md:grid-cols-12 min-h-[100vh] items-center">
        {/* Text - left side, offset */}
        <div className="md:col-span-7 px-8 md:px-16 lg:px-24 py-24 md:py-0 relative z-10">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] text-white leading-[0.85] tracking-tight">
            CRAFT
            <br />
            <span className="ml-12 md:ml-24">COFFEE</span>
          </h1>
          <p className="text-white/40 text-sm tracking-[0.3em] uppercase mt-12 max-w-xs leading-relaxed">
            Single-origin beans. Small-batch roasted. Poured with intention.
          </p>
          <a
            href="/menu"
            className="inline-block mt-12 px-12 py-5 border border-white/20 text-white text-[10px] tracking-[0.35em] uppercase hover:bg-terracotta hover:border-terracotta transition-all duration-500"
          >
            View Menu
          </a>
        </div>

        {/* Image - right side, bleeding off edge */}
        <div className="md:col-span-5 relative h-[50vh] md:h-full md:absolute md:right-0 md:top-0 md:bottom-0 md:w-[42%]">
          <Image
            src="/images/hero.jpg"
            alt="Ember & Bloom Coffee"
            fill
            className="object-cover"
            priority
            sizes="(max-width:768px) 100vw, 42vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent md:block hidden" />
        </div>
      </div>
    </section>
  );
}
