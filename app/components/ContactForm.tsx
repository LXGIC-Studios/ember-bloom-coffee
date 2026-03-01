"use client";

export default function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
      <div>
        <label htmlFor="name" className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">Name</label>
        <input
          id="name"
          type="text"
          className="w-full px-0 py-4 border-0 border-b border-white/15 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors duration-300"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">Email</label>
        <input
          id="email"
          type="email"
          className="w-full px-0 py-4 border-0 border-b border-white/15 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors duration-300"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">Message</label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-0 py-4 border-0 border-b border-white/15 bg-transparent text-white text-sm focus:outline-none focus:border-terracotta transition-colors duration-300 resize-none"
        />
      </div>
      <button
        type="submit"
        className="mt-4 px-12 py-5 border border-white/20 text-white text-[10px] tracking-[0.35em] uppercase hover:bg-terracotta hover:border-terracotta transition-all duration-500"
      >
        Send Message
      </button>
    </form>
  );
}
