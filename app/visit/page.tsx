import ContactForm from "../components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit | Ember & Bloom Coffee",
  description:
    "Find us at 412 Magnolia Street. View our hours, get directions, or drop us a message.",
};

export default function VisitPage() {
  return (
    <div className="pb-0">
      {/* Header */}
      <section className="bg-black pt-32 pb-32 px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.35em] uppercase text-white/30 mb-8">
            Come Say Hi
          </p>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.85] tracking-tight text-white mb-8">
            Visit
            <br />
            <span className="ml-12">Us</span>
          </h1>
          <p className="text-white/30 text-[15px]">
            We&apos;d love to make you a cup.
          </p>
        </div>
      </section>

      {/* Info section */}
      <section className="px-8 py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">
              Location
            </p>
            <p className="text-black leading-[1.8] text-lg font-serif">
              412 Magnolia Street
              <br />
              In the heart of the arts district
            </p>
            <p className="text-gray text-sm mt-6 leading-[1.8]">
              Free parking available behind the building. Enter from Oak Lane.
              Street parking also available on Magnolia Street (2-hour limit).
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">
              Hours
            </p>
            <div className="space-y-4 text-black">
              <div className="flex justify-between">
                <span>Monday -- Friday</span>
                <span>7:00 AM -- 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>8:00 AM -- 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM -- 5:00 PM</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">
              Contact
            </p>
            <p className="text-black leading-[1.8]">
              hello@emberandbloom.co
              <br />
              (555) 234-5678
            </p>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-80 md:h-[28rem] bg-black/[0.03] border border-black/[0.06] flex items-center justify-center">
            <div className="text-center">
              <p className="font-serif text-2xl text-black/20 mb-2">Map</p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-black/20">
                412 Magnolia Street
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Getting here */}
      <section className="px-8 pb-32 border-t border-black/[0.06] pt-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">
              Getting Here
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-[0.95]">
              By Car, Bus, or Bike
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="space-y-8 text-[15px] leading-[1.8] text-gray">
              <div>
                <p className="text-black font-serif text-lg mb-2">Parking</p>
                <p>
                  Free lot behind the building via Oak Lane. Additional street
                  parking on Magnolia Street with a 2-hour limit.
                </p>
              </div>
              <div>
                <p className="text-black font-serif text-lg mb-2">Transit</p>
                <p>
                  Bus routes 12 and 34 stop one block north at Magnolia &amp;
                  3rd. The downtown light rail station is a 10-minute walk.
                </p>
              </div>
              <div>
                <p className="text-black font-serif text-lg mb-2">Bike</p>
                <p>
                  Bike rack out front. We are located along the Greenway Trail
                  bike path.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form - black bg */}
      <section className="bg-black py-40 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h2 className="font-serif text-5xl md:text-8xl text-white leading-[0.9] tracking-tight">
              Catering &amp;
              <br />
              Events
            </h2>
            <p className="text-white/30 text-sm mt-8 leading-[1.8] max-w-sm">
              Planning a meeting, private event, or office catering? We would
              love to hear from you.
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
