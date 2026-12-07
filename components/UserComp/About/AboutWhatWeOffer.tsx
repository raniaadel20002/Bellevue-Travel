"use client";

import Image from "next/image";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface OfferItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export default function AboutWhatWeOffer() {
  const { dictionary } = useLocale();
  const o = dictionary.about.whatWeOffer;
  const offerDict = o as unknown as Record<string, unknown>;

  const heading = (offerDict.heading as string) || "What We Offer";
  const subtitle =
    (offerDict.subtitle as string) ||
    "End-to-end Red Sea adventures, cultural expeditions, and seamless travel logistics tailored around you.";

  const items: OfferItem[] = (offerDict.items as OfferItem[]) || [
    {
      id: "trips",
      icon: "/About/oi.svg",
      title: "Red Sea & Safari Trips",
      description:
        "Snorkeling with sea turtles, island boat charters, and sunset desert quad safaris.",
    },
    {
      id: "diving",
      icon: "/About/oi (1).svg",
      title: "PADI & SSI Diving Courses",
      description:
        "Beginner Discover Scuba sessions to internationally accredited open water certifications.",
    },
    {
      id: "cultural",
      icon: "/About/oi (2).svg",
      title: "Cultural & Nile Tours",
      description:
        "Private Egyptologist-led journeys through Luxor, Karnak, Giza, and Aswan.",
    },
    {
      id: "transfers",
      icon: "/About/oi (3).svg",
      title: "Transfers & Flight Desk",
      description:
        "Punctual private airport transfers, hotel pickups, and domestic or charter flight support.",
    },
  ];

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="text-center mb-5 sm:mb-5">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#101C49] tracking-tight mb-10">
          {heading}
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#5B6580] max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[20px] p-6 sm:p-7 shadow-[0px_4px_20px_0px_#101C490D] border border-[#E3E9F7] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-start"
          >
            <div className="relative w-12 h-12 mb-4 shrink-0">
              <Image
                src={item.icon}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#101C49] mb-2 leading-snug">
              {item.title}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#5B6580] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
