"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiCamera, FiX } from "react-icons/fi";
import { TripImageApiItem } from "@/models/trip";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { TripApiItem } from "@/models/trip";

interface TripGalleryCardProps {
  images: TripImageApiItem[];
  tripName: string;
  trip: TripApiItem;
}

const FALLBACK_IMAGE = "/Trips/hero.jpg";

export default function TripGalleryCard({
  images = [],
  tripName,
  trip
}: TripGalleryCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const hasImages = images.length > 0;
  const validImages = hasImages
    ? images
    : [{ id: 0, imageUrl: FALLBACK_IMAGE, isPrimary: true }];
  const activeImage = validImages[selectedIndex] || validImages[0];
  const activeSrc = resolveApiImageUrl(activeImage?.imageUrl) || FALLBACK_IMAGE;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : validImages.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev < validImages.length - 1 ? prev + 1 : 0));
  };
  const { locale, dictionary } = useLocale();
    const t = dictionary.tripsPage?.card || {
    categoryPrivate: "Private",
    categoryGroup: "Group",
  };
  const rawCat = trip.categoryName?.trim().toLowerCase() || "";
    const categoryBadge = rawCat.includes("private")
    ? t.categoryPrivate
    : t.categoryGroup;

  return (
    <div className="bg-white rounded-[20px] p-3 sm:p-4 border border-[#FDE61A8C]  space-y-3 font-sans">
      {/* Featured Main Image */}
      <div
        onClick={() => setIsLightboxOpen(true)}
        className="group relative w-full aspect-[16/10] sm:aspect-[16/9.5] rounded-[15px] overflow-hidden bg-slate-900 cursor-pointer select-none"
      >
        <Image
          src={activeSrc}
          alt={tripName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-102"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.src.includes("/Trips/hero.jpg")) {
              target.src = FALLBACK_IMAGE;
            }
          }}
        />

        {/* Featured Ribbon */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-[#FDE61A] text-[#101C49] text-xs font-bold shadow-sm">
            {categoryBadge}
          </span>
        </div>

        {/* Counter Badge */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-[#101C49CC] shadow-[0px_2px_10px_3px_#FFFFFF40] text-white text-xs font-semibold flex items-center gap-1.5">
          <FiCamera className="w-3.5 h-3.5 text-white" />
          <span>
            {hasImages
              ? `${selectedIndex + 1}/${validImages.length}`
              : "1/1"}
          </span>
        </div>

        {/* Navigation Arrows */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3.5 bottom-4 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#101C49] flex items-center justify-center transition cursor-pointer shadow-md"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3.5 bottom-4 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#101C49] flex items-center justify-center transition cursor-pointer shadow-md"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      {validImages.length > 1 && (
        <div className="grid grid-cols-6 gap-2 sm:gap-2.5 overflow-x-auto pb-0.5">
          {validImages.map((img, idx) => {
            const thumbUrl = resolveApiImageUrl(img.imageUrl) || FALLBACK_IMAGE;
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={img.id || idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative aspect-[4/3] rounded-[10px] overflow-hidden transition-all cursor-pointer ${isSelected
                    ? "border-[2.5px] border-[#FDE61A] "
                    : "border-transparent opacity-75 hover:opacity-100"
                  }`}
              >
                <Image
                  src={thumbUrl}
                  alt={`${tripName} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Full-screen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close photo modal"
            className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <FiX className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-5xl aspect-[16/10] max-h-[85vh]">
            <Image
              src={activeSrc}
              alt={tripName}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {validImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FiChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer"
              >
                <FiChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
