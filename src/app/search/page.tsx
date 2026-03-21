import { Suspense } from "react";
import { SearchResultsClient } from "@/src/features/search/components/SearchResultsClient";
import { vehicleService } from "@/src/lib/services/vehicleService";
import { Vehicle } from "@/src/lib/types";

interface Props {
  searchParams: Promise<{
    location?: string;
    pickupDate?: string;
    returnDate?: string;
  }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const location = params.location || "";
  const pickupDate = params.pickupDate || "";
  const returnDate = params.returnDate || "";

  let initialResults: Vehicle[] = [];

  try {
    initialResults = await vehicleService.searchVehicles({
      location,
      pickupDate,
      returnDate,
    });
  } catch {
    initialResults = [];
  }

  return (
    <Suspense fallback={<SearchSkeleton />}>
      <SearchResultsClient
          initialResults={initialResults}
          initialParams={{ location, pickupDate, returnDate }}
      />
    </Suspense>
  );
}

function SearchSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50" aria-busy="true" aria-label="Cargando búsqueda">
      <div className="h-24 bg-gray-800 animate-pulse" />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="h-8 bg-gray-200 rounded w-48 mb-6 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md">
              <div className="h-48 bg-gray-200 animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                <div className="h-10 bg-gray-200 rounded-xl animate-pulse mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}