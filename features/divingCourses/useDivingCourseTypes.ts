import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createDivingCourseType,
  deleteDivingCourseType,
  getDivingCourseTypeAllLanguages,
  getDivingCourseTypeById,
  getDivingCourseTypes,
  updateDivingCourseType,
} from "@/clientApi/divingCourseTypesApi";
import {
  CreateDivingCourseTypePayload,
  DivingCourseTypesQueryParams,
  UpdateDivingCourseTypePayload,
} from "@/models/divingCourseType";
import { DIVING_COURSES_QUERY_KEY } from "./useDivingCourses";

export const DIVING_COURSE_TYPES_QUERY_KEY = "divingCourseTypes";

export function useDivingCourseTypesQuery(
  params?: DivingCourseTypesQueryParams
) {
  return useQuery({
    queryKey: [DIVING_COURSE_TYPES_QUERY_KEY, params],
    queryFn: () => getDivingCourseTypes(params),
  });
}

export function useDivingCourseTypeByIdQuery(id?: string, language = "en") {
  return useQuery({
    queryKey: [DIVING_COURSE_TYPES_QUERY_KEY, "detail", id, language],
    queryFn: () => getDivingCourseTypeById(id!, language),
    enabled: Boolean(id),
  });
}

export function useDivingCourseTypeMultiLangQuery(id?: string, enabled = true) {
  return useQuery({
    queryKey: [DIVING_COURSE_TYPES_QUERY_KEY, "multiLang", id],
    queryFn: () => getDivingCourseTypeAllLanguages(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 0,
  });
}

export function useCreateDivingCourseTypeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDivingCourseTypePayload) =>
      createDivingCourseType(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [DIVING_COURSE_TYPES_QUERY_KEY],
      });
      toast.success("Diving course type created successfully");
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to create diving course type";
      toast.error(msg);
    },
  });
}

export function useUpdateDivingCourseTypeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateDivingCourseTypePayload) =>
      updateDivingCourseType(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [DIVING_COURSE_TYPES_QUERY_KEY],
      });
      queryClient.invalidateQueries({ queryKey: [DIVING_COURSES_QUERY_KEY] });
      toast.success("Diving course type updated successfully");
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to update diving course type";
      toast.error(msg);
    },
  });
}

export function useDeleteDivingCourseTypeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDivingCourseType(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [DIVING_COURSE_TYPES_QUERY_KEY],
      });
      queryClient.invalidateQueries({ queryKey: [DIVING_COURSES_QUERY_KEY] });
      toast.success("Diving course type deleted successfully");
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to delete diving course type";
      toast.error(msg);
    },
  });
}
