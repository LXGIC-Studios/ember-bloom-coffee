export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya K.",
      quote:
        "The lavender latte changed my life. I come here every morning now.",
    },
    {
      name: "Jason L.",
      quote:
        "Best coffee in the neighborhood. The pour-over is unreal.",
    },
    {
      name: "Hannah M.",
      quote:
        "The pastries are incredible and the vibe is perfect for working.",
    },
  ];

  return (
    <section className="py-40 px-8 border-t border-black/[0.06]">
      <div className="max-w-7xl mx-auto">
        <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-20">
          What People Say
        </p>
        <div className="grid md:grid-cols-3 gap-16">
          {testimonials.map((t, i) => (
            <div key={i} className="border-t border-black/[0.08] pt-10">
              <blockquote className="font-serif text-2xl md:text-3xl leading-[1.2] tracking-tight mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="text-[10px] tracking-[0.3em] uppercase text-terracotta">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
