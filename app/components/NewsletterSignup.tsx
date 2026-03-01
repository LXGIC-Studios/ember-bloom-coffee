"use client";

export default function NewsletterSignup() {
  return (
    <section className="py-20 px-6 bg-brown">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-cream mb-4">
          Stay in the Loop
        </h2>
        <p className="text-cream/70 mb-8">
          New roasts, seasonal specials, and events — straight to your inbox.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            placeholder="your@email.com"
            aria-label="Email address"
            className="flex-1 px-5 py-3 bg-cream/10 border border-cream/30 text-cream placeholder-cream/50 text-sm focus:outline-none focus:border-gold transition-colors"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-terracotta text-cream text-sm tracking-widest uppercase hover:bg-gold transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
