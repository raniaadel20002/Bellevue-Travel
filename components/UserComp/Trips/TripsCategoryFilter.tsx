"use client";

import { TripCategoryEnum } from "@/models/trip";

interface TripsCategoryFilterProps {
  category?: number;
  onChange: (category?: number) => void;
  title: string;
  allCategoriesLabel: string;
  privateLabel: string;
  groupLabel: string;
}

export default function TripsCategoryFilter({
  category,
  onChange,
  title,
  allCategoriesLabel,
  privateLabel,
  groupLabel,
}: TripsCategoryFilterProps) {
  const options = [
    { label: allCategoriesLabel, val: undefined },
    { label: privateLabel, val: TripCategoryEnum.Private },
    { label: groupLabel, val: TripCategoryEnum.Normal },
  ];

  return (
    <div>
      <h3 className="font-sans font-bold text-base text-[#101C49] mb-3.5">
        {title}
      </h3>
      <div className="space-y-3">
        {options.map((item, idx) => {
          const isSelected = category === item.val;
          return (
            <label
              key={idx}
              className="flex items-center gap-3 cursor-pointer text-sm font-medium font-sans text-[#101C49] hover:text-[#1A3399] transition-colors select-none"
            >
              <input
                type="radio"
                name="trip-category"
                checked={isSelected}
                onChange={() => onChange(item.val)}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                  isSelected
                    ? "border-2 border-[#1A3399] bg-white"
                    : "border border-[#C9D3EC] bg-white"
                }`}
              >
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1A3399]" />
                )}
              </div>
              <span>{item.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
