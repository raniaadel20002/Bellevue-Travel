import { FiPlus } from "react-icons/fi";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import HotelBookingRoomRow, {
  HotelRoomFormState,
} from "./HotelBookingRoomRow";

interface HotelBookingRoomsSectionProps {
  rooms: HotelRoomFormState[];
  ratePlans: HotelRatePlanApiItem[];
  roomPlans: RoomPlanApiItem[];
  roomViews: HotelViewSimpleItem[];
  onAddRoom: () => void;
  onRemoveRoom: (index: number) => void;
  onChangeRoom: (
    index: number,
    field: keyof HotelRoomFormState,
    value: number
  ) => void;
}

export default function HotelBookingRoomsSection({
  rooms,
  ratePlans,
  roomPlans,
  roomViews,
  onAddRoom,
  onRemoveRoom,
  onChangeRoom,
}: HotelBookingRoomsSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#101C49]">
          Reserved Rooms ({rooms.length})
        </h3>
        <button
          type="button"
          onClick={onAddRoom}
          disabled={ratePlans.length === 0}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#101C49] hover:underline cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <FiPlus className="w-3.5 h-3.5 text-[#FDE61A]" />
          <span>Add Room</span>
        </button>
      </div>

      <div className="space-y-3">
        {rooms.map((room, idx) => (
          <HotelBookingRoomRow
            key={idx}
            index={idx}
            room={room}
            ratePlans={ratePlans}
            roomPlans={roomPlans}
            roomViews={roomViews}
            canRemove={rooms.length > 1}
            onRemove={onRemoveRoom}
            onChange={onChangeRoom}
          />
        ))}
      </div>
    </div>
  );
}
