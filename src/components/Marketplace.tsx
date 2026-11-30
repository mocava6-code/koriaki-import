"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, ClipboardPlus, Search, X } from "lucide-react";
import { allProducts, categories, selectorModels, type Brand, type Fit } from "@/data/site";
import { useQuotation } from "./cart/CartProvider";
import { track } from "@/lib/analytics";

export type CatalogInitial = { q?: string; marca?: string; modelo?: string; anio?: string; categoria?: string };
const PAGE_SIZE = 24;
const catalogYears = Array.from({ length: 16 }, (_, index) => `${2026 - index}`);

export function Marketplace({ initial = {} }: { initial?: CatalogInitial }) {
  const [query, setQuery] = useState(initial.q ?? "");
  const [brand, setBrand] = useState<Brand | "Todos">(initial.marca === "Ford" ? "Ford" : initial.marca === "Toyota" ? "Toyota" : "Todos");
  const [model, setModel] = useState<Fit | "Todos">((initial.modelo as Fit) || "Todos");
  const [year, setYear] = useState(initial.anio ?? "Todos");
  const [category, setCategory] = useState(initial.categoria ?? "Todos");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const { add, items } = useQuotation();

  const models = useMemo(() => selectorModels.filter((item) => item.fit && (brand === "Todos" || item.brand === brand)), [brand]);
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("es");
    return allProducts.filter((product) => {
      const search = [product.name, product.desc, product.sku, product.compatibility, product.brand, product.categoryTitle].filter(Boolean).join(" ").toLocaleLowerCase("es");
      return (!q || search.includes(q))
        && (brand === "Todos" || product.brand === brand)
        && (model === "Todos" || product.fits.includes(model))
        && (year === "Todos" || !product.years || product.years.includes(Number(year)))
        && (category === "Todos" || product.categoryId === category);
    });
  }, [query, brand, model, year, category]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (brand !== "Todos") params.set("marca", brand);
    if (model !== "Todos") params.set("modelo", model);
    if (year !== "Todos") params.set("anio", year);
    if (category !== "Todos") params.set("categoria", category);
    const next = `/tienda${params.size ? `?${params}` : ""}`;
    window.history.replaceState(null, "", next);
    setLimit(PAGE_SIZE);
  }, [query, brand, model, year, category]);

  const clear = () => { setQuery(""); setBrand("Todos"); setModel("Todos"); setYear("Todos"); setCategory("Todos"); };
  const hasFilters = Boolean(query || brand !== "Todos" || model !== "Todos" || year !== "Todos" || category !== "Todos");

  return (
    <div className="min-h-screen pb-28">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#11110d] pt-20">
        <div className="absolute inset-0 grain opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="eyebrow text-xs text-accent">Catálogo digital actualizado</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h1 className="font-display text-5xl uppercase sm:text-7xl">Encuentra la pieza correcta.</h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
                {allProducts.length} productos de los catálogos Toyota y Ford. Filtra por vehículo y año; un asesor valida compatibilidad, disponibilidad y precio según unidad, mayorista o concesionario.
              </p>
            </div>
            <div className="rounded-2xl border border-accent/25 bg-accent/8 p-4 text-sm text-white/70 lg:max-w-xs">
              <strong className="block text-accent">Cotización, no checkout automático</strong>
              Los importes cambian por lote y volumen. Tu pedido se confirma por WhatsApp antes de pagar.
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-b border-white/10 bg-background/95 backdrop-blur-xl md:top-20">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))_auto]">
            <label className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input value={query} onChange={(event) => { setQuery(event.target.value); track("catalog_search", { query: event.target.value }); }} placeholder="Producto, código o modelo" className="h-12 w-full rounded-xl border border-white/12 bg-white/[0.04] pl-10 pr-9 text-sm outline-none focus:border-accent" />
              {query && <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" aria-label="Limpiar búsqueda"><X className="h-4 w-4" /></button>}
            </label>
            <Select value={brand} onChange={(value) => { setBrand(value as Brand | "Todos"); setModel("Todos"); track("catalog_filter", { filter: "brand", value }); }} options={["Todos", "Toyota", "Ford"]} labels={{ Todos: "Todas las marcas" }} />
            <Select value={model} onChange={(value) => { setModel(value as Fit | "Todos"); track("catalog_filter", { filter: "model", value }); }} options={["Todos", ...models.map((item) => item.fit!)]} labels={{ Todos: "Todos los modelos" }} />
            <Select value={year} onChange={(value) => { setYear(value); track("catalog_filter", { filter: "year", value }); }} options={["Todos", ...catalogYears]} labels={{ Todos: "Todos los años" }} />
            <Select value={category} onChange={(value) => { setCategory(value); track("catalog_filter", { filter: "category", value }); }} options={["Todos", ...categories.map((item) => item.id)]} labels={{ Todos: "Todas las categorías", ...Object.fromEntries(categories.map((item) => [item.id, item.title])) }} />
            {hasFilters && <button onClick={clear} className="h-12 rounded-xl border border-white/12 px-4 text-xs font-bold uppercase tracking-wide text-white/60 hover:border-accent/50 hover:text-white">Limpiar</button>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm text-white/50"><strong className="text-white">{filtered.length}</strong> resultado{filtered.length === 1 ? "" : "s"}</p>
          <p className="hidden text-xs text-white/35 sm:block">Disponibilidad y precio se confirman al cotizar</p>
        </div>
        {filtered.length ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.slice(0, limit).map((product) => {
                const selected = items.some(({ p }) => p.id === product.id);
                return (
                  <article key={product.id} className="group flex overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition hover:-translate-y-1 hover:border-accent/40">
                    <div className="flex w-full flex-col">
                      <Link href={`/tienda/${product.id}`} prefetch={false} className="relative aspect-[4/3] overflow-hidden bg-white">
                        <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-contain p-3 transition duration-500 group-hover:scale-[1.04]" />
                        <span className="absolute left-3 top-3 rounded-full bg-black/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">{product.brand}</span>
                        {product.tag && <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-black">{product.tag}</span>}
                      </Link>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-widest text-white/35"><span>{product.categoryTitle}</span>{product.sku && <span>{product.sku}</span>}</div>
                        <Link href={`/tienda/${product.id}`} prefetch={false} className="mt-3 text-base font-bold leading-snug hover:text-accent">{product.name}</Link>
                        <p className="mt-2 text-xs leading-relaxed text-white/55">{product.compatibility}</p>
                        <p className="mt-4 text-sm font-semibold text-accent">Precio según volumen y canal</p>
                        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
                          <Link href={`/tienda/${product.id}`} prefetch={false} className="rounded-xl border border-white/15 px-3 py-3 text-center text-xs font-bold uppercase tracking-wide hover:border-white/35">Ver ficha</Link>
                          <button onClick={() => { add(product.id); track("add_to_quote", { product_id: product.id, brand: product.brand }); }} className={`grid h-11 w-11 place-items-center rounded-xl ${selected ? "bg-[#25D366] text-black" : "bg-accent text-black"}`} aria-label={`Agregar ${product.name} a cotización`}>{selected ? <Check className="h-5 w-5" /> : <ClipboardPlus className="h-5 w-5" />}</button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {limit < filtered.length && <button onClick={() => setLimit((value) => value + PAGE_SIZE)} className="mx-auto mt-10 block rounded-full border border-accent/40 px-7 py-3 font-cond text-sm font-bold uppercase tracking-wide text-accent hover:bg-accent hover:text-black">Mostrar más productos</button>}
          </>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] px-6 py-20 text-center"><h2 className="font-display text-3xl uppercase">No encontramos coincidencias</h2><p className="mt-3 text-sm text-white/50">Prueba otro año o elimina un filtro. También podemos buscar la pieza contigo por WhatsApp.</p><button onClick={clear} className="mt-6 rounded-full bg-accent px-6 py-3 text-sm font-bold text-black">Ver catálogo completo</button></div>
        )}
      </section>
    </div>
  );
}

function Select({ value, onChange, options, labels }: { value: string; onChange: (value: string) => void; options: string[]; labels: Record<string, string> }) {
  return <label className="relative min-w-0"><select value={value} onChange={(event) => onChange(event.target.value)} className="h-12 w-full min-w-0 appearance-none rounded-xl border border-white/12 bg-[#11110d] px-3 pr-9 text-xs font-medium outline-none focus:border-accent">{options.map((option) => <option key={option} value={option}>{labels[option] ?? option}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" /></label>;
}
