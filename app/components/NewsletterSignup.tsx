"use client";

export default function NewsletterSignup() {
  return (
    <section className="py-40 px-8 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 items-center gap-16">
        <div className="md:col-span-7">
          <h2 className="font-serif text-5xl md:text-8xl text-white leading-[0.9] tracking-tight">
            Stay in
            <br />
            the Loop
          </h2>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-white/40 text-sm mb-10 leading-[1.8]">
            New roasts, seasonal specials, and events — straight to your inbox.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-6"
          >
            <input
              type="email"
              placeholder="your@email.com"
              aria-label="Email address"
              className="w-full px-0 py-4 border-0 border-b border-white/15 bg-transparent text-white placeholder-white/20 text-sm focus:outline-none focus:border-terracotta transition-colors duration-300"
            />
            <button
              type="submit"
              className="self-start mt-2 px-12 py-5 border border-white/20 text-white text-[10px] tracking-[0.35em] uppercase hover:bg-terracotta hover:border-terracotta transition-all duration-500"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
