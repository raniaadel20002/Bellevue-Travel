import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BackendLanguageCode } from "@/models/tripType";
import { TripFaqInput, UpdateTripFaqInput } from "@/models/tripContent";
import {
  createTripFaq,
  deleteTripFaq,
  getTripFaqs,
  getTripFaqTranslations,
  updateTripFaq,
} from "@/clientApi/tripContentApi";

export const TRIP_FAQ_KEY = ["tripFaqs"] as const;
export function useTripFaqs(tripId: number, language: BackendLanguageCode) {
  return useQuery({
    queryKey: [...TRIP_FAQ_KEY, tripId, language],
    queryFn: () => getTripFaqs(tripId, language),
    enabled: tripId > 0,
    staleTime: 60_000,
  });
}
export function useTripFaqTranslations(id: number | null) {
  return useQuery({
    queryKey: [...TRIP_FAQ_KEY, "translations", id],
    queryFn: () => getTripFaqTranslations(id!),
    enabled: Boolean(id),
  });
}
function useTripFaqMutation<T>(mutationFn: (value: T) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TRIP_FAQ_KEY }),
  });
}
export function useCreateTripFaq(tripId: number) {
  return useTripFaqMutation((payload: TripFaqInput) => createTripFaq(tripId, payload));
}
export function useUpdateTripFaq() {
  return useTripFaqMutation((payload: UpdateTripFaqInput) => updateTripFaq(payload));
}
export function useDeleteTripFaq() {
  return useTripFaqMutation((id: number) => deleteTripFaq(id));
}
