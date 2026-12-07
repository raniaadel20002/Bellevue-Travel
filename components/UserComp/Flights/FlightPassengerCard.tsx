"use client";

import React from "react";
import { FiMinus, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import {
  BaggageTypeEnum,
  CreateFlightPassengerBaggagePayload,
  CreateFlightPassengerPayload,
  PassengerTypeEnum,
} from "@/models/flightBooking";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightPassengerCardProps {
  index: number;
  passenger: CreateFlightPassengerPayload;
  canRemove: boolean;
  onChange: (updated: CreateFlightPassengerPayload) => void;
  onRemove: () => void;
}

export default function FlightPassengerCard({
  index,
  passenger,
  canRemove,
  onChange,
  onRemove,
}: FlightPassengerCardProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  const updateField = <K extends keyof CreateFlightPassengerPayload>(
    key: K,
    val: CreateFlightPassengerPayload[K]
  ) => {
    onChange({ ...passenger, [key]: val });
  };

  const handleAddBaggage = () => {
    const newBag: CreateFlightPassengerBaggagePayload = {
      baggageType: BaggageTypeEnum.CheckedBaggage,
      quantity: 1,
      weightPerItem: 23,
    };
    updateField("baggages", [...passenger.baggages, newBag]);
  };

  const handleUpdateBaggage = (
    bagIdx: number,
    patch: Partial<CreateFlightPassengerBaggagePayload>
  ) => {
    const next = passenger.baggages.map((b, i) =>
      i === bagIdx ? { ...b, ...patch } : b
    );
    updateField("baggages", next);
  };

  const handleRemoveBaggage = (bagIdx: number) => {
    const next = passenger.baggages.filter((_, i) => i !== bagIdx);
    updateField("baggages", next);
  };

  return (
    <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-4 sm:p-5 space-y-4">
      {/* Passenger Header */}
      <div className="flex items-center justify-between ">
        <div className="w-full flex items-center justify-between gap-2.5">
          <span className="px-2.5 py-1 rounded-full bg-[#FDE61A] text-[#101C49] text-[10px] font-bold uppercase tracking-wider">
            {t.passengerBadge} #{index + 1}
          </span>
          {index === 0 && (
            <span className="text-xs font-medium text-[#5B6580]">
              {t.leadTraveler}
            </span>
          )}
        </div>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={t.removePassenger}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Identity Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1">
            {t.fullNameLabel} *
          </label>
          <input
            type="text"
            required
            value={passenger.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder={t.fullNamePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#101C49] placeholder:text-[#5B6580]/50 focus:outline-hidden focus:border-[#1A3399]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1">
            {t.passportLabel} *
          </label>
          <input
            type="text"
            required
            value={passenger.passportNumber}
            onChange={(e) => updateField("passportNumber", e.target.value)}
            placeholder={t.passportPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#101C49] placeholder:text-[#5B6580]/50 focus:outline-hidden focus:border-[#1A3399]"
          />
        </div>

        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-[#101C49] mb-1">
            {t.passengerTypeLabel} *
          </label>
          <select
            value={passenger.passengerType}
            onChange={(e) =>
              updateField(
                "passengerType",
                Number(e.target.value) as PassengerTypeEnum
              )
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#101C49] focus:outline-hidden focus:border-[#1A3399] cursor-pointer"
          >
            <option value={PassengerTypeEnum.Adult}>{t.adult}</option>
            <option value={PassengerTypeEnum.Child}>{t.child}</option>
            <option value={PassengerTypeEnum.Infant}>{t.infant}</option>
          </select>
        </div>
      </div>

      {/* Baggage Items */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#101C49]">
            <img src="/Flights/bag.svg" alt="" width={18} height={18} className="w-4 h-4" />
            {t.baggageItems}
          </span>
          <button
            type="button"
            onClick={handleAddBaggage}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1A3399] hover:bg-[#101C49] text-[11px] font-bold text-white transition-colors cursor-pointer"
          >
            <FiPlus className="w-3 h-3" />
            <span>{t.addBaggage}</span>
          </button>
        </div>

        {passenger.baggages.map((bag, bagIdx) => (
          <div
            key={`bag-${bagIdx}`}
            className="grid grid-cols-12 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,0.9fr)_minmax(0,0.8fr)_48px] gap-2.5 lg:gap-4 items-end bg-white p-3 sm:p-4 rounded-xl border border-[#101C49]/15"
          >
            <div className="col-span-12 lg:col-span-1">
              <label className="block text-[12px] font-bold uppercase text-[#101C49] mb-1.5">
                {t.luggageType}
              </label>
              <select
                value={bag.baggageType}
                onChange={(e) =>
                  handleUpdateBaggage(bagIdx, {
                    baggageType: Number(e.target.value) as BaggageTypeEnum,
                  })
                }
                className="w-full h-11 px-3 rounded-xl border border-[#101C49]/20 text-sm text-black focus:outline-hidden cursor-pointer"
              >
                <option value={BaggageTypeEnum.CarryOn}>{t.carryOn}</option>
                <option value={BaggageTypeEnum.PersonalItem}>{t.personalItem}</option>
                <option value={BaggageTypeEnum.CheckedBaggage}>{t.checkedBaggage}</option>
                <option value={BaggageTypeEnum.SpecialBaggage}>{t.specialBaggage}</option>
              </select>
            </div>

            <div className="col-span-5 lg:col-span-1">
              <label className="block text-[12px] font-bold uppercase text-[#101C49] mb-1.5">
                {t.qty}
              </label>
              <div className="h-11 flex items-center justify-around rounded-xl border border-[#101C49]/20">
                <button
                  type="button"
                  onClick={() =>
                    handleUpdateBaggage(bagIdx, {
                      quantity: Math.max(1, bag.quantity - 1),
                    })
                  }
                  className="text-[#101C49] hover:text-[#1A3399] cursor-pointer"
                >
                  <FiMinus className="w-4 h-4" />
                </button>

                <span className="text-base font-bold text-[#101C49]">
                  {bag.quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    handleUpdateBaggage(bagIdx, {
                      quantity: Math.min(10, bag.quantity + 1),
                    })
                  }
                  className="text-[#101C49] hover:text-[#1A3399] cursor-pointer"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="col-span-5 lg:col-span-1">
              <label className="block text-[12px] font-bold uppercase text-[#101C49] mb-1.5">
                {t.weightKg}
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={bag.weightPerItem}
                onChange={(e) =>
                  handleUpdateBaggage(bagIdx, {
                    weightPerItem: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="w-full h-11 px-3 rounded-xl border border-[#101C49]/20 text-sm text-black focus:outline-hidden"

              />
            </div>

            <div className="col-span-2 lg:col-span-1 flex justify-end lg:justify-center">
              <button
                type="button"
                onClick={() => handleRemoveBaggage(bagIdx)}
                disabled={passenger.baggages.length <= 1}
                aria-label={t.removeBaggage}
                className="w-10 h-10 rounded-full border border-[#101C49]/10 bg-[#F7F8FC] flex items-center justify-center text-[#101C49] hover:text-red-500 hover:border-red-200 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5 sm:w-7 sm:h-7" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
