"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCreateHotelBookingMutation } from "@/features/hotels/useHotelBookings";
import { useHotelRoomSelection } from "@/features/hotels/useHotelRoomSelection";
import { useRatePlansQuery } from "@/features/hotels/useRatePlans";
import {
  useHotelViewsQuery,
  useRoomPlansQuery,
} from "@/features/hotels/useRoomPlans";
import {
  HotelApiItem,
  HotelRatePlanApiItem,
  HotelViewSimpleItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import HotelRoomSelectionStep from "./HotelRoomSelectionStep";
import HotelGuestDetailsStep, { GuestDetailsState } from "./HotelGuestDetailsStep";
import HotelReservationSummarySidebar from "./HotelReservationSummarySidebar";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface HotelBookingEngineProps {
  hotel: HotelApiItem;
  leftTopContent?: React.ReactNode;
}

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function HotelBookingEngine({
  hotel,
  leftTopContent,
}: HotelBookingEngineProps) {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const te = dictionary.accommodation.detail.errors;
  const intlFallback = dictionary.accommodation.bookingCard.internationalFallback;

  const ratePlansQuery = useRatePlansQuery(
    { HotelId: hotel.id, Language: locale },
    Boolean(hotel.id)
  );
  const roomPlansQuery = useRoomPlansQuery(locale);
  const hotelViewsQuery = useHotelViewsQuery(hotel.id, locale);

  const availableRatePlans: HotelRatePlanApiItem[] = useMemo(() => {
    const live = ratePlansQuery.data;
    if (live && live.length > 0) return live;
    if (hotel.ratePlans && hotel.ratePlans.length > 0) return hotel.ratePlans;
    return [];
  }, [ratePlansQuery.data, hotel.ratePlans]);

  const availableRoomPlans: RoomPlanApiItem[] = useMemo(
    () => roomPlansQuery.data || [],
    [roomPlansQuery.data]
  );

  const availableViews: HotelViewSimpleItem[] = useMemo(() => {
    const live = hotelViewsQuery.data;
    if (live && live.length > 0) return live;
    if (hotel.hotelViews && hotel.hotelViews.length > 0) return hotel.hotelViews;
    return [];
  }, [hotelViewsQuery.data, hotel.hotelViews]);

  const {
    selectedRooms,
    handleAddRoom,
    handleRemoveRoom,
    handleUpdateOccupancy,
    handleUpdateRoomPlan,
    handleUpdateRatePlan,
    handleUpdateRoomView,
  } = useHotelRoomSelection(
    availableRoomPlans,
    availableRatePlans,
    availableViews
  );

  const [guestDetails, setGuestDetails] = useState<GuestDetailsState>({
    checkInDate: getTomorrowDateString(),
    nightsCount: 1,
    fullName: "",
    email: "",
    whatsApp: "",
    nationality: "",
    specialRequests: "",
  });

  const createBookingMutation = useCreateHotelBookingMutation();

  const handleChangeField = <K extends keyof GuestDetailsState>(
    field: K,
    value: GuestDetailsState[K]
  ) => {
    setGuestDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedRooms.length === 0) {
      toast.error(te.addOneRoom);
      return;
    }

    for (let i = 0; i < selectedRooms.length; i++) {
      const r = selectedRooms[i];
      if (!r.roomPlanId) {
        toast.error(te.selectRoomType.replace("{num}", String(i + 1)));
        return;
      }
      if (availableRatePlans.length > 0 && !r.ratePlanId) {
        toast.error(te.selectRoomType.replace("{num}", String(i + 1)));
        return;
      }
      if (availableViews.length > 0 && !r.roomViewId) {
        toast.error(te.selectRoomType.replace("{num}", String(i + 1)));
        return;
      }
      if (r.adults < 1 || r.adults > Math.max(1, r.maxAdultPerson || 1)) {
        toast.error(
          te.adultCapacity
            .replace("{num}", String(i + 1))
            .replace("{name}", r.roomPlanName || "")
            .replace("{max}", String(r.maxAdultPerson || 1))
        );
        return;
      }
      if (r.children < 0 || r.infants < 0) {
        toast.error(te.negativeGuests.replace("{num}", String(i + 1)));
        return;
      }
    }

    const tomorrowStr = getTomorrowDateString();
    if (!guestDetails.checkInDate || guestDetails.checkInDate < tomorrowStr) {
      toast.error(te.checkInTomorrow);
      return;
    }

    if (
      !guestDetails.fullName.trim() ||
      !guestDetails.email.trim() ||
      !guestDetails.whatsApp.trim() ||
      !guestDetails.nationality.trim()
    ) {
      toast.error(te.fillGuestDetails);
      return;
    }

    const totalAdults = selectedRooms.reduce((acc, r) => acc + r.adults, 0);
    const totalChildren = selectedRooms.reduce((acc, r) => acc + r.children, 0);
    const totalInfants = selectedRooms.reduce((acc, r) => acc + r.infants, 0);

    try {
      const created = await createBookingMutation.mutateAsync({
        hotelId: hotel.id,
        name: guestDetails.fullName.trim(),
        email: guestDetails.email.trim(),
        whatsApp: guestDetails.whatsApp.trim(),
        nationality: guestDetails.nationality.trim() || intlFallback,
        adults: Math.max(1, totalAdults),
        children: Math.max(0, totalChildren),
        infants: Math.max(0, totalInfants),
        nightsCount: Math.max(1, guestDetails.nightsCount),
        bookingDate: guestDetails.checkInDate
          ? new Date(guestDetails.checkInDate).toISOString()
          : new Date().toISOString(),
        rooms: selectedRooms.map((r) => ({
          ratePlanId: Number(r.ratePlanId),
          roomPlanId: Number(r.roomPlanId),
          roomViewId: Number(r.roomViewId),
          numberOfAdults: Math.max(1, r.adults),
          numberOfChildren: Math.max(0, r.children),
          numberOfInfants: Math.max(0, r.infants),
        })),
      });

      toast.success(te.confirmSuccess);

      const params = new URLSearchParams({
        type: "hotel",
        id: String(created?.id || ""),
        hotel: hotel.name,
        location: hotel.location,
        checkIn: guestDetails.checkInDate,
        nights: String(guestDetails.nightsCount),
        rooms: String(selectedRooms.length),
        adults: String(totalAdults),
        children: String(totalChildren),
        infants: String(totalInfants),
        plan: selectedRooms[0]?.ratePlanName || selectedRooms[0]?.roomPlanName || "",
        name: guestDetails.fullName.trim(),
      });

      router.push(`/${locale}/booking-success?${params.toString()}`);
    } catch (err) {
      toast.error(extractErrorMessage(err, te.confirmFallback));
    }
  };

  return (
    <div
      id="booking-section"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-6 relative"
    >
      <div className="lg:col-span-8 space-y-8">
        {leftTopContent}
        <HotelRoomSelectionStep
          availableRoomPlans={availableRoomPlans}
          availableRatePlans={availableRatePlans}
          availableViews={availableViews}
          selectedRooms={selectedRooms}
          onAddRoom={handleAddRoom}
          onRemoveRoom={handleRemoveRoom}
          onUpdateOccupancy={handleUpdateOccupancy}
          onUpdateRoomPlan={handleUpdateRoomPlan}
          onUpdateRatePlan={handleUpdateRatePlan}
          onUpdateRoomView={handleUpdateRoomView}
        />

        <HotelGuestDetailsStep
          details={guestDetails}
          isSubmitting={createBookingMutation.isPending}
          canSubmit={selectedRooms.length > 0}
          onChangeField={handleChangeField}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="lg:col-span-4 relative h-full">
        <HotelReservationSummarySidebar
          hotel={hotel}
          selectedRooms={selectedRooms}
          guestDetails={guestDetails}
        />
      </div>
    </div>
  );
}
