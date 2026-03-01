import ContactForm from "../components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit | Ember & Bloom Coffee",
  description: "Find us at 412 Magnolia Street. View our hours, get directions, or drop us a message.",
};

export default function VisitPage() {
  return (
    <div className="pt-20 pb-0">
      {/* Header section */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Come Say Hi</p>
            <h1 className="font-serif text-6xl md:text-8xl leading-[0.85] tracking-tight mb-8">
              Visit
              <br />
              <span className="ml-12">Us</span>
            </h1>
            <p className="text-gray text-[15px]">We&apos;d love to make you a cup.</p>
          </div>
        </div>
      </section>

      {/* Info section */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Location</p>
            <p className="text-black leading-[1.8]">
              412 Magnolia Street<br />
              In the heart of the arts district
            </p>
            <p className="text-gray text-sm mt-4 leading-[1.8]">
              Free parking available behind the building. Enter from Oak Lane.
              Street parking also available on Magnolia Street (2-hour limit).
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Hours</p>
            <div className="space-y-4 text-black">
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
          <div className="md:col-span-3 md:col-start-10">
            <p className="text-[10px] tracking-[0.35em] uppercase text-gray mb-8">Contact</p>
            <p className="text-black leading-[1.8]">
              hello@emberandbloom.co<br />
              (555) 234-5678
            </p>
          </div>
        </div>
      </section>

      {/* Contact form - black bg */}
      <section className="bg-black py-40 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h2 className="font-serif text-5xl md:text-8xl text-white leading-[0.9] tracking-tight">
              Send a
              <br />
              Message
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
