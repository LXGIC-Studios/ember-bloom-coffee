import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-cream text-brown text-center px-6 py-16">
      <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-2">
        Ember &amp; Bloom
      </h3>
      <p className="text-sm text-brown/60 mb-6">Craft coffee, made with care.</p>
      <p className="text-sm mb-1">Mon-Fri 6am-6pm &middot; Sat 7am-7pm &middot; Sun 8am-4pm</p>
      <p className="text-sm mb-1">412 Magnolia Street</p>
      <p className="text-sm mb-6">hello@emberandbloom.com</p>
      <div className="flex justify-center mb-8">
        <a href="#" aria-label="Instagram" className="text-brown/60 hover:text-terracotta transition-colors duration-300">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
      <div className="border-t border-gold/20 pt-6">
        <p className="text-xs text-brown/40">
          Built by{" "}
          <a
            href="https://lxgicstudios.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta transition-colors duration-300"
          >
            LXGIC Studios
          </a>
        </p>
      </div>
    </footer>
  );
}
