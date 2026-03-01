import Image from "next/image";

const photos = [
  { src: "/images/latte.jpg", alt: "Latte art", tall: true },
  { src: "/images/interior.jpg", alt: "Coffee shop interior", tall: false },
  { src: "/images/pastry.jpg", alt: "Fresh pastries", tall: false },
  { src: "/images/pourover.jpg", alt: "Pour over coffee", tall: true },
  { src: "/images/beans.jpg", alt: "Coffee beans", tall: false },
  { src: "/images/hero.jpg", alt: "Coffee shop vibes", tall: false },
];

export default function PhotoGrid() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl md:text-7xl mb-4">
          Moments
        </h2>
        <p className="text-gray text-sm tracking-[0.2em] uppercase mb-16">@emberandbloom</p>

        {/* Masonry-style overlapping grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`relative overflow-hidden break-inside-avoid group ${
                p.tall ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                sizes="(max-width:768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
