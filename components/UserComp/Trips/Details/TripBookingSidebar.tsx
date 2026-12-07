"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiCheck, FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { TripApiItem } from "@/models/trip";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { useCartStore } from "@/features/cart/useCartStore";
import { useMatchPrivateVehicleTransfersQuery } from "@/features/privateVehicles/usePrivateVehicleTransfers";
import { useSettingsMap } from "@/features/settings/useSettings";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import TripDatePicker from "@/components/UserComp/Common/TripDatePicker";
import {
  isDateAvailableForTrip,
  getAvailableDaysText,
  getDayNameForDate,
} from "@/shared/utils/tripAvailability";
import { TripGuestStepper } from "./TripGuestStepper";
import TripOnContactNotice from "./TripOnContactNotice";
import TripPriceBreakdownRows from "./TripPriceBreakdownRows";
import TripSidebarSelectedServices from "./TripSidebarSelectedServices";
import { toast } from "sonner";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface TripBookingSidebarProps {
  trip: TripApiItem;
  leaveDate: string;
  onDateChange: (date: string) => void;
  noAdult: number;
  onAdultChange: (count: number) => void;
  noChild: number;
  onChildChange: (count: number) => void;
  noInf: number;
  onInfChange: (count: number) => void;
  selectedServices: ServiceApiItem[];
  onRemoveService: (serviceId: number) => void;
  locale: string;
  dict: Dictionary["tripDetails"];
}

export const TripBookingSidebar: React.FC<TripBookingSidebarProps> = ({
  trip,
  leaveDate,
  onDateChange,
  noAdult,
  onAdultChange,
  noChild,
  onChildChange,
  noInf,
  onInfChange,
  selectedServices,
  onRemoveService,
  locale,
  dict,
}) => {
  const router = useRouter();
  const addCustomConfiguredTrip = useCartStore((s) => s.addCustomConfiguredTrip);
  const { getValue } = useSettingsMap();
  const { dictionary } = useLocale();
  const td = dictionary.tripDetails;
  const tw = td.whatsapp;
  const tc = dictionary.tripsPage.card;
  const whatsappNumber = getValue("contact.whatsapp").replace(/\D/g, "") || "201004829104";
  const d = dict as unknown as Record<string, string>;

  const isOnContact = (trip.adultPrice ?? 0) <= 0;
  const isPrivate = trip.categoryName?.trim().toLowerCase().includes("private");
  const totalPersons = Math.max(1, noAdult + noChild);

  const { data: matchedTransfers } = useMatchPrivateVehicleTransfersQuery(
    isPrivate ? trip.id : null,
    totalPersons
  );
  const privateTransfer = isPrivate && matchedTransfers?.[0] ? matchedTransfers[0] : null;
  const transferPrice = privateTransfer ? Number(privateTransfer.price || 0) : 0;

  const adultPrice = trip.adultPrice ?? 0;
  const childPrice = trip.childPrice ?? 0;
  const infantPrice = trip.infPrice ?? 0;

  const adultTotal = isOnContact ? 0 : noAdult * adultPrice;
  const childTotal = isOnContact ? 0 : noChild * childPrice;
  const infantTotal = isOnContact ? 0 : noInf * infantPrice;

  const servicesTotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + (s.adultPrice ?? 0), 0),
    [selectedServices]
  );

  const grandTotal = adultTotal + childTotal + infantTotal + transferPrice + servicesTotal;
  const currencyCode = (trip.currencyName || "EUR").toUpperCase();
  const currencySymbol =
    currencyCode === "USD" ? "$" : currencyCode === "GBP" ? "£" : "€";

  const primaryImage =
    trip.images?.find((img) => img.isPrimary)?.imageUrl ||
    trip.images?.[0]?.imageUrl ||
    "";
  const imageSrc = primaryImage ? resolveApiImageUrl(primaryImage) : "";

  const whatsappUrl = useMemo(() => {
    const lines = [
      tw.greeting,
      `*${tw.tripLabel}* ${trip.name}`,
      `*${tw.typeLabel}* ${isPrivate ? tc.categoryPrivate : tc.categoryGroup}`,
      `*${tw.dateLabel}* ${leaveDate || tw.notChosenYet}`,
      `*${tw.guestsLabel}* ${noAdult} ${tw.adults}, ${noChild} ${tw.children}, ${noInf} ${tw.infants}`,
    ];
    if (isPrivate && privateTransfer) {
      lines.push(`*${tw.privateTransferLabel}* ${privateTransfer.vehicleName} (${transferPrice} €)`);
    }
    if (selectedServices.length > 0) {
      lines.push(`*${tw.extraServicesLabel}* ${selectedServices.map((s) => s.name).join(", ")}`);
    }
    lines.push(tw.closing);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [trip.name, isPrivate, leaveDate, noAdult, noChild, noInf, privateTransfer, transferPrice, selectedServices, whatsappNumber, tw, tc]);

  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const isDateValid = isDateAvailableForTrip(leaveDate, trip.availableDays);
  const availableDaysText = getAvailableDaysText(trip.availableDays);
  const selectedDayName = getDayNameForDate(leaveDate);

  const handleBookNow = () => {
    if (!leaveDate) {
      toast.error(dict.selectDatePrompt || "Please select a travel date before booking.");
      return;
    }
    if (!isDateValid) {
      toast.error(
        td.notOperatingToast
          .replace("{name}", trip.name)
          .replace("{day}", selectedDayName)
          .replace("{days}", availableDaysText)
      );
      return;
    }
    if (noAdult < 1) {
      toast.error(dict.minOneAdult || "At least one adult is required.");
      return;
    }

    addCustomConfiguredTrip({
      trip,
      leaveDate,
      noAdult,
      noChild,
      noInf,
      serviceIds: selectedServices.map((s) => s.id),
      selectedServices: selectedServices.map((s) => ({
        id: s.id,
        name: s.name,
        adultPrice: s.adultPrice,
        childPrice: s.childPrice,
        infPrice: s.infPrice,
      })),
      transferPrice: isPrivate ? transferPrice : undefined,
      transferVehicleName: isPrivate ? privateTransfer?.vehicleName : undefined,
    });

    toast.success(dict.bookingAddedSuccess || "Trip added to your booking!");
    router.push(`/${locale}/cart`);
  };

  return (
    <div className="sticky top-24 bg-white rounded-[28px] p-6 border border-[#E3E8F5] space-y-5 font-sans">
      <h2 className="font-heading text-[26px] font-bold text-[#101C49]">
        {dict.bookingSummary}
      </h2>

      {/* Trip Thumbnail & Name */}
      <div className="flex items-center justify-between gap-3 p-2 bg-[#F7F8FC] w-full min-h-20 rounded-[16px]">
        <div className="relative w-12 h-12 shrink-0 rounded-[8px] overflow-hidden bg-slate-100">
          {imageSrc ? (
            <Image src={imageSrc} alt={trip.name || "Trip"} fill className="object-cover rounded-[8px]" />
          ) : (
            <NoImagesPlaceholder compact />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-sans text-[12px]  font-extrabold text-[#101C49] line-clamp-3">
            {trip.name}
          </h3>
          {(trip.destinationInfo?.name || trip.destination) && (
            <p className="text-[12px] text-[#5B6580] line-clamp-3">
              {trip.destinationInfo?.name || trip.destination}
            </p>
          )}
        </div>
      </div>

      {/* Date Picker */}
      <div className="space-y-2">
        <div className="font-sans text-[11px] font-extrabold  text-[#101C49] uppercase tracking-wider">
          {dict.selectDate}
        </div>
        <TripDatePicker
          value={leaveDate}
          onChange={onDateChange}
          availableDays={trip.availableDays}
          minDate={todayStr}
        />
        <div className="flex items-center gap-1.5 text-[11px] text-[#1A3399] font-semibold">
          <FiCheck className="w-3.5 h-3.5 shrink-0"/>
          <span>{d.freeCancellationShort || "Free cancellation available"}</span>
        </div>
        {!isDateValid && (
          <div className="flex items-start gap-1.5 p-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] text-amber-900">
            <FiAlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <span>
              {td.notOperatingOn} {selectedDayName}. {td.operatingDaysLabel}{" "}
              <strong>{availableDaysText}</strong>.
            </span>
          </div>
        )}
      </div>

      {/* Guests Stepper */}
      <TripGuestStepper
        noAdult={noAdult}
        onAdultChange={onAdultChange}
        adultPrice={adultPrice}
        noChild={noChild}
        onChildChange={onChildChange}
        childPrice={childPrice}
        noInf={noInf}
        onInfChange={onInfChange}
        infantPrice={infantPrice}
        dict={dict}
      />

      {/* Selected Services */}
      <TripSidebarSelectedServices
        selectedServices={selectedServices}
        onRemoveService={onRemoveService}
        currencySymbol={currencySymbol}
        dict={dict}
      />

      {isOnContact ? (
        <TripOnContactNotice whatsappUrl={whatsappUrl} dict={dict} />
      ) : (
        <>
          {/* Price Breakdown */}
          <TripPriceBreakdownRows
            isOnContact={isOnContact}
            noAdult={noAdult}
            adultPrice={adultPrice}
            adultTotal={adultTotal}
            noChild={noChild}
            childPrice={childPrice}
            childTotal={childTotal}
            noInf={noInf}
            infantPrice={infantPrice}
            infantTotal={infantTotal}
            isPrivate={isPrivate}
            transferPrice={transferPrice}
            vehicleName={privateTransfer?.vehicleName}
            servicesTotal={servicesTotal}
            discountAmount={0}
            currencySymbol={currencySymbol}
            dict={dict}
          />

          {/* Total Price Box */}
          {grandTotal > 0 && (
            <div className="rounded-2xl bg-[#F7F8FC] px-4 py-3.5  flex items-center justify-between border border-[#E3E8F5]">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#101C49]">
                {dict.totalPrice}
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#101C49]">
                {currencySymbol}
                {grandTotal.toFixed(0)}
              </span>
            </div>
          )}

          {/* Proceed to Book CTA */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={handleBookNow}
            className="w-full py-3.5 px-6 rounded-full bg-[#FDE61A] hover:bg-[#ebd415] text-[#101C49] font-extrabold text-sm tracking-wide hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{dict.proceedToBook}</span>
            <FiArrowRight className="text-base" />
          </motion.button>

          {/* Disclaimer */}
          <p className="text-[11px] text-center text-[#5B6580] leading-relaxed">
            {dict.freeCancellationNotice}
          </p>
        </>
      )}
    </div>
  );
};

export default TripBookingSidebar;
