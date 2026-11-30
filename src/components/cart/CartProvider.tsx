"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { allProducts, type FlatProduct } from "@/data/site";
import { waGeneral, waQuotationList, type SalesChannel } from "@/lib/wa";

const STORAGE = "koriaki-quotation-v2";
type Stored = { id: string; qty: number };
type QuotationItem = { p: FlatProduct; qty: number };
type QuotationCtx = {
  items: QuotationItem[]; count: number; add: (id: string, qty?: number) => void; remove: (id: string) => void;
  setQty: (id: string, qty: number) => void; clear: () => void; open: boolean; setOpen: (value: boolean) => void;
  channel: SalesChannel; setChannel: (channel: SalesChannel) => void; waHref: string;
};
const Ctx = createContext<QuotationCtx | null>(null);
export const useQuotation = () => { const ctx = useContext(Ctx); if (!ctx) throw new Error("useQuotation must be used within QuotationProvider"); return ctx; };
export const useCart = useQuotation;

export function QuotationProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useState<Stored[]>([]);
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<SalesChannel>("unidad");
  useEffect(() => { try { const raw = localStorage.getItem(STORAGE); if (raw) { const parsed = JSON.parse(raw); setStored(parsed.items ?? []); setChannel(parsed.channel ?? "unidad"); } } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(STORAGE, JSON.stringify({ items: stored, channel })); } catch {} }, [stored, channel]);
  const add = (id: string, qty = 1) => { setStored((items) => items.some((item) => item.id === id) ? items : [...items, { id, qty }]); setOpen(true); };
  const remove = (id: string) => setStored((items) => items.filter((item) => item.id !== id));
  const setQty = (id: string, qty: number) => setStored((items) => items.map((item) => item.id === id ? { ...item, qty: Math.max(1, Math.min(99, qty)) } : item));
  const clear = () => setStored([]);
  const items = useMemo(() => stored.map((item) => { const product = allProducts.find((candidate) => candidate.id === item.id); return product ? { p: product, qty: item.qty } : null; }).filter(Boolean) as QuotationItem[], [stored]);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const waHref = useMemo(() => items.length ? waQuotationList(items.map(({ p, qty }) => ({ name: p.name, sku: p.sku, qty, fits: p.fits })), channel) : waGeneral, [items, channel]);
  return <Ctx.Provider value={{ items, count, add, remove, setQty, clear, open, setOpen, channel, setChannel, waHref }}>{children}</Ctx.Provider>;
}
export const CartProvider = QuotationProvider;
