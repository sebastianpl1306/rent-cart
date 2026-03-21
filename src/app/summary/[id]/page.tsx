import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SummaryClient } from "@/src/features/vehicle/components";
import { vehicleService } from "@/src/lib/services/vehicleService";

interface SummaryPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    location?: string;
    pickupDate?: string;
    returnDate?: string;
  }>;
}

export default async function SummaryPage({ params, searchParams }: SummaryPageProps) {
  const { id } = await params;
  const sp = await searchParams;

  const vehicle = await vehicleService.getVehicleById(id);
  if (!vehicle) notFound();

  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 animate-pulse" aria-busy="true" />}>
      <SummaryClient
          vehicle={vehicle}
          pickupDate={sp.pickupDate || ""}
          returnDate={sp.returnDate || ""}
          location={sp.location || ""}
      />
    </Suspense>
  );
}