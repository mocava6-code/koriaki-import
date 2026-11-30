"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Minus, Plus, Trash2, X } from "lucide-react";
import { useQuotation } from "./CartProvider";
import { WhatsAppIcon } from "../Icons";
import { track } from "@/lib/analytics";

export function CartDrawer() {
  const { items, remove, setQty, clear, open, setOpen, channel, setChannel, waHref } = useQuotation();
  return <AnimatePresence>{open && <>
    <motion.div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
    <motion.aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0f0f0b]" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: .25 }}>
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5"><div><h2 className="font-display text-2xl uppercase">Lista de cotización</h2><p className="mt-1 text-xs text-white/45">Sin cobro online. Un asesor confirma todo.</p></div><button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15" aria-label="Cerrar"><X className="h-5 w-5" /></button></header>
      <div className="border-b border-white/10 px-6 py-4"><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/40">Tipo de cotización</p><div className="grid grid-cols-3 gap-2">{(["unidad", "mayorista", "concesionario"] as const).map((value) => <button key={value} onClick={() => setChannel(value)} className={`rounded-lg px-2 py-2 text-[11px] font-bold capitalize ${channel === value ? "bg-accent text-black" : "bg-white/5 text-white/55"}`}>{value}</button>)}</div></div>
      <div className="flex-1 overflow-y-auto px-6 py-5">{items.length ? <ul className="space-y-3">{items.map(({ p, qty }) => <li key={p.id} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-3"><div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-white"><Image src={p.image} alt={p.name} fill sizes="96px" className="object-contain p-1" /></div><div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-semibold">{p.name}</p><p className="mt-1 text-[11px] text-white/40">{p.compatibility}</p><div className="mt-3 flex items-center justify-between"><div className="flex items-center rounded-lg border border-white/12"><button onClick={() => setQty(p.id, qty - 1)} className="p-1.5" aria-label="Restar"><Minus className="h-3 w-3" /></button><span className="w-7 text-center text-xs font-bold">{qty}</span><button onClick={() => setQty(p.id, qty + 1)} className="p-1.5" aria-label="Sumar"><Plus className="h-3 w-3" /></button></div><button onClick={() => remove(p.id)} className="p-1.5 text-white/35 hover:text-red-400" aria-label="Quitar"><Trash2 className="h-4 w-4" /></button></div></div></li>)}</ul> : <div className="grid h-full place-items-center text-center"><div><ClipboardList className="mx-auto h-12 w-12 text-white/15"/><p className="mt-4 text-sm text-white/45">Agrega productos para enviar una sola consulta ordenada.</p></div></div>}</div>
      <footer className="border-t border-white/10 px-6 py-5">{items.length > 0 && <button onClick={clear} className="mb-3 text-xs text-white/35 hover:text-white">Vaciar lista</button>}<a href={waHref} target="_blank" rel="noopener noreferrer" onClick={(event) => { if (!items.length) event.preventDefault(); else track("whatsapp_quote", { channel, products: items.length }); }} className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-cond text-sm font-bold uppercase ${items.length ? "bg-[#25D366] text-black" : "cursor-not-allowed bg-white/8 text-white/25"}`}><WhatsAppIcon className="h-5 w-5" />Enviar a un asesor</a><p className="mt-3 text-center text-[11px] leading-relaxed text-white/35">El asesor confirma compatibilidad, disponibilidad y precio vigente.</p></footer>
    </motion.aside>
  </>}</AnimatePresence>;
}
