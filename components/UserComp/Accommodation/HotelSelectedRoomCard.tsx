"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiTrash2, FiPlus, FiMinus } from "react-icons/fi";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import { SelectedRoomItem } from "./HotelRoomSelectionStep";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface HotelSelectedRoomCardProps {
  room: SelectedRoomItem;
  index: number;
  availableRoomPlans: RoomPlanApiItem[];
  availableRatePlans: HotelRatePlanApiItem[];
  availableViews: HotelViewSimpleItem[];
  onRemoveRoom: (roomId: string) => void;
  onUpdateOccupancy: (
    roomId: string,
    field: "adults" | "children" | "infants",
    delta: number
  ) => void;
  onUpdateRoomPlan: (roomId: string, newRoomPlanId: number) => void;
  onUpdateRatePlan: (roomId: string, newPlanId: number) => void;
  onUpdateRoomView: (roomId: string, newViewId: number) => void;
  labels: {
    roomPrefix: string;
    remove: string;
    adult: string;
    children: string;
    infants: string;
    adultsAge: string;
    childAge: string;
    infantAge: string;
  };
}

export default function HotelSelectedRoomCard({
  room,
  index,
  availableRoomPlans,
  availableRatePlans,
  availableViews,
  onRemoveRoom,
  onUpdateOccupancy,
  onUpdateRoomPlan,
  onUpdateRatePlan,
  onUpdateRoomView,
  labels,
}: HotelSelectedRoomCardProps) {
  const { dictionary } = useLocale();
  const td = dictionary.accommodation.detail;
  const shouldReduce = useReducedMotion();
  const maxAdults = Math.max(1, room.maxAdultPerson || 1);

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      className="p-5 rounded-[18px] bg-[#F7F8FC] border border-[#DCE5F9] space-y-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-1">
          <span className="w-24 text-center px-3 py-1 rounded-full bg-[#FDE61A] text-[#101C49] text-[11px] font-bold shrink-0">
            {td.roomType}
          </span>
          <select
            value={room.roomPlanId}
            onChange={(e) => onUpdateRoomPlan(room.id, Number(e.target.value))}
            aria-label={`${td.selectRoomType} ${labels.roomPrefix}${index + 1}`}
            className="flex-1 min-w-0 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-[#DCE5F9] text-[11px] sm:text-sm font-semibold text-[#101C49] bg-white focus:outline-hidden focus:border-[#101C49]"
          >
            {availableRoomPlans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({td.maxLabel} {p.maxAdultPerson})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onRemoveRoom(room.id)}
          aria-label={`${td.removeRoom} ${labels.roomPrefix}${index + 1}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-white text-xs font-bold text-red-600 hover:bg-red-50 transition-colors self-end sm:self-center cursor-pointer"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
          <span>{labels.remove}</span>
        </button>
      </div>

      {availableRatePlans.length > 0 && (
        <div className="flex items-center gap-2.5">
          <span className="w-24 text-center px-3 py-1 rounded-full bg-[#FDE61A] text-[#101C49] text-[11px] font-bold shrink-0">
            {td.mealPlan}
          </span>
          <select
            value={room.ratePlanId}
            onChange={(e) => onUpdateRatePlan(room.id, Number(e.target.value))}
            aria-label={`${td.selectMealPlan} ${labels.roomPrefix}${index + 1}`}
            className="flex-1 min-w-0 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-[#DCE5F9] text-[11px] sm:text-sm font-semibold text-[#101C49] bg-white focus:outline-hidden focus:border-[#101C49]"
          >
            {availableRatePlans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {availableViews.length > 0 && (
        <div className="flex items-center gap-2.5">
          <span className="w-24 text-center px-3 py-1 rounded-full bg-[#FDE61A] text-[#101C49] text-[11px] font-bold shrink-0">
            {td.roomView}
          </span>
          <select
            value={room.roomViewId}
            onChange={(e) => onUpdateRoomView(room.id, Number(e.target.value))}
            aria-label={`${td.selectRoomView} ${labels.roomPrefix}${index + 1}`}
            className="flex-1 min-w-0 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-[#DCE5F9] text-[11px] sm:text-sm font-semibold text-[#101C49] bg-white focus:outline-hidden focus:border-[#101C49]"
          >
            {availableViews.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {(
          [
            {
              field: "adults" as const,
              title: labels.adult,
              age: `${labels.adultsAge} (${td.maxLabel} ${maxAdults})`,
              value: room.adults,
              min: 1,
              max: maxAdults,
            },
            {
              field: "children" as const,
              title: labels.children,
              age: labels.childAge,
              value: room.children,
              min: 0,
              max: undefined,
            },
            {
              field: "infants" as const,
              title: labels.infants,
              age: labels.infantAge,
              value: room.infants,
              min: 0,
              max: undefined,
            },
          ]
        ).map((item) => (
          <div
            key={item.field}
            className="p-3 rounded-xl bg-white border border-[#DCE5F9] flex items-center justify-between gap-2"
          >
            <div>
              <span className="block text-xs font-bold text-[#101C49]">{item.title}</span>
              <span className="block text-[10px] text-[#5B6580]">{item.age}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onUpdateOccupancy(room.id, item.field, -1)}
                disabled={item.value <= item.min}
                className="w-7 h-7 rounded-full bg-[#F7F8FC] border border-[#DCE5F9] flex items-center justify-center text-[#101C49] hover:bg-[#EAF0FC] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <FiMinus className="w-3 h-3" />
              </button>
              <span className="font-bold text-sm text-[#101C49] w-4 text-center">
                {item.value}
              </span>
              <button
                type="button"
                onClick={() => onUpdateOccupancy(room.id, item.field, 1)}
                disabled={item.max !== undefined && item.value >= item.max}
                className="w-7 h-7 rounded-full bg-[#F7F8FC] border border-[#DCE5F9] flex items-center justify-center text-[#101C49] hover:bg-[#EAF0FC] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <FiPlus className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
