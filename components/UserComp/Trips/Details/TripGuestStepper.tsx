"use client";

import React from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripGuestStepperProps {
  noAdult: number;
  onAdultChange: (count: number) => void;
  adultPrice: number;
  noChild: number;
  onChildChange: (count: number) => void;
  childPrice: number;
  noInf: number;
  onInfChange: (count: number) => void;
  infantPrice: number;
  dict: Dictionary["tripDetails"];
}

export const TripGuestStepper: React.FC<TripGuestStepperProps> = ({
  noAdult,
  onAdultChange,
  noChild,
  onChildChange,
  noInf,
  onInfChange,
  dict,
}) => {
  const d = dict as unknown as Record<string, string>;

  const rows = [
    {
      label: dict.adultsLabel,
      age: d.adultsAge || "13+ years",
      count: noAdult,
      min: 1,
      onChange: onAdultChange,
    },
    {
      label: dict.childrenLabel,
      age: d.childAge || "6-12 years",
      count: noChild,
      min: 0,
      onChange: onChildChange,
    },
    {
      label: dict.infantsLabel,
      age: d.infantAge || "0-5 years",
      count: noInf,
      min: 0,
      onChange: onInfChange,
    },
  ];

  return (
    <div className="space-y-2.5 font-sans">
      <div className="text-[11px] font-bold text-[#101C49] uppercase tracking-wider">
        {dict.guests}
      </div>

      <div>
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between py-2.5 first:pt-1 last:pb-1"
          >
            <div>
              <div className="text-[14px] font-extrabold text-[#101C49]">
                {row.label}
              </div>
              <div className="text-[12px] text-[#5B6580]">{row.age}</div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => row.onChange(Math.max(row.min, row.count - 1))}
                disabled={row.count <= row.min}
                className="w-7 h-7 rounded-full border border-[#101C49] flex items-center justify-center text-[#101C49] hover:bg-slate-50 disabled:opacity-30 transition-colors cursor-pointer"
              >
                <FiMinus className="font-extrabold" />
              </button>
              <span className="w-5 text-center font-extrabold text-base text-[#101C49]">
                {row.count}
              </span>
              <button
                type="button"
                onClick={() => row.onChange(row.count + 1)}
                className="w-7 h-7 rounded-full border border-[#101C49] flex items-center justify-center text-[#101C49] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <FiPlus className="font-extrabold" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
