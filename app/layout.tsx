import type { Metadata } from "next";
import { Bebas_Neue, Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  style: ["italic"],
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Casa Aurea — Barbería",
  description:
    "Una barbería forjada a mano alzada — donde cada filo, cada gesto y cada silencio cuentan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bebasNeue.variable} ${playfairDisplay.variable} ${montserrat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
