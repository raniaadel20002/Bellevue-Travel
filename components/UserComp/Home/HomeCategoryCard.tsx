"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { TripTypeItem } from "@/models/tripType";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface HomeCategoryCardProps {
  type: TripTypeItem;
  index: number;
  locale: string;
}

const EASING = [0.22, 1, 0.36, 1] as const;

export default function HomeCategoryCard({
  type,
  index,
  locale,
}: HomeCategoryCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const imageSrc = type.imageUrl ? resolveApiImageUrl(type.imageUrl) : "";

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
        ease: EASING,
      }}
      className="shrink-0 w-[210px] sm:w-[230px] md:w-[240px] lg:w-[246px] aspect-square snap-center"
    >
      <Link
        href={`/${locale}/trips?type=${type.id}`}
        className="group block relative w-full h-full rounded-full overflow-hidden border-[6px] sm:border-[8px] border-white shadow-[0px_16px_40px_0px_#101C4929] hover:shadow-[0px_22px_45px_rgba(16,28,73,0.22)] transition-all duration-300"
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={type.name}
            fill
            sizes="(max-width: 640px) 210px, (max-width: 1024px) 240px, 250px"
            className="object-cover transition-transform duration-600 ease-out group-hover:scale-110"
          />
        ) : (
          <NoImagesPlaceholder />
        )}

        <div
          className="absolute inset-0 flex flex-col justify-end items-center px-4 pb-7 sm:pb-8 lg:pb-9 text-center pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(16, 28, 73, 0) 30%, rgba(16, 28, 73, 0.85) 90%)",
          }}
        >
          <h3 className="font-heading italic font-bold text-white text-lg sm:text-xl lg:text-[23px] tracking-tight leading-snug drop-shadow-md max-w-[90%] text-center">
            {type.name}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}
