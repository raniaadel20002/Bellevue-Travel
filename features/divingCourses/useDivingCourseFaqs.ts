import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getDivingCourseFaqs,
  getDivingCourseFaqAllTranslations,
  createDivingCourseFaq,
  updateDivingCourseFaq,
  deleteDivingCourseFaq,
} from "@/clientApi/divingCourseFaqsApi";
import { ApiResponse } from "@/models/api";
import {
  DivingCourseFaqItem,
  CreateDivingCourseFaqDto,
  UpdateDivingCourseFaqDto,
} from "@/models/divingCourseFaq";

export const DIVING_COURSE_FAQ_QUERY_KEYS = {
  list: (courseId?: string, lang?: string) =>
    ["diving-courses", "faqs", "list", courseId, lang] as const,
  translations: (id?: number) =>
    ["diving-courses", "faqs", "detail", id, "translations"] as const,
};

export function useDivingCourseFaqList(courseId?: string, lang?: string) {
  return useQuery({
    queryKey: DIVING_COURSE_FAQ_QUERY_KEYS.list(courseId, lang),
    queryFn: () => getDivingCourseFaqs(courseId!, lang),
    enabled: Boolean(courseId),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useDivingCourseFaqTranslations(id?: number) {
  return useQuery({
    queryKey: DIVING_COURSE_FAQ_QUERY_KEYS.translations(id),
    queryFn: () => getDivingCourseFaqAllTranslations(id!),
    enabled: Boolean(id && id > 0),
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export function useCreateDivingCourseFaq(courseId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDivingCourseFaqDto) =>
      createDivingCourseFaq(courseId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diving-courses", "faqs"] });
    },
  });
}

export function useUpdateDivingCourseFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateDivingCourseFaqDto) =>
      updateDivingCourseFaq(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["diving-courses", "faqs"] });
      queryClient.refetchQueries({
        queryKey: ["diving-courses", "faqs", "list"],
      });
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: DIVING_COURSE_FAQ_QUERY_KEYS.translations(variables.id),
        });
      }
    },
  });
}

export function useDeleteDivingCourseFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteDivingCourseFaq(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({
        queryKey: ["diving-courses", "faqs"],
      });
      const previousLists = queryClient.getQueriesData<
        ApiResponse<DivingCourseFaqItem[]>
      >({
        queryKey: ["diving-courses", "faqs", "list"],
      });
      queryClient.setQueriesData<ApiResponse<DivingCourseFaqItem[]>>(
        { queryKey: ["diving-courses", "faqs", "list"] },
        (old) => {
          if (!old?.data) return old;
          return {
            ...old,
            data: old.data.filter((item) => item.id !== deletedId),
          };
        }
      );
      return { previousLists };
    },
    onError: (_err, _id, context) => {
      if (context?.previousLists) {
        context.previousLists.forEach(([key, data]) => {
          queryClient.setQueryData(key, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["diving-courses", "faqs"] });
    },
  });
}
