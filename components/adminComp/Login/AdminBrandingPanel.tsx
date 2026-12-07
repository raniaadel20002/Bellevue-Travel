"use client";

import Image from "next/image";
import Link from "next/link";

export default function AdminBrandingPanel() {
  return (
    <section className="relative w-full lg:w-1/2 xl:w-[52%] min-h-[380px] sm:min-h-[460px] lg:min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-16 overflow-hidden bg-[#101C49]">

      {/* Top Floating Circular Logo Emblem */}
      <div className="relative z-10 flex justify-center lg:justify-start">
        <Link
          href="/"
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center border-4 border-white/25 hover:scale-105 transition-transform duration-300 gap-1"
        >
          <Image
            src="/home/hero/logo.svg"
            alt=""
            width={32}
            height={28}
            className="shrink-0 mb-1"
          />

          <span className="font-heading text-xs sm:text-sm font-bold tracking-[0.06em] text-[#101C49] leading-tight text-center px-2">
            Bellevue Travel
          </span>

          <span className="font-sans text-[8px] sm:text-[9px] font-semibold tracking-[0.22em] text-[#1A3399] uppercase leading-none text-center mt-0.5">
            Admin
          </span>
        </Link>
      </div>

      {/* Bottom Typography Area */}
      <div className="relative z-10 mt-auto pt-8">
        <span className="font-sans text-xs font-bold tracking-[0.25em] text-[#FDE61A] uppercase block mb-2 sm:mb-3">
          Admin Workspace
        </span>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15] mb-3 sm:mb-4 max-w-xl">
          Manage travel experiences with clarity.
        </h1>

        <p className="font-sans text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-md">
          Secure access for keeping tours, content, and daily operations in one
          calm dashboard.
        </p>
      </div>
    </section>
  );
}
