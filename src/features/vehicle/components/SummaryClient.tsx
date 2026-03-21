'use client';
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Vehicle } from "@/src/lib/types";
import { VehicleBadge } from "./VehicleBadge";
import { applyDiscount, calculateDays, calculatePrice, DISCOUNT_PERCENTAGE, formatCurrency, formatDate } from "@/src/lib/utils";
import { Button } from "@/src/components/Button";

interface Props {
  vehicle: Vehicle;
  pickupDate: string;
  returnDate: string;
  location: string;
}

export const SummaryClient = ({
  vehicle,
  pickupDate,
  returnDate,
  location,
}: Props) => {
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const backQuery = new URLSearchParams({ location, pickupDate, returnDate }).toString();

  const days = pickupDate && returnDate ? calculateDays(pickupDate, returnDate) : 1;
  const baseTotal = calculatePrice(vehicle.dailyPrice, days);
  const discountedDaily = applyDiscount(vehicle.dailyPrice, DISCOUNT_PERCENTAGE);
  const discountedTotal = calculatePrice(discountedDaily, days);
  const savings = baseTotal - discountedTotal;

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setConfirmed(true);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Cabecera de pagina */}
      <div
        className="py-4 px-6 flex items-center gap-4"
        style={{ background: "#1A1A2E" }}
      >
        <Link
          href={`/search?${backQuery}`}
          className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm"
          aria-label="Volver a resultados de búsqueda"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Volver a resultados
        </Link>
        <span className="text-gray-600">·</span>
        <span className="text-white font-semibold text-sm font-syne">Resumen de reserva</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-black text-gray-900 font-syne mb-8">
          Resumen de tu Reserva
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="relative h-64 md:h-80 bg-gray-100">
                <Image
                  src={vehicle.imageUrl}
                  alt={`Fotografía del ${vehicle.name} ${vehicle.year}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
                <div className="absolute top-4 left-4">
                  <VehicleBadge type={vehicle.type} />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900 font-syne">
                      {vehicle.name}
                    </h2>
                    <p className="text-gray-500">{vehicle.brand} · {vehicle.year} · {vehicle.color}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100 mb-4">
                  {[
                    { label: "Pasajeros", value: `${vehicle.seats} personas` },
                    { label: "Maletas", value: `${vehicle.luggage} maletas` },
                    { label: "Transmisión", value: vehicle.transmission },
                    { label: "Kilometraje", value: vehicle.mileage },
                  ].map((spec) => (
                    <div key={spec.label} className="text-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{spec.label}</p>
                      <p className="font-semibold text-gray-800 text-sm">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-3 font-syne">¿Qué incluye?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {vehicle.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4 font-syne">
                Políticas de alquiler
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Combustible", value: vehicle.fuelPolicy },
                  { label: "Cancelación", value: vehicle.cancellationPolicy },
                  { label: "Lugar de recogida", value: vehicle.location },
                ].map((policy) => (
                  <div key={policy.label} className="flex items-start gap-3">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                        {policy.label}
                      </p>
                      <p className="text-sm text-gray-700">{policy.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              <section
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h3 className="font-bold text-gray-800 mb-4 font-syne">
                  Detalles del viaje
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(255,77,0,0.1)" }}
                    >
                      <svg className="w-5 h-5" style={{ color: "#FF4D00" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Recogida</p>
                      <p className="font-semibold text-gray-800 text-sm">{formatDate(pickupDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(255,77,0,0.1)" }}
                    >
                      <svg className="w-5 h-5" style={{ color: "#FF4D00" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Devolución</p>
                      <p className="font-semibold text-gray-800 text-sm">{formatDate(returnDate)}</p>
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-3 flex items-center justify-between"
                    style={{ background: "rgba(255,77,0,0.05)" }}
                  >
                    <span className="text-sm text-gray-600">Duración</span>
                    <span className="font-bold" style={{ color: "#FF4D00" }}>
                      {days} {days === 1 ? "día" : "días"}
                    </span>
                  </div>
                </div>
              </section>

              <section
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
                aria-labelledby="price-breakdown-title"
              >
                <h3 id="price-breakdown-title" className="font-bold text-gray-800 mb-4 font-syne">
                  Desglose del precio
                </h3>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      {formatCurrency(vehicle.dailyPrice)} × {days} días
                    </span>
                    <span className="font-medium text-gray-400 line-through">
                      {formatCurrency(baseTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Precio con descuento</span>
                    <span className="font-medium text-gray-700">
                      {formatCurrency(discountedDaily)} × {days}
                    </span>
                  </div>
                  <div
                    className="flex justify-between rounded-lg px-2 py-1.5"
                    style={{ background: "rgba(255,77,0,0.08)" }}
                  >
                    <span className="font-semibold" style={{ color: "#FF4D00" }}>
                      Descuento {DISCOUNT_PERCENTAGE}% OFF
                    </span>
                    <span className="font-bold" style={{ color: "#FF4D00" }}>
                      -{formatCurrency(savings)}
                    </span>
                  </div>
                </div>

                <div
                  className="border-t-2 border-dashed pt-4"
                  style={{ borderColor: "rgba(255,77,0,0.2)" }}
                >
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">
                        Total a pagar
                      </p>
                      <p className="text-3xl font-black font-syne" style={{ color: "#FF4D00" }}>
                        {formatCurrency(discountedTotal)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 line-through">
                        {formatCurrency(baseTotal)}
                      </p>
                      <p className="text-xs font-bold text-green-600">
                        Ahorras {formatCurrency(savings)}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <Button
                onClick={handleConfirm}
                loading={loading}
                size="lg"
                className="w-full"
                aria-label={`Confirmar reserva del ${vehicle.name} por ${formatCurrency(discountedTotal)}`}
              >
                {loading ? "Procesando reserva..." : "Confirmar Reserva"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}