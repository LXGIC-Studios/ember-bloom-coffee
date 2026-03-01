import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brown text-cream/80 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl text-cream mb-4">
              Ember <span className="text-terracotta">&</span> Bloom
            </h3>
            <p className="text-sm leading-relaxed">
              Craft coffee made with care.<br />
              Single-origin beans, artisan pastries,<br />
              and a warm neighborhood vibe.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-cream mb-4">Hours</h4>
            <p className="text-sm leading-relaxed">
              Mon – Fri: 7:00 AM – 7:00 PM<br />
              Saturday: 8:00 AM – 8:00 PM<br />
              Sunday: 8:00 AM – 5:00 PM
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-cream mb-4">Visit</h4>
            <p className="text-sm leading-relaxed">
              412 Magnolia Street<br />
              hello@emberandbloom.co<br />
              (555) 234-5678
            </p>
          </div>
        </div>
        <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Ember & Bloom Coffee. All rights reserved.</p>
          <p>
            Built by{" "}
            <a
              href="https://lxgicstudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-cream transition-colors"
            >
              LXGIC Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
