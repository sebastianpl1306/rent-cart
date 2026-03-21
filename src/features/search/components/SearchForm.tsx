"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/Button";
import { getTodayString, getTomorrowString } from "@/src/lib/utils";
import { PickupDate } from "./PickupDate";
import { ReturnDate } from "./ReturnDate";
import { PickLocation } from "./PickLocation";
import { useAppDispatch } from "@/src/lib/store/hooks";
import { searchVehicles } from "@/src/lib/store/slices/searchSlice";

interface SearchFormProps {
  variant?: "hero" | "compact";
  initialValues?: {
    location?: string;
    pickupDate?: string;
    returnDate?: string;
  };
}

const POPULAR_LOCATIONS = [
  "Miami International Airport",
  "New York JFK Airport",
  "Los Angeles LAX Airport",
  "Orlando Airport",
  "Las Vegas Airport",
  "Fort Lauderdale Airport",
];

export const SearchForm: React.FC<SearchFormProps> = ({
  variant = "hero",
  initialValues = {},
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [location, setLocation] = useState(initialValues.location || "");
  const [pickupDate, setPickupDate] = useState(
    initialValues.pickupDate || getTodayString()
  );
  const [returnDate, setReturnDate] = useState(
    initialValues.returnDate || getTomorrowString()
  );
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!location.trim()) newErrors.location = "Ingresa una ciudad o aeropuerto";
    if (!pickupDate) newErrors.pickupDate = "Selecciona la fecha de recogida";
    if (!returnDate) newErrors.returnDate = "Selecciona la fecha de devolución";
    if (pickupDate && returnDate && returnDate <= pickupDate)
      newErrors.returnDate = "La devolución debe ser después de la recogida";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const params = { location, pickupDate, returnDate };
    await dispatch(searchVehicles(params));
    const query = new URLSearchParams(params).toString();
    router.push(`/search?${query}`);
    setLoading(false);
  };

  const filteredLocations = POPULAR_LOCATIONS.filter((l) =>
    l.toLowerCase().includes(location.toLowerCase())
  );

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSearch}
      noValidate
      aria-label="Formulario de búsqueda de vehículos"
      className={`${
        isHero
          ? "bg-white rounded-2xl shadow-2xl p-6 md:p-8"
          : "bg-white rounded-xl shadow-lg p-4"
      }`}
    >
      <div
        className={`grid gap-4 ${
          isHero
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        <PickLocation
          location={location}
          setLocation={setLocation}
          showSuggestions={showSuggestions}
          setShowSuggestions={setShowSuggestions}
          filteredLocations={filteredLocations}
          errors={errors}
        />

        <PickupDate pickupDate={pickupDate} setPickupDate={setPickupDate} errors={errors} />
        <ReturnDate returnDate={returnDate} setReturnDate={setReturnDate} pickupDate={pickupDate} errors={errors} />

        <div className="flex items-end">
          <Button
            type="submit"
            loading={loading}
            size="md"
            className="w-full py-3 rounded-xl text-base"
            aria-label="Buscar vehículos disponibles"
          >
            {!loading && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
            {loading ? "Buscando..." : "Buscar"}
          </Button>
        </div>
      </div>
    </form>
  );
};