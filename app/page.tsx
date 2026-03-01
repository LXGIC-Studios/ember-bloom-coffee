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

      {/* Story blurb */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-sm tracking-widest uppercase mb-4">Our Story</p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            From Single-Origin Beans to Your Perfect Cup
          </h2>
          <p className="text-brown-light leading-relaxed">
            What started in a garage in 2019 has grown into a neighborhood staple.
            We source directly from farmers, roast in small batches, and pour every
            cup with intention. At Ember & Bloom, coffee isn&apos;t just a drink —
            it&apos;s a craft.
          </p>
        </div>
      </section>

      {/* Featured drinks */}
      <section className="py-20 px-6 bg-brown/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">
            What We&apos;re Pouring
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featured.map((item, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2">{item.name}</h3>
                  <p className="text-sm text-brown-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoGrid />

      {/* Hours & Location */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gold text-sm tracking-widest uppercase mb-4">Hours</p>
            <div className="space-y-2 text-brown-light">
              <p>Monday – Friday: 7:00 AM – 7:00 PM</p>
              <p>Saturday: 8:00 AM – 8:00 PM</p>
              <p>Sunday: 8:00 AM – 5:00 PM</p>
            </div>
          </div>
          <div>
            <p className="text-gold text-sm tracking-widest uppercase mb-4">Location</p>
            <p className="text-brown-light">
              412 Magnolia Street<br />
              In the heart of the arts district<br />
              <span className="text-terracotta">Free parking behind the building</span>
            </p>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
