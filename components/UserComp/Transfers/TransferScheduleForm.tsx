"use client";

import { FiClock, FiMinus, FiPlus } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TransferScheduleFormProps {
  tripDate: string;
  tripTime: string;
  returnDate: string;
  returnTime: string;
  isRoundTrip: boolean;
  additionalHours: number;
  onTripDateChange: (val: string) => void;
  onTripTimeChange: (val: string) => void;
  onReturnDateChange: (val: string) => void;
  onReturnTimeChange: (val: string) => void;
  onAdditionalHoursChange: (val: number) => void;
}

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function TransferScheduleForm({
  tripDate,
  tripTime,
  returnDate,
  returnTime,
  isRoundTrip,
  additionalHours,
  onTripDateChange,
  onTripTimeChange,
  onReturnDateChange,
  onReturnTimeChange,
  onAdditionalHoursChange,
}: TransferScheduleFormProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.schedule;
  const tr = dict.transfers as unknown as Record<string, string>;
  const tomorrowStr = getTomorrowDateString();

  const hoursText =
    additionalHours === 0
      ? t.noExtraHours
      : additionalHours === 1
        ? t.oneHour
        : t.hours.replace("{count}", String(additionalHours));

  return (
    <section className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          3
        </span>
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {tr.scheduleSubtitle ||
              "Provide your scheduled landing or hotel pickup time."}
          </p>
        </div>
      </div>

      {/* Departure Schedule */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.tripDate} *
          </label>
          <input
            type="date"
            min={tomorrowStr}
            value={tripDate}
            onChange={(e) => onTripDateChange(e.target.value)}
            onClick={(e) => e.currentTarget.showPicker?.()}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.tripTime} *
          </label>
          <input
            type="time"
            value={tripTime}
            onChange={(e) => onTripTimeChange(e.target.value)}
            onClick={(e) => e.currentTarget.showPicker?.()}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer"
          />
        </div>
      </div>

      {/* Return Schedule (Round Trip) */}
      {isRoundTrip && (
        <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FDE61A] text-[#101C49] text-[10px] font-bold uppercase tracking-wider">
              {t.returnSection}
            </span>
            <span className="text-xs text-[#5B6580]">
              {t.returnDate} &amp; {t.returnTime}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#101C49]">
                {t.returnDate} *
              </label>
              <input
                type="date"
                min={tripDate || tomorrowStr}
                value={returnDate}
                onChange={(e) => onReturnDateChange(e.target.value)}
                onClick={(e) => e.currentTarget.showPicker?.()}
                required={isRoundTrip}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-white text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:border-[#1A3399] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#101C49]">
                {t.returnTime} *
              </label>
              <input
                type="time"
                value={returnTime}
                onChange={(e) => onReturnTimeChange(e.target.value)}
                onClick={(e) => e.currentTarget.showPicker?.()}
                required={isRoundTrip}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-white text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:border-[#1A3399] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Additional Waiting / Excursion Hours Stepper */}
      {isRoundTrip && (
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EAF0FC] text-[#1A3399] flex items-center justify-center shrink-0">
              <FiClock className="w-4 h-4" />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-bold text-[#101C49]">
                {t.additionalHours}
              </label>
              <p className="text-xs text-[#5B6580] mt-0.5">
                {t.additionalHoursHelp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onAdditionalHoursChange(Math.max(0, additionalHours - 1))
              }
              disabled={additionalHours <= 0}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] disabled:opacity-40 cursor-pointer hover:bg-slate-50 transition"
            >
              <FiMinus className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-28 text-center text-xs font-bold text-[#101C49] px-3 py-2 rounded-full bg-[#F7F8FC] border border-slate-200/80">
              {hoursText}
            </span>
            <button
              type="button"
              onClick={() =>
                onAdditionalHoursChange(Math.min(12, additionalHours + 1))
              }
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101C49] cursor-pointer hover:bg-slate-50 transition"
            >
              <FiPlus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
