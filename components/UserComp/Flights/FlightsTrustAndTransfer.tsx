"use client";

import React from "react";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function FlightsTrustAndTransfer() {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  const trustCards = [
    {
      iconSrc: "/Flights/bag-ico.svg",
      title: t.trust1Title,
      desc: t.trust1Desc,
    },
    {
      iconSrc: "/Flights/bag-ico (1).svg",
      title: t.trust2Title,
      desc: t.trust2Desc,
    },
    {
      iconSrc: "/Flights/bag-ico (2).svg",
      title: t.trust3Title,
      desc: t.trust3Desc,
    },
  ];

  return (
    <div className="pt-2">
      {/* 3 Trust Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {trustCards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-[20px] p-5 border border-slate-200/70 shadow-2xs flex items-center gap-4"
          >
            <img
              src={card.iconSrc}
              alt=""
              width={40}
              height={40}
              className="w-10 h-10 shrink-0"
            />
            <div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-[#101C49] leading-snug">
                {card.title}
              </h3>
              <p className="font-sans text-xs text-[#5B6580] mt-0.5">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
