"use client";

import { FiDollarSign, FiPlus, FiTrash2 } from "react-icons/fi";
import { DivingCoursePriceItem } from "@/models/divingCourse";

interface DivingCoursePricesEditorProps {
  prices: DivingCoursePriceItem[];
  onChange: (prices: DivingCoursePriceItem[]) => void;
}

export default function DivingCoursePricesEditor({
  prices,
  onChange,
}: DivingCoursePricesEditorProps) {
  const handleAdd = () => {
    onChange([...prices, { key: "", amount: 0 }]);
  };

  const handleRemove = (index: number) => {
    onChange(prices.filter((_, idx) => idx !== index));
  };

  const handleUpdate = (
    index: number,
    field: keyof DivingCoursePriceItem,
    value: string | number
  ) => {
    const next = prices.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    onChange(next);
  };

  return (
    <div className="space-y-3 rounded-2xl border border-gray-200 bg-[#FAF7F2]/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-bold text-[#101C49] flex items-center gap-1.5">
            <FiDollarSign className="w-3.5 h-3.5 text-[#101C49]" />
            <span>Where Every Dollar Goes (Price Breakdown)</span>
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Add breakdown items (name and amount per diver). If left empty, a single item using the course name and base price is sent.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#101C49] text-white text-[11px] font-bold hover:bg-[#101C49]/90 transition cursor-pointer shrink-0"
        >
          <FiPlus className="w-3.5 h-3.5 text-[#FDE61A]" />
          <span>Add Price</span>
        </button>
      </div>

      {prices.length > 0 && (
        <div className="space-y-2">
          {prices.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white p-2.5 rounded-xl border border-gray-200"
            >
              <div className="flex-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">
                  Breakdown Item Name
                </label>
                <input
                  type="text"
                  value={item.key}
                  onChange={(e) => handleUpdate(idx, "key", e.target.value)}
                  placeholder="e.g. Diving Tools & Full Scuba Gear Rental"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49] font-medium"
                />
              </div>
              <div className="w-full sm:w-36">
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.amount || ""}
                  onChange={(e) =>
                    handleUpdate(idx, "amount", parseFloat(e.target.value) || 0)
                  }
                  placeholder="0.00"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-hidden focus:border-[#101C49] font-semibold"
                />
              </div>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                aria-label="Remove price item"
                className="self-end sm:self-end p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
