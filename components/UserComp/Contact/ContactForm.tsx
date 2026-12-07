"use client";

import { useState } from "react";
import { FiSend, FiLock, FiCheck } from "react-icons/fi";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useSettingsMap } from "@/features/settings/useSettings";

export default function ContactForm() {
  const { dictionary } = useLocale();
  const { getValue } = useSettingsMap();
  const whatsappNumber = getValue("contact.whatsapp").replace(/\D/g, "") || "201004829104";
  const f = dictionary.contact.form;
  const formDict = f as unknown as Record<string, string>;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    if (!fullName || !formData.email.trim() || !formData.message.trim()) {
      toast.error(f.errorRequired);
      return;
    }

    setIsSubmitting(true);

    const textLines = [
      "*New Contact Inquiry - Bellevue Travel*",
      "",
      `*First Name:* ${formData.firstName.trim()}`,
      `*Last Name:* ${formData.lastName.trim() || "Not provided"}`,
      `*Email:* ${formData.email.trim()}`,
      `*Phone:* ${formData.phone.trim() || "Not provided"}`,
      "",
      "*Message:*",
      formData.message.trim(),
    ];

    const encodedText = encodeURIComponent(textLines.join("\n"));
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 lg:p-10 border-1 border-[#E1E7E3]">
      {/* Form Header */}
      <div className="mb-6 sm:mb-7">
        <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#101C49] tracking-tight leading-tight mb-1.5">
          {f.heading}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#888888]">
          {formDict.subtitle ||
            "send a message and we will respond as soon as possible"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Row 1: First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="firstName"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {formDict.firstName || "First Name"} *
            </label>
            <input
              id="firstName"
              type="text"
              required
              placeholder={formDict.firstNamePlaceholder || "e.g. Ahmed"}
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="w-full px-4 py-3 rounded-[12px] sm:rounded-[14px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {formDict.lastName || "Last Name"} *
            </label>
            <input
              id="lastName"
              type="text"
              required
              placeholder={formDict.lastNamePlaceholder || "e.g. Hassan"}
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              className="w-full px-4 py-3 rounded-[12px] sm:rounded-[14px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>
        </div>

        {/* Row 2: Phone Number & Email Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="phone"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {formDict.phone || "Phone Number"} *
            </label>
            <input
              id="phone"
              type="tel"
              required
              placeholder={formDict.phonePlaceholder || "+20 100 000 0000"}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-4 py-3 rounded-[12px] sm:rounded-[14px] bg-[#F8FAFC] border border-slate-200/90 text-sm font-sans text-[#101C49] placeholder:text-[#5B6580]/50 focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
            >
              {formDict.email || "Email Address"} *
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder={formDict.emailPlaceholder || "name@example.com"}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 rounded-[12px] bg-[#F8FAFC] border border-[#E1E7E3] text-sm font-sans text-[#101C49] placeholder:text-[#888888] focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all"
            />
          </div>
        </div>

        {/* Row 3: Message */}
        <div>
          <label
            htmlFor="message"
            className="block font-sans text-xs font-bold text-[#101C49] mb-1.5"
          >
            {f.message} *
          </label>
          <textarea
            id="message"
            rows={4}
            required
            placeholder={
              f.messagePlaceholder ||
              "Tell us about your travel dates, resort, or questions..."
            }
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full px-4 py-3 rounded-[12px] bg-[#F8FAFC] border border-[#E1E7E3] text-sm font-sans text-[#101C49] placeholder:text-[#888888] focus:bg-white focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] outline-none transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#1A3399] text-white font-sans font-semibold text-sm sm:text-base py-3.5 sm:py-4 px-6 rounded-[12px] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-70"
        >
          {isSent ? (
            <>
              <FiCheck className="w-4 h-4 text-emerald-400" />
              <span>{f.sent}</span>
            </>
          ) : (
            <>
              <span>{formDict.sendInquiry || "Send Inquiry"}</span>
              <FiSend className="w-4 h-4 transform " />
            </>
          )}
        </button>

        {/* Privacy Note */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-[#888888] pt-1">
          <FiLock className="w-3.5 h-3.5 text-[#888888] shrink-0" />
          <span>
            {formDict.privacy ||
              "Your information is kept strictly confidential and protected under our privacy terms."}
          </span>
        </div>
      </form>
    </div>
  );
}
