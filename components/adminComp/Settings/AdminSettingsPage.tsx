"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiLoader, FiSettings } from "react-icons/fi";
import { toast } from "sonner";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import { getSettingByKey } from "@/clientApi/settingsApi";
import {
  PREDEFINED_SETTINGS,
  PredefinedSettingDefinition,
} from "@/models/setting";
import {
  useSettingsMap,
  useUpdateSettingMutation,
} from "@/features/settings/useSettings";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

const GROUPS: Array<PredefinedSettingDefinition["group"]> = [
  "Contact & Direct Reach",
  "Social & Footer",
];

export default function AdminSettingsPage() {
  const { byKey, isLoading, isError, error } = useSettingsMap();
  const updateMutation = useUpdateSettingMutation();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);

  useEffect(() => {
    const next: Record<string, string> = {};
    PREDEFINED_SETTINGS.forEach((def) => {
      const existing = byKey.get(def.key.toLowerCase());
      next[def.key] = existing ? existing.value : def.defaultValue;
    });
    setDrafts(next);
  }, [byKey]);

  const handleSave = async (def: PredefinedSettingDefinition) => {
    const value = (drafts[def.key] ?? "").trim();
    if (!value) {
      toast.error(`Value for "${def.label}" cannot be empty.`);
      return;
    }

    setSavingKey(def.key);
    try {
      let existing = byKey.get(def.key.toLowerCase());
      if (!existing?.id) {
        try {
          existing = await getSettingByKey(def.key);
        } catch {
          existing = undefined;
        }
      }

      if (!existing?.id) {
        toast.error(
          `Setting "${def.key}" does not exist in the backend database yet and cannot be updated until seeded.`
        );
        return;
      }

      await updateMutation.mutateAsync({
        id: existing.id,
        key: existing.key,
        value,
      });
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <AdminShell
      eyebrow="Configuration"
      title="Site Settings"
      subtitle="Update predefined contact details, WhatsApp concierge number, map URLs, and footer social links."
    >
      <div className="space-y-6">
        {isError && (
          <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700">
            {extractErrorMessage(error, "Failed to load settings.")}
          </div>
        )}

        {isLoading ? (
          <div className="bg-white rounded-2xl border border-[#101C49]/10 p-10 text-center text-xs text-gray-400">
            Loading predefined settings...
          </div>
        ) : (
          GROUPS.map((group) => {
            const items = PREDEFINED_SETTINGS.filter((s) => s.group === group);
            return (
              <div
                key={group}
                className="bg-white rounded-[20px] border border-[#101C49]/10 shadow-xs overflow-hidden"
              >
                <div className="px-5 py-4 border-b border-gray-100 bg-[#FAF7F2]/60 flex items-center gap-2.5">
                  <FiSettings className="w-4 h-4 text-[#101C49]" />
                  <h2 className="text-sm font-bold text-[#101C49]">{group}</h2>
                </div>

                <div className="divide-y divide-gray-100">
                  {items.map((def) => {
                    const existing = byKey.get(def.key.toLowerCase());
                    const currentDraft = drafts[def.key] ?? def.defaultValue;
                    const isDirty = existing
                      ? currentDraft !== existing.value
                      : currentDraft !== def.defaultValue;
                    const isSaving = savingKey === def.key;

                    return (
                      <div
                        key={def.key}
                        className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="min-w-0 lg:w-1/3 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-[#101C49]">
                              {def.label}
                            </span>
                            <code className="px-2 py-0.5 rounded-md bg-[#F7F8FC] border border-[#DCE5F9] text-[10px] font-semibold text-[#1A3399]">
                              {def.key}
                            </code>
                          </div>
                          <p className="text-[11px] text-[#5B6580]">
                            {def.description}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
                          <input
                            type={def.inputType}
                            value={currentDraft}
                            disabled={isSaving}
                            onChange={(e) =>
                              setDrafts((prev) => ({
                                ...prev,
                                [def.key]: e.target.value,
                              }))
                            }
                            className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#FAF7F2]/50 text-xs sm:text-sm text-[#101C49] font-medium focus:outline-none focus:border-[#101C49] disabled:opacity-60"
                          />

                          <button
                            type="button"
                            onClick={() => handleSave(def)}
                            disabled={isSaving || (Boolean(existing) && !isDirty)}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#101C49] hover:bg-[#1A3399] text-white text-xs font-bold uppercase tracking-wider transition disabled:opacity-40 cursor-pointer shrink-0"
                          >
                            {isSaving ? (
                              <FiLoader className="w-3.5 h-3.5 animate-spin text-[#FDE61A]" />
                            ) : (
                              <FiCheck className="w-3.5 h-3.5 text-[#FDE61A]" />
                            )}
                            <span>Save</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </AdminShell>
  );
}
