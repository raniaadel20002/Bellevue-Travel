"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";
import Link from "next/link";
import {
  FiMapPin,
  FiTrash2,
  FiCalendar,
  FiTruck,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";
import { CartTripItem } from "@/models/cart";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import { calculateTripItemSubtotal } from "@/shared/utils/cartPricing";
import { useMatchPrivateVehicleTransfersQuery } from "@/features/privateVehicles/usePrivateVehicleTransfers";
import { useCartStore } from "@/features/cart/useCartStore";
import TripDatePicker from "@/components/UserComp/Common/TripDatePicker";
import {
  isDateAvailableForTrip,
  getAvailableDaysText,
  getDayNameForDate,
} from "@/shared/utils/tripAvailability";
import CartTravelerSteppers from "./CartTravelerSteppers";

interface CartItemCardProps {
  item: CartTripItem;
  onUpdateTravelers: (
    counts: { noAdult?: number; noChild?: number; noInf?: number }
  ) => void;
  onUpdateLeaveDate: (date: string) => void;
  onRemove: () => void;
}

export default function CartItemCard({
  item,
  onUpdateTravelers,
  onUpdateLeaveDate,
  onRemove,
}: CartItemCardProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.cartPage;
  const updateTransferPricing = useCartStore((s) => s.updateTransferPricing);
  const [imgSrc, setImgSrc] = useState(item.imageUrl || "");

  const isOnContact = (item.adultPrice || 0) <= 0;
  const isPrivate = item.categoryLabel === "Private";
  const totalPersons = Math.max(1, (item.noAdult || 0) + (item.noChild || 0));

  const { data: matchedTransfers } = useMatchPrivateVehicleTransfersQuery(
    isPrivate ? item.tripId : null,
    totalPersons
  );
  const privateTransfer =
    isPrivate && matchedTransfers && matchedTransfers.length > 0
      ? matchedTransfers[0]
      : null;

  useEffect(() => {
    if (isPrivate && privateTransfer) {
      const newPrice = Number(privateTransfer.price || 0);
      const newName = privateTransfer.vehicleName;
      if (
        item.transferPrice !== newPrice ||
        item.transferVehicleName !== newName
      ) {
        updateTransferPricing(item.tripId, newPrice, newName);
      }
    }
  }, [
    isPrivate,
    privateTransfer,
    item.tripId,
    item.transferPrice,
    item.transferVehicleName,
    updateTransferPricing,
  ]);

  const subtotal = calculateTripItemSubtotal(item);
  const detailsPath = buildTripDetailsPath(locale, item.tripId, item.name);
  const todayIso = new Date().toISOString().split("T")[0];

  const isDateValid = isDateAvailableForTrip(item.leaveDate, item.availableDays);
  const availableDaysLabel = getAvailableDaysText(item.availableDays);
  const selectedDayName = getDayNameForDate(item.leaveDate);

  return (
    <div
      className={`bg-white rounded-[24px] p-4 sm:p-6 shadow-[0px_4px_20px_rgba(16,28,73,0.05)] border ${
        !isDateValid ? "border-amber-300" : "border-slate-200/70"
      } flex flex-col md:flex-row gap-5 font-sans`}
    >
      {/* Trip Image & Ribbon */}
      <div className="relative w-full md:w-48 lg:w-52 h-52 md:h-auto shrink-0 rounded-[16px] overflow-hidden bg-slate-100">
        <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#101C49]/95 text-white text-[11px] font-semibold backdrop-blur-xs">
          {item.tripTypeName}
        </span>

        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 220px"
            className="object-cover"
            onError={() => setImgSrc("")}
          />
        ) : (
          <NoImagesPlaceholder />
        )}
      </div>

      {/* Main Details */}
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
            <span className="flex items-center gap-1.5 text-[#101C49] font-semibold">
              <FiMapPin className="w-3.5 h-3.5 text-[#1A3399] shrink-0" />
              <span>{item.destination}</span>
            </span>

            <span className="text-[#1A3399] font-semibold text-xs px-3 py-0.5 rounded-full bg-[#EAF0FC]">
              {item.categoryLabel}
            </span>
          </div>

          <Link
            href={detailsPath}
            className="hover:text-[#1A3399] transition-colors"
          >
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] leading-snug">
              {item.name}
            </h3>
          </Link>

          {isOnContact && (
            <div className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-[#FDE61A]/20 text-[#101C49] text-xs font-semibold">
              {t?.priceOnContact || "Price available on contact"}
            </div>
          )}
        </div>

        {/* Departure Date Selector */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-bold text-[#101C49]">
            <FiCalendar className="w-3.5 h-3.5 text-[#1A3399]" />
            <span>{t?.departureDate || "Departure date"}</span>
          </label>
          <TripDatePicker
            value={item.leaveDate}
            onChange={onUpdateLeaveDate}
            availableDays={item.availableDays}
            minDate={todayIso}
            className="w-full"
          />
          {!isDateValid && (
            <div className="flex items-start gap-1.5 p-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
              <FiAlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
              <span>
                {t.notOperatingOnItem.replace("{day}", selectedDayName)}{" "}
                <strong>{availableDaysLabel}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Travelers Steppers */}
        <CartTravelerSteppers
          item={item}
          isOnContact={isOnContact}
          onUpdateTravelers={onUpdateTravelers}
        />

        {/* Selected Services & Private Transfer Inclusions */}
        {((item.selectedServices && item.selectedServices.length > 0) ||
          (isPrivate && (item.transferPrice ?? 0) > 0)) && (
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
            {isPrivate && (item.transferPrice ?? 0) > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EAF0FC] text-[#1A3399] font-medium">
                <FiTruck className="w-3.5 h-3.5" />
                <span>
                  {t?.privateTransfer || "Private Transfer"}:{" "}
                  {item.transferVehicleName || "Vehicle"} (+&euro;
                  {item.transferPrice})
                </span>
              </span>
            )}
            {item.selectedServices?.map((srv) => (
              <span
                key={srv.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F8FC] text-[#101C49] font-medium border border-slate-200/70"
              >
                <FiCheck className="w-3.5 h-3.5 text-[#1A3399]" />
                <span>
                  {srv.name} (+&euro;{srv.adultPrice})
                </span>
              </span>
            ))}
          </div>
        )}

        {/* Bottom Subtotal & Remove Row */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-[#5B6580]">
              {t?.subtotal || "Subtotal"}:
            </span>
            {isOnContact ? (
              <span className="font-bold text-base text-[#1A3399]">
                {subtotal > 0
                  ? `€${subtotal.toFixed(2)} + ${t?.onContactShort || "On Contact"}`
                  : t?.priceOnContact || "Price on contact"}
              </span>
            ) : (
              <span className="font-bold text-lg sm:text-xl text-[#1A3399]">
                &euro;{subtotal.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-semibold cursor-pointer transition-colors"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
            <span>{t?.remove || "Remove"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
