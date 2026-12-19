import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Nunito } from "next/font/google";
import "./globals.css";
import { PaintedBackground } from "@/components/PaintedBackground";
import { ThemeSync, themeInitScript } from "@/components/ThemeSync";

// Títulos: Fraunces en su versión suave (aire de Recoleta, que es de pago). Texto: Nunito, redonda y legible.
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal", "italic"], axes: ["SOFT", "opsz"] });
const sans = Nunito({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Lumen",
  description: "Estudia ingeniería a tu manera: teoría clara, visualizaciones, repasos flash y planes de estudio.",
};

export const viewport: Viewport = {
  themeColor: "rgb(var(--ink))",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans text-parchment antialiased">
        <ThemeSync />
        <PaintedBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
