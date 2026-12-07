"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiCheck, FiGrid } from "react-icons/fi";
import { HotelFacilityApiItem } from "@/models/hotel";
import { resolveIconComponent } from "@/shared/utils/iconRegistry";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface HotelFacilitiesGridProps {
  facilities?: HotelFacilityApiItem[];
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HotelFacilitiesGrid({
  facilities,
}: HotelFacilitiesGridProps) {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dictionary.accommodation.detail;

  if (!facilities || facilities.length === 0) return null;

  const displayFacilities = facilities;

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] space-y-6">
      {/* Section Header */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[#EAF0FC] text-[#101C49] flex items-center justify-center shrink-0">
          <FiGrid className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49]">
            {t.facilitiesHeading}
          </h2>
          {t.facilitiesSubtitle && (
            <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
              {t.facilitiesSubtitle}
            </p>
          )}
        </div>
      </div>

      {/* 2x2 Grid of Amenity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {displayFacilities.map((fac, idx) => {
          const IconComp = resolveIconComponent(fac.icon || fac.name);

          return (
            <motion.div
              key={fac.id || fac.name || idx}
              initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.08,
                ease: BRAND_EASE,
              }}
              className="bg-[#F7F8FC] rounded-[18px] p-5 border border-[#DCE5F9] space-y-3.5"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EAF0FC] text-[#101C49] flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#101C49]">
                  {fac.name}
                </h3>
              </div>

              {/* Verified Checklist */}
              {fac.values && fac.values.length > 0 && (
                <ul className="space-y-2 pt-1 font-sans text-xs sm:text-sm text-[#5B6580]">
                  {fac.values.map((val, vIdx) => (
                    <li key={vIdx} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-[#FDE61A] text-[#101C49] flex items-center justify-center shrink-0 mt-0.5">
                        <FiCheck className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="leading-snug">{val}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
