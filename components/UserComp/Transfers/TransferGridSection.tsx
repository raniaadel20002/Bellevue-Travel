"use client";

import { TRANSFER_VEHICLES } from "./transfersData";
import TransferCard from "./TransferCard";

export default function TransferGridSection() {
  const handleInquiryService = () => {
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inquiry" className="w-full bg-[#F7EDE1] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <span className="block font-sans text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#FDE61A] mb-2 sm:mb-3">
              Transfers
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#101C49] tracking-wide leading-tight mb-2 sm:mb-3">
              Comfortable Airport &amp; Private Transfers
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#101C49] font-normal max-w-xl">
              Arrive relaxed. Licensed drivers, modern air-conditioned vehicles
              and fixed prices from airport pickups to inter-city rides.
            </p>
          </div>

          <button
            type="button"
            onClick={handleInquiryService}
            className="self-start sm:self-auto border border-[#101C49] text-[#101C49] hover:bg-[#101C49] hover:text-[#F7EDE1] rounded-full px-7 py-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer group"
          >
            Inquiry Service
          </button>
        </div>

        {/* Transfer Cards Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TRANSFER_VEHICLES.map((vehicle) => (
            <TransferCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
