import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "nöou | Diseño, impresión y personalizados",
  description:
    "Diseño, impresión, DTF y productos personalizados que dan vida a tu marca. Convertimos tus ideas en soluciones reales.",
};

export const viewport: Viewport = { themeColor: "#110129" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${outfit.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
