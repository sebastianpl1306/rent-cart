'use client';
import { Vehicle } from "@/src/lib/types";
import { SearchForm } from "./SearchForm";
import { useSearchParams } from "next/navigation";
import { useAppSelector } from "@/src/lib/store/hooks";
import { VehicleCard } from "../../vehicle/components";

interface Props {
  initialResults: Vehicle[];
  initialParams: {
    location: string;
    pickupDate: string;
    returnDate: string;
  };
}

export const SearchResultsClient = ({ initialResults, initialParams }: Props) => {
  const searchParams = useSearchParams();
  const location = searchParams.get("location") || initialParams.location;
  const pickupDate = searchParams.get("pickupDate") || initialParams.pickupDate;
  const returnDate = searchParams.get("returnDate") || initialParams.returnDate;
  const { results, loading, error, params } = useAppSelector((s) => s.search);

  //const isLoading = loading && results.length === 0;
  const displayResults = results.length > 0 ? results : initialResults;
  const isLoading = false;

  return (
    <main className="min-h-screen bg-gray-50">
        <div className="bg-[#1A1A2E] py-6 px-4">
        <div className="max-w-7xl mx-auto">
            <SearchForm
            variant="compact"
            initialValues={{ location, pickupDate, returnDate }}
            />
        </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Cabecera de los resultados de búsqueda */}
        <div className="mb-6">
            {isLoading ? (
            <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-[#FF4D00] border-t-transparent rounded-full animate-spin"/>
                <p className="text-gray-600 font-medium">Buscando los mejores vehículos...</p>
            </div>
            ) : error ? (
            <div
                className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700"
                role="alert"
            >
                <p className="font-semibold">Error en la búsqueda</p>
                <p className="text-sm">{error}</p>
            </div>
            ) : (
            <div>
                <h1 className="text-2xl font-extrabold text-gray-900">
                <span className="text-[#FF4D00]">4</span>{" "}
                vehículos encontrados
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                {params?.location || location} · Todos los tipos de vehículo
                </p>
            </div>
            )}
        </div>

        {/* Esqueleto para la carga de los resultados de búsqueda */}
        {isLoading && (
            <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            aria-label="Cargando resultados"
            >
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md">
                <div className="h-48 bg-gray-200 animate-pulse" />
                <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                    <div className="h-10 bg-gray-200 rounded-xl animate-pulse mt-4" />
                </div>
                </div>
            ))}
            </div>
        )}

        {!isLoading && !error && displayResults.length > 0 && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            aria-label={`${displayResults.length} vehículos disponibles`}
          >
            {displayResults.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
        </div>
    </main>
  )
}