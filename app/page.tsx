import Hero from "./components/Hero";
import PhotoGrid from "./components/PhotoGrid";
import NewsletterSignup from "./components/NewsletterSignup";
import Image from "next/image";

const featured = [
  {
    name: "Lavender Latte",
    desc: "House-made lavender syrup, espresso, and steamed oat milk — floral, smooth, unforgettable.",
    img: "/images/latte.jpg",
  },
  {
    name: "Cold Brew Flight",
    desc: "Three cold brews, three origins. Taste the world in one sitting.",
    img: "/images/pourover.jpg",
  },
  {
    name: "Matcha Oat Latte",
    desc: "Ceremonial-grade matcha whisked with creamy oat milk and a touch of vanilla.",
    img: "/images/interior.jpg",
  },
  {
    name: "Seasonal Special",
    desc: "This month: Brown Sugar Cardamom Cortado. Warm spice meets bold espresso.",
    img: "/images/pastry.jpg",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Story blurb - asymmetric */}
      <section className="py-40 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Our Story</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.0] tracking-tight">
              From Single-Origin Beans to Your Perfect Cup
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-8 flex items-end">
            <p className="text-gray leading-[1.8] text-[15px]">
              What started in a garage in 2019 has grown into a neighborhood staple.
              We source directly from farmers, roast in small batches, and pour every
              cup with intention. At Ember &amp; Bloom, coffee isn&apos;t just a drink —
              it&apos;s a craft.
            </p>
          </div>
        </div>
      </section>

      {/* Featured drinks - asymmetric grid */}
      <section className="py-40 px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-5xl md:text-8xl text-white mb-20 tracking-tight leading-[0.9]">
            What We&apos;re
            <br />
            <span className="ml-16">Pouring</span>
          </h2>
          <div className="grid md:grid-cols-12 gap-8">
            {featured.map((item, i) => (
              <div
                key={i}
                className={`${
                  i % 2 === 0 ? "md:col-span-7" : "md:col-span-5"
                } group`}
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-6 cursor-pointer">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-3 tracking-tight">{item.name}</h3>
                <p className="text-sm text-white/40 max-w-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoGrid />

      {/* Hours & Location - left-aligned, minimal */}
      <section className="py-40 px-8 border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Hours</p>
            <div className="space-y-4 text-black">
              <p>Monday – Friday: 7:00 AM – 7:00 PM</p>
              <p>Saturday: 8:00 AM – 8:00 PM</p>
              <p>Sunday: 8:00 AM – 5:00 PM</p>
            </div>
          </div>
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Location</p>
            <p className="text-black leading-[1.8]">
              412 Magnolia Street<br />
              In the heart of the arts district
            </p>
            <p className="text-gray text-sm mt-4">Free parking behind the building</p>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
