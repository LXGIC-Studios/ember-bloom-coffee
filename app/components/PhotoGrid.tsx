import Image from "next/image";

const photos = [
  { src: "/images/latte-art.jpg", alt: "Latte art" },
  { src: "/images/pastries-display.jpg", alt: "Fresh pastries" },
  { src: "/images/coffee-beans.jpg", alt: "Roasted coffee beans" },
  { src: "/images/shop-interior.jpg", alt: "Cozy interior" },
  { src: "/images/reading-cafe.jpg", alt: "Reading at the cafe" },
  { src: "/images/barista-work.jpg", alt: "Barista at work" },
];

export default function PhotoGrid() {
  return (
    <section className="py-40 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">
              @emberandbloom
            </p>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tight leading-[0.9]">
              Moments
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {photos.map((p, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                sizes="(max-width:768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
