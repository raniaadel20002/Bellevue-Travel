"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { HotelApiItem } from "@/models/hotel";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildAccommodationDetailsPath } from "@/shared/utils/slugify";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];



import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";


interface AccommodationCardProps {
  hotel: HotelApiItem;
  index?: number;
  onInquire?: (hotel: HotelApiItem) => void;
}

export default function AccommodationCard({
  hotel,
  index = 0,
  onInquire,
}: AccommodationCardProps) {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const cardDict = dictionary.accommodation.card;

  const detailsPath = buildAccommodationDetailsPath(
    locale,
    hotel.id,
    hotel.name
  );

  const primaryImg =
    hotel.images?.find((img) => img.isPrimary)?.imageUrl ||
    hotel.images?.[0]?.imageUrl;
  const imageSrc = primaryImg ? resolveApiImageUrl(primaryImg) : "";

  const starCount = Math.max(1, Math.min(5, hotel.rate || 5));
  const locationCity = hotel.location?.split(",")[0]?.trim() || "Egypt";
  const categoryHighlight =
    hotel.facilities?.[0]?.name || "All-Inclusive Beachfront";

  const cardVariant = {
    initial: { opacity: 0, y: shouldReduce ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: shouldReduce ? 0.1 : 0.45,
      delay: shouldReduce ? 0 : Math.min(index * 0.08, 0.4),
      ease: BRAND_EASE,
    },
  };

  const handleCardClick = () => {
    router.push(detailsPath);
  };

  return (
    <motion.article
      {...cardVariant}
      onClick={handleCardClick}
      whileHover={shouldReduce ? undefined : { y: -5 }}
      className="group bg-white rounded-[32px] p-5 sm:p-6 shadow-[0px_12px_40px_0px_rgba(1,62,81,0.08)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer border border-slate-100"
    >
      <div>
        {/* Inset Cover Image */}
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[10px] bg-slate-100 mb-4 sm:mb-5">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={hotel.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <NoImagesPlaceholder />
          )}
        </div>

        {/* Stars Rating Row */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className="flex items-center gap-1 text-[#FDE61A]">
            {Array.from({ length: starCount }).map((_, idx) => (
              <FaStar key={idx} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="font-sans text-xs sm:text-sm font-bold text-[#101C49] ml-1">
            {starCount}{" "}
            {(cardDict as Record<string, string>).stars || "Stars"}
          </span>
        </div>

        {/* Hotel Name */}
        <Link
          href={detailsPath}
          onClick={(e) => e.stopPropagation()}
          className="block"
        >
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] transition-colors leading-tight mb-2 line-clamp-3">
            {hotel.name}
          </h3>
        </Link>

        {/* Location & Category / Feature Subtitle */}
        <div className="flex items-center gap-2 text-xs sm:text-sm font-sans mb-5 sm:mb-6">
          <span className="font-medium text-[#888888] truncate">
            {locationCity}
          </span>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#FDE61A] shrink-0"
          />
          <span className="truncate text-[#101C49]">{categoryHighlight}</span>
        </div>
      </div>

      {/* Action Button */}
      <div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onInquire) {
              onInquire(hotel);
            } else {
              router.push(detailsPath);
            }
          }}
          className="w-full bg-[#1A3399] text-white font-sans font-semibold text-sm sm:text-base py-3 sm:py-3.5 px-4 rounded-[16px] transition-colors duration-200 text-center cursor-pointer shadow-xs block border border-[#888888]/60"
        >
          {cardDict.inquire || "Inquire Now"}
        </button>
      </div>
    </motion.article>
  );
}
