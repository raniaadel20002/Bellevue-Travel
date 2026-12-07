"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiMapPin, FiShoppingCart } from "react-icons/fi";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import { useCartStore } from "@/features/cart/useCartStore";
import TripRatingBadge from "./TripRatingBadge";

interface TripCardProps {
  trip: TripApiItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripCard({ trip, index = 0 }: TripCardProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.tripsPage?.card || {
    bookNow: "Book Now",
    addToCart: "Add to Cart",
    addedToCart: '"{title}" added to cart.',
    viewCart: "View Cart",
    categoryPrivate: "Private",
    categoryGroup: "Group",
    priceOnContact: "Price on contact",
  };

  const router = useRouter();
  const shouldReduce = useReducedMotion();
  const addTrip = useCartStore((state) => state.addTrip);

  const primaryImageRaw =
    trip.images?.find((img) => img.isPrimary)?.imageUrl ||
    trip.images?.[0]?.imageUrl ||
    trip.destinationInfo?.imageUrl ||
    "/Trips/hero.jpg";

  const imageUrl = resolveApiImageUrl(primaryImageRaw);

  const destinationName =
    trip.destination || trip.destinationInfo?.name || "Egypt";

  const tripTypeName = trip.tripTypeName || "Trip";

  const rawCat = trip.categoryName?.trim().toLowerCase() || "";
  const categoryBadge = rawCat.includes("private")
    ? t.categoryPrivate
    : t.categoryGroup;

  const isPriceOnContact = !trip.adultPrice || Number(trip.adultPrice) <= 0;
  const priceValue = Number(trip.adultPrice);
  const currencyCode = trip.currencyName || "USD";
  const currencySymbol =
    currencyCode === "USD"
      ? "$"
      : currencyCode === "EUR"
        ? "€"
        : currencyCode === "GBP"
          ? "£"
          : "";

  const detailsPath = buildTripDetailsPath(locale, trip.id, trip.name);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;
    router.push(detailsPath);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    addTrip(trip);
    const toastMessage = t.addedToCart.replace("{title}", trip.name);
    toast.success(toastMessage, {
      action: {
        label: t.viewCart,
        onClick: () => router.push(`/${locale}/cart`),
      },
    });
  };

  const handleBookNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(detailsPath);
  };

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.45,
        delay: shouldReduce ? 0 : (index % 6) * 0.07,
        ease: BRAND_EASE,
      }}
      whileHover={shouldReduce ? undefined : { y: -4 }}
      onClick={handleCardClick}
      className="group bg-white rounded-[20px] overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0px_12px_32px_0px_#0E4A681A] hover:shadow-lg cursor-pointer font-sans"
    >
      <div>
        {/* Clickable Image & Crisp White Category Badge matching Figma */}
        <Link
          href={detailsPath}
          className="block relative w-full h-[200px] overflow-hidden bg-slate-100"
        >
          {/* Top-Left Crisp White Badge matching Figma Trips.png */}
          <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#013E51] text-[#ffffff] text-xs font-bold shadow-2xs select-none">
            {categoryBadge}
          </span>

          <Image
            src={imageUrl || "/Trips/hero.jpg"}
            alt={trip.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.includes("hero")) {
                target.src = "/Trips/hero.jpg";
              }
            }}
          />
        </Link>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          {/* Subtitle / Trip Type */}
          <span className="block text-xs font-medium text-[#888888]">
            {tripTypeName.includes("Trip") ? tripTypeName : `${tripTypeName} Trip`}
          </span>

          {/* Trip Title */}
          <Link
            href={detailsPath}
            className="block mt-1 font-heading font-bold text-base sm:text-lg text-[#20283A] hover:text-[#1A3399] transition-colors line-clamp-1"
          >
            {trip.name}
          </Link>

          {/* Destination */}
          <div className="flex items-center gap-1.5 text-xs text-[#5B6B73] mt-1.5">
            <FiMapPin className="w-3.5 h-3.5 text-[#888888] shrink-0" />
            <span className="truncate">{destinationName}</span>
          </div>

          {/* Rating & Price Row */}
          <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-gray-100">
            {/* Dynamic Rating */}
            <TripRatingBadge tripId={trip.id} />

            {/* Dynamic Price */}
            <div className="text-right">
              {isPriceOnContact ? (
                <span className="text-xs font-semibold text-[#20283A]">
                  {t.priceOnContact}
                </span>
              ) : (
                <span className="font-bold text-sm text-[#20283A]">
                  {currencySymbol}
                  {priceValue.toFixed(1)} {currencyCode}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons: Side-by-side grid matching Figma Trips.png */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 grid grid-cols-1 gap-2">
        <button
          type="button"
          onClick={handleBookNow}
          className="w-full h-10 sm:h-11 rounded-[30px] bg-[#1A3399] hover:bg-[#101C49] text-white font-sans font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xs"
        >
          {t.bookNow}
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full h-10 sm:h-11 rounded-[50px] bg-white border-[1.5px] border-[#20283A] hover:bg-[#101C49] hover:text-white text-[#20283A] font-sans font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <FiShoppingCart className="w-3.5 h-3.5 shrink-0" />
          <span>{t.addToCart}</span>
        </button>
      </div>
    </motion.div>
  );
}
