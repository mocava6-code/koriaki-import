import type { Metadata } from "next";
import { Marketplace } from "@/components/Marketplace";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Catálogo — Kits de Conversión y Accesorios 4x4 para Toyota y Ford",
  description:
    "Catálogo KORIAKI IMPORT: kits de conversión Hilux GR Sport, Fortuner Legender, Ford Ranger y F-150, faros LED, parachoques, molduras y accesorios. Consulta disponibilidad por WhatsApp.",
  alternates: {
    canonical: "https://koriakiimport.com/tienda",
  },
  openGraph: {
    title: "Catálogo KORIAKI IMPORT — Kits de Conversión y Accesorios 4x4",
    description:
      "Explora el catálogo completo de kits de conversión y accesorios para Toyota Hilux, Fortuner, Ford Ranger y F-150. Importación directa y productos en camino.",
    url: "https://koriakiimport.com/tienda",
    images: [
      {
        url: "/img/raptor-yellow.jpg",
        width: 1200,
        height: 630,
        alt: "Catálogo KORIAKI IMPORT — accesorios 4x4",
      },
    ],
  },
};

export default async function TiendaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const one = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: "https://koriakiimport.com" },
          { name: "Catálogo", url: "https://koriakiimport.com/tienda" },
        ]}
      />
      <Marketplace initial={{ q: one(params.q), marca: one(params.marca), modelo: one(params.modelo), anio: one(params.anio), categoria: one(params.categoria) }} />
    </>
  );
}
