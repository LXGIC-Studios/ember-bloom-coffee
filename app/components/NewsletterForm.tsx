"use client";

export default function NewsletterForm() {
  return (
    <form className="flex flex-col sm:flex-row gap-4 items-center justify-center" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="your@email.com"
        className="bg-transparent border-b border-brown/30 focus:border-terracotta outline-none px-2 py-2 text-sm w-full sm:w-64 text-center sm:text-left transition-colors duration-300 placeholder:text-brown/30"
      />
      <button className="bg-terracotta text-cream px-6 py-2.5 text-sm tracking-widest uppercase hover:bg-terracotta/90 transition-colors duration-300">
        Subscribe
      </button>
    </form>
  );
}
