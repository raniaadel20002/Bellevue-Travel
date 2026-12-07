"use client";

import ContactHero from "./ContactHero";
import ContactInfoCards from "./ContactInfoCards";
import ContactForm from "./ContactForm";
import ContactLocationMap from "./ContactLocationMap";

export default function ContactPage() {
  return (
    <div className="w-full bg-[#F7F8FC] min-h-screen text-[#101C49] font-sans">
      {/* 1. Hero Section */}
      <ContactHero />

      {/* 2. Main Content Container */}
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20">
        {/* 2-Column Section: Contact Information (Left) + Contact Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 w-full">
            <ContactInfoCards />
          </div>
          <div className="lg:col-span-7 w-full">
            <ContactForm />
          </div>
        </div>

        {/* 3. Office Locations Map Section */}
        <ContactLocationMap />
      </div>
    </div>
  );
}
