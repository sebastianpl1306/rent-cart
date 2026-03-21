"use client";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/src/lib/store/hooks";
import { Vehicle } from "@/src/lib/types";
import { VehicleBadge } from "../VehicleBadge";
import { applyDiscount, DISCOUNT_PERCENTAGE, formatCurrency } from "@/src/lib/utils";
import { Button } from "@/src/components/Button";
import { setSelectedVehicle } from "@/src/lib/store/slices/searchSlice";

interface Props {
  vehicle: Vehicle;
}

export const VehicleCard = ({ vehicle }: Props) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const originalPrice = vehicle.dailyPrice;
  const discountedPrice = applyDiscount(originalPrice, DISCOUNT_PERCENTAGE);
  const price4Days = discountedPrice * 4;

  const handleReserve = () => {
    dispatch(setSelectedVehicle(vehicle));
    const query = searchParams.toString();
    router.push(`/summary/${vehicle.id}?${query}`);
  };

  return (
    <article
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
      aria-label={`Vehículo: ${vehicle.name}`}
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <Image
          src={vehicle.imageUrl}
          alt={`Fotografía del ${vehicle.name} ${vehicle.year}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <VehicleBadge type={vehicle.type} />
        </div>
        <div className="absolute top-3 right-3 bg-[#FF4D00] text-white text-xs font-bold px-2 py-1 rounded-lg">
          -{DISCOUNT_PERCENTAGE}% OFF
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-tight">{vehicle.name}</h3>
            <p className="text-gray-500 text-sm">{vehicle.year} · {vehicle.color}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-2 mb-3">
          <svg className="w-4 h-4 text-[#FF4D00] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span className="text-sm text-gray-600 truncate">{vehicle.location}</span>
        </div>

        <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
          <span className="flex items-center gap-1" aria-label={`${vehicle.seats} pasajeros`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {vehicle.seats}
          </span>
          <span className="flex items-center gap-1" aria-label={`${vehicle.luggage} maletas`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {vehicle.luggage}
          </span>
          <span className="flex items-center gap-1" aria-label={`Transmisión ${vehicle.transmission}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            {vehicle.transmission}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {vehicle.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-lg"
            >
              ✓ {feature}
            </span>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-3 mb-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-500">Precio por día</p>
              <div className="flex items-baseline gap-2">
                <span
                  className="text-2xl font-extrabold text-[#FF4D00]"
                  aria-label={`${formatCurrency(discountedPrice)} por día`}
                >
                  {formatCurrency(discountedPrice)}
                </span>
                <span className="text-sm text-gray-400 line-through" aria-label={`Precio original: ${formatCurrency(originalPrice)}`}>
                  {formatCurrency(originalPrice)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">4 días</p>
              <p className="text-base font-bold text-gray-700">
                {formatCurrency(price4Days)}
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={handleReserve}
          className="w-full"
          size="md"
          aria-label={`Reservar ${vehicle.name} por ${formatCurrency(discountedPrice)} por día`}
        >
          Reservar Ahora
        </Button>
      </div>
    </article>
  )
}
