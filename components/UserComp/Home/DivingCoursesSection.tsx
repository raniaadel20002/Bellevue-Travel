
"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { buildDivingCourseDetailsPath } from "@/shared/utils/slugify";
import { useDivingCoursesQuery } from "@/features/divingCourses/useDivingCourses";
import DivingStepsList from "./DivingStepsList";
import DivingBenefitsList from "./DivingBenefitsList";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function DivingCoursesSection() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const d = dictionary.homePage?.divingCourses;

  const backendLanguage = localeToBackendLanguage(locale);
  const { data } = useDivingCoursesQuery({
    pageNumber: 1,
    pageSize: 10,
    language: backendLanguage,
  });

  const courses = data?.data || [];

  const cardItems = useMemo(() => {
    const findCourseHref = (keyword: string, fallbackIdx: number) => {
      const matched =
        courses.find((c) =>
          c.name?.toLowerCase().includes(keyword.toLowerCase())
        ) || courses[fallbackIdx];

      if (matched) {
        return buildDivingCourseDetailsPath(locale, matched.id, matched.name);
      }

      return `/${locale}/diving-courses`;
    };

    return [
      {
        id: "card-1",
        title: d?.card1Title || "Discover Scuba",
        desc: d?.card1Desc || "Beginner",
        href: findCourseHref("discover", 0),
      },
      {
        id: "card-2",
        title: d?.card2Title || "Open Water",
        desc: d?.card2Desc || "Certification",
        href: findCourseHref("open water", 1),
      },
      {
        id: "card-3",
        title: d?.card3Title || "Advanced Adventures",
        desc: d?.card3Desc || "Level up",
        href: findCourseHref("advanced", 2),
      },
    ];
  }, [courses, d, locale]);

  return (
    <section className="relative w-full bg-[#101C49] overflow-hidden pt-4 sm:pt-8 lg:pt-10 pb-28 sm:pt-28 lg:pb-10">

      {/* Top-Left: Diving Mask */}
      <div
        aria-hidden="true"
        className="absolute top-25 left-5 sm:top-10 sm:left-10 lg:top-12 lg:left-[6%] w-[76px] sm:w-[100px] lg:w-[125px] pointer-events-none select-none z-0"
      >
        <Image
          src="/home/DivingCourses/mask.svg"
          alt=""
          width={125}
          height={125}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Top-Right: Mirrored Diving Mask */}
      <div
        aria-hidden="true"
        className="absolute top-25 right-5 sm:top-10 sm:right-10 lg:top-12 lg:right-[6%] w-[76px] sm:w-[100px] lg:w-[125px] pointer-events-none select-none z-0 scale-x-[-1]"
      >
        <Image
          src="/home/DivingCourses/mask.svg"
          alt=""
          width={125}
          height={125}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Bottom-Left: Fish Doodle */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-4  sm:left-8  lg:left-8 w-[142px] sm:w-[100px] lg:w-[200px] pointer-events-none select-none z-0"
      >
        <Image
          src="/home/DivingCourses/fish.svg"
          alt=""
          width={200}
          height={110}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <motion.h2
            className="font-[family-name:var(--font-heading)] italic text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-white tracking-tight leading-tight"
            initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: EASING }}
          >
            {d?.heading || "Diving Courses"}
          </motion.h2>

          <motion.p
            className="mt-2.5 sm:mt-3 font-sans text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-2xl mx-auto"
            initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASING }}
          >
            {d?.subtitle ||
              "Whether it is your first breath underwater or your next certification, we will get you diving the Red Sea."}
          </motion.p>

          {/* Yellow Accent Bar */}
          <motion.div
            className="w-18 sm:w-22 h-1 bg-[#FDE61A] rounded-full mx-auto mt-4"
            initial={shouldReduce ? undefined : { scaleX: 0 }}
            whileInView={shouldReduce ? undefined : { scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASING }}
          />
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-8 xl:gap-10 items-stretch">
          {/* Left Column: Four Steps */}
          <motion.div
            className="lg:col-span-4 xl:col-span-4 flex flex-col justify-between"
            initial={shouldReduce ? undefined : { opacity: 0, x: -20 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: EASING }}
          >
            <DivingStepsList dict={dictionary} />
          </motion.div>

          {/* Right Area */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col justify-between">
            {/* Diver Image + Benefits */}
            <div className="flex items-center gap-6 xl:gap-8">
              <motion.div
                className="w-[48%] max-w-[420px] aspect-[421/382] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl shrink-0 relative"
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
                whileInView={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: EASING }}
              >
                <Image
                  src="/home/DivingCourses/diving.jpg"
                  alt="Scuba diving in the Red Sea"
                  fill
                  sizes="420px"
                  className="object-cover"
                  priority
                />
              </motion.div>

              <motion.div
                className="w-[52%] flex-1 pl-2"
                initial={shouldReduce ? undefined : { opacity: 0, x: 20 }}
                whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: EASING }}
              >
                <DivingBenefitsList dict={dictionary} />
              </motion.div>
            </div>

            {/* Bottom Row: 3 Cards */}
            <motion.div
              className="grid grid-cols-3 gap-4 xl:gap-5 mt-6 lg:mt-8"
              initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: EASING }}
            >
              {cardItems.map((card) => (
                <div
                  key={card.id}
                  className="group block bg-[#15245A] hover:bg-[#182a69] border border-[#1A3399] rounded-[20px] sm:rounded-[24px] py-6 xl:py-7 px-4 text-center transition-all duration-300 shadow-md hover:-translate-y-0.5"
                >
                  <h4 className="font-sans font-bold text-base sm:text-lg text-[#FDE61A] leading-tight">
                    {card.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-white/80 mt-1.5">
                    {card.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet Layout */}
        <div className="block lg:hidden space-y-8">
          {/* Diver Image */}
          <div className="relative w-full max-w-[380px] mx-auto aspect-[421/382] rounded-[22px] overflow-hidden shadow-2xl">
            <Image
              src="/home/DivingCourses/diver.png"
              alt="Scuba diving in the Red Sea"
              fill
              sizes="(max-width: 640px) 100vw, 380px"
              className="object-cover"
              priority
            />
          </div>

          {/* Steps */}
          <div>
            <DivingStepsList dict={dictionary} />
          </div>

          {/* Benefits */}
          <div>
            <DivingBenefitsList dict={dictionary} />
          </div>

          {/* 3 Cards Stacked */}
          <div className="space-y-3.5">
            {cardItems.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group block bg-[#15245A] hover:bg-[#182a69] border border-[#1A3399] hover:border-[#FDE61A] rounded-[20px] py-5 px-5 text-center transition-all duration-300 shadow-md"
              >
                <h4 className="font-sans font-bold text-base text-[#FDE61A] leading-tight">
                  {card.title}
                </h4>
                <p className="font-sans text-xs text-white/80 mt-1">
                  {card.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <motion.div
          className="mt-10 sm:mt-12 text-center"
          initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASING }}
        >
          <Link
            href={`/${locale}/diving-courses`}
            className="inline-flex items-center justify-center gap-2.5 px-9 sm:px-11 py-3.5 rounded-full bg-[#FDE61A] hover:bg-[#edd408] text-[#101C49] font-sans font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>{d?.startAdventure || "Start Your Adventure"}</span>
            <span className="text-lg leading-none">&rarr;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
