"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { FaCompass } from "react-icons/fa";
import { HotelApiItem } from "@/models/hotel";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { SelectedRoomItem } from "./HotelRoomSelectionStep";
import { GuestDetailsState } from "./HotelGuestDetailsStep";
import { LuKey } from "react-icons/lu";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface HotelReservationSummarySidebarProps {
  hotel: HotelApiItem;
  selectedRooms: SelectedRoomItem[];
  guestDetails: GuestDetailsState;
}

function formatDisplayDate(dateStr: string, locale: string, fallbackText: string): string {
  if (!dateStr) return fallbackText;
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(locale || "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function HotelReservationSummarySidebar({
  hotel,
  selectedRooms,
  guestDetails,
}: HotelReservationSummarySidebarProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const b = dictionary.accommodation.detail.booking;

  const primaryImg =
    hotel.images && hotel.images.length > 0
      ? resolveApiImageUrl(hotel.images[0].imageUrl)
      : "";

  const totalAdults = selectedRooms.reduce((acc, r) => acc + r.adults, 0);
  const totalChildren = selectedRooms.reduce((acc, r) => acc + r.children, 0);
  const totalInfants = selectedRooms.reduce((acc, r) => acc + r.infants, 0);

  return (
    <motion.aside
      initial={shouldReduce ? undefined : { opacity: 0, x: 14 }}
      animate={shouldReduce ? undefined : { opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] sticky top-28 self-start space-y-5"
    >
      {/* Header with LIVE STAY OVERVIEW badge */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <span className="block font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#5B6580] mb-1">
            {b.sidebarEyebrow}
          </span>
          <h3 className="font-heading text-2xl font-bold text-[#101C49]">
            {b.sidebarHeading}
          </h3>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#101C49] text-white flex items-center justify-center shrink-0">
          <LuKey className="w-4 h-4" />
        </div>
      </div>

      {/* Selected Rooms / Property Snippet List */}
      {selectedRooms.length > 0 ? (
        <div className="space-y-2.5">
          {selectedRooms.map((room) => (
            <div
              key={room.id}
              className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F8FC] border border-[#DCE5F9]"
            >
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-200">
                {primaryImg ? (
                  <Image
                    src={primaryImg}
                    alt={room.roomPlanName || hotel.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <NoImagesPlaceholder compact />
                )}
              </div>
              <div className="min-w-0">
                <h4 className="font-heading text-sm font-bold text-[#101C49] truncate">
                  {room.roomPlanName || hotel.name}
                </h4>
                <p className="font-sans text-[11px] text-[#5B6580] truncate">
                  {hotel.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F8FC] border border-[#DCE5F9]">
          <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-200">
            <Image
              src={primaryImg}
              alt={hotel.name}
              fill
              sizes="60px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <h4 className="font-heading text-base font-bold text-[#101C49] truncate">
              {hotel.name}
            </h4>
            <p className="font-sans text-xs text-[#5B6580] truncate">
              {hotel.location}
            </p>
          </div>
        </div>
      )}

      {/* Check-in & Duration Box */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[#F7F8FC] border border-[#DCE5F9] p-3.5 space-y-1">
          <span className="block text-[10px] font-bold text-[#5B6580] uppercase tracking-wider">
            {b.checkIn}
          </span>
          <span className="block text-xs sm:text-sm font-bold text-[#101C49]">
            {formatDisplayDate(guestDetails.checkInDate, locale, b.selectDate)}
          </span>
        </div>

        <div className="rounded-2xl bg-[#F7F8FC] border border-[#DCE5F9] p-3.5 space-y-1">
          <span className="block text-[10px] font-bold text-[#5B6580] uppercase tracking-wider">
            {b.stayDuration}
          </span>
          <span className="block text-xs sm:text-sm font-bold text-[#101C49]">
            {guestDetails.nightsCount}{" "}
            {guestDetails.nightsCount === 1 ? b.nightSingle : b.nightPlural}
          </span>
        </div>
      </div>

      {/* Aggregated Guests */}
      <div className="space-y-2">
        <span className="block text-[11px] font-bold text-[#5B6580] uppercase tracking-wider">
          {b.totalGuests}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#101C49] text-white text-xs font-bold">
            {totalAdults} {totalAdults === 1 ? b.adult : b.adults}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#EAF0FC] text-[#101C49] text-xs font-bold">
            {totalChildren} {totalChildren === 1 ? b.child : b.children}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#EAF0FC] text-[#101C49] text-xs font-bold">
            {totalInfants} {totalInfants === 1 ? b.infant : b.infants}
          </span>
        </div>
      </div>

      {/* Selected Rooms Breakdown */}
      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <span className="block text-[11px] font-bold text-[#5B6580] uppercase tracking-wider">
          {b.selectedPlans}
        </span>

        {selectedRooms.length === 0 ? (
          <p className="text-xs text-[#5B6580] italic py-2">
            {b.noRoomsSelected}
          </p>
        ) : (
          <div className="space-y-2">
            {selectedRooms.map((room, idx) => (
              <div
                key={room.id}
                className="p-3 rounded-xl bg-[#F7F8FC] border border-[#DCE5F9] space-y-1"
              >
                <div className="flex items-center justify-between text-xs font-bold text-[#101C49]">
                  <span className="truncate max-w-[220px]">
                    {idx + 1} {b.roomPlural} : {room.roomPlanName}
                    {room.ratePlanName ? ` - ${room.ratePlanName}` : ""}
                  </span>
                </div>
                <p className="text-[11px] text-[#5B6580]">
                  {room.adults} {b.adults}, {room.children} {b.children}, {room.infants} {b.infants}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Trust Guarantees */}
      <div className="pt-3 border-t border-slate-100 text-center font-sans text-[11px] text-[#5B6580] space-y-0.5">
        <p>{b.freeCancellation}</p>
        <p>• {b.instantConfirmation}</p>
      </div>
    </motion.aside>
  );
}
