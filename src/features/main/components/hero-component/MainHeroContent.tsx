import { SearchForm } from "@/src/features/search/components"

export const MainHeroContent = () => {
  return (
    <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12 text-center">
        <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-bold mb-6 animate-fade-in"
            style={{ background: "rgba(255,77,0,0.2)", border: "1px solid rgba(255,77,0,0.4)" }}
        >
        <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#FF4D00" }}
            aria-hidden="true"
        />
            OFERTA LIMITADA · 40% DE DESCUENTO HOY
        </div>

        <h1
            id="hero-title"
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 font-syne animate-slide-up"
        >
            OFERTAS DE ALQUILER
        <br />
        <span
            className="relative inline-block"
            style={{
            background: "linear-gradient(90deg, #FF4D00, #FF7540)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            }}
        >
            DE AUTOS EN USA
        </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-2 animate-fade-in">
            ¡Aprovecha las mejores ofertas en renta de autos!
        </p>
        <p className="text-base md:text-lg text-gray-400 max-w-xl mb-10 animate-fade-in">
            Obtén un{" "}
            <strong className="text-white font-bold">40% de descuento</strong>{" "}
            ahora mismo
        </p>

        <div className="w-full max-w-5xl animate-slide-up">
            <SearchForm variant="hero" />
        </div>
    </div>
  )
}