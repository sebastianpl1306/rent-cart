import { getTodayString } from "@/src/lib/utils";

interface Props {
    pickupDate: string;
    setPickupDate: (date: string) => void;
    errors: Record<string, string>;
}

export const PickupDate = ({ pickupDate, setPickupDate, errors }: Props) => {
  return (
    <div>
        <label
        htmlFor="pickupDate"
        className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5"
        >
        Fecha de Recogida
        </label>
        <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FF4D00]" aria-hidden="true">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        </span>
        <input
            id="pickupDate"
            type="date"
            value={pickupDate}
            min={getTodayString()}
            onChange={(e) => setPickupDate(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF4D00] focus:outline-none transition-colors text-gray-800"
            aria-invalid={!!errors.pickupDate}
            aria-describedby={errors.pickupDate ? "pickup-error" : undefined}
        />
        {errors.pickupDate && (
            <p id="pickup-error" className="text-red-500 text-xs mt-1" role="alert">
            {errors.pickupDate}
            </p>
        )}
        </div>
    </div>
  )
}