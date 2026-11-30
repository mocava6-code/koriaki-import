"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, ClipboardPlus, X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { categorySpecs, relatedProducts, type FlatProduct } from "@/data/site";
import { waProduct, type SalesChannel } from "@/lib/wa";
import { WhatsAppIcon } from "./Icons";
import { useQuotation } from "./cart/CartProvider";
import { track } from "@/lib/analytics";

export function ProductDetail({ product }: { product: FlatProduct }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [channel, setChannel] = useState<SalesChannel>("unidad");
  const { add, items } = useQuotation();
  const selected = items.some(({ p }) => p.id === product.id);
  const related = useMemo(() => relatedProducts(product, 4), [product]);
  const specs = categorySpecs[product.categoryId] ?? [];
  const whatsapp = waProduct({ name: product.name, sku: product.sku, categoryTitle: product.categoryTitle, fits: product.fits, compatibility: product.compatibility, channel });
  useEffect(() => { track("view_product", { product_id: product.id, brand: product.brand, category: product.categoryId }); }, [product]);

  return <main className="pb-24 pt-24 sm:pt-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/40"><Link href="/" className="hover:text-white">Inicio</Link><span>/</span><Link href={`/tienda?marca=${product.brand}`} className="hover:text-white">{product.brand}</Link><span>/</span><span className="text-white/65">{product.name}</span></nav>
      <section className="grid gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
        <div>
          <button onClick={() => setLightbox(true)} className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white" aria-label="Ampliar imagen">
            <Image src={product.gallery[active]} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-contain p-5" />
            <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-black/80 text-white"><ZoomIn className="h-5 w-5" /></span>
          </button>
          {product.gallery.length > 1 && <div className="mt-3 grid grid-cols-4 gap-3">{product.gallery.map((src, index) => <button key={src} onClick={() => setActive(index)} className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-white ${active === index ? "ring-2 ring-accent" : "opacity-65 hover:opacity-100"}`}><Image src={src} alt={`${product.name} ${index + 1}`} fill sizes="140px" className="object-contain p-1" /></button>)}</div>}
          <p className="mt-3 text-xs text-white/35">Imágenes referenciales. Confirma acabado, color y contenido exacto antes de separar.</p>
        </div>

        <div className="lg:pt-2">
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black">{product.brand}</span><span className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-widest text-white/50">{product.categoryTitle}</span>{product.sku && <span className="font-mono text-xs text-white/35">{product.sku}</span>}</div>
          <h1 className="font-display mt-5 text-4xl uppercase leading-[.95] sm:text-6xl">{product.name}</h1>
          {product.transforms && <p className="mt-3 font-cond text-lg font-bold uppercase text-accent">{product.transforms}</p>}
          <p className="mt-5 text-base leading-relaxed text-white/60">{product.desc}</p>

          <div className="mt-6 rounded-2xl border border-accent/25 bg-accent/[.07] p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Compatibilidad de catálogo</p>
            <p className="mt-2 text-lg font-semibold">{product.compatibility}</p>
            <p className="mt-2 text-xs leading-relaxed text-white/45">La compatibilidad final se valida con modelo, año, versión y fotografía del vehículo.</p>
          </div>

          {product.includes?.length && <div className="mt-6"><h2 className="text-sm font-bold uppercase tracking-wide">Contenido indicado</h2><ul className="mt-3 grid gap-2 sm:grid-cols-2">{product.includes.map((item) => <li key={item} className="flex gap-2 text-sm text-white/65"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{item}</li>)}</ul></div>}
          {specs.length > 0 && <dl className="mt-6 divide-y divide-white/8 rounded-2xl border border-white/10 px-5">{specs.map((spec) => <div key={spec.label} className="grid grid-cols-[110px_1fr] gap-4 py-3 text-sm"><dt className="text-white/40">{spec.label}</dt><dd className="text-white/75">{spec.value}</dd></div>)}</dl>}
          {product.notes?.map((note) => <p key={note} className="mt-4 rounded-xl border border-white/10 bg-white/[.03] p-3 text-xs leading-relaxed text-white/50">{note}</p>)}

          <div className="mt-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/40">Necesito precio para</p><div className="grid grid-cols-3 gap-2">{(["unidad", "mayorista", "concesionario"] as const).map((value) => <button key={value} onClick={() => setChannel(value)} className={`rounded-xl px-2 py-3 text-xs font-bold capitalize ${channel === value ? "bg-accent text-black" : "border border-white/12 text-white/55"}`}>{value}</button>)}</div></div>
          <p className="mt-5 text-sm font-semibold text-accent">Precio vigente por cotización</p>
          <p className="mt-1 text-xs leading-relaxed text-white/40">No publicamos un precio fijo porque cambia por lote de importación, cantidad y tipo de cliente.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_quote", { product_id: product.id, channel })} className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-cond text-sm font-bold uppercase text-black"><WhatsAppIcon className="h-5 w-5" />Cotizar con un asesor</a>
            <button onClick={() => { add(product.id); track("add_to_quote", { product_id: product.id }); }} className={`flex items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-bold ${selected ? "bg-accent text-black" : "border border-accent/40 text-accent"}`}>{selected ? <Check className="h-4 w-4" /> : <ClipboardPlus className="h-4 w-4" />}{selected ? "Agregado" : "Agregar a lista"}</button>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-white/10 pt-12"><div className="flex items-end justify-between"><div><p className="eyebrow text-xs text-accent">También puede interesarte</p><h2 className="font-display mt-3 text-3xl uppercase sm:text-5xl">Productos relacionados</h2></div><Link href={`/tienda?marca=${product.brand}`} className="hidden text-sm font-bold text-accent sm:block">Ver catálogo {product.brand} →</Link></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((item) => <Link key={item.id} href={`/tienda/${item.id}`} prefetch={false} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[.025]"><div className="relative aspect-[4/3] bg-white"><Image src={item.image} alt={item.name} fill sizes="25vw" className="object-contain p-3 transition group-hover:scale-105" /></div><div className="p-4"><p className="text-xs text-accent">{item.brand} · {item.categoryTitle}</p><p className="mt-2 text-sm font-bold leading-snug">{item.name}</p></div></Link>)}</div></section>
    </div>

    <AnimatePresence>{lightbox && <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(false)}><button className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={() => setLightbox(false)}><X className="h-5 w-5" /></button>{product.gallery.length > 1 && <><button className="absolute left-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + product.gallery.length) % product.gallery.length); }}><ChevronLeft /></button><button className="absolute right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % product.gallery.length); }}><ChevronRight /></button></>}<div className="relative h-[82vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}><Image src={product.gallery[active]} alt={product.name} fill sizes="100vw" className="object-contain" /></div></motion.div>}</AnimatePresence>
  </main>;
}
