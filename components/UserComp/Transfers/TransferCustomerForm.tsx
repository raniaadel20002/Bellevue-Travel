"use client";

import { useLocale } from "@/shared/providers/LocaleProvider";
import { CountryTransferItem } from "@/models/countryTransfer";
import { TransferCommunicationMethodEnum } from "@/models/transferBooking";

interface TransferCustomerFormProps {
  name: string;
  countryTransferId: number;
  countries: CountryTransferItem[];
  email: string;
  communicationMethod: TransferCommunicationMethodEnum;
  phone: string;
  onNameChange: (val: string) => void;
  onCountryChange: (id: number) => void;
  onEmailChange: (val: string) => void;
  onCommunicationMethodChange: (method: TransferCommunicationMethodEnum) => void;
  onPhoneChange: (val: string) => void;
}

export default function TransferCustomerForm({
  name,
  countryTransferId,
  countries,
  email,
  communicationMethod,
  phone,
  onNameChange,
  onCountryChange,
  onEmailChange,
  onCommunicationMethodChange,
  onPhoneChange,
}: TransferCustomerFormProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.customer;
  const tr = dict.transfers as unknown as Record<string, string>;

  const methods = [
    { id: TransferCommunicationMethodEnum.WhatsApp, label: t.methods.whatsapp },
    { id: TransferCommunicationMethodEnum.Phone, label: t.methods.phone },
    { id: TransferCommunicationMethodEnum.Email, label: t.methods.email },
    { id: TransferCommunicationMethodEnum.Viber, label: t.methods.viber },
  ];

  return (
    <section className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          4
        </span>
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {tr.customerSubtitle ||
              "Your chauffeur will hold a name board at arrivals with this name."}
          </p>
        </div>
      </div>

      {/* 2x2 Grid matching Figma */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.fullName} *
          </label>
          <input
            type="text"
            placeholder={t.fullNamePlaceholder}
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.phone} *
          </label>
          <div className="flex gap-2">
            <select
              value={countryTransferId}
              onChange={(e) => onCountryChange(Number(e.target.value))}
              className="w-28 sm:w-32 px-2.5 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer shrink-0 truncate"
              title="Country Phone Code"
            >
              {countries.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code ? `${c.code} ${c.name}` : c.name}
                </option>
              ))}
            </select>

            <input
              type="tel"
              placeholder={t.phonePlaceholder}
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.email} *
          </label>
          <input
            type="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#101C49]">
            {t.preferredContact} *
          </label>
          <select
            value={communicationMethod}
            onChange={(e) =>
              onCommunicationMethodChange(
                Number(e.target.value) as TransferCommunicationMethodEnum
              )
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium focus:outline-hidden focus:bg-white focus:border-[#1A3399] cursor-pointer"
          >
            {methods.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
