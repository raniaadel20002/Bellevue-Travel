"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { DestinationApiItem } from "@/models/destination";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface DestinationCardProps {
  destination: DestinationApiItem;
  index?: number;
}

export default function DestinationCard({
  destination,
  index = 0,
}: DestinationCardProps) {
  const { locale } = useLocale();
  const shouldReduce = useReducedMotion();

  const imageSrc = destination.imageUrl
    ? resolveApiImageUrl(destination.imageUrl)
    : "";

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.5,
        delay: shouldReduce ? 0 : (index % 3) * 0.1,
        ease: BRAND_EASE,
      }}
      className="w-full"
    >
      <Link
        href={`/${locale}/trips?destination=${destination.id}`}
        className="group relative block w-[80%] mx-auto md:w-full aspect-[400/320] rounded-[20px] overflow-hidden shadow-[0px_8px_24px_0px_rgba(1,62,81,0.14)] hover:-translate-y-1.5 transition-all duration-300 bg-[#101C49]"
      >
        {/* Background Image */}
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={destination.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index < 3}
            className="object-cover object-center transition-transform duration-600 ease-out group-hover:scale-106"
          />
        ) : (
          <NoImagesPlaceholder />
        )}

        {/* Smooth Bottom Gradient Overlay matching Figma Destinations.png */}
<div
  aria-hidden="true"
  className="absolute inset-0 pointer-events-none"
  style={{
    background:
      "linear-gradient(180deg, rgba(16, 28, 73, 0) 55%, rgba(16, 28, 73, 0.9) 95%)",
  }}
/>
        {/* Centered Destination Title matching Figma Destinations.png */}
        <div className="absolute inset-x-0 bottom-0 pb-6 sm:pb-7 lg:pb-8 px-4 flex items-center justify-center z-10 pointer-events-none">
          <h2 className="font-playfair font-bold text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] text-white tracking-wide leading-tight text-center drop-shadow-md transition-colors">
            {destination.name}
          </h2>
        </div>
      </Link>
    </motion.div>
  );
}
