import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTransferFaqs,
  getTransferFaqAllTranslations,
  createTransferFaq,
  updateTransferFaq,
  deleteTransferFaq,
} from "@/clientApi/transferFaqsApi";
import { ApiResponse } from "@/models/api";
import {
  TransferFaqItem,
  CreateTransferFaqDto,
  UpdateTransferFaqDto,
} from "@/models/transferFaq";

export const TRANSFER_FAQ_QUERY_KEYS = {
  list: (lang?: string) => ["transfers", "faqs", "list", lang] as const,
  translations: (id?: number) =>
    ["transfers", "faqs", "detail", id, "translations"] as const,
};

export function useTransferFaqList(lang?: string) {
  return useQuery({
    queryKey: TRANSFER_FAQ_QUERY_KEYS.list(lang),
    queryFn: () => getTransferFaqs(lang),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function useTransferFaqTranslations(id?: number) {
  return useQuery({
    queryKey: TRANSFER_FAQ_QUERY_KEYS.translations(id),
    queryFn: () => getTransferFaqAllTranslations(id!),
    enabled: Boolean(id && id > 0),
    staleTime: 0,
    gcTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export function useCreateTransferFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTransferFaqDto) => createTransferFaq(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transfers", "faqs"] });
    },
  });
}

export function useUpdateTransferFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateTransferFaqDto) => updateTransferFaq(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["transfers", "faqs"] });
      queryClient.refetchQueries({
        queryKey: ["transfers", "faqs", "list"],
      });
      if (variables?.id) {
        queryClient.invalidateQueries({
          queryKey: TRANSFER_FAQ_QUERY_KEYS.translations(variables.id),
        });
      }
    },
  });
}

export function useDeleteTransferFaq() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteTransferFaq(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ["transfers", "faqs"] });
      const previousLists = queryClient.getQueriesData<
        ApiResponse<TransferFaqItem[]>
      >({
        queryKey: ["transfers", "faqs", "list"],
      });
      queryClient.setQueriesData<ApiResponse<TransferFaqItem[]>>(
        { queryKey: ["transfers", "faqs", "list"] },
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
      queryClient.invalidateQueries({ queryKey: ["transfers", "faqs"] });
    },
  });
}
