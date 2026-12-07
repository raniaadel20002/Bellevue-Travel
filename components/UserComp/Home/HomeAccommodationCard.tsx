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

const EASE = [0.22, 1, 0.36, 1] as const;


import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";


interface HomeAccommodationCardProps {
  hotel: HotelApiItem;
  index?: number;
  onInquire?: (hotel: HotelApiItem) => void;
}

export default function HomeAccommodationCard({
  hotel,
  index = 0,
  onInquire,
}: HomeAccommodationCardProps) {
  const router = useRouter();
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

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
  const locationText = hotel.location || "Egypt";
  const highlight =
    hotel.facilities?.[0]?.name || hotel.facilities?.[0]?.values?.[0] || "";

  const cardVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      delay: reduced ? 0 : index * 0.08,
      ease: EASE,
    },
  };

  const handleInquireClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onInquire) {
      onInquire(hotel);
    } else {
      router.push(detailsPath);
    }
  };

  return (
    <motion.article
      {...cardVariant}
      whileHover={
        reduced
          ? undefined
          : {
            y: -6,
            transition: { duration: 0.25, ease: EASE },
          }
      }
      className="group bg-white rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(16,28,73,0.05)] hover:shadow-[0_16px_36px_rgba(16,28,73,0.12)] transition-shadow duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Inset Photo */}
        <Link
          href={detailsPath}
          className="relative block w-full aspect-[16/10] rounded-[20px] sm:rounded-[22px] overflow-hidden bg-slate-100"
        >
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
        </Link>

        {/* Content Body */}
        <div className="pt-4 sm:pt-5">
          {/* Star Rating Row */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center text-[#FDE61A] gap-0.5">
              {Array.from({ length: starCount }).map((_, idx) => (
                <FaStar key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-sans text-xs sm:text-sm font-semibold text-[#101C49] ml-1">
              {starCount} {dict.homePage?.accommodation?.stars || "Stars"}
            </span>
          </div>

          {/* Hotel Title */}
          <Link href={detailsPath} className="block group/title">
            <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-[22px] font-bold text-[#101C49] group-hover/title:text-[#1A3399] transition-colors line-clamp-3 leading-snug mb-1.5">
              {hotel.name}
            </h3>
          </Link>

          {/* Location & Highlight */}
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] line-clamp-3 mb-6">
            <span>{locationText}</span>
            {highlight && (
              <>
                <span className="mx-1.5 text-[#FDE61A]">•</span>
                <span>{highlight}</span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Inquire Action Button */}
      <button
        type="button"
        onClick={handleInquireClick}
        className="w-full bg-[#1A3399] text-white font-sans font-semibold text-sm sm:text-base py-3.5 px-6 rounded-full text-center transition-all duration-200 shadow-sm active:scale-[0.98] cursor-pointer"
      >
        {dict.homePage?.accommodation?.inquireNow || "Inquire Now"}
      </button>
    </motion.article>
  );
}
