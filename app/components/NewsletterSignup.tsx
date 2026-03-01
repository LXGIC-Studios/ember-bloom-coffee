"use client";

export default function NewsletterSignup() {
  return (
    <section className="py-24 px-8 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 items-center gap-12">
        <div className="md:col-span-7">
          <h2 className="font-serif text-5xl md:text-7xl text-white leading-[0.95]">
            Stay in
            <br />
            the Loop
          </h2>
        </div>
        <div className="md:col-span-5">
          <p className="text-white/50 text-sm mb-8">
            New roasts, seasonal specials, and events -- straight to your inbox.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-4"
          >
            <input
              type="email"
              placeholder="your@email.com"
              aria-label="Email address"
              className="w-full px-0 py-3 border-0 border-b border-white/20 bg-transparent text-white placeholder-white/30 text-sm focus:outline-none focus:border-terracotta transition-colors"
            />
            <button
              type="submit"
              className="self-start mt-2 px-10 py-4 border border-white/30 text-white text-xs tracking-[0.3em] uppercase hover:bg-terracotta hover:border-terracotta transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
