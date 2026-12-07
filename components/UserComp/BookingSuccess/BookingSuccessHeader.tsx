"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FiCheck, FiStar } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface BookingSuccessHeaderProps {
  guestName?: string;
  bookingType: string;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const badgeVariants: Variants = {
  hidden: { scale: 0.75, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      duration: 0.45,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      delay: 0.12,
      ease: BRAND_EASE,
    },
  },
};

export default function BookingSuccessHeader({
  guestName,
  bookingType,
}: BookingSuccessHeaderProps) {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const tHeader = dict.bookingSuccess.header;
  const hDict = tHeader as unknown as Record<string, string>;

  const getReadableType = () => {
    switch (bookingType.toLowerCase()) {
      case "hotel":
        return tHeader.hotelSecured;
      case "diving":
        return tHeader.divingSecured;
      case "trip":
        return tHeader.tripSecured;
      case "transfer":
        return tHeader.transferSecured;
      default:
        return tHeader.generalSecured;
    }
  };

  const greeting = guestName
    ? tHeader.thankYouGuest.replace("{name}", guestName)
    : tHeader.thankYou;

  const confirmedDate = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="relative bg-white rounded-[24px] sm:rounded-[28px] p-8 sm:p-12 shadow-[0px_4px_24px_rgba(16,28,73,0.06)] border border-slate-100 text-center max-w-3xl mx-auto overflow-hidden space-y-5">
      {/* Top Accent Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#1A3399] via-[#7C8F50] to-[#FDE61A]"
      />

      {/* Animated Checkmark Badge with Star */}
      <motion.div
        variants={shouldReduce ? undefined : badgeVariants}
        initial="hidden"
        animate="visible"
        className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#EAF0FC] text-[#1A3399] border-[5px] border-white shadow-[0px_4px_18px_0px_#101C491F]"
      >
        <FiCheck className="w-7 h-7 stroke-[2.5]" />
        <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FDE61A] text-[#101C49] flex items-center justify-center shadow-xs">
          <FiStar className="w-3 h-3 fill-current" />
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.div
        variants={shouldReduce ? undefined : textVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#EAF0FC] text-[#1A3399] text-[11px] font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A3399]" />
          <span>{getReadableType()}</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101C49] leading-tight">
          {tHeader.title}
        </h1>

        <p className="font-sans text-xs sm:text-sm text-[#5B6580] leading-relaxed max-w-lg mx-auto">
          {greeting} {tHeader.description}
        </p>

        <div className="pt-1">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F8FC] border border-slate-200/80 text-xs text-[#5B6580]">
            <span>{hDict.confirmedOn || "Confirmed on"}</span>
            <strong className="text-[#101C49]">{confirmedDate}</strong>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
