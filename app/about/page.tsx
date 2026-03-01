import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Ember & Bloom Coffee",
  description: "Our story — from a garage in 2019 to a neighborhood staple. Learn about our founders and sourcing philosophy.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20">
      {/* Hero image */}
      <div className="relative h-80 md:h-[28rem] mb-16">
        <Image
          src="/images/interior.jpg"
          alt="Inside Ember & Bloom Coffee"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-brown/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-serif text-4xl md:text-6xl text-cream">Our Story</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 space-y-16">
        {/* Origin */}
        <section>
          <p className="text-gold text-sm tracking-widest uppercase mb-4">The Beginning</p>
          <h2 className="font-serif text-3xl mb-6">Started in a Garage in 2019</h2>
          <div className="text-brown-light leading-relaxed space-y-4">
            <p>
              Ember & Bloom began the way all great things do — with obsession. Two friends, 
              a secondhand roaster, and a single-car garage that smelled perpetually of fresh beans. 
              We roasted batch after batch, dialing in profiles until every cup told a story.
            </p>
            <p>
              By 2020, we&apos;d outgrown the garage. A small storefront on Magnolia Street 
              became our home — and quickly, the neighborhood&apos;s too. What started as a 
              passion project became a gathering place, a morning ritual, a reason to slow down.
            </p>
          </div>
        </section>

        {/* Founders */}
        <section>
          <p className="text-gold text-sm tracking-widest uppercase mb-4">The Founders</p>
          <h2 className="font-serif text-3xl mb-6">Meet the Team</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-brown/5 p-8">
              <h3 className="font-serif text-xl mb-2">Maya Chen</h3>
              <p className="text-terracotta text-sm mb-3">Co-founder & Head Roaster</p>
              <p className="text-brown-light text-sm leading-relaxed">
                Former chemist turned coffee obsessive. Maya treats every roast like an experiment 
                — precise, intentional, and always surprising. She sources our beans directly 
                from farms in Ethiopia, Colombia, and Guatemala.
              </p>
            </div>
            <div className="bg-brown/5 p-8">
              <h3 className="font-serif text-xl mb-2">James Okafor</h3>
              <p className="text-terracotta text-sm mb-3">Co-founder & Creative Director</p>
              <p className="text-brown-light text-sm leading-relaxed">
                James brings the warmth. From the shop&apos;s design to the playlist to the way 
                sunlight hits the bar at 3 PM — every detail is intentional. He believes a 
                coffee shop should feel like a second living room.
              </p>
            </div>
          </div>
        </section>

        {/* Sourcing */}
        <section>
          <p className="text-gold text-sm tracking-widest uppercase mb-4">Our Philosophy</p>
          <h2 className="font-serif text-3xl mb-6">Single-Origin. Direct Trade.</h2>
          <div className="text-brown-light leading-relaxed space-y-4">
            <p>
              Every bean we buy comes from a farm we know by name. We pay above fair-trade 
              prices because good coffee starts with good relationships. Our partners in 
              Yirgacheffe, Huila, and Antigua aren&apos;t just suppliers — they&apos;re collaborators.
            </p>
            <p>
              We roast in small batches, never more than 20 pounds at a time. This means 
              fresher coffee, more control, and a cup that actually tastes like where it came 
              from. No blending to hide flaws. No dark-roasting past the point of character. 
              Just honest coffee.
            </p>
          </div>
        </section>

        {/* Image */}
        <div className="relative h-64 md:h-96">
          <Image
            src="/images/beans.jpg"
            alt="Fresh roasted coffee beans"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 48rem"
          />
        </div>
      </div>
    </div>
  );
}
