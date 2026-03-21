import { getTodayString } from "@/src/lib/utils";

interface Props {
    returnDate: string;
    setReturnDate: (date: string) => void;
    pickupDate: string;
    errors: Record<string, string>;
}

export const ReturnDate = ({ returnDate, setReturnDate, pickupDate, errors }: Props) => {
  return (
    <div>
        <label
        htmlFor="returnDate"
        className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5"
        >
        Fecha de Devolución
        </label>
        <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FF4D00]" aria-hidden="true">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        </span>
        <input
            id="returnDate"
            type="date"
            value={returnDate}
            min={pickupDate || getTodayString()}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF4D00] focus:outline-none transition-colors text-gray-800"
            aria-invalid={!!errors.returnDate}
            aria-describedby={errors.returnDate ? "return-error" : undefined}
        />
        {errors.returnDate && (
            <p id="return-error" className="text-red-500 text-xs mt-1" role="alert">
            {errors.returnDate}
            </p>
        )}
        </div>
    </div>
  )
}