"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createRoomPlan,
  deleteRoomPlan,
  getHotelViews,
  getRoomPlanById,
  getRoomPlans,
  updateRoomPlan,
} from "@/clientApi/roomPlansApi";
import { CreateRoomPlanPayload, UpdateRoomPlanPayload } from "@/models/hotel";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

export const ROOM_PLANS_QUERY_KEY = ["roomPlans"] as const;

export function useRoomPlansQuery(language = "en", enabled = true) {
  return useQuery({
    queryKey: [...ROOM_PLANS_QUERY_KEY, language],
    queryFn: () => getRoomPlans(language),
    enabled,
    staleTime: 30_000,
  });
}

export function useRoomPlanByIdQuery(
  id?: number,
  language = "en",
  enabled = true
) {
  return useQuery({
    queryKey: [...ROOM_PLANS_QUERY_KEY, "detail", id, language],
    queryFn: () => getRoomPlanById(id!, language),
    enabled: Boolean(id) && enabled,
  });
}

export function useCreateRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateRoomPlanPayload) => createRoomPlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
      toast.success("Room plan created successfully");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to create room plan"));
    },
  });
}

export function useUpdateRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateRoomPlanPayload) => updateRoomPlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
      toast.success("Room plan updated successfully");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to update room plan"));
    },
  });
}

export function useDeleteRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteRoomPlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
      toast.success("Room plan deleted successfully");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to delete room plan"));
    },
  });
}

export function useHotelViewsQuery(
  hotelId?: number,
  language = "en",
  enabled = true
) {
  return useQuery({
    queryKey: ["hotelViews", hotelId, language],
    queryFn: () => getHotelViews(hotelId!, language),
    enabled: Boolean(hotelId) && enabled,
    staleTime: 60_000,
  });
}
