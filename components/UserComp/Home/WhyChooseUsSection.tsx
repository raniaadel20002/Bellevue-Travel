"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WhyChooseUsSection() {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const w = dictionary.whyChooseUs;

  const featureItems = [
    {
      id: "experts",
      title: w?.expertsTitle || "Local Red Sea Experts",
      subtitle:
        w?.expertsSubtitle ||
        "Hand-picked guides who know every reef, dune and hidden bay.",
      icon: "/home/WhyChooseUs/icon.svg",
    },
    {
      id: "price",
      title: w?.priceTitle || "Best Price Guarantee",
      subtitle:
        w?.priceSubtitle ||
        "Transparent pricing with no hidden fees, and we match any better offer.",
      icon: "/home/WhyChooseUs/icon (1).svg",
    },
    {
      id: "certified",
      title: w?.certifiedTitle || "Safe & Certified",
      subtitle:
        w?.certifiedSubtitle ||
        "PADI certified instructors, licensed operators and fully insured trips.",
      icon: "/home/WhyChooseUs/icon (2).svg",
    },
    {
      id: "support",
      title: w?.supportTitle || "24/7 Support",
      subtitle:
        w?.supportSubtitle ||
        "Real people on WhatsApp before, during and after your trip.",
      icon: "/home/WhyChooseUs/icon (3).svg",
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="relative w-full bg-[#EAF0FC] lg:bg-transparent overflow-hidden font-sans py-8 sm:py-12 lg:py-0 lg:min-h-[735px] lg:flex lg:items-center lg:justify-center"
    >
      {/* Desktop Main Section Background Image (hidden on mobile per responsive.png) */}
      <div className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <Image
          src="/home/WhyChooseUs/bg.jpg"
          alt="Why Choose Us backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft overlay matching Figma reference canvas */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      </div>

      {/* Desktop Section Bottom-Right White Curve SVG */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      >
        <svg
          viewBox="0 0 1440 735"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M1440 304C1270 356.937 913.5 547.011 755 735H1440V304Z"
            fill="white"
          />
        </svg>
      </div>

      {/* ========================================================= */}
      {/* DESKTOP LAYOUT (Strictly matches WhyChooseUs.png)         */}
      {/* ========================================================= */}
      <div className="hidden lg:flex relative z-10 w-full max-w-[1440px] h-[735px] mx-auto items-center px-8 xl:px-[80px]">
        {/* Text Container: Has its own dedicated div */}
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, x: -20 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: BRAND_EASE }}
          className="w-full max-w-[665px] min-h-[555px] bg-[#EAF0FC] rounded-[32px] p-10 lg:pl-16 lg:pr-10 lg:py-14 flex flex-col justify-center shadow-lg relative z-10"
        >
          <h2 className="font-heading italic text-[40px] font-bold text-[#101C49] leading-tight mb-8 tracking-tight">
            {w?.title || "Why Choose Us"}
          </h2>

          <div className="flex flex-col space-y-6 xl:space-y-7 w-full">
            {featureItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
                whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.07,
                  ease: BRAND_EASE,
                }}
                className="flex items-start gap-5"
              >
                <div className="relative w-[52px] h-[52px] shrink-0 select-none">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={52}
                    height={52}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="font-sans text-base lg:text-[18px] font-bold text-[#101C49] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] lg:text-[14px] text-[#5B6580] font-normal mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Two Images Following Main Section BG Image on Desktop */}
        <div className="absolute inset-0 pointer-events-none select-none z-10">
          {/* Large Circle (img2.jpg: family at plane) */}
          <div className="absolute right-[20px] xl:right-[40px] top-[150px] xl:top-[135px] w-[390px] h-[390px] xl:w-[513px] xl:h-[513px] rounded-full border-[8px] xl:border-[10px] border-white shadow-2xl overflow-hidden z-10">
            <Image
              src="/home/WhyChooseUs/img2.jpg"
              alt="Marine and flight travel"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Small Circle (img.jpg: couple with map, used second time) */}
          <div className="absolute right-[270px] xl:right-[385px] bottom-[55px] xl:bottom-[60px] w-[200px] h-[200px] xl:w-[240px] xl:h-[240px] rounded-full border-[8px] xl:border-[10px] border-white shadow-2xl overflow-hidden z-20">
            <Image
              src="/home/WhyChooseUs/img.jpg"
              alt="Local Red Sea exploration"
              fill
              priority
              sizes="20vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE LAYOUT (Strictly matches responsive.png)           */}
      {/* ========================================================= */}
      <div className="block lg:hidden w-full px-4 sm:px-6">
        {/* Images Div in Responsive: Top Card with Main BG, SVG Curve, and Two Circular Images */}
        <div className="relative w-full max-w-[328px] sm:max-w-[400px] mx-auto h-[238px] sm:h-[280px]">
          {/* Main Card Background Image Container */}
          <div className="absolute inset-0 w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-white">
            <Image
              src="/home/WhyChooseUs/bg.jpg"
              alt="Why Choose Us"
              fill
              priority
              sizes="(max-width: 640px) 328px, 400px"
              className="object-cover object-[center_15%] opacity-80"
            />

            {/* Bottom-Right White Curve in Responsive */}
            <div
              aria-hidden="true"
              className="absolute right-0 bottom-0 pointer-events-none select-none z-[1]"
            >
              <svg
                width="129"
                height="80"
                viewBox="0 0 129 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[129px] h-[80px]"
              >
                <path
                  d="M129 0C96.9854 9.94874 29.8489 45.6702 0 81H129V0Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          {/* Two Images Following the Main BG Image in Responsive */}
          {/* Large Circle (img2.jpg: family at plane, aligned right-0 bottom-0) */}
          <div className="absolute right-0 bottom-0 w-[136px] h-[136px] sm:w-[155px] sm:h-[155px] rounded-full border-[7px] sm:border-[8px] border-white shadow-xl overflow-hidden z-10 select-none">
            <Image
              src="/home/WhyChooseUs/img2.jpg"
              alt="Family travel"
              fill
              priority
              sizes="160px"
              className="object-cover object-center"
            />
          </div>

          {/* Small Circle (img.jpg: couple with map, aligned bottom-0, overlapping on left) */}
          <div className="absolute right-[96px] sm:right-[112px] bottom-0 w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] rounded-full border-[5px] sm:border-[6px] border-white shadow-xl overflow-hidden z-20 select-none">
            <Image
              src="/home/WhyChooseUs/img.jpg"
              alt="Local exploration"
              fill
              priority
              sizes="100px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Text Container: Has its own dedicated div below images div */}
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: BRAND_EASE }}
          className="w-full max-w-[328px] sm:max-w-[400px] mx-auto pt-8 pb-4"
        >
          <h2 className="font-heading italic text-2xl sm:text-3xl font-bold text-[#101C49] text-center mb-6 leading-tight">
            {w?.title || "Why Choose Us"}
          </h2>

          <div className="flex flex-col space-y-5 w-full">
            {featureItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
                whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: BRAND_EASE,
                }}
                className="flex items-start gap-4 sm:gap-5"
              >
                <div className="relative w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] shrink-0 select-none">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={52}
                    height={52}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="font-sans text-[15px] sm:text-base font-bold text-[#101C49] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#5B6580] font-normal mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
