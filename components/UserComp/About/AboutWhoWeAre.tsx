"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function AboutWhoWeAre() {
  const { locale, dictionary } = useLocale();
  const w = dictionary.about.whoWeAre;
  const whoDict = w as unknown as Record<string, unknown>;

  const breadcrumbHome = (whoDict.breadcrumbHome as string) || "Home";
  const breadcrumbAbout = (whoDict.breadcrumbAbout as string) || "About Us";
  const mainTitle = (whoDict.mainTitle as string) || "About Us";
  const eyebrow = (whoDict.eyebrow as string) || "WHO WE ARE";
  const heading =
    (whoDict.heading as string) ||
    "Your Trusted Partner in Discovering Authentic Egypt";
  const description =
    (whoDict.description as string) ||
    "Founded on the sun-drenched shores of Hurghada, Bellevue Travel connects curious travelers with the living soul of Egypt, from vibrant Red Sea coral sanctuaries in Marsa Alam to timeless temple corridors along the Nile in Luxor and Cairo. Our goal is to make every excursion effortless, transparent, and deeply memorable.";

  const bullets = (whoDict.bullets as string[]) || [
    "Licensed Egyptian Tour Operator",
    "Certified Red Sea & Nile Guides",
    "24/7 Local Concierge Support",
  ];

  return (
    <section className="w-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5B6580] mb-2 sm:mb-3">
        <Link href={`/${locale}`} className=" transition-colors">
          {breadcrumbHome}
        </Link>
        <span className="text-slate-400">›</span>
        <span className="text-[#1A3399] font-semibold">{breadcrumbAbout}</span>
      </div>

      {/* Main Page Title */}
      <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#101C49] tracking-tight mb-4">
        {mainTitle}
      </h1>

      <div className="w-16 h-[5px] rounded-[5px] bg-[#FDE61A] mb-8 sm:mb-12" />

      {/* 2-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Story & Highlights */}
        <div className="lg:col-span-6">
          <span className="block font-sans text-xs font-extrabold tracking-[0.2em] uppercase text-[#1A3399] mb-2">
            {eyebrow}
          </span>

          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#101C49] leading-tight mb-4">
            {heading}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-[#182B38] leading-relaxed mb-6 sm:mb-8">
            {description}
          </p>

          {/* 3 Checkmark Items */}
          <ul className="space-y-3.5 sm:space-y-4">
            {bullets.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <div className="relative w-[22px] h-[22px] shrink-0">
                  <Image
                    src="/About/ckc.svg"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-sans text-xs sm:text-sm font-bold text-[#101C49]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Travelers Photo at Great Pyramid */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden shadow-[0px_12px_40px_0px_#101C492E]">
            <Image
              src="/About/body.png"
              alt="Happy travelers at the Great Pyramid of Giza"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
