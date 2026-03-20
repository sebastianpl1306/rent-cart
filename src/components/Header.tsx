import Link from "next/link"

export const Header = () => {
  return (
    <header className="bg-gray-900 text-white">
        <nav
            className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
            aria-label="Navegación principal"
        >
            <div className="flex items-center gap-2">
            <span className="text-white font-bold text-xl tracking-tight font-syne">
                AutoRent<span style={{ color: "#FF4D00" }}>USA</span>
            </span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition-colors">Destinos</Link>
            <Link href="#" className="hover:text-white transition-colors">Flota</Link>
            <Link href="#" className="hover:text-white transition-colors">Ofertas</Link>
            <Link
                href="#"
                className="px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all"
                style={{ background: "#FF4D00" }}
            >
                Iniciar sesión
            </Link>
            </div>
        </nav>
    </header>
  )
}