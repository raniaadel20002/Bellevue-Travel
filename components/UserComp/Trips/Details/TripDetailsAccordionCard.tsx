"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiChevronUp, FiCheck, FiX } from "react-icons/fi";
import { TripApiItem } from "@/models/trip";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripDetailsAccordionCardProps {
  trip: TripApiItem;
  dict: Dictionary["tripDetails"];
}

type SectionKey = "highlights" | "itinerary" | "inclusions" | "bring";

export default function TripDetailsAccordionCard({
  trip,
  dict,
}: TripDetailsAccordionCardProps) {
  const d = dict as unknown as Record<string, string>;
  const highlights = trip.highlights || [];
  const includes = trip.includes || [];
  const excludes = trip.excludes || [];
  const whatToBring = trip.whatToBring || [];

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    highlights: true,
    itinerary: false,
    inclusions: false,
    bring: false,
  });

  const allExpanded =
    openSections.highlights &&
    openSections.itinerary &&
    openSections.inclusions &&
    openSections.bring;

  const toggleAll = () => {
    const next = !allExpanded;
    setOpenSections({
      highlights: next,
      itinerary: next,
      inclusions: next,
      bring: next,
    });
  };

  const toggleOne = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const durationUnit =
    trip.durationTypeName?.toLowerCase() === "days"
      ? dict.days
      : trip.durationTypeName?.toLowerCase() === "hours"
        ? dict.hours
        : null;
  const durationText = trip.durationValue > 0 && durationUnit
    ? `${trip.durationValue} ${durationUnit}`
    : null;

  const sections: {
    key: SectionKey;
    icon: string;
    title: string;
    subtitle: string;
    visible: boolean;
  }[] = [
      {
        key: "highlights",
        icon: "/Privatedetails/ico.svg",
        title: dict.tripHighlights || "Trip Highlights",
        subtitle: d.highlightsSubtitle || "Signature moments at this Trip",
        visible: highlights.length > 0,
      },
      {
        key: "itinerary",
        icon: "/Privatedetails/ico (1).svg",
        title: d.tripItinerary || "Trip Itinerary",
        subtitle: d.itinerarySubtitle || "From the start to the end",
        visible: Boolean(trip.description?.trim() || trip.timeFrom || durationText),
      },
      {
        key: "inclusions",
        icon: "/Privatedetails/ico (2).svg",
        title: d.includedExcluded || "What's Included & Excluded",
        subtitle:
          d.inclusionsSubtitle || "Transparent breakdown of what your rate covers",
        visible: includes.length > 0 || excludes.length > 0,
      },
      {
        key: "bring",
        icon: "/Privatedetails/ico (3).svg",
        title: dict.whatsToBring || "What to Bring",
        subtitle:
          d.bringSubtitle ||
          "Pack smart and bring everything you need for a comfortable, unforgettable trip.",
        visible: whatToBring.length > 0,
      },
    ];

  const visibleSections = sections.filter((s) => s.visible);
  if (visibleSections.length === 0) return null;

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#E3E8F5] space-y-5 font-sans">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49]">
          {d.tripDetailsTitle || "Trip Details"}
        </h2>
        <button
          type="button"
          onClick={toggleAll}
          className="text-xs font-extrabold text-[#1A3399] hover:underline cursor-pointer"
        >
          {allExpanded
            ? d.collapseAll || "Collapse All"
            : d.expandAll || "Expand All"}
        </button>
      </div>

      {/* Accordion Items */}
      <div className="space-y-3">
        {visibleSections.map((sec) => {
          const isOpen = openSections[sec.key];
          return (
            <div
              key={sec.key}
              className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleOne(sec.key)}
                className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-10 h-10 shrink-0">
                    <Image
                      src={sec.icon}
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#101C49] leading-snug">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-[#5B6580] truncate">
                      {sec.subtitle}
                    </p>
                  </div>
                </div>
                <span className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-[#5B6580] shrink-0">
                  {isOpen ? (
                    <FiChevronUp className="w-4 h-4" />
                  ) : (
                    <FiChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100">
                  {sec.key === "highlights" && (
                    <div className="space-y-2.5 pt-3">
                      {highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3.5 p-3 rounded-xl bg-[#F7F8FC] border border-slate-100"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#101C49]">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.key === "itinerary" && (
                    <div className="pt-3 space-y-2 text-xs sm:text-sm text-[#5B6580] leading-relaxed">
                      <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#101C49]">
                        {trip.timeFrom && <span>{dict.departure}: {trip.timeFrom}</span>}
                        {trip.timeFrom && durationText && <span>|</span>}
                        {durationText && <span>{dict.duration}: {durationText}</span>}
                      </div>
                      {trip.description?.trim() && (
                        <p className="whitespace-pre-line">{trip.description}</p>
                      )}
                    </div>
                  )}

                  {sec.key === "inclusions" && (
                    <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {includes.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                            {dict.whatsIncluded}
                          </h4>
                          {includes.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#5B6580]"
                            >
                              <FiCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {excludes.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600">
                            {dict.whatsNotIncluded}
                          </h4>
                          {excludes.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[#5B6580]"
                            >
                              <FiX className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {sec.key === "bring" && (
                    <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {whatToBring.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101C49] bg-[#F7F8FC] rounded-xl px-3.5 py-2.5 border border-slate-100"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#1A3399] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
