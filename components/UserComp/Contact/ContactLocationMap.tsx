"use client";

import { FiExternalLink } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useSettingsMap } from "@/features/settings/useSettings";

export default function ContactLocationMap() {
  const { dictionary } = useLocale();
  const { getValue } = useSettingsMap();
  const m = dictionary.contact.map;
  const mapDict = m as unknown as Record<string, string>;
  const mapEmbedUrl = getValue("contact.mapEmbedUrl");
  const mapExternalUrl = getValue("contact.mapExternalUrl");

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 lg:p-10 border border-[#E1E7E3] mt-8 sm:mt-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#101C49] tracking-tight leading-tight mb-1.5">
            {m.heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#888888]">
            {mapDict.subtitle ||
              "Visit us in Hurghada for face-to-face Service booking or any help"}
          </p>
        </div>

        <a
          href={mapExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-[18px] border border-[#E1E7E3] text-xs font-semibold text-[#101C49] hover:bg-slate-50 hover:border-[#1A3399] transition-colors"
        >
          <span>{mapDict.openInMaps || "Open in Google Maps"}</span>
          <FiExternalLink className="w-3.5 h-3.5 text-[#1A3399]" />
        </a>
      </div>

      {/* Real Interactive Map Container */}
      <div className="relative w-full aspect-[16/7] min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] rounded-[18px] sm:rounded-[24px] overflow-hidden border border-[#E1E7E3] bg-[#F8FAFC]">
        {/* Real Live Interactive Google Map Embed */}
        <iframe
          title="Hurghada Promenade Office Location on Google Maps"
          src={mapEmbedUrl}
          className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] border-0 "
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Floating Office Card Matching Figma
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 max-w-[280px] sm:max-w-[320px] bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-[16px] sm:rounded-[20px] shadow-lg border border-slate-200/80 pointer-events-auto">
          <span className="block font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#1A3399] mb-1">
            {mapDict.redSeaOffice || "RED SEA OFFICE"}
          </span>
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#101C49] leading-tight mb-1.5">
            {mapDict.branchTitle || "Hurghada Promenade Branch"}
          </h3>
          <p className="font-sans text-xs text-[#5B6580] leading-relaxed">
            {mapDict.branchAddress ||
              "Suite 402, Sea View Plaza, Promenade Road, Hurghada, Egypt"}
          </p>
        </div> */}
      </div>
    </div>
  );
}
