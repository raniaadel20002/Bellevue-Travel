"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { TripTypeItem } from "@/models/tripType";

interface CategoryCardProps {
  category: TripTypeItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CategoryCard({
  category,
  index = 0,
}: CategoryCardProps) {
  const { locale } = useLocale();
  const shouldReduce = useReducedMotion();

  const imageUrl = resolveApiImageUrl(category.imageUrl);
  const targetHref = `/${locale}/trips?type=${category.id}`;

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.45,
        delay: shouldReduce ? 0 : (index % 4) * 0.08,
        ease: BRAND_EASE,
      }}
      whileHover={shouldReduce ? undefined : { y: -4 }}
      className="w-full"
    >
      <Link
        href={targetHref}
        className="group block text-left"
      >
        {/* Card Image Container matching Figma Categories.png: rounded-[24px], aspect-[566/502] */}
        <div className="relative w-full aspect-[566/502] rounded-[15px] overflow-hidden bg-slate-100 group-hover:shadow-xl transition-all duration-300">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              priority={index < 4}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-400 text-xs font-medium">
              {category.name}
            </div>
          )}
        </div>

        {/* Left-Aligned Title in Playfair Display serif matching Figma Categories.png */}
        <h3 className="font-playfair font-bold text-lg sm:text-[22px] text-[#101C49] mt-3.5 sm:mt-4 group-hover:text-[#1A3399] transition-colors leading-snug">
          {category.name}
        </h3>
      </Link>
    </motion.div>
  );
}
