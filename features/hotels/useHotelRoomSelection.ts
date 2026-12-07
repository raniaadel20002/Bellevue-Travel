"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import { SelectedRoomItem } from "@/components/UserComp/Accommodation/HotelRoomSelectionStep";

function buildSelectedRoom(
  id: string,
  roomPlan: RoomPlanApiItem,
  ratePlan?: HotelRatePlanApiItem,
  view?: HotelViewSimpleItem
): SelectedRoomItem {
  const maxAdults = Math.max(1, roomPlan.maxAdultPerson || 1);
  return {
    id,
    roomPlanId: Number(roomPlan.id),
    roomPlanName: roomPlan.name,
    maxAdultPerson: maxAdults,
    ratePlanId: Number(ratePlan?.id) || 0,
    ratePlanName: ratePlan?.name || "",
    roomViewId: Number(view?.id) || 0,
    roomViewName: view?.name || "",
    adults: Math.min(2, maxAdults),
    children: 0,
    infants: 0,
  };
}

export function useHotelRoomSelection(
  availableRoomPlans: RoomPlanApiItem[],
  availableRatePlans: HotelRatePlanApiItem[],
  availableViews: HotelViewSimpleItem[]
) {
  const [selectedRooms, setSelectedRooms] = useState<SelectedRoomItem[]>([]);

  useEffect(() => {
    if (availableRoomPlans.length === 0) return;
    const defaultRoomPlan = availableRoomPlans[0];
    const defaultRatePlan = availableRatePlans[0];
    const defaultView = availableViews[0];

    setSelectedRooms((prev) => {
      if (prev.length === 0) {
        return [
          buildSelectedRoom(
            "room-initial-1",
            defaultRoomPlan,
            defaultRatePlan,
            defaultView
          ),
        ];
      }
      return prev.map((r) => {
        const validRoomPlan =
          availableRoomPlans.find((p) => Number(p.id) === Number(r.roomPlanId)) ||
          defaultRoomPlan;
        const validRatePlan =
          availableRatePlans.find((p) => Number(p.id) === Number(r.ratePlanId)) ||
          defaultRatePlan;
        const validView =
          availableViews.find((v) => Number(v.id) === Number(r.roomViewId)) ||
          defaultView;
        const maxAdults = Math.max(1, validRoomPlan.maxAdultPerson || 1);
        return {
          ...r,
          roomPlanId: Number(validRoomPlan.id),
          roomPlanName: validRoomPlan.name,
          maxAdultPerson: maxAdults,
          ratePlanId: Number(validRatePlan?.id) || 0,
          ratePlanName: validRatePlan?.name || "",
          roomViewId: Number(validView?.id) || 0,
          roomViewName: validView?.name || "",
          adults: Math.max(1, Math.min(r.adults, maxAdults)),
        };
      });
    });
  }, [availableRoomPlans, availableRatePlans, availableViews]);

  const handleAddRoom = (roomPlan: RoomPlanApiItem) => {
    const newRoom = buildSelectedRoom(
      `room-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      roomPlan,
      availableRatePlans[0],
      availableViews[0]
    );
    setSelectedRooms((prev) => [...prev, newRoom]);
    toast.success(`Added ${roomPlan.name} to your reservation.`);
  };

  const handleRemoveRoom = (roomId: string) => {
    setSelectedRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  const handleUpdateOccupancy = (
    roomId: string,
    field: "adults" | "children" | "infants",
    delta: number
  ) => {
    setSelectedRooms((prev) =>
      prev.map((r) => {
        if (r.id !== roomId) return r;
        if (field === "adults") {
          const maxAdults = Math.max(1, r.maxAdultPerson || 1);
          const nextAdults = Math.max(1, Math.min(maxAdults, r.adults + delta));
          return { ...r, adults: nextAdults };
        }
        return { ...r, [field]: Math.max(0, r[field] + delta) };
      })
    );
  };

  const handleUpdateRoomPlan = (roomId: string, newRoomPlanId: number) => {
    const found = availableRoomPlans.find(
      (p) => Number(p.id) === Number(newRoomPlanId)
    );
    if (!found) return;
    const maxAdults = Math.max(1, found.maxAdultPerson || 1);
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              roomPlanId: Number(found.id),
              roomPlanName: found.name,
              maxAdultPerson: maxAdults,
              adults: Math.max(1, Math.min(r.adults, maxAdults)),
            }
          : r
      )
    );
  };

  const handleUpdateRatePlan = (roomId: string, newPlanId: number) => {
    const found = availableRatePlans.find(
      (p) => Number(p.id) === Number(newPlanId)
    );
    if (!found) return;
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? { ...r, ratePlanId: Number(found.id), ratePlanName: found.name }
          : r
      )
    );
  };

  const handleUpdateRoomView = (roomId: string, newViewId: number) => {
    const found = availableViews.find(
      (v) => Number(v.id) === Number(newViewId)
    );
    if (!found) return;
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? { ...r, roomViewId: Number(found.id), roomViewName: found.name }
          : r
      )
    );
  };

  return {
    selectedRooms,
    handleAddRoom,
    handleRemoveRoom,
    handleUpdateOccupancy,
    handleUpdateRoomPlan,
    handleUpdateRatePlan,
    handleUpdateRoomView,
  };
}
