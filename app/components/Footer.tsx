import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white/50 py-28">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl text-white mb-8">
              EMBER{" "}
              <span className="text-terracotta italic text-4xl">&amp;</span>{" "}
              BLOOM
            </h3>
            <p className="text-sm leading-[1.8] max-w-xs">
              Craft coffee made with care.
              Single-origin beans, artisan pastries,
              and a warm neighborhood vibe.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-[10px] tracking-[0.35em] uppercase text-white/30 mb-8">Hours</h4>
            <p className="text-sm leading-[2]">
              Mon – Fri: 7:00 AM – 7:00 PM<br />
              Saturday: 8:00 AM – 8:00 PM<br />
              Sunday: 8:00 AM – 5:00 PM
            </p>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-[10px] tracking-[0.35em] uppercase text-white/30 mb-8">Visit</h4>
            <p className="text-sm leading-[2]">
              412 Magnolia Street<br />
              hello@emberandbloom.co<br />
              (555) 234-5678
            </p>
          </div>
        </div>
        <div className="border-t border-white/[0.06] pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.2em] text-white/20">
          <p>&copy; {new Date().getFullYear()} Ember &amp; Bloom Coffee</p>
          <p>
            Built by{" "}
            <a
              href="https://lxgicstudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta/60 hover:text-terracotta transition-colors duration-300"
            >
              LXGIC Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
