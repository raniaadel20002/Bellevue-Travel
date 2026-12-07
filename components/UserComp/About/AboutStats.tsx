"use client";

import Image from "next/image";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutStats() {
  const { dictionary } = useLocale();
  const s = (dictionary.about as Record<string, unknown>).stats as
    | Record<string, string>
    | undefined;

  const statItems = [
    {
      id: "years",
      icon: "/About/sico.svg",
      value: "12+",
      label: s?.yearsExperience || "YEARS EXPERIENCE",
    },
    {
      id: "travelers",
      icon: "/About/sico (1).svg",
      value: "18,500+",
      label: s?.happyTravelers || "HAPPY TRAVELERS",
    },
    {
      id: "trips",
      icon: "/About/sico (2).svg",
      value: "140+",
      label: s?.curatedTrips || "CURATED TRIPS & COURSES",
    },
    {
      id: "guides",
      icon: "/About/sico (3).svg",
      value: "35+",
      label: s?.certifiedGuides || "CERTIFIED GUIDES & INSTRUCTORS",
    },
  ];

  return (
    <section className="w-full">
      <div className="bg-white rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-[0px_4px_20px_0px_#101C490D] border border-[#E3E9F7]">
        <div className="grid grid-cols-2 lg:grid-cols-4 text-center divide-y-0 lg:divide-y-0 lg:divide-x lg:divide-[#E3E9F7]">
          {statItems.map((item) => (
            <div
              key={item.id}
              className="px-2 sm:px-4 py-5 lg:py-0 flex flex-col items-center justify-center"
            >
              <div className="relative w-10 h-10 mb-2.5">
                <Image
                  src={item.icon}
                  alt={item.label}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="text-3xl sm:text-4xl font-bold text-[#101C49] leading-tight">
                {item.value}
              </div>

              <div className="font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#5B6580] mt-1.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
