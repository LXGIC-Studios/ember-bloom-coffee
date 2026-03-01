import ContactForm from "../components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit | Ember & Bloom Coffee",
  description: "Find us at 412 Magnolia Street. View our hours, get directions, or drop us a message.",
};

export default function VisitPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold text-sm tracking-widest uppercase mb-4">Come Say Hi</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Visit Us</h1>
          <p className="text-brown-light">We&apos;d love to make you a cup.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-2xl mb-4">Location</h2>
              <p className="text-brown-light leading-relaxed">
                412 Magnolia Street<br />
                In the heart of the arts district
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl mb-4">Hours</h2>
              <div className="space-y-2 text-brown-light">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span>7:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>8:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 AM – 5:00 PM</span>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-2xl mb-4">Contact</h2>
              <p className="text-brown-light">
                hello@emberandbloom.co<br />
                (555) 234-5678
              </p>
            </div>
            <div className="bg-gold/10 border border-gold/30 p-5">
              <p className="text-sm text-brown-light">
                <strong className="text-brown">🅿️ Parking:</strong> Free parking is available 
                behind the building. Enter from Oak Lane. Street parking is also available 
                on Magnolia Street (2-hour limit).
              </p>
            </div>
          </div>

          {/* Map placeholder */}
          <div>
            <div className="bg-brown/10 h-64 flex items-center justify-center mb-8">
              <div className="text-center text-brown-light">
                <svg className="w-10 h-10 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-sm">412 Magnolia Street</p>
              </div>
            </div>

            {/* Contact form */}
            <h2 className="font-serif text-2xl mb-4">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
