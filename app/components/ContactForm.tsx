"use client";

export default function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm text-brown-light mb-1">Name</label>
        <input
          id="name"
          type="text"
          className="w-full px-4 py-3 border border-brown/20 bg-transparent text-brown text-sm focus:outline-none focus:border-terracotta transition-colors"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm text-brown-light mb-1">Email</label>
        <input
          id="email"
          type="email"
          className="w-full px-4 py-3 border border-brown/20 bg-transparent text-brown text-sm focus:outline-none focus:border-terracotta transition-colors"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm text-brown-light mb-1">Message</label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-4 py-3 border border-brown/20 bg-transparent text-brown text-sm focus:outline-none focus:border-terracotta transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-terracotta text-cream text-sm tracking-widest uppercase hover:bg-brown transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}
