"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { useCartStore } from "@/features/cart/useCartStore";
import { useTripReviewSummary } from "@/features/trips/useTripReviewSummary";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

const EASING = [0.22, 1, 0.36, 1] as const;

export interface BestTripItemData {
  id: number;
  name: string;
  description?: string;
  location: string;
  adultPrice: number;
  currencyName: string;
  categoryName?: string;
  tripTypeName?: string;
  imageUrl: string | null;
  durationValue?: number;
  durationTypeName?: string;
  markerID: string;
}

interface BestTripCardProps {
  trip: BestTripItemData;
  rawTrip?: TripApiItem;
  index: number;
  locale: string;
  dict: any;
  shouldReduceMotion: boolean | null;
}

export default function BestTripCard({
  trip,
  rawTrip,
  index,
  locale,
  dict,
  shouldReduceMotion,
}: BestTripCardProps) {
  const t = dict?.homePage?.bestTrips;
  const router = useRouter();
  const addTrip = useCartStore((state) => state.addTrip);
  const [imgError, setImgError] = useState(false);
  const detailsPath = buildTripDetailsPath(locale, trip.id, trip.name);
  const { rating, count, isLoading: isReviewsLoading } = useTripReviewSummary(
    trip.id
  );

  const badgeLabel =
    trip.categoryName?.toLowerCase() === "private"
      ? t?.private || "Private"
      : t?.group || "Group";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (rawTrip) {
      addTrip(rawTrip);
      toast.success(`"${trip.name}" added to cart.`, {
        action: {
          label: "View Cart",
          onClick: () => router.push(`/${locale}/cart`),
        },
      });
    } else {
      router.push(detailsPath);
    }
  };

  const isPriceOnContact = Number(trip.adultPrice) <= 0;

  return (
    <motion.div
      className="group bg-white rounded-[20px] overflow-hidden border-[0.5px] border-[#888888] shadow-[0px_12px_32px_0px_#0E4A681A] flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: EASING,
      }}
    >
      <div>
        {/* Image & Badge Container - Exactly 188px-190px in 1x */}
        <Link
          href={detailsPath}
          className="block relative w-full h-44 sm:h-48 lg:h-[190px] overflow-hidden bg-slate-100 cursor-pointer"
        >
          {/* Badge (Private / Group) */}
          <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#101C49] text-white text-[11px] font-sans font-semibold shadow-xs">
            {badgeLabel}
          </span>

          {trip.imageUrl && !imgError ? (
            <Image
              src={trip.imageUrl}
              alt={trip.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-106"
              onError={() => setImgError(true)}
            />
          ) : (
            <NoImagesPlaceholder />
          )}
        </Link>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          {/* Category / Trip Type Name */}
          <span className="text-xs font-sans font-medium text-[#5B6580] line-clamp-3 block mb-0.5">
            {trip.tripTypeName || "Trip"}
          </span>

          {/* Trip Title */}
          <Link href={detailsPath} className="block group/title">
            <h3 className="font-sans font-bold text-base sm:text-[18px] text-[#101C49] leading-snug line-clamp-3 group-hover/title:text-[#1A3399] transition-colors">
              {trip.name}
            </h3>
          </Link>

          {/* Location */}
          <div className="flex items-center gap-1.5 mt-1.5 text-[#5B6580] text-xs font-sans font-medium">
            <FaMapMarkerAlt className="w-3 h-3 text-[#5B6580] shrink-0" />
            <span className="line-clamp-3">{trip.location}</span>
          </div>

          {/* Rating & Price Row */}
          <div className="mt-3 sm:mt-3.5 pt-0.5 flex items-center justify-between gap-2">
            {/* Dynamic Rating from Reviews API */}
            {isReviewsLoading ? (
              <div className="flex items-center gap-1.5 animate-pulse">
                <span className="w-3.5 h-3.5 bg-slate-200 rounded-full" />
                <span className="w-10 h-3.5 bg-slate-200 rounded-sm" />
              </div>
            ) : count > 0 ? (
              <div className="flex items-center gap-1 text-xs font-sans">
                <FaStar className="w-3.5 h-3.5 text-[#FDE61A] shrink-0" />
                <span className="font-bold text-[#101C49]">{rating}</span>
                <span className="text-[#5B6580] font-normal">
                  ({count} {count === 1 ? t?.review || "Review" : t?.reviews || "Reviews"})
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-xs font-sans text-[#5B6580]">
                <FaStar className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span className="font-normal text-xs">{t?.noReviewsYet || "New"}</span>
              </div>
            )}

            {/* Dynamic Price */}
            <div className="text-right font-sans shrink-0">
              {isPriceOnContact ? (
                <span className="font-medium text-xs text-[#5B6580]">
                  {t?.priceOnContact || "Price available on contact"}
                </span>
              ) : (
                <span className="font-bold text-base sm:text-[17px] text-[#101C49]">
                  {trip.adultPrice} {trip.currencyName || "EUR"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons: Book Now (solid blue pill) & Add to Cart (outline pill) */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 space-y-2 font-sans">
        <Link
          href={detailsPath}
          className="w-full py-2.5 px-4 rounded-full bg-[#1A3399] hover:bg-[#152B88] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center text-center shadow-xs active:scale-[0.98]"
        >
          {t?.bookNow || "Book Now"}
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full py-2.5 px-4 rounded-full border border-[#101C49] hover:bg-[#101C49]/5 text-[#101C49] text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 text-center active:scale-[0.98] cursor-pointer"
        >
          <FiShoppingCart className="w-3.5 h-3.5 shrink-0" />
          <span>{t?.addToCart || "Add to Cart"}</span>
        </button>
      </div>
    </motion.div>
  );
}
