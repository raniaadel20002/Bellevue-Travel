"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiCheck, FiImage, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface TripServicesSelectorProps {
  services: ServiceApiItem[];
  selectedServiceIds: number[];
  onToggleService: (service: ServiceApiItem) => void;
  currencyName?: string;
  dict: Dictionary["tripDetails"];
}

const FALLBACK_IMAGE = "/Trips/hero.jpg";

function formatSymbol(currencyName?: string): string {
  const c = (currencyName || "EUR").toUpperCase();
  if (c === "USD") return "$";
  if (c === "GBP") return "£";
  return "€";
}

export default function TripServicesSelector({
  services = [],
  selectedServiceIds = [],
  onToggleService,
  currencyName = "EUR",
  dict,
}: TripServicesSelectorProps) {
  const symbol = formatSymbol(currencyName);
  const [expandedServiceId, setExpandedServiceId] = useState<number | null>(
    null
  );
  const shouldReduce = useReducedMotion();

  if (!services || services.length === 0) return null;

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#E3E8F5] space-y-5 font-sans">
      {/* Section Header */}
      <div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49]">
          {dict.selectYourServices}
        </h2>
        <p className="text-xs sm:text-sm text-[#5B6580] mt-1">
          {dict.enhanceTripSubtitle}
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-3.5">
        {services.map((service) => {
          const isSelected = selectedServiceIds.includes(service.id);
          const isExpanded = expandedServiceId === service.id;
          const firstImg = service.images?.[0]?.imageUrl;
          const imageSrc = firstImg
            ? resolveApiImageUrl(firstImg)
            : FALLBACK_IMAGE;
          const validImages =
            service.images && service.images.length > 0 ? service.images : [];

          return (
            <div
              key={service.id}
              className={`rounded-[6px] border-2 transition-all overflow-hidden ${isSelected
                  ? "border-[#1A3399] bg-white shadow-xs"
                  : "border-2 border-[#1A3399]/50 bg-white hover:border-[#1A3399]/50"
                }`}
            >
              {/* Main Service Row */}
              <div
                onClick={() => onToggleService(service)}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3.5 sm:p-4 cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                  {/* Thumbnail & Gallery Link */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="relative w-20 h-14 sm:w-24 sm:h-16 rounded-[8px] overflow-hidden">
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={service.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.src.includes("/Trips/hero.jpg")) {
                              target.src = FALLBACK_IMAGE;
                            }
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50">
                          <FiImage className="w-5 h-5 text-slate-300" />
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedServiceId((prev) =>
                          prev === service.id ? null : service.id
                        );
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-[#1A3399] font-bold underline mt-1.5 cursor-pointer"
                    >
                      <span>
                        {isExpanded
                          ? dict.hideGallery || "Hide Gallery"
                          : dict.viewGallery || "View Gallery"}
                      </span>
                    </button>
                  </div>

                  {/* Service Info */}
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="font-heading text-[20px] font-bold text-[#101C49] leading-snug">
                      {service.name}
                    </h3>
                    <p
                      className={`text-[13px] text-[#5B6580] leading-relaxed ${isExpanded ? "" : "line-clamp-2"
                        }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Price & Checkbox */}
                <div className="flex items-center justify-end sm:justify-start gap-3.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <span className="font-bold text-base sm:text-lg text-[#101C49]">
                    {symbol}
                    {Number(service.adultPrice || 0).toFixed(0)}
                  </span>

                  <div
                    className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-colors ${isSelected
                        ? "bg-[#1A3399] border-[#1A3399] text-white"
                        : "border-slate-300 bg-white"
                      }`}
                  >
                    {isSelected && <FiCheck className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              </div>

              {/* Inline Gallery */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={
                      shouldReduce ? undefined : { opacity: 0, height: 0 }
                    }
                    animate={
                      shouldReduce ? undefined : { opacity: 1, height: "auto" }
                    }
                    exit={shouldReduce ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="border-t border-slate-100 bg-[#F7F8FC] px-4 py-3.5 sm:px-6 sm:py-4 overflow-hidden"
                  >
                    {validImages.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                        {validImages.map((img, i) => (
                          <div
                            key={img.id || i}
                            className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white"
                          >
                            <Image
                              src={resolveApiImageUrl(img.imageUrl)}
                              alt={`${service.name} photo ${i + 1}`}
                              fill
                              sizes="160px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#5B6580]">
                        {dict.noExtraImages || "No additional images available"}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
