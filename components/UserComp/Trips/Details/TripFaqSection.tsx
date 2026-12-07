"use client";

import { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { useTripFaqs } from "@/features/trips/useTripFaqs";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

export default function TripFaqSection({ tripId }: { tripId: number }) {
  const { locale, dictionary } = useLocale();
  const backendLanguage = localeToBackendLanguage(locale);
  const d = dictionary.tripDetails as unknown as Record<string, string>;

  const { data: questions = [], isLoading } = useTripFaqs(tripId, backendLanguage);

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mt-16 sm:mt-20 font-sans">
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#101C49] tracking-tight mb-2">
          {d.faqHeading || dictionary.faq.hero.heading}
        </h2>
        <p className="text-xs sm:text-sm text-[#5B6580]">
          {d.faqSubtitle ||
            "Can't find what you need? Our team replies within a few hours."}
        </p>
      </div>

      {isLoading ? (
        <div className="max-w-[780px] mx-auto space-y-3 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-16 bg-white rounded-2xl border border-slate-200/70"
            />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <p className="mx-auto max-w-[780px] rounded-2xl border border-slate-200 bg-white p-5 text-center text-sm text-[#5B6580]">
          {d.noTripFaqs || "No trip-specific FAQs are available yet."}
        </p>
      ) : (
        <div className="max-w-[780px] mx-auto space-y-3">
          {questions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-[0px_2px_12px_rgba(16,28,73,0.03)] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <span className="font-heading text-sm sm:text-base font-bold text-[#101C49]">
                    {item.question}
                  </span>
                  <span className="text-[#101C49] shrink-0">
                    {isOpen ? (
                      <FiX className="w-4 h-4" />
                    ) : (
                      <FiPlus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-[#5B6580] leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
