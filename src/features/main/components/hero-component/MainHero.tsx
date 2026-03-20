import { MainHeroContent } from "./MainHeroContent"

export const MainHero = () => {
  return (
    <section
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)" }}
        aria-labelledby="hero-title"
    >
        <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: "#FF4D00" }}
            aria-hidden="true"
        />
        <div
            className="absolute bottom-20 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: "#FF7540" }}
            aria-hidden="true"
        />

        <MainHeroContent />

        <div className="relative z-10" aria-hidden="true">
            <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ height: 60 }}>
            <path
                d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
                fill="#f8f8f8"
            />
            </svg>
        </div>
    </section>
  )
}