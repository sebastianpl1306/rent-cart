import Link from "next/link";
import { Vehicle } from "@/src/lib/types";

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
  const backQuery = new URLSearchParams({ location, pickupDate, returnDate }).toString();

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
        <p>{JSON.stringify({ vehicle })}</p>
      </div>
    </main>
  )
}