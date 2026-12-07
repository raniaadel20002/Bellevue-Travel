import { Suspense } from "react";
import TripsPage from "@/components/UserComp/Trips/TripsPage";

export default function TripsRoute() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-[#F7F8FC] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#101C49] border-t-transparent animate-spin" />
        </div>
      }
    >
      <TripsPage />
    </Suspense>
  );
}
