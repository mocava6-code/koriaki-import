"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { selectorModels, needToCategory } from "@/data/site";

const years = Array.from({ length: 16 }, (_, index) => `${2026 - index}`);
const needs = Object.keys(needToCategory);

export function VehicleSelector() {
  const router = useRouter();
  const [model, setModel] = useState(selectorModels[0].label);
  const [year, setYear] = useState("2024");
  const [need, setNeed] = useState(needs[0]);
  const submit = () => {
    const selected = selectorModels.find((item) => item.label === model);
    const params = new URLSearchParams({ anio: year, categoria: needToCategory[need] });
    if (selected?.brand) params.set("marca", selected.brand);
    if (selected?.fit) params.set("modelo", selected.fit);
    router.push(`/tienda?${params}`);
  };
  return <section className="relative z-20 mx-auto max-w-6xl px-5 pt-7 sm:-mt-12 sm:px-8 sm:pt-0">
    <div className="rounded-3xl border border-white/12 bg-[#12120e]/95 p-5 shadow-2xl backdrop-blur sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
        <div><p className="eyebrow text-[10px] text-accent">Buscador de compatibilidad</p><h2 className="font-display mt-3 text-3xl uppercase sm:text-4xl">Empieza por tu vehículo</h2><p className="mt-2 text-sm leading-relaxed text-white/50">Filtra el catálogo antes de hablar con ventas.</p></div>
        <div className="grid gap-3 sm:grid-cols-3"><Field label="Modelo" value={model} onChange={setModel} options={selectorModels.map((item) => item.label)} /><Field label="Año" value={year} onChange={setYear} options={years} /><Field label="Busco" value={need} onChange={setNeed} options={needs} /></div>
      </div>
      <button onClick={submit} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-4 font-cond text-sm font-bold uppercase tracking-wide text-black hover:bg-accent-soft">Ver productos compatibles <ArrowRight className="h-4 w-4" /></button>
    </div>
  </section>;
}

function Field({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return <label><span className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</span><span className="relative block"><select value={value} onChange={(event) => onChange(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-white/12 bg-white/[.04] px-3 pr-9 text-sm outline-none focus:border-accent">{options.map((option) => <option key={option} className="bg-[#12120e]">{option}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" /></span></label>;
}
