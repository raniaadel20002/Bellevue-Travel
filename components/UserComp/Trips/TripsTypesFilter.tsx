"use client";

interface TripTypeOption {
  id: number;
  name: string;
}

interface TripsTypesFilterProps {
  selectedTypeId?: number;
  tripTypes: TripTypeOption[];
  isLoading?: boolean;
  onChange: (typeId?: number) => void;
  title: string;
  allTripsLabel: string;
}

export default function TripsTypesFilter({
  selectedTypeId,
  tripTypes,
  isLoading = false,
  onChange,
  title,
  allTripsLabel,
}: TripsTypesFilterProps) {
  return (
    <div>
      <h3 className="font-sans font-bold text-base text-[#101C49] mb-3.5">
        {title}
      </h3>
      <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
        <label className="flex items-center gap-3 cursor-pointer text-sm font-medium font-sans text-[#101C49] hover:text-[#1A3399] transition-colors select-none">
          <input
            type="radio"
            name="trip-type"
            checked={selectedTypeId === undefined}
            onChange={() => onChange(undefined)}
            className="sr-only"
          />
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors shrink-0 ${
              selectedTypeId === undefined
                ? "border-2 border-[#1A3399] bg-white"
                : "border border-[#C9D3EC] bg-white"
            }`}
          >
            {selectedTypeId === undefined && (
              <div className="w-2.5 h-2.5 rounded-full bg-[#1A3399]" />
            )}
          </div>
          <span>{allTripsLabel}</span>
        </label>

        {isLoading ? (
          <div className="space-y-3 pt-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-5 h-5 rounded-full bg-slate-200 shrink-0" />
                <div className="h-4 bg-slate-200 rounded-sm w-32" />
              </div>
            ))}
          </div>
        ) : (
          tripTypes.map((type) => {
            const isSelected = selectedTypeId === type.id;
            return (
              <label
                key={type.id}
                className="flex items-center gap-3 cursor-pointer text-sm font-medium font-sans text-[#101C49] hover:text-[#1A3399] transition-colors select-none"
              >
                <input
                  type="radio"
                  name="trip-type"
                  checked={isSelected}
                  onChange={() => onChange(type.id)}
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
                <span>{type.name}</span>
              </label>
            );
          })
        )}
      </div>
    </div>
  );
}
