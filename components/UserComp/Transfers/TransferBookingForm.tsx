"use client";

import { FiMapPin, FiRepeat } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { TransferLocationItem } from "@/models/transferLocation";

interface TransferBookingFormProps {
  fromLocations: TransferLocationItem[];
  toLocations: TransferLocationItem[];
  selectedFromId: string;
  selectedToId: string;
  onFromChange: (id: string) => void;
  onToChange: (id: string) => void;
  onSwapLocations: () => void;
  adults: number;
  childrenCount: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
  isRoundTrip: boolean;
  onTripTypeChange: (isRoundTrip: boolean) => void;
  onReset: () => void;
}

export default function TransferBookingForm({
  fromLocations,
  toLocations,
  selectedFromId,
  selectedToId,
  onFromChange,
  onToChange,
  onSwapLocations,
  adults,
  childrenCount,
  onAdultsChange,
  onChildrenChange,
  isRoundTrip,
  onTripTypeChange,
}: TransferBookingFormProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.bookingForm;
  const tr = dict.transfers as unknown as Record<string, string>;

  return (
    <section className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          1
        </span>
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {tr.bookingFormSubtitle ||
              "Select your pickup point, destination, passengers and journey type."}
          </p>
        </div>
      </div>

      {/* From & To Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.from} *
          </label>
          <div className="relative">
            <select
              value={selectedFromId}
              onChange={(e) => onFromChange(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer appearance-none"
            >
              <option value="" disabled>
                {t.selectFrom}
              </option>
              {fromLocations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
            <FiMapPin className="w-4 h-4 text-[#5B6580] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-semibold text-[#101C49]">
              {t.to} *
            </label>
            <button
              type="button"
              onClick={onSwapLocations}
              title={t.swap}
              aria-label={t.swap}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A3399] hover:text-[#101C49] transition-colors cursor-pointer"
            >
              <FiRepeat className="w-3 h-3" />
              <span>{t.swap}</span>
            </button>
          </div>
          <div className="relative">
            <select
              value={selectedToId}
              onChange={(e) => onToChange(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer appearance-none"
            >
              <option value="" disabled>
                {t.selectTo}
              </option>
              {toLocations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
            <FiMapPin className="w-4 h-4 text-[#5B6580] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Adults, Children & Trip Type Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.adults} *
          </label>
          <div className="flex items-center justify-between px-2.5 py-2 rounded-full border border-slate-200/80 bg-[#F7F8FC]">
            <button
              type="button"
              onClick={() => onAdultsChange(Math.max(1, adults - 1))}
              disabled={adults <= 1}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] disabled:opacity-40 cursor-pointer hover:bg-slate-50"
            >
              -
            </button>
            <span className="text-xs sm:text-sm font-bold text-[#101C49]">
              {adults}
            </span>
            <button
              type="button"
              onClick={() => onAdultsChange(Math.min(30, adults + 1))}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] cursor-pointer hover:bg-slate-50"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.children} *
          </label>
          <div className="flex items-center justify-between px-2.5 py-2 rounded-full border border-slate-200/80 bg-[#F7F8FC]">
            <button
              type="button"
              onClick={() => onChildrenChange(Math.max(0, childrenCount - 1))}
              disabled={childrenCount <= 0}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] disabled:opacity-40 cursor-pointer hover:bg-slate-50"
            >
              -
            </button>
            <span className="text-xs sm:text-sm font-bold text-[#101C49]">
              {childrenCount}
            </span>
            <button
              type="button"
              onClick={() => onChildrenChange(Math.min(20, childrenCount + 1))}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] cursor-pointer hover:bg-slate-50"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.transferType} *
          </label>
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#F7F8FC] border border-slate-200/80">
            <button
              type="button"
              onClick={() => onTripTypeChange(true)}
              className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer truncate ${
                isRoundTrip
                  ? "bg-[#1A3399] text-white shadow-xs"
                  : "text-[#5B6580] hover:text-[#101C49]"
              }`}
            >
              {t.roundTrip}
            </button>
            <button
              type="button"
              onClick={() => onTripTypeChange(false)}
              className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer truncate ${
                !isRoundTrip
                  ? "bg-[#1A3399] text-white shadow-xs"
                  : "text-[#5B6580] hover:text-[#101C49]"
              }`}
            >
              {t.oneWay}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
