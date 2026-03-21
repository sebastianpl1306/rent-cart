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
    <SearchResultsClient
        initialResults={initialResults}
        initialParams={{ location, pickupDate, returnDate }}
    />
  );
}