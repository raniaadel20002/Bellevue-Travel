"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function TransferHeroBanner() {
  const { locale, dictionary: dict } = useLocale();
  const t = dict.transfers.hero;
  const tr = dict.transfers as unknown as Record<string, string>;

  return (
    <>
      <section className="relative w-full min-h-[280px] py-8 sm:h-[320px] lg:h-[360px] flex items-center text-white overflow-hidden">
        <Image
          src="/Transfers/hero.jpg"
          alt={t.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16, 28, 73, 0.9) 25.48%, rgba(16, 28, 73, 0.7) 51.44%, rgba(16, 28, 73, 0) 92.31%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 py-6 sm:p-10 lg:py-20">

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2.5">
              <span className="hidden sm:flex w-6 h-[1.5px] bg-[#FDE61A]" />
              <span className="font-sans text-[13px] font-bold tracking-[0.22em] uppercase text-[#FDE61A]">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="font-heading text-[30px] sm:text-[48px] lg:text-[50px] font-semibold leading-[1.12] text-white mb-3">
              {t.title}
            </h1>

            <p className="font-sans text-[15px] sm:text-[17px] text-[#F7EDE1D9] leading-relaxed max-w-xl mx-auto sm:mx-0">
              {t.description}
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
            {dict.flightsPage.breadcrumbHome}
          </Link>
          <span className="text-slate-400">/</span>
          <span>{tr.breadcrumbServices || "Services"}</span>
          <span className="text-slate-400">/</span>
          <span className="font-bold text-[#101C49]">
            {tr.breadcrumbTransfers || "Transfers"}
          </span>
        </nav>
      </div>
    </>
  );
}
