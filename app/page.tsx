import Image from "next/image";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import NewsletterForm from "./components/NewsletterForm";

const drinks = [
  { name: "Lavender Latte", price: "$6.50", desc: "Espresso, steamed oat milk, and house-made lavender syrup", img: "/images/latte.jpg" },
  { name: "Cold Brew Flight", price: "$8.00", desc: "Three single-origin cold brews served on a wooden flight board", img: "/images/cold-brew.jpg" },
  { name: "Matcha Oat Latte", price: "$6.00", desc: "Ceremonial grade matcha with creamy oat milk", img: "/images/matcha.jpg" },
  { name: "Seasonal Special", price: "$7.00", desc: "Ask your barista about this month's creation", img: "/images/seasonal.jpg" },
];

const testimonials = [
  { quote: "The lavender latte changed my life. I come here every morning now.", author: "Priya K." },
  { quote: "Best coffee in the neighborhood. The pour-over is unreal.", author: "Jason L." },
  { quote: "The pastries are incredible and the vibe is perfect for working.", author: "Hannah M." },
];

const gridImages = [
  "/images/grid1.jpg", "/images/grid2.jpg", "/images/grid3.jpg",
  "/images/grid4.jpg", "/images/grid5.jpg", "/images/grid6.jpg",
];

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <Image src="/images/hero.jpg" alt="Coffee shop interior" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-brown/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-cream z-10">
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl tracking-wide mb-4">
            Ember &amp; Bloom
          </h1>
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase font-light">
            Craft Coffee, Made with Care
          </p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-12 bg-cream/50" />
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream px-6 py-28 md:py-36">
        <div className="max-w-xl mx-auto text-center">
          <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl leading-relaxed text-brown/90">
            From our first roast in a garage to our home on Magnolia Street, we&apos;ve believed that great coffee starts with great beans and ends with genuine care.
          </p>
        </div>
      </section>

      {/* Featured Drinks */}
      <section className="bg-cream px-6 py-16 md:py-24">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-center mb-12">
          What We&apos;re Pouring
        </h2>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 max-w-6xl mx-auto">
          {drinks.map((d) => (
            <div key={d.name} className="flex-shrink-0 w-64 md:w-72 bg-cream shadow-md">
              <div className="relative aspect-[3/4] w-full">
                <Image src={d.img} alt={d.name} fill className="object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-[family-name:var(--font-playfair)] text-lg">{d.name}</h3>
                  <span className="text-terracotta font-light text-sm">{d.price}</span>
                </div>
                <p className="text-sm text-brown/60 leading-relaxed">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Break */}
      <section className="relative w-full h-[250px] md:h-[450px]">
        <Image src="/images/break.jpg" alt="Coffee moment" fill className="object-cover" />
      </section>

      {/* Testimonials */}
      <section className="bg-cream px-6 py-24 md:py-32">
        <div className="max-w-2xl mx-auto text-center">
          {testimonials.map((t, i) => (
            <div key={t.author}>
              <blockquote className="font-[family-name:var(--font-playfair)] italic text-xl md:text-2xl leading-relaxed text-brown/85 mb-3">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="text-sm tracking-widest uppercase text-brown/50 mb-8">
                &mdash; {t.author}
              </p>
              {i < testimonials.length - 1 && (
                <div className="w-[60px] h-px bg-terracotta mx-auto mb-8" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-0.5">
        {gridImages.map((src, i) => (
          <div key={i} className="relative aspect-square overflow-hidden">
            <Image
              src={src}
              alt="Instagram moment"
              fill
              className="object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        ))}
      </section>

      {/* Hours & Location */}
      <section className="bg-cream-dark px-6 py-20 md:py-28">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-6">Hours</h3>
            <div className="space-y-2 text-sm text-brown/70">
              <p>Monday &ndash; Friday: 6am &ndash; 6pm</p>
              <p>Saturday: 7am &ndash; 7pm</p>
              <p>Sunday: 8am &ndash; 4pm</p>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-6">Location</h3>
            <div className="space-y-2 text-sm text-brown/70">
              <p>412 Magnolia Street</p>
              <p>Free parking behind the building</p>
              <a href="#" className="inline-block mt-3 text-terracotta hover:text-terracotta/80 transition-colors duration-300">
                Get Directions &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-cream-darker px-6 py-20 md:py-24">
        <div className="max-w-md mx-auto text-center">
          <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl mb-8">
            New roasts and seasonal specials, straight to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </section>

      <Footer />
    </>
  );
}
