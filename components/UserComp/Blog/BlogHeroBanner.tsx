"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function BlogHeroBanner() {
  const { locale, dictionary } = useLocale();
  const hero = dictionary.blog.hero;
  const heroDict = hero as unknown as Record<string, string>;
  const shouldReduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduce ? 0.15 : 0.55,
      delay: shouldReduce ? 0 : delay,
      ease: BRAND_EASE,
    },
  });

  return (
    <section className="relative w-full bg-[#101C49] overflow-hidden py-13 sm:py-21 lg:py-23 shadow-[0px_16px_40px_0px_rgba(1,62,81,0.18)]">
      <div className="max-w-[1370px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-14">
          {/* Left Column: Breadcrumb, Heading, Subtitle */}
          <div className="max-w-xl">
            <motion.div
              {...fadeUp(0)}
              className="flex items-center gap-2 text-xs sm:text-sm lg:text-[15px] font-medium text-white mb-2 sm:mb-4"
            >
              <Link
                href={`/${locale}`}
                className="hover:text-white transition-colors"
              >
                {heroDict.breadcrumbHome || "Home"}
              </Link>
              <span className="text-white">&rsaquo;</span>
              <span className="text-white font-semibold">
                {heroDict.breadcrumbBlogs || "Blogs"}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="font-heading text-xs sm:text-sm lg:text-[58px] font-semibold text-white leading-[1.12] tracking-tight mb-4 sm:mb-5"
            >
              {hero.heading}
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="font-sans text-xs sm:text-sm lg:text-[18px] text-white font-normal leading-relaxed max-w-lg"
            >
              {hero.description}
            </motion.p>
          </div>

          {/* Right Column: BLOG Speech Bubble Graphic */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduce ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduce ? 0.15 : 0.6,
              delay: shouldReduce ? 0 : 0.18,
              ease: BRAND_EASE,
            }}
            className="relative w-[260px] sm:w-[340px] lg:w-[460px] lg:mr-15 mr-4 aspect-[777/312] shrink-0 self-center lg:self-auto"
          >
            <Image
              src="/Blog/hero.png"
              alt="Blog"
              fill
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 400px"
              className="object-contain select-none"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
