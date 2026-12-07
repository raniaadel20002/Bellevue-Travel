"use client";

import { FiMinus, FiPlus } from "react-icons/fi";
import { CartTripItem } from "@/models/cart";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface CartTravelerSteppersProps {
  item: CartTripItem;
  isOnContact: boolean;
  onUpdateTravelers: (
    counts: { noAdult?: number; noChild?: number; noInf?: number }
  ) => void;
}

export default function CartTravelerSteppers({
  item,
  isOnContact,
  onUpdateTravelers,
}: CartTravelerSteppersProps) {
  const { dictionary } = useLocale();
  const t = dictionary.cartPage;

  const rows = [
    {
      key: "adults",
      label: t?.adults || "Adults",
      price: item.adultPrice,
      count: item.noAdult,
      min: 1,
      onDec: () => onUpdateTravelers({ noAdult: Math.max(1, item.noAdult - 1) }),
      onInc: () => onUpdateTravelers({ noAdult: item.noAdult + 1 }),
    },
    {
      key: "children",
      label: t?.children || "Children",
      price: item.childPrice,
      count: item.noChild,
      min: 0,
      onDec: () => onUpdateTravelers({ noChild: Math.max(0, item.noChild - 1) }),
      onInc: () => onUpdateTravelers({ noChild: item.noChild + 1 }),
    },
    {
      key: "infants",
      label: t?.infants || "Infants",
      price: item.infPrice,
      count: item.noInf,
      min: 0,
      onDec: () => onUpdateTravelers({ noInf: Math.max(0, item.noInf - 1) }),
      onInc: () => onUpdateTravelers({ noInf: item.noInf + 1 }),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {rows.map((row) => (
        <div
          key={row.key}
          className="bg-[#F7F8FC] border border-slate-200/70 p-2.5 sm:p-3 rounded-xl flex items-center justify-between"
        >
          <div>
            <span className="text-xs font-bold text-[#101C49] block">
              {row.label}
            </span>
            <span className="text-[11px] text-[#5B6580]">
              {isOnContact
                ? t?.onContactShort || "On contact"
                : `€${row.price} ${t?.each || "each"}`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={row.onDec}
              disabled={row.count <= row.min}
              aria-label={`Decrease ${row.key}`}
              className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1A3399] disabled:opacity-30 cursor-pointer"
            >
              <FiMinus className="w-3 h-3" />
            </button>
            <span className="text-xs font-bold text-[#101C49] w-4 text-center">
              {row.count}
            </span>
            <button
              type="button"
              onClick={row.onInc}
              aria-label={`Increase ${row.key}`}
              className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1A3399] cursor-pointer"
            >
              <FiPlus className="w-3 h-3" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
