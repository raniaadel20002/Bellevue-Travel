import { Suspense } from "react";
import BookingFormPage from "@/components/UserComp/Bookings/BookingFormPage";

export default function BookingsRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-[#F7F8FC] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#1A3399] border-t-transparent animate-spin" />
        </div>
      }
    >
      <BookingFormPage />
    </Suspense>
  );
}
