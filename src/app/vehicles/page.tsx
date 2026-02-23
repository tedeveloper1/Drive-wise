import { Suspense } from "react";
import Vehicles from "@/views/Vehicles";

function VehiclesFallback() {
  return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
}

export default function VehiclesPage() {
  return (
    <Suspense fallback={<VehiclesFallback />}>
      <Vehicles />
    </Suspense>
  );
}
