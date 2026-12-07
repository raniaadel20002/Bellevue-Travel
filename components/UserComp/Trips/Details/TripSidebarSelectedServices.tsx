"use client";

import React from "react";
import { FiX } from "react-icons/fi";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripSidebarSelectedServicesProps {
  selectedServices: ServiceApiItem[];
  onRemoveService: (serviceId: number) => void;
  currencySymbol?: string;
  dict: Dictionary["tripDetails"];
}

export default function TripSidebarSelectedServices({
  selectedServices,
  onRemoveService,
  currencySymbol = "€",
  dict,
}: TripSidebarSelectedServicesProps) {
  if (!selectedServices || selectedServices.length === 0) return null;

  return (
    <div className="space-y-2 pt-3 border-t border-slate-100">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#101C49]">
        {dict.selectedServices}
      </div>
      <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
        {selectedServices.map((srv) => (
          <div
            key={srv.id}
            className="flex items-center justify-between text-xs text-[#5B6580]"
          >
            <span className="truncate pr-2">{srv.name}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              {Number(srv.adultPrice) > 0 && (
                <span className="font-extrabold text-[#101C49]">
                  {currencySymbol}
                  {srv.adultPrice}
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemoveService(srv.id)}
                className="text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                title={dict.remove}
              >
                <FiX className="text-xs" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
