import type { Metadata } from "next";
import "./globals.css";
import {
  OrganizationJsonLd,
  LocalBusinessJsonLd,
  WebSiteJsonLd,
} from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://koriakiimport.com"),
  title: {
    default: "KORIAKI IMPORT — Kits de Conversión y Accesorios 4x4 | Lima, Perú",
    template: "%s | KORIAKI IMPORT",
  },
  description:
    "Catálogo digital y cotización de kits de conversión, faros, iluminación y accesorios para Toyota Hilux, Fortuner, Ford Ranger y F-150. Envíos a todo el Perú.",
  keywords: [
    "kit conversión Hilux GR Sport",
    "kit conversión Fortuner Legender",
    "kit conversión Ranger F150",
    "faros LED Hilux",
    "faros LED Fortuner",
    "parachoques Ranger",
    "guardafangos Hilux",
    "accesorios Toyota Hilux Lima",
    "accesorios Ford Ranger Lima",
    "importador accesorios 4x4 Perú",
    "conversiones premium Hilux",
    "KORIAKI IMPORT",
  ],
  authors: [{ name: "KORIAKI IMPORT", url: "https://koriakiimport.com" }],
  creator: "KORIAKI IMPORT",
  publisher: "KORIAKI IMPORT",
  alternates: {
    canonical: "https://koriakiimport.com",
  },
  openGraph: {
    title: "KORIAKI IMPORT — Kits de Conversión y Accesorios 4x4",
    description:
      "Catálogo digital de kits de conversión, iluminación y accesorios para Toyota Hilux, Fortuner, Ford Ranger y F-150. Cotización personalizada por WhatsApp.",
    type: "website",
    locale: "es_PE",
    siteName: "KORIAKI IMPORT",
    url: "https://koriakiimport.com",
    images: [
      {
        url: "/img/raptor-sunset.jpg",
        width: 1200,
        height: 630,
        alt: "Kit de conversión para Hilux y Ranger — KORIAKI IMPORT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KORIAKI IMPORT — Kits de Conversión y Accesorios 4x4",
    description:
      "Catálogo y cotización de kits de conversión y accesorios para Toyota y Ford. Atención por WhatsApp y envíos a todo el Perú.",
    images: ["/img/raptor-sunset.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Analytics />
        {/* Global structured data — present on every page */}
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
        {children}
      </body>
    </html>
  );
}
