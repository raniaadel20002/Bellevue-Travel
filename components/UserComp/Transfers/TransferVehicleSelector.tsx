"use client";

import { FiCheckCircle, FiUsers } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { VehicleTypeTransferApiItem } from "@/models/transferService";

interface TransferVehicleSelectorProps {
  vehicles: VehicleTypeTransferApiItem[];
  matchedVehicleId?: string;
  selectedVehicleId: string;
  isRoundTrip: boolean;
  previewPrice?: number;
  onSelectVehicle: (id: string) => void;
}

export default function TransferVehicleSelector({
  vehicles,
  matchedVehicleId,
  selectedVehicleId,
  isRoundTrip,
  previewPrice,
  onSelectVehicle,
}: TransferVehicleSelectorProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.vehicles;

  const tripLabel = isRoundTrip
    ? dict.transfers.bookingForm.roundTrip
    : dict.transfers.bookingForm.oneWay;

  return (
    <section className="w-full bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114] space-y-5">
      {/* Step Header */}
      <div className="flex items-start gap-3.5">
        <span className="w-7 h-7 rounded-full bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          2
        </span>
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.heading}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {t.subheading}
          </p>
        </div>
      </div>

      {/* Real Backend Vehicle Cards */}
      <div className="space-y-3">
        {vehicles.map((v) => {
          const isSelected = String(v.id) === String(selectedVehicleId);
          const isAutoMatched = String(v.id) === String(matchedVehicleId);

          const tv = dict.transfers.vehicle;
          const passengerCapacity =
            v.fromPerson && v.toPerson && v.fromPerson !== v.toPerson
              ? tv.passengersRange
                  .replace("{from}", String(v.fromPerson))
                  .replace("{to}", String(v.toPerson))
              : tv.upToPassengers.replace("{to}", String(v.toPerson || 4));

          return (
            <article
              key={v.id}
              onClick={() => onSelectVehicle(v.id)}
              className={`w-full rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer border-2 ${
                isSelected
                  ? "bg-white border-[#1A3399] shadow-xs"
                  : "bg-[#F7F8FC] hover:bg-white border-slate-200/80 hover:border-[#1A3399]/40"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49]">
                      {v.name}
                    </h3>

                    {isAutoMatched && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#101C49] bg-[#FDE61A] px-2.5 py-1 rounded-full">
                        <FiCheckCircle className="w-3 h-3" />
                        {t.autoMatched}
                      </span>
                    )}

                    {isSelected && !isAutoMatched && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#1A3399] bg-[#EAF0FC] px-2.5 py-1 rounded-full">
                        <FiCheckCircle className="w-3 h-3" />
                        {t.selectVehicle}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F8FC] border border-slate-200/80 font-semibold text-[#101C49]">
                      <FiUsers className="w-3.5 h-3.5 text-[#1A3399]" />
                      {passengerCapacity}
                    </span>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 gap-0.5 shrink-0">
                  <span className="text-[10px] font-bold text-[#5B6580] uppercase tracking-wider">
                    {t.priceLabel.replace("{type}", tripLabel)}
                  </span>
                  <span className="font-heading text-3xl font-bold text-[#1A3399]">
                    {isSelected &&
                    typeof previewPrice === "number" &&
                    previewPrice > 0
                      ? `\u20AC${previewPrice.toFixed(2)}`
                      : "--"}
                  </span>
                  <span className="text-[10px] text-[#5B6580]">
                    {t.includedAmenity}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
