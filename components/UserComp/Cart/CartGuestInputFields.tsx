"use client";

import React from "react";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface CartGuestInputFieldsProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    nationality: string;
    hotelName: string;
    roomNo: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function CartGuestInputFields({
  formData,
  onChange,
}: CartGuestInputFieldsProps) {
  const { dictionary } = useLocale();
  const t = dictionary.cartPage;

  const inputCls =
    "w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-sm text-[#101C49] placeholder:text-[#5B6580]/55 focus:bg-white focus:border-[#1A3399] outline-hidden transition-all";
  const labelCls = "block text-xs font-bold text-[#101C49] mb-1.5";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className={labelCls}>{t?.firstName || "First name"} *</label>
        <input
          type="text"
          name="firstName"
          required
          value={formData.firstName}
          onChange={onChange}
          placeholder="John"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>{t?.lastName || "Last name"} *</label>
        <input
          type="text"
          name="lastName"
          required
          value={formData.lastName}
          onChange={onChange}
          placeholder="Doe"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>{t?.email || "Email address"} *</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={onChange}
          placeholder="john.doe@example.com"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>{t?.phone || "Phone / WhatsApp"} *</label>
        <input
          type="tel"
          name="phone"
          required
          value={formData.phone}
          onChange={onChange}
          placeholder="+49 151 2345678"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>
          {t?.nationality || "Nationality"} *
        </label>
        <input
          type="text"
          name="nationality"
          required
          value={formData.nationality}
          onChange={onChange}
          placeholder="e.g. Swiss, German, British..."
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>
          {t?.hotelName || "Hotel / resort name (pickup location)"} *
        </label>
        <input
          type="text"
          name="hotelName"
          required
          value={formData.hotelName}
          onChange={onChange}
          placeholder="e.g. Al Dau Grand Red Sea Resort"
          className={inputCls}
        />
      </div>

      <div className="sm:col-span-2">
        <label className={labelCls}>
          {t?.roomNo || "Room number (optional)"}
        </label>
        <input
          type="text"
          name="roomNo"
          value={formData.roomNo}
          onChange={onChange}
          placeholder="e.g. 204"
          className={inputCls}
        />
      </div>
    </div>
  );
}
