"use client";

import React from "react";
import { FiLoader } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightContactStepProps {
  email: string;
  onEmailChange: (val: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  specialRequests: string;
  onSpecialRequestsChange: (val: string) => void;
  agreeTerms: boolean;
  onAgreeTermsChange: (val: boolean) => void;
  onClear: () => void;
  isSubmitting: boolean;
}

export default function FlightContactStep({
  email,
  onEmailChange,
  phone,
  onPhoneChange,
  specialRequests,
  onSpecialRequestsChange,
  agreeTerms,
  onAgreeTermsChange,
  onClear,
  isSubmitting,
}: FlightContactStepProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          3
        </span>
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.step4Title}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {t.step4Subtitle}
          </p>
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
            {t.emailLabel} *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FC] border border-slate-200/80 text-xs font-semibold text-[#101C49] placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
            {t.phoneLabel} *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder={t.phonePlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FC] border border-slate-200/80 text-xs font-semibold text-[#101C49] placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399]"
          />
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.specialRequestsLabel}
        </label>
        <textarea
          rows={3}
          value={specialRequests}
          onChange={(e) => onSpecialRequestsChange(e.target.value)}
          placeholder={t.specialRequestsPlaceholder}
          className="w-full px-4 py-3 rounded-xl bg-[#F7F8FC] border border-slate-200/80 text-xs font-medium text-[#101C49] placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399] resize-y"
        />
      </div>

      {/* Consent Checkbox */}
      <label className="flex items-start gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          required
          checked={agreeTerms}
          onChange={(e) => onAgreeTermsChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded accent-[#1A3399] cursor-pointer"
        />
        <span className="text-xs text-[#5B6580] leading-relaxed">
          {t.agreeTerms}
        </span>
      </label>

      {/* Bottom Action Bar */}
      <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-full border border-slate-200/90 bg-white text-xs font-bold text-[#101C49] hover:bg-slate-50 transition-colors cursor-pointer"
        >
          {t.clearForm}
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1A3399] hover:bg-[#101C49] text-white text-xs font-bold shadow-sm transition-all disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <FiLoader className="w-4 h-4 animate-spin text-[#FDE61A]" />
              <span>{t.submitting}</span>
            </>
          ) : (
            <>
              <span>{t.submitRequest}</span>
              <img
                src="/Flights/Vector.svg"
                alt=""
                width={11}
                height={11}
                className="w-3 h-3 brightness-0 invert"
              />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
