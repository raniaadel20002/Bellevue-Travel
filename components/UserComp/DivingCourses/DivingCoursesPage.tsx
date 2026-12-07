"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import { DivingCourseApiItem, DivingCourseCategory } from "@/models/divingCourse";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { useDivingCoursesQuery } from "@/features/divingCourses/useDivingCourses";
import DivingHeroBanner from "./DivingHeroBanner";
import CourseFilterBar from "./CourseFilterBar";
import CourseCard from "./CourseCard";
import CourseCardSkeleton from "./CourseCardSkeleton";
import DivingBottomBanner from "./DivingBottomBanner";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function matchCourseCategory(
  course: DivingCourseApiItem,
  category: DivingCourseCategory
): boolean {
  if (category === "all") return true;
  const name = (course.name || "").toLowerCase();
  const desc = (course.description || "").toLowerCase();

  if (category === "first-time") {
    return (
      name.includes("discover") ||
      name.includes("beginner") ||
      name.includes("try") ||
      desc.includes("first-time") ||
      desc.includes("beginner")
    );
  }
  if (category === "core") {
    return (
      (name.includes("open water") && !name.includes("advanced")) ||
      name.includes("scuba diver") ||
      desc.includes("lifetime")
    );
  }
  if (category === "advanced") {
    return name.includes("advanced") || name.includes("rescue");
  }
  if (category === "specialty") {
    return (
      name.includes("specialty") ||
      name.includes("master") ||
      name.includes("nitrox") ||
      name.includes("pro")
    );
  }
  return true;
}

export default function DivingCoursesPage() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<DivingCourseCategory>("all");
  const g = dictionary.divingCourses.grid;

  const backendLanguage = localeToBackendLanguage(locale);

  const { data, isLoading, isError, refetch, isFetching } =
    useDivingCoursesQuery({
      pageNumber: 1,
      pageSize: 50,
      language: backendLanguage,
    });

  const filteredCourses = useMemo(() => {
    const list = data?.data || [];
    return list.filter((course) => matchCourseCategory(course, activeCategory));
  }, [data, activeCategory]);

  return (
    <div className="w-full min-h-screen bg-white text-[#101C49] font-sans">
      {/* 1. Hero Banner */}
      <DivingHeroBanner />

      {/* 2. Filter Bar */}


      {/* 3. Courses Grid Section */}
      <section className="w-full pt-4 pb-16 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16">
          <CourseFilterBar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          {/* Loading Skeleton State */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {Array.from({ length: 6 }).map((_, idx) => (
                <CourseCardSkeleton key={idx} />
              ))}
            </div>
          ) : isError ? (
            /* Error State */
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
              animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: BRAND_EASE }}
              className="text-center py-16 bg-white rounded-3xl border border-red-200 shadow-sm p-8 max-w-xl mx-auto"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 mx-auto flex items-center justify-center mb-4">
                <FiAlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#101C49] mb-2">
                {g.errorTitle}
              </h3>
              <p className="text-sm text-[#5B6580] mb-6">
                {g.errorDesc}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center gap-2 bg-[#1A3399] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#101C49] transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
              >
                <FiRefreshCw
                  className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`}
                />
                <span>{isFetching ? g.retrying : g.retry}</span>
              </button>
            </motion.div>
          ) : filteredCourses.length > 0 ? (
            /* Success Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredCourses.map((course, idx) => (
                <CourseCard key={course.id} course={course} index={idx} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
              animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: BRAND_EASE }}
              className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-8 max-w-xl mx-auto"
            >
              <h3 className="font-heading text-2xl font-bold text-[#101C49] mb-2">
                {g.emptyTitle}
              </h3>
              <p className="text-sm text-[#5B6580]">
                {g.emptyDesc}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* 4. Bottom Call-to-Action Banner */}
      <DivingBottomBanner />
    </div>
  );
}
