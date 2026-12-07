"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiCompass, FiArrowLeft } from "react-icons/fi";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isValidLocale,
  SupportedLocale,
} from "@/features/i18n/i18nConfig";

export default function NotFoundPage() {
  const pathname = usePathname();
  const firstSeg = pathname?.split("/").filter(Boolean)[0] || "";
  const locale: SupportedLocale = isValidLocale(firstSeg) ? firstSeg : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const t = dict.common.notFound;

  const quickLinks = [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.trips, href: `/${locale}/trips` },
    { label: dict.nav.destinations, href: `/${locale}/destinations` },
    { label: dict.nav.divingCourses, href: `/${locale}/diving-courses` },
    { label: dict.nav.accommodation, href: `/${locale}/accommodation` },
    { label: dict.nav.transfers, href: `/${locale}/transfers` },
    { label: dict.footer.links.blog, href: `/${locale}/blog` },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex flex-col justify-between text-[#101C49] font-sans">
      {/* Brand Header */}
      <header className="w-full bg-white border-b border-[#888888]/20 shadow-[0px_2px_12px_0px_rgba(0,0,0,0.05)]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3.5 group">
            <img
              src="/home/hero/logo.svg"
              alt="Bellevue Travel Logo"
              className="w-12 h-12 object-contain shrink-0"
            />

            <span className="font-heading italic text-2xl font-bold tracking-[0.08em] text-[#101C49] transition-colors group-hover:text-[#024f67]">
              Bellevue Travel
            </span>
          </Link>

          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#101C49] hover:text-[#FDE61A] transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{t.backToHome}</span>
          </Link>
        </div>
      </header>

      {/* Main 404 Hero Container */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl w-full bg-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 text-center shadow-[0px_2px_12px_0px_rgba(0,0,0,0.08)] border border-[#888888]/20">
          {/* Eyebrow */}
          <span className="font-sans text-xs sm:text-sm font-bold tracking-[0.25em] text-[#FDE61A] uppercase block mb-3">
            {t.badge}
          </span>

          {/* Large Stylized 404 Heading */}
          <h1 className="font-heading text-7xl sm:text-8xl lg:text-9xl font-bold text-[#101C49] leading-none mb-3">
            404
          </h1>

          {/* Subheading */}
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-normal text-[#101C49] mb-4">
            {t.title}
          </h2>

          {/* Explanatory Text */}
          <p className="font-sans text-sm sm:text-base text-[#888888] leading-relaxed max-w-lg mx-auto mb-8 sm:mb-10">
            {t.description}
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
            <Link
              href={`/${locale}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#101C49] hover:bg-[#024f67] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full transition-colors shadow-sm"
            >
              <FiHome className="w-4 h-4 text-[#FDE61A]" />
              <span>{t.returnHome}</span>
            </Link>

            <Link
              href={`/${locale}/trips`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#101C49] text-[#101C49] hover:bg-[#101C49]/5 font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-full transition-colors"
            >
              <FiCompass className="w-4 h-4 text-[#FDE61A]" />
              <span>{t.exploreTrips}</span>
            </Link>
          </div>

          {/* Quick Helpful Directory Links */}
          <div className="pt-6 border-t border-[#888888]/15">
            <span className="font-sans text-xs text-[#888888] uppercase tracking-wider block mb-3">
              {t.popularTitle}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-1.5 rounded-full bg-[#F7F8FC]/80 hover:bg-[#F7F8FC] text-[#101C49] text-xs font-semibold transition-colors border border-[#888888]/15"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Brand Footer Strip */}
      <footer className="w-full py-6 text-center text-xs text-[#888888] border-t border-[#888888]/15 bg-white">
        <p>{t.copyright}</p>
      </footer>
    </div>
  );
}
