"use client";

import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useSettingsMap } from "@/features/settings/useSettings";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ContactInfoCards() {
  const { dictionary } = useLocale();
  const { getValue } = useSettingsMap();
  const info = (dictionary.contact as Record<string, unknown>).info as
    | Record<string, string>
    | undefined;
  const shouldReduce = useReducedMotion();

  const phoneValue = getValue("contact.phone");
  const emailValue = getValue("contact.email");
  const officeValue = getValue("contact.office");
  const hoursValue = getValue("contact.workingHours");

  const eyebrow = info?.eyebrow || "DIRECT REACH";
  const heading = info?.heading || "Our Contact Information";
  const description =
    info?.description ||
    "Have questions about Red Sea excursions, diving experiences, or private transfers? Connect with our dedicated travel team through any of the channels below and let us help you plan your perfect getaway.";

  const items = [
    {
      id: "phone",
      icon: FiPhone,
      label: info?.phoneLabel || "PHONE NUMBERS",
      value: phoneValue,
      href: `tel:${phoneValue.replace(/\s+/g, "")}`,
    },
    {
      id: "email",
      icon: FiMail,
      label: info?.emailLabel || "EMAIL ADDRESSES",
      value: emailValue,
      href: `mailto:${emailValue}`,
    },
    {
      id: "office",
      icon: FiMapPin,
      label: info?.officeLabel || "OUR OFFICES",
      value: officeValue,
      href: undefined,
    },
    {
      id: "hours",
      icon: FiClock,
      label: info?.hoursLabel || "WORKING HOURS",
      value: hoursValue,
      href: undefined,
    },
  ];

  const fadeUp = (i: number) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: {
      duration: shouldReduce ? 0.1 : 0.45,
      delay: shouldReduce ? 0 : i * 0.08,
      ease: BRAND_EASE,
    },
  });

  return (
    <div className="w-full">
      {/* Eyebrow */}
      <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#1A3399] mb-2">
        {eyebrow}
      </span>

      {/* Heading */}
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#101C49] tracking-tight leading-tight mb-3">
        {heading}
      </h2>

      {/* Description */}
      <p className="font-sans text-xs sm:text-sm text-[#888888] leading-relaxed mb-6 sm:mb-8 max-w-lg">
        {description}
      </p>

      {/* 4 Vertically Stacked Cards */}
      <div className="space-y-3.5 sm:space-y-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const content = (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[14px] bg-[#F0F4FC] text-[#1A3399] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#888888] mb-0.5">
                  {item.label}
                </span>
                <span className="block font-sans text-sm sm:text-base font-bold text-[#101C49] truncate">
                  {item.value}
                </span>
              </div>
            </div>
          );

          return (
            <motion.div
              key={item.id}
              {...fadeUp(idx)}
              className="bg-white rounded-[20px] p-4 sm:p-5 border-[0.6px] border-[#E1E7E3]"
            >
              {content}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
