"use client";

import Image from "next/image";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutVisionMission() {
  const { dictionary } = useLocale();
  const v = dictionary.about.vision;
  const m = dictionary.about.mission;
  const visionDict = v as unknown as Record<string, string>;
  const missionDict = m as unknown as Record<string, string>;

  const visionTitle = visionDict.heading || "Our Vision";
  const visionDesc =
    visionDict.description ||
    "To set the benchmark for sustainable, heartfelt Egyptian hospitality, bridging reef conservation, authentic cultural storytelling, and modern travel comfort so every guest leaves with a lifelong bond to Egypt.";

  const missionTitle = missionDict.heading || "Our Mission";
  const missionDesc =
    missionDict.description ||
    "To guide our travelers through every step of their journey with honesty, safety, and local care, delivering curated small-group sea trips, accredited PADI/SSI diving courses and seamless transfers, no hidden fees.";

  return (
    <section className="w-full border-t border-[#E3E9F7] pt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {/* Card 1: Our Vision */}
        <div className="flex items-start gap-6">
          <div className="relative w-10 h-10 shrink-0">
            <Image
              src="/About/vi.svg"
              alt="Our Vision"
              fill
              className="object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] mb-3">
              {visionTitle}
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#5B6580] leading-[1.5]">
              {visionDesc}
            </p>
          </div>
        </div>

        {/* Card 2: Our Mission */}
        <div className="flex items-start gap-6">
          <div className="relative w-10 h-10 shrink-0">
            <Image
              src="/About/vi (1).svg"
              alt="Our Mission"
              fill
              className="object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] mb-3">
              {missionTitle}
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#5B6580] leading-[1.5]">
              {missionDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
