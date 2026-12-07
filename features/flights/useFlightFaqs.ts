import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getFlightFaqs,
  getFlightFaqAllTranslations,
  createFlightFaq,
  updateFlightFaq,
  deleteFlightFaq,
} from "@/clientApi/flightFaqsApi";
import { ApiResponse } from "@/models/api";
import {
  FlightFaqItem,
  CreateFlightFaqDto,
  UpdateFlightFaqDto,
} from "@/models/flightFaq";

export const FLIGHT_FAQ_QUERY_KEYS = {
  list: (lang?: string) => ["flights", "faqs", "list", lang] as const,
  translations: (id?: number) =>
    ["flights", "faqs", "detail", id, "translations"] as const,
};

export function useFlightFaqList(lang?: string) {
  return useQuery({
    queryKey: FLIGHT_FAQ_QUERY_KEYS.list(lang),
    queryFn: () => getFlightFaqs(lang),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useFlightFaqTranslations(id?: number) {
  return useQuery({
    queryKey: FLIGHT_FAQ_QUERY_KEYS.translations(id),
    queryFn: () => getFlightFaqAllTranslations(id!),
    enabled: Boolean(id && id > 0),
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export function useCreateFlightFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateFlightFaqDto) => createFlightFaq(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["flights", "faqs"] });
    },
  });
}

export function useUpdateFlightFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateFlightFaqDto) => updateFlightFaq(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["flights", "faqs"] });
      queryClient.refetchQueries({
        queryKey: ["flights", "faqs", "list"],
      });
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: FLIGHT_FAQ_QUERY_KEYS.translations(variables.id),
        });
      }
    },
  });
}

export function useDeleteFlightFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteFlightFaq(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ["flights", "faqs"] });
      const previousLists = queryClient.getQueriesData<
        ApiResponse<FlightFaqItem[]>
      >({
        queryKey: ["flights", "faqs", "list"],
      });
      queryClient.setQueriesData<ApiResponse<FlightFaqItem[]>>(
        { queryKey: ["flights", "faqs", "list"] },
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
      queryClient.invalidateQueries({ queryKey: ["flights", "faqs"] });
    },
  });
}
