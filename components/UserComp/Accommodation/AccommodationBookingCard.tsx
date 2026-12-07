"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiCalendar, FiUsers, FiCheck } from "react-icons/fi";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCreateHotelBookingMutation } from "@/features/hotels/useHotelBookings";
import { useRatePlansQuery } from "@/features/hotels/useRatePlans";
import {
  useHotelViewsQuery,
  useRoomPlansQuery,
} from "@/features/hotels/useRoomPlans";
import { HotelApiItem } from "@/models/hotel";

interface AccommodationBookingCardProps {
  hotel: HotelApiItem;
}

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function AccommodationBookingCard({
  hotel,
}: AccommodationBookingCardProps) {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const bc = dictionary.accommodation.bookingCard;
  const minCheckIn = getTomorrowDateString();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsApp, setWhatsApp] = useState("");
  const [nationality, setNationality] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [nightsCount, setNightsCount] = useState(3);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const ratePlansQuery = useRatePlansQuery(
    { HotelId: hotel.id, Language: locale },
    Boolean(hotel.id)
  );
  const roomPlansQuery = useRoomPlansQuery(locale);
  const hotelViewsQuery = useHotelViewsQuery(hotel.id, locale);
  const createBookingMutation = useCreateHotelBookingMutation();

  const resolvedRatePlanId =
    Number(ratePlansQuery.data?.[0]?.id ?? hotel.ratePlans?.[0]?.id) || 0;
  const resolvedRoomPlanId = Number(roomPlansQuery.data?.[0]?.id) || 0;
  const resolvedRoomViewId =
    Number(hotelViewsQuery.data?.[0]?.id ?? hotel.hotelViews?.[0]?.id) || 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !whatsApp.trim()) {
      toast.error(bc.fillRequiredError);
      return;
    }

    try {
      const created = await createBookingMutation.mutateAsync({
        hotelId: hotel.id,
        name: name.trim(),
        email: email.trim(),
        whatsApp: whatsApp.trim(),
        nationality: nationality.trim() || bc.internationalFallback,
        adults: Math.max(1, adults),
        children: Math.max(0, children),
        infants: 0,
        nightsCount: Math.max(1, nightsCount),
        bookingDate: bookingDate
          ? new Date(bookingDate).toISOString()
          : new Date().toISOString(),
        rooms: [
          {
            ratePlanId: resolvedRatePlanId,
            roomPlanId: resolvedRoomPlanId,
            roomViewId: resolvedRoomViewId,
            numberOfAdults: Math.max(1, adults),
            numberOfChildren: Math.max(0, children),
            numberOfInfants: 0,
          },
        ],
      });

      toast.success(bc.successToast);
      setName("");
      setEmail("");
      setWhatsApp("");
      setNationality("");

      const params = new URLSearchParams({
        type: "hotel",
        id: String(created?.id || ""),
        hotel: hotel.name,
        location: hotel.location,
        checkIn: bookingDate,
        nights: String(nightsCount),
        rooms: "1",
        adults: String(adults),
        children: String(children),
        name: name.trim(),
      });
      router.push(`/${locale}/booking-success?${params.toString()}`);
    } catch {
      toast.error(bc.errorToast);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#101C49]/10 sticky top-24">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <span className="block font-sans text-xs font-bold uppercase tracking-widest text-[#FDE61A] mb-1">
          {bc.badge}
        </span>
        <h3 className="font-heading text-2xl font-bold text-[#101C49]">
          {bc.title}
        </h3>
        <p className="font-sans text-xs text-[#888888] mt-1">
          {bc.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
            {bc.fullNameLabel}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={bc.fullNamePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
            {bc.emailLabel}
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={bc.emailPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
              {bc.whatsappLabel}
            </label>
            <input
              type="tel"
              required
              value={whatsApp}
              onChange={(e) => setWhatsApp(e.target.value)}
              placeholder={bc.whatsappPlaceholder}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
              {bc.nationalityLabel}
            </label>
            <input
              type="text"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              placeholder={bc.nationalityPlaceholder}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1 flex items-center gap-1">
              <FiCalendar className="w-3 h-3 text-[#FDE61A]" />
              {bc.checkInLabel}
            </label>
            <input
              type="date"
              min={minCheckIn}
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
              {bc.nightsLabel}
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={nightsCount}
              onChange={(e) => setNightsCount(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1 flex items-center gap-1">
              <FiUsers className="w-3 h-3 text-[#FDE61A]" />
              {bc.adultsLabel}
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#101C49] uppercase mb-1">
              {bc.childrenLabel}
            </label>
            <input
              type="number"
              min={0}
              max={10}
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#101C49]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={createBookingMutation.isPending}
          className="w-full bg-[#101C49] hover:bg-[#FDE61A] hover:text-[#101C49] text-white font-sans font-bold text-xs sm:text-sm uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 text-center cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
        >
          {createBookingMutation.isPending ? (
            <span>{bc.sending}</span>
          ) : (
            <>
              <FiCheck className="w-4 h-4" />
              <span>{bc.submit}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
