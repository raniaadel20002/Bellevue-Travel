"use client";

import { Dictionary } from "@/features/i18n/i18nConfig";
import { useSettingsMap } from "@/features/settings/useSettings";

interface TripPricingCardProps {
  adultPrice: number;
  childPrice: number;
  infPrice: number;
  currencyName?: string;
  categoryName?: string;
  tripName?: string;
  dict: Dictionary["tripDetails"];
}

function formatSymbol(currencyName?: string): string {
  const c = (currencyName || "EUR").toUpperCase();
  if (c === "USD") return "$";
  if (c === "GBP") return "£";
  return "€";
}

export default function TripPricingCard({
  adultPrice,
  childPrice,
  infPrice,
  currencyName = "EUR",
  categoryName,
  tripName = "Trip",
  dict,
}: TripPricingCardProps) {
  const { getValue } = useSettingsMap();
  const whatsappNumber = getValue("contact.whatsapp").replace(/\D/g, "") || "201004829104";
  const isOnContact = Number(adultPrice) <= 0;
  const isPrivate = categoryName?.toLowerCase().includes("private");
  const symbol = formatSymbol(currencyName);
  const pricingDict = dict as unknown as Record<string, string>;

  const whatsappMessage = encodeURIComponent(
    `Hello! I would like to inquire about the full price for "${tripName}" (${isPrivate ? "Private" : "Group"}). Could you please provide details?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#E3E8F5] space-y-5 font-sans">
      {/* Header with Gold Divider */}
      <div className="flex items-center gap-4">
        <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#101C49] whitespace-nowrap">
          {dict.pricing}
        </h2>
        <span
          aria-hidden="true"
          className="flex-1 h-[1.5px] bg-[#FDE61A] rounded-full"
        />
      </div>

      {isOnContact ? (
        <div className="rounded-2xl border border-slate-200/80 bg-[#F7F8FC] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#101C49] text-white font-bold text-xs sm:text-sm">
              {dict.priceOnContact || "Price available on contact"}
            </span>
            {isPrivate && (
              <span className="text-xs font-semibold text-[#5B6580]">
                ({dict.privateTransfer || "Private Transfer"} +{" "}
                {dict.selectedServices || "Services"})
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#5B6580] leading-relaxed">
            {dict.whatsappFullPriceNotice ||
              "Please contact us on WhatsApp to know the full price."}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
          >
            <span>{dict.contactOnWhatsapp || "Contact on WhatsApp"}</span>
          </a>
        </div>
      ) : (
        /* Pricing Cards (hide items whose value is 0 or missing) */
        (() => {
          const hasAdult = Number(adultPrice) > 0;
          const hasChild = Number(childPrice) > 0;
          const hasInfant = Number(infPrice) > 0;
          const visibleCount =
            (hasAdult ? 1 : 0) + (hasChild ? 1 : 0) + (hasInfant ? 1 : 0);
          const colsClass =
            visibleCount === 1
              ? "sm:grid-cols-1"
              : visibleCount === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-3";

          return (
            <div className={`grid grid-cols-1 ${colsClass} gap-4 text-center`}>
              {/* Adults */}
              {hasAdult && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 space-y-1">
                  <span className="text-[12px] font-bold text-[#101C49] tracking-wider uppercase block">
                    {dict.adults}
                  </span>
                  <div className="text-[#101C49] flex items-baseline justify-center gap-1">
                    <span className="text-xl sm:text-2xl font-extrabold">
                      {symbol}
                      {Number(adultPrice).toFixed(0)}
                    </span>
                    <span className="text-xs text-[#5B6580] font-medium">
                      {dict.person}
                    </span>
                  </div>
                  <span className="block text-[11px] text-[#5B6580]">
                    {pricingDict.adultsAge || "13+ years"}
                  </span>
                </div>
              )}

              {/* Child */}
              {hasChild && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 space-y-1">
                  <span className="text-[12px] font-bold text-[#101C49] tracking-wider uppercase block">
                    {dict.child}
                  </span>
                  <div className="text-[#101C49] flex items-baseline justify-center gap-1">
                    <span className="text-xl sm:text-2xl font-extrabold">
                      {symbol}
                      {Number(childPrice).toFixed(0)}
                    </span>
                    <span className="text-xs text-[#5B6580] font-medium">
                      {dict.person}
                    </span>
                  </div>
                  <span className="block text-[11px] text-[#5B6580]">
                    {pricingDict.childAge || "6 - 12 years"}
                  </span>
                </div>
              )}

              {/* Infant */}
              {hasInfant && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 space-y-1">
                  <span className="text-[12px] font-bold text-[#101C49] tracking-wider uppercase block">
                    {dict.infant}
                  </span>
                  <div className="text-[#101C49]">
                    <span className="text-xl sm:text-2xl font-extrabold">
                      {symbol}
                      {Number(infPrice).toFixed(0)}
                    </span>
                  </div>
                  <span className="block text-[11px] text-[#5B6580]">
                    {pricingDict.infantAge || "0 - 5 years"}
                  </span>
                </div>
              )}
            </div>
          );
        })()
      )}
    </div>
  );
}
