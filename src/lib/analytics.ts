export type CatalogEvent =
  | "catalog_filter"
  | "catalog_search"
  | "view_product"
  | "add_to_quote"
  | "whatsapp_quote";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: CatalogEvent, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...data });
  window.fbq?.("trackCustom", event, data);
}
