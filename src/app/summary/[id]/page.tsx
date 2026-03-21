import { vehicleService } from "@/src/lib/services/vehicleService";
import { notFound } from "next/navigation";

interface SummaryPageProps {
  params: Promise<{ id: string }>;
}

export default async function SummaryPage({ params }: SummaryPageProps) {
  const { id } = await params;

  const vehicle = await vehicleService.getVehicleById(id);
  if (!vehicle) notFound();

  return (
    <div>{JSON.stringify(vehicle)}</div>
  );
}