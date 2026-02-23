import VehicleDetail from "@/views/VehicleDetail";

export default function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <VehicleDetail />;
}
