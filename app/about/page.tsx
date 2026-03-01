import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Ember & Bloom Coffee",
  description: "Our story — from a garage in 2019 to a neighborhood staple. Learn about our founders and sourcing philosophy.",
};

export default function AboutPage() {
  return (
    <div className="pt-20 pb-40">
      {/* Hero - full black with massive text */}
      <section className="bg-black py-40 px-8 mb-32">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-7xl md:text-9xl lg:text-[11rem] text-white leading-[0.8] tracking-tight">
            Our
            <br />
            <span className="ml-16 md:ml-32">Story</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8">
        {/* Origin - asymmetric layout */}
        <section className="grid md:grid-cols-12 gap-16 mb-40">
          <div className="md:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">The Beginning</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight">
              Started in a Garage in 2019
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-8 flex items-end">
            <div className="text-gray leading-[1.8] space-y-6 text-[15px]">
              <p>
                Ember &amp; Bloom began the way all great things do — with obsession. Two friends,
                a secondhand roaster, and a single-car garage that smelled perpetually of fresh beans.
                We roasted batch after batch, dialing in profiles until every cup told a story.
              </p>
              <p>
                By 2020, we&apos;d outgrown the garage. A small storefront on Magnolia Street
                became our home — and quickly, the neighborhood&apos;s too. What started as a
                passion project became a gathering place, a morning ritual, a reason to slow down.
              </p>
            </div>
          </div>
        </section>

        {/* Pull quote */}
        <section className="mb-40 border-l border-terracotta pl-10 md:pl-20 py-6 max-w-4xl">
          <blockquote className="font-serif text-3xl md:text-5xl leading-[1.1] tracking-tight">
            Coffee isn&apos;t just a drink. It&apos;s a ritual, a craft, a reason to slow down.
          </blockquote>
        </section>

        {/* Image - offset */}
        <section className="mb-40 grid md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-3 relative h-64 md:h-[36rem] overflow-hidden">
            <Image
              src="/images/interior.jpg"
              alt="Inside Ember & Bloom Coffee"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              sizes="(max-width:768px) 100vw, 66vw"
              priority
            />
          </div>
        </section>

        {/* Founders */}
        <section className="mb-40">
          <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">The Founders</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight mb-20">Meet the Team</h2>
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5 border-t border-black/[0.08] pt-10">
              <h3 className="font-serif text-2xl mb-3 tracking-tight">Maya Chen</h3>
              <p className="text-terracotta text-[10px] tracking-[0.3em] uppercase mb-5">Co-founder &amp; Head Roaster</p>
              <p className="text-gray text-[15px] leading-[1.8]">
                Former chemist turned coffee obsessive. Maya treats every roast like an experiment
                — precise, intentional, and always surprising. She sources our beans directly
                from farms in Ethiopia, Colombia, and Guatemala.
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8 border-t border-black/[0.08] pt-10 md:mt-20">
              <h3 className="font-serif text-2xl mb-3 tracking-tight">James Okafor</h3>
              <p className="text-terracotta text-[10px] tracking-[0.3em] uppercase mb-5">Co-founder &amp; Creative Director</p>
              <p className="text-gray text-[15px] leading-[1.8]">
                James brings the warmth. From the shop&apos;s design to the playlist to the way
                sunlight hits the bar at 3 PM — every detail is intentional. He believes a
                coffee shop should feel like a second living room.
              </p>
            </div>
          </div>
        </section>

        {/* Sourcing */}
        <section className="mb-40 grid md:grid-cols-12 gap-16">
          <div className="md:col-span-6">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Our Philosophy</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight mb-10">
              Single-Origin.<br />Direct Trade.
            </h2>
            <div className="text-gray leading-[1.8] space-y-6 text-[15px]">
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
          </div>
          <div className="md:col-span-5 md:col-start-8 relative h-80 md:h-auto overflow-hidden">
            <Image
              src="/images/beans.jpg"
              alt="Fresh roasted coffee beans"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              sizes="(max-width:768px) 100vw, 40vw"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
