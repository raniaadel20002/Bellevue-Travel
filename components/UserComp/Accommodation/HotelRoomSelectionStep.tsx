"use client";

import { AnimatePresence } from "framer-motion";
import { FiPlus, FiUsers } from "react-icons/fi";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import { useLocale } from "@/shared/providers/LocaleProvider";
import HotelSelectedRoomCard from "./HotelSelectedRoomCard";

export interface SelectedRoomItem {
  id: string;
  roomPlanId: number;
  roomPlanName: string;
  maxAdultPerson: number;
  ratePlanId: number;
  ratePlanName: string;
  roomViewId: number;
  roomViewName: string;
  adults: number;
  children: number;
  infants: number;
}

interface HotelRoomSelectionStepProps {
  availableRoomPlans: RoomPlanApiItem[];
  availableRatePlans: HotelRatePlanApiItem[];
  availableViews: HotelViewSimpleItem[];
  selectedRooms: SelectedRoomItem[];
  onAddRoom: (roomPlan: RoomPlanApiItem) => void;
  onRemoveRoom: (roomId: string) => void;
  onUpdateOccupancy: (
    roomId: string,
    field: "adults" | "children" | "infants",
    delta: number
  ) => void;
  onUpdateRoomPlan: (roomId: string, newRoomPlanId: number) => void;
  onUpdateRatePlan: (roomId: string, newPlanId: number) => void;
  onUpdateRoomView: (roomId: string, newViewId: number) => void;
}

export default function HotelRoomSelectionStep({
  availableRoomPlans,
  availableRatePlans,
  availableViews,
  selectedRooms,
  onAddRoom,
  onRemoveRoom,
  onUpdateOccupancy,
  onUpdateRoomPlan,
  onUpdateRatePlan,
  onUpdateRoomView,
}: HotelRoomSelectionStepProps) {
  const { dictionary } = useLocale();
  const b = dictionary.accommodation.detail.booking;
  const td = dictionary.tripDetails as unknown as Record<string, string>;

  return (
    <div className="space-y-8">
      {/* Card 1: Choose Your Rooms which suitable for you */}
      <div className="bg-white rounded-[24px] p-6 sm:p-8 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] space-y-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49]">
            {b.step1Heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-1">
            {b.step1Subheading}
          </p>
        </div>

        {availableRoomPlans.length === 0 ? (
          <div className="p-6 rounded-[18px] bg-[#F7F8FC] border border-[#DCE5F9] text-center space-y-2">
            <p className="font-heading text-lg font-bold text-[#101C49]">
              {b.plansInPrepTitle}
            </p>
            <p className="font-sans text-xs text-[#5B6580] max-w-md mx-auto leading-relaxed">
              {b.plansInPrepDesc}
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {availableRoomPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-5 rounded-[18px] bg-[#F7F8FC] border border-[#DCE5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#1A3399]/30 transition-all"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#EAF0FC] text-[#101C49] text-[11px] font-bold">
                      {plan.maxAdultPerson} • {plan.maxAdultPerson === 1 ? b.adult : b.adults}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#101C49]">
                    {plan.name}
                  </h3>
                  {plan.description && (
                    <p className="font-sans text-xs sm:text-sm text-[#5B6580] leading-relaxed max-w-2xl">
                      {plan.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onAddRoom(plan)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#101C49] text-white text-xs font-bold hover:bg-[#1A3399] transition-colors shrink-0 cursor-pointer self-start sm:self-center shadow-xs"
                >
                  <FiPlus className="w-3.5 h-3.5" />
                  <span>{b.addRoom}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Card 2: Your Selected Rooms */}
      {selectedRooms.length > 0 && (
        <div className="bg-white rounded-[20px] sm:rounded-[24px] p-4 sm:p-8 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] space-y-4 sm:space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
            <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#101C49] flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EAF0FC] text-[#101C49] flex items-center justify-center shrink-0">
                <FiUsers className="w-4 h-4" />
              </span>
              <span className="min-w-0">{b.selectedRoomsTitle}</span>
            </h3>

            <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#F7F8FC] text-[#101C49] text-[11px] sm:text-xs font-bold border border-[#DCE5F9] shrink-0">
              {selectedRooms.length} {selectedRooms.length === 1 ? b.roomSingle : b.roomPlural}
            </span>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {selectedRooms.map((room, index) => (
                <HotelSelectedRoomCard
                  key={room.id}
                  room={room}
                  index={index}
                  availableRoomPlans={availableRoomPlans}
                  availableRatePlans={availableRatePlans}
                  availableViews={availableViews}
                  onRemoveRoom={onRemoveRoom}
                  onUpdateOccupancy={onUpdateOccupancy}
                  onUpdateRoomPlan={onUpdateRoomPlan}
                  onUpdateRatePlan={onUpdateRatePlan}
                  onUpdateRoomView={onUpdateRoomView}
                  labels={{
                    roomPrefix: b.roomPrefix,
                    remove: b.remove,
                    adult: b.adult,
                    children: b.children,
                    infants: b.infants,
                    adultsAge: td.adultsAge || "13+ years",
                    childAge: td.childAge || "6 - 12 years",
                    infantAge: td.infantAge || "0 - 5 years",
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
