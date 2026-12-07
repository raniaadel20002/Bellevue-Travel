import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getHotelFaqs,
  getHotelFaqAllTranslations,
  createHotelFaq,
  updateHotelFaq,
  deleteHotelFaq,
} from "@/clientApi/hotelFaqsApi";
import { ApiResponse } from "@/models/api";
import {
  HotelFaqItem,
  CreateHotelFaqDto,
  UpdateHotelFaqDto,
} from "@/models/hotelFaq";

export const HOTEL_FAQ_QUERY_KEYS = {
  list: (hotelId?: number, lang?: string) =>
    ["hotels", "faqs", "list", hotelId, lang] as const,
  translations: (id?: number) =>
    ["hotels", "faqs", "detail", id, "translations"] as const,
};

export function useHotelFaqList(hotelId?: number, lang?: string) {
  return useQuery({
    queryKey: HOTEL_FAQ_QUERY_KEYS.list(hotelId, lang),
    queryFn: () => getHotelFaqs(hotelId!, lang),
    enabled: Boolean(hotelId && hotelId > 0),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useHotelFaqTranslations(id?: number) {
  return useQuery({
    queryKey: HOTEL_FAQ_QUERY_KEYS.translations(id),
    queryFn: () => getHotelFaqAllTranslations(id!),
    enabled: Boolean(id && id > 0),
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export function useCreateHotelFaq(hotelId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateHotelFaqDto) =>
      createHotelFaq(hotelId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hotels", "faqs"] });
    },
  });
}

export function useUpdateHotelFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateHotelFaqDto) => updateHotelFaq(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["hotels", "faqs"] });
      queryClient.refetchQueries({
        queryKey: ["hotels", "faqs", "list"],
      });
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: HOTEL_FAQ_QUERY_KEYS.translations(variables.id),
        });
      }
    },
  });
}

export function useDeleteHotelFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteHotelFaq(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ["hotels", "faqs"] });
      const previousLists = queryClient.getQueriesData<
        ApiResponse<HotelFaqItem[]>
      >({
        queryKey: ["hotels", "faqs", "list"],
      });
      queryClient.setQueriesData<ApiResponse<HotelFaqItem[]>>(
        { queryKey: ["hotels", "faqs", "list"] },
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
      queryClient.invalidateQueries({ queryKey: ["hotels", "faqs"] });
    },
  });
}
