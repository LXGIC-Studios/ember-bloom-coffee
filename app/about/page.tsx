import Image from "next/image";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-center mb-16">
            Our Story
          </h1>

          <div className="relative w-full aspect-[16/9] mb-16">
            <Image src="/images/about.jpg" alt="Our team" fill className="object-cover" />
          </div>

          <div className="max-w-xl mx-auto space-y-6 text-brown/80 leading-relaxed">
            <p>
              <span className="font-[family-name:var(--font-playfair)] text-xl text-brown">It started in a garage.</span>{" "}
              In 2019, Maya Chen and James Okafor pooled their savings, bought a small roaster, and started
              experimenting with single-origin beans from farms they&apos;d visited themselves. The garage smelled
              incredible. The first batches were terrible. But they kept going.
            </p>
            <p>
              By 2020, friends were lining up. By 2021, a small storefront on Magnolia Street became home.
              Ember &amp; Bloom was never meant to be a chain or a brand&mdash;it was meant to be a place where
              the coffee was honest, the people were kind, and every cup told a story about where it came from.
            </p>
            <p>
              We source every bean through direct trade relationships with farmers in Colombia, Ethiopia, and
              Guatemala. We roast in small batches, right here in the shop. We believe in paying fair prices,
              reducing waste, and making the kind of coffee you want to slow down for.
            </p>
            <p>
              Maya still handles the roasting. James runs the bar and trains every barista personally.
              Together, they&apos;ve built something small, intentional, and deeply personal. Come by and say hello.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
