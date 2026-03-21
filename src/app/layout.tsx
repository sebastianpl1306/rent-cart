import type { Metadata } from "next";
import "./globals.css";

import { Header } from "../components/Header";
import ReduxProvider from "../components/ReduxProvider";

export const metadata: Metadata = {
  title: "AutoRent USA – Ofertas de Alquiler de Autos",
  description:
    "Las mejores ofertas en renta de autos en Estados Unidos. Hasta 40% de descuento en tu próxima reserva.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
    >
      <body className="min-h-full flex flex-col">
        <Header/>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
