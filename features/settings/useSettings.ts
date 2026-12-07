"use client";

import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getAllSettings, updateSetting } from "@/clientApi/settingsApi";
import {
  PREDEFINED_SETTING_DEFAULTS,
  PredefinedSettingKey,
  SettingApiItem,
  UpdateSettingPayload,
} from "@/models/setting";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

export const SETTINGS_QUERY_KEY = ["settings"] as const;

export function useSettingsQuery(enabled = true) {
  return useQuery({
    queryKey: SETTINGS_QUERY_KEY,
    queryFn: () => getAllSettings(1, 100),
    enabled,
    staleTime: 60_000,
  });
}

export function useSettingsMap() {
  const query = useSettingsQuery();

  const byKey = useMemo(() => {
    const map = new Map<string, SettingApiItem>();
    (query.data || []).forEach((item) => {
      if (item?.key) {
        map.set(item.key.trim().toLowerCase(), item);
      }
    });
    return map;
  }, [query.data]);

  const getValue = (key: PredefinedSettingKey): string => {
    const remote = byKey.get(key.toLowerCase())?.value;
    if (remote !== undefined && remote !== null && remote.trim() !== "") {
      return remote;
    }
    return PREDEFINED_SETTING_DEFAULTS[key];
  };

  return {
    ...query,
    byKey,
    getValue,
  };
}

export function useUpdateSettingMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateSettingPayload) => updateSetting(payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: SETTINGS_QUERY_KEY });
      toast.success(`Updated "${updated?.key || "setting"}" successfully.`);
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to update setting."));
    },
  });
}
