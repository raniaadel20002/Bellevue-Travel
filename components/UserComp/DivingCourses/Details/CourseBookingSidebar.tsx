"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiCompass, FiLoader } from "react-icons/fi";
import { getTomorrowIsoDate } from "@/shared/utils/cartPricing";
import { useCourseBookingSubmit } from "@/features/divingCourses/useCourseBookingSubmit";
import { LuWaves } from "react-icons/lu";
import CourseGuestDetailsFields from "./CourseGuestDetailsFields";
import { LuCalendar } from "react-icons/lu";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

interface CourseBookingSidebarProps {
  courseId: string;
  courseName: string;
  courseImage?: string;
  unitPrice: number;
  currency: string;
  locale: string;
  t: Record<string, string>;
}

export default function CourseBookingSidebar({
  courseId,
  courseName,
  courseImage,
  unitPrice,
  currency,
  locale,
  t,
}: CourseBookingSidebarProps) {
  const { isSubmitting, submitCourseBooking } = useCourseBookingSubmit();
  const [date, setDate] = useState(getTomorrowIsoDate());
  const [participants, setParticipants] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [roomNo, setRoomNo] = useState("");

  const code = (currency || "EUR").toUpperCase();
  const symbol =
    code === "USD" ? "$" : code === "EUR" ? "€" : code === "GBP" ? "£" : "$";
  const totalPrice = unitPrice * participants;

  const formattedDate = date
    ? new Date(date).toLocaleDateString(locale, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitCourseBooking({
      courseId,
      courseName,
      date,
      participants,
      unitPrice,
      totalPrice,
      currency,
      fullName,
      email,
      phone,
      hotelName,
      roomNo,
      locale,
      errorMessage: t.errorMessage,
    });
  };

  return (
    <div
      id="booking-sidebar"
      className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-7 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] lg:sticky lg:top-28"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div>
          <span className="block text-[11px] font-bold tracking-[0.2em] text-[#5B6580] uppercase mb-0.5">
            {t.instantEnrollment}
          </span>
          <h3 className="font-heading text-2xl font-bold text-[#101C49]">
            {t.courseBooking}
          </h3>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#101C49] text-white flex items-center justify-center shrink-0">
          <LuWaves className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* Mini Course Preview Box */}
      <div className="flex items-center gap-3 p-3 rounded-[16px] bg-[#F7F8FC] border border-[#DCE5F9] mb-4">
        <div className="relative w-11 h-11 rounded-[10px] overflow-hidden shrink-0 bg-slate-100">
          {courseImage ? (
            <Image
              src={courseImage}
              alt={courseName}
              fill
              sizes="44px"
              className="object-cover"
            />
          ) : (
            <NoImagesPlaceholder compact />
          )}
        </div>
        <div className="min-w-0">
          <p className="font-heading text-sm font-bold text-[#101C49] truncate">
            {courseName}
          </p>
          <p className="font-sans text-[11px] font-semibold text-[#101C49]/60 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FDE61A]" />
            {t.accredited}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preferred Start Date */}
        <div>
<div className="flex items-center justify-between mb-5 text-[11px] font-bold uppercase tracking-wider text-[#101C49]">
  <div className="flex items-center gap-2">
    <LuCalendar className="w-4 h-4" />
    <span>{t.preferredStartDate}</span>
  </div>

  <span className="text-[10px] text-[#101C49] font-semibold tracking-widest">
    {t.daily}
  </span>
</div>
          <input
            type="date"
            min={getTomorrowIsoDate()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] text-[14px] font-bold text-[#101C49] focus:outline-hidden focus:ring-2 focus:ring-[#1A3399]/30"
            required
          />
          <p className="text-[11px] text-[#101C49] font-bold mt-5  font-medium pl-1">
            {formattedDate}
          </p>
        </div>

        {/* Number of Divers Stepper */}
        <div className="border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#101C49]">
                {t.numberOfDivers}
              </p>
              <p className="text-[11px] text-[#101C49]/60 font-medium">
                {symbol}
                {unitPrice} {t.perPerson}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setParticipants((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-full border border-[#101C49] hover:border-[#101C49] flex items-center justify-center text-sm font-bold text-[#101C49] transition-colors cursor-pointer"
              >
                -
              </button>
              <span className="text-xs font-bold text-[#101C49] min-w-4 text-center">
                {participants}
              </span>
              <button
                type="button"
                onClick={() => setParticipants((p) => Math.min(10, p + 1))}
                className="w-7 h-7 rounded-full border border-[#101C49] hover:border-[#101C49] flex items-center justify-center text-sm font-bold text-[#101C49] transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Inline Guest Details Fields */}
        <CourseGuestDetailsFields
          fullName={fullName}
          onFullNameChange={setFullName}
          email={email}
          onEmailChange={setEmail}
          phone={phone}
          onPhoneChange={setPhone}
          hotelName={hotelName}
          onHotelNameChange={setHotelName}
          roomNo={roomNo}
          onRoomNoChange={setRoomNo}
          labels={t}
        />



        {/* Price Breakdown */}
        <div className="border-t border-slate-100 py-3 space-y-2 text-xs">
          <span className="font-heading text-[18px] font-bold tracking-wider py-2 mb-2 text-[#101C49]">{t.priceBreakdown}</span> 
          <div className="flex items-center justify-between mt-4 text-[#101C49]/75">
            <span>
              {t.numberOfDivers} ({participants} × {symbol}
              {unitPrice})
            </span>
            <span className="font-semibold text-[#101C49]">
              {symbol}
              {totalPrice}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#101C49]/75">
            <span>{t.equipmentAndBoat}</span>
            <span className="font-semibold text-[#101C49]">{t.included}</span>
          </div>
        </div>

        {/* Total Highlight Box */}
        <div className="p-3.5 rounded-[14px] bg-[#F7F8FC] border border-[#C1BFBA] flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-[#101C49]">
            {t.totalCourseFee}
          </span>
          <div className="text-right">
            <span className=" text-xl font-extrabold text-[#101C49]">
              {symbol}
              {totalPrice}
            </span>
            <span className="text-[11px] text-[#5B6580] font-medium ml-1">
              {t.total}
            </span>
          </div>
        </div>

        {/* Primary Booking Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-full bg-[#101C49] hover:bg-[#1A3399] text-white font-semibold text-xs tracking-wider shadow-md transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <FiLoader className="w-4 h-4 animate-spin text-[#FDE61A]" />
              <span>{t.submitting}</span>
            </>
          ) : (
            <>
              <span>{t.proceedToBooking || t.confirmBooking}</span>
              <FiArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Footer Guarantee */}
      <p className="text-[11px] text-center text-[#101C49]/60 leading-relaxed mt-3">
        {t.bookingFooterNotice}
      </p>
    </div>
  );
}
