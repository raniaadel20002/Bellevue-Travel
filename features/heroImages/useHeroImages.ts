"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createHeroImage,
  deleteHeroImage,
  getHeroImageAllLanguages,
  getHeroImages,
  reorderHeroImages,
  updateHeroImage,
} from "@/clientApi/heroImagesApi";
import {
  CreateHeroImagePayload,
  HeroImagesQueryParams,
  ReorderHeroImagesPayload,
  UpdateHeroImagePayload,
} from "@/models/heroImage";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

export const HERO_IMAGES_QUERY_KEY = ["heroImages"] as const;

export function useHeroImagesQuery(
  params?: HeroImagesQueryParams,
  enabled = true
) {
  return useQuery({
    queryKey: [...HERO_IMAGES_QUERY_KEY, params],
    queryFn: () => getHeroImages(params),
    enabled,
    staleTime: 30_000,
  });
}

export function useHeroImageMultiLangQuery(id?: string, enabled = true) {
  return useQuery({
    queryKey: [...HERO_IMAGES_QUERY_KEY, "multiLang", id],
    queryFn: () => getHeroImageAllLanguages(id!),
    enabled: Boolean(id) && enabled,
  });
}

export function useCreateHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateHeroImagePayload) => createHeroImage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEY });
      toast.success("Hero image created successfully.");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to create hero image."));
    },
  });
}

export function useUpdateHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateHeroImagePayload) => updateHeroImage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEY });
      toast.success("Hero image updated successfully.");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to update hero image."));
    },
  });
}

export function useReorderHeroImagesMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ReorderHeroImagesPayload) =>
      reorderHeroImages(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEY });
      toast.success("Hero images reordered successfully.");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to reorder hero images."));
    },
  });
}

export function useDeleteHeroImageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteHeroImage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HERO_IMAGES_QUERY_KEY });
      toast.success("Hero image deleted successfully.");
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err, "Failed to delete hero image."));
    },
  });
}
