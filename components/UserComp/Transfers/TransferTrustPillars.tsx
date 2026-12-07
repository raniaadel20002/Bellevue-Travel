"use client";

import { FiClock, FiShield, FiUserCheck } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function TransferTrustPillars() {
  const { dictionary: dict } = useLocale();
  const tr = dict.transfers as unknown as Record<string, string>;

  const cards = [
    {
      icon: FiClock,
      title: tr.trust1Title || "On-time, every time",
      desc: tr.trust1Desc || "Drivers track your flight live.",
    },
    {
      icon: FiShield,
      title: tr.trust2Title || "Licensed & insured",
      desc: tr.trust2Desc || "Professional, vetted drivers.",
    },
    {
      icon: FiUserCheck,
      title: tr.trust3Title || "Meet & greet",
      desc: tr.trust3Desc || "Name board at arrivals, help with bags.",
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-white rounded-[20px] p-5 border border-slate-200/70 shadow-2xs flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-[#EAF0FC] text-[#1A3399] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-[#101C49] leading-snug">
                {card.title}
              </h3>
              <p className="font-sans text-xs text-[#5B6580] mt-0.5">
                {card.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
