import { Suspense } from "react";
import FlightsPage from "@/components/UserComp/Flights/FlightsPage";

export default function FlightsRoutePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8FC]" />}>
      <FlightsPage />
    </Suspense>
  );
}
