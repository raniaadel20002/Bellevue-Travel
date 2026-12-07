"use client";

import { useLocale } from "@/shared/providers/LocaleProvider";

interface TransferNotesFormProps {
  notes: string;
  onNotesChange: (val: string) => void;
}

export default function TransferNotesForm({
  notes,
  onNotesChange,
}: TransferNotesFormProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.notes;
  const tr = dict.transfers as unknown as Record<string, string>;

  return (
    <section className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            5
          </span>
          <div>
            <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
              {t.heading}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
              {tr.notesSubtitle ||
                "Anything our team should know before your pickup."}
            </p>
          </div>
        </div>

        <span className="text-xs font-medium text-[#5B6580] shrink-0">
          {tr.notesOptional || "Optional"}
        </span>
      </div>

      <textarea
        rows={3}
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder={t.placeholder}
        className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-[#F7F8FC] text-xs sm:text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-hidden focus:bg-white focus:border-[#1A3399] resize-y"
      />
    </section>
  );
}
