"use client";

export default function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-2">Name</label>
        <input
          id="name"
          type="text"
          className="w-full px-0 py-3 border-0 border-b border-white/20 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-2">Email</label>
        <input
          id="email"
          type="email"
          className="w-full px-0 py-3 border-0 border-b border-white/20 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs tracking-[0.2em] uppercase text-white/50 mb-2">Message</label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-0 py-3 border-0 border-b border-white/20 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="mt-4 px-10 py-4 border border-white/30 text-white text-xs tracking-[0.3em] uppercase hover:bg-terracotta hover:border-terracotta transition-all duration-300"
      >
        Send Message
      </button>
    </form>
  );
}
