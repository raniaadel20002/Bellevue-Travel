"use client";

import { FiInfo } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface HotelAboutSectionProps {
  description: string;
}

export default function HotelAboutSection({
  description,
}: HotelAboutSectionProps) {
  const { dictionary } = useLocale();
  const t = dictionary.accommodation.detail;

  if (!description) return null;

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] space-y-4">
      {/* Header with light blue icon badge */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#EAF0FC] text-[#101C49] flex items-center justify-center shrink-0">
          <FiInfo className="w-4 h-4" />
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49]">
          {t.aboutHeading}
        </h2>
      </div>

      {/* Description text */}
      <p className="font-sans text-sm sm:text-base text-[#5B6580] leading-[1.8] whitespace-pre-line">
        {description}
      </p>
    </section>
  );
}
