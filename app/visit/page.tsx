"use client";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function VisitPage() {
  return (
    <>
      <Navigation />
      <main className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-center mb-16">
            Visit Us
          </h1>

          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl mb-6">Hours</h2>
              <div className="space-y-2 text-sm text-brown/70">
                <p>Monday &ndash; Friday: 6am &ndash; 6pm</p>
                <p>Saturday: 7am &ndash; 7pm</p>
                <p>Sunday: 8am &ndash; 4pm</p>
              </div>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl mb-6">Getting Here</h2>
              <div className="space-y-2 text-sm text-brown/70">
                <p>412 Magnolia Street</p>
                <p>Free parking behind the building</p>
                <p>2 blocks from the Magnolia St. bus stop</p>
              </div>
            </div>
          </div>

          <div className="max-w-xl mx-auto">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-center mb-8">
              Catering &amp; Event Inquiries
            </h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-brown/60 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-brown/20 focus:border-terracotta outline-none py-2 text-sm transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-brown/60 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-brown/20 focus:border-terracotta outline-none py-2 text-sm transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-brown/60 mb-2">Event Type</label>
                <select className="w-full bg-transparent border-b border-brown/20 focus:border-terracotta outline-none py-2 text-sm transition-colors duration-300 text-brown">
                  <option value="">Select an option</option>
                  <option value="private">Private Event</option>
                  <option value="catering">Catering</option>
                  <option value="corporate">Corporate</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-brown/60 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-brown/20 focus:border-terracotta outline-none py-2 text-sm transition-colors duration-300 resize-none"
                />
              </div>
              <div className="text-center pt-4">
                <button className="bg-terracotta text-cream px-8 py-3 text-sm tracking-widest uppercase hover:bg-terracotta/90 transition-colors duration-300">
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
