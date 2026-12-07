"use client";

import Link from "next/link";
import { FiShoppingCart, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function CartEmptyState() {
  const { locale, dictionary } = useLocale();
  const t = dictionary.cartPage;

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-14 text-center shadow-[0px_4px_24px_rgba(16,28,73,0.06)] border border-slate-100 max-w-lg mx-auto space-y-6 font-sans">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#EAF0FC] flex items-center justify-center text-[#101C49]">
        <FiShoppingCart className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49]">
          {t?.emptyTitle || "Your Cart is Empty"}
        </h2>
        <p className="text-xs sm:text-sm text-[#5B6580] max-w-sm mx-auto leading-relaxed">
          {t?.emptyDesc ||
            "You haven't added any trips or excursions to your cart yet. Explore our collection of handpicked adventures across Egypt."}
        </p>
      </div>

      <div>
        <Link
          href={`/${locale}/trips`}
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#1A3399] hover:bg-[#101C49] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
        >
          <span>{t?.exploreTrips || "Explore Trips"}</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
