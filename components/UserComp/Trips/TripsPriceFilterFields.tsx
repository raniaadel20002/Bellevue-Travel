"use client";

import { FiTag } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TripsPriceFilterFieldsProps {
  label: string;
  toLabel: string;
  minPrice?: number;
  maxPrice?: number;
  onMinPriceChange: (val: number | undefined) => void;
  onMaxPriceChange: (val: number | undefined) => void;
}

export default function TripsPriceFilterFields({
  label,
  toLabel,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: TripsPriceFilterFieldsProps) {
  const { dictionary } = useLocale();
  const tf = dictionary.tripsPage.filters;
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-bold font-sans text-[#101C49] mb-2.5">
        <FiTag className="w-4 h-4 text-[#101C49] shrink-0" />
        <span>{label}</span>
      </label>
      <div className="flex items-center justify-between gap-2.5">
        <input
          type="number"
          min={0}
          placeholder={`€ ${tf.minPlaceholder}`}
          value={minPrice !== undefined ? minPrice : ""}
          onChange={(e) =>
            onMinPriceChange(e.target.value ? Number(e.target.value) : undefined)
          }
          className="w-[100px] sm:w-[105px] h-[48px] rounded-[14px] bg-white border border-[#C9D3EC] px-3.5 text-sm font-sans text-[#182B38] placeholder:text-[#182B38] focus:outline-none focus:border-[#1A3399] transition-colors"
        />
        <span className="text-sm font-sans font-semibold text-[#182B38] shrink-0">
          {toLabel}
        </span>
        <input
          type="number"
          min={0}
          placeholder={`€ ${tf.maxPlaceholder}`}
          value={maxPrice !== undefined ? maxPrice : ""}
          onChange={(e) =>
            onMaxPriceChange(e.target.value ? Number(e.target.value) : undefined)
          }
          className="w-[100px] sm:w-[105px] h-[48px] rounded-[14px] bg-white border border-[#C9D3EC] px-3.5 text-sm font-sans text-[#182B38] placeholder:text-[#182B38] focus:outline-none focus:border-[#1A3399] transition-colors"
        />
      </div>
    </div>
  );
}
