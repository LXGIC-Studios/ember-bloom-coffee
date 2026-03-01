import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center">
      <Image
        src="/images/hero.jpg"
        alt="Ember & Bloom Coffee shop interior"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-brown/50" />
      <div className="relative z-10 text-center text-cream px-6 max-w-3xl">
        <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
          Craft Coffee,<br />Made with Care
        </h1>
        <p className="text-lg md:text-xl font-light tracking-wide opacity-90">
          From single-origin beans to your perfect cup
        </p>
        <a
          href="/menu"
          className="inline-block mt-8 px-8 py-3 border-2 border-cream text-cream text-sm tracking-widest uppercase hover:bg-cream hover:text-brown transition-all"
        >
          View Menu
        </a>
      </div>
    </section>
  );
}
