"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function FlightsHeroBanner() {
  const { locale, dictionary } = useLocale();
  const t = dictionary.flightsPage;

  return (
    <>
      {/* Hero Banner with /Flights/hero.jpg */}
      <section className="relative w-full h-full flex items-center text-white overflow-hidden">
        <Image
          src="/Flights/hero.jpg"
          alt="Private and Commercial Flight Inquiry"
          fill
          priority
          sizes="100vw"
          className="object-cover "
        />

        {/* Dark Navy Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16, 28, 73, 0.9) 25.48%, rgba(16, 28, 73, 0.7) 51.44%, rgba(16, 28, 73, 0) 92.31%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto p-15 lg:py-34">
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="hidden sm:flex w-6 h-[1.5px] bg-[#FDE61A]" />
              <span className="font-sans text-[13px] font-bold tracking-[0.22em] uppercase text-[#FDE61A]">
                {t.heroEyebrow}
              </span>
            </div>

            <h1 className="font-heading sm:text-[48px] lg:text-[60px] font-semibold leading-[1.12] text-white mb-3">
              {t.heroTitle}
            </h1>

            <p className="font-sans text-[15px] sm:text-[17px] text-[#F7EDE1D9] leading-relaxed max-w-xl mx-auto sm:mx-0">
              {t.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-sans text-[#5B6580]"
        >
          <Link
            href={`/${locale}`}
            className="hover:text-[#101C49] transition-colors"
          >
            {t.breadcrumbHome}
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-bold text-[#101C49]">{t.breadcrumbFlights}</span>
        </nav>
      </div>
    </>
  );
}
