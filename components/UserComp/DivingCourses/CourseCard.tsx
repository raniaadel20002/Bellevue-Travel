"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { DivingCourseApiItem } from "@/models/divingCourse";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildDivingCourseDetailsPath } from "@/shared/utils/slugify";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface CourseCardProps {
  course: DivingCourseApiItem;
  index?: number;
}

function formatCurrencyPrice(price: number, currency: string) {
  const code = (currency || "EUR").toUpperCase();
  if (code === "EUR") return `€${price}`;
  if (code === "USD") return `$${price}`;
  if (code === "GBP") return `£${price}`;
  return `${price} ${code}`;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const cardT = dictionary.divingCourses.card;

  const detailsPath = buildDivingCourseDetailsPath(
    locale,
    course.id,
    course.name
  );
  const bookingPath = `/${locale}/bookings?courseId=${course.id}`;

  const firstImage = course.images?.[0]?.imageUrl || course.images?.[0]?.url;
  const imageSrc = firstImage ? resolveApiImageUrl(firstImage) : "";

  const ratingValue =
    typeof course.averageRating === "number" && course.averageRating > 0
      ? course.averageRating
      : typeof course.rating === "number" && course.rating > 0
        ? course.rating
        : 5;

  const reviewsCount =
    typeof course.totalReviews === "number"
      ? course.totalReviews
      : typeof course.reviewsCount === "number"
        ? course.reviewsCount
        : 0;

  const handleCardClick = () => {
    router.push(detailsPath);
  };

  return (
    <motion.article
      onClick={handleCardClick}
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduce ? undefined : { y: -4 }}
      className="bg-white rounded-[16px] sm:rounded-[16px] overflow-hidden shadow-[0px_8px_24px_0px_rgba(1,62,81,0.10)] hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
    >
      {/* Course Image & Rating Badge */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={course.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <NoImagesPlaceholder />
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Course Name */}
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] transition-colors leading-snug mb-2">
            {course.name}
          </h3>

          {/* Description */}
          <p className="font-sans text-xs sm:text-sm text-[#101C49] leading-relaxed line-clamp-3">
            {course.description}
          </p>
        </div>

        <div>
          {/* Divider */}
          <div className="border-t border-slate-100 my-4" />

          {/* Pricing Row */}
          <div className="flex items-baseline justify-between mb-4">
            <span className="font-sans text-[11px] sm:text-xs tracking-wider uppercase text-[#101C49] font-bold">
              {cardT.startingFrom}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49]">
                {formatCurrencyPrice(course.price, course.currency)}
              </span>
              <span className="font-sans text-xs sm:text-sm text-[#101C49] font-medium">
                {cardT.perPerson}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <Link
              href={detailsPath}
              onClick={(e) => e.stopPropagation()}
              className="w-full text-center py-2.5 sm:py-3 px-3 rounded-[30px] border border-[#101C49] text-[#101C49] text-xs font-bold uppercase tracking-wider hover:bg-[#101C49] hover:text-white transition-colors duration-200"
            >
              {cardT.details}
            </Link>
            <Link
              href={bookingPath}
              onClick={(e) => e.stopPropagation()}
              className="w-full text-center py-2.5 sm:py-3 px-3 rounded-[30px] bg-[#1A3399] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#101C49] transition-colors duration-200 shadow-sm"
            >
              {cardT.book}
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
