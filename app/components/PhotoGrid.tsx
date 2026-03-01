import Image from "next/image";

const photos = [
  { src: "/images/latte.jpg", alt: "Latte art" },
  { src: "/images/interior.jpg", alt: "Coffee shop interior" },
  { src: "/images/pastry.jpg", alt: "Fresh pastries" },
  { src: "/images/pourover.jpg", alt: "Pour over coffee" },
  { src: "/images/beans.jpg", alt: "Coffee beans" },
  { src: "/images/hero.jpg", alt: "Coffee shop vibes" },
];

export default function PhotoGrid() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-center mb-4">
          Moments at Ember & Bloom
        </h2>
        <p className="text-center text-brown-light mb-12">@emberandbloom</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((p, i) => (
            <div key={i} className="relative aspect-square overflow-hidden group">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width:768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
