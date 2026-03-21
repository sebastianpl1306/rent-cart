interface Props {
    location: string;
    setLocation: (loc: string) => void;
    showSuggestions: boolean;
    setShowSuggestions: (show: boolean) => void;
    filteredLocations: string[];
    errors: Record<string, string>;
}

export const PickLocation = ({ location, setLocation, showSuggestions, setShowSuggestions, filteredLocations, errors }: Props) => {
  return (
    <div className="relative lg:col-span-1 md:col-span-2">
        <label
        htmlFor="location"
        className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5"
        >
        Ciudad o Aeropuerto
        </label>
        <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FF4D00]" aria-hidden="true">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </span>
        <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => {
            setLocation(e.target.value);
            setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Miami, New York, Los Angeles..."
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF4D00] focus:outline-none transition-colors text-gray-800 placeholder-gray-400"
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? "location-error" : undefined}
            autoComplete="off"
        />
        {errors.location && (
            <p id="location-error" className="text-red-500 text-xs mt-1" role="alert">
            {errors.location}
            </p>
        )}
        {showSuggestions && filteredLocations.length > 0 && location.length > 0 && (
            <ul
            className="absolute z-50 top-full mt-1 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
            role="listbox"
            aria-label="Sugerencias de ubicación"
            >
            {filteredLocations.map((loc) => (
                <li
                key={loc}
                className="px-4 py-2.5 hover:bg-orange-50 cursor-pointer text-sm text-gray-700 flex items-center gap-2 transition-colors"
                role="option"
                aria-selected={location === loc}
                onMouseDown={() => {
                    setLocation(loc);
                    setShowSuggestions(false);
                }}
                >
                <span className="text-[#FF4D00]" aria-hidden="true">✈</span> {loc}
                </li>
            ))}
            </ul>
        )}
        </div>
    </div>
  )
}