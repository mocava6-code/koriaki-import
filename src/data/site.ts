// Catálogo verificado contra los catálogos Ford y Toyota de diciembre 2026.
// No contiene precios: varían por importación, volumen y canal comercial.

export const site = {
  name: "KORIAKI IMPORT",
  tagline: "Kits de conversión, iluminación y accesorios para Toyota y Ford",
  phone: "976 382 433",
  whatsapp: "51976382433",
  email: "koriakioperaciones@gmail.com",
  address: "Separadora Industrial, Ate — Lima, Perú",
  hours: "Lun. a sáb. · 9:00 a. m. – 6:00 p. m.",
  instagram: "https://www.instagram.com/koriaki.import",
};

export type Brand = "Toyota" | "Ford";
export type Fit = "Hilux" | "Revo" | "Fortuner" | "Fortuner Legender" | "Ranger" | "Ranger Raptor" | "F150" | "Territory" | "Universal";
export type IconKey = "convert" | "headlight" | "taillight" | "step" | "rain" | "led" | "bar" | "wheel" | "bull" | "rack" | "hood" | "fender" | "fog";

export type Product = {
  slug: string;
  sku?: string;
  name: string;
  desc: string;
  brand: Brand;
  compatibility: string;
  years?: number[];
  transforms?: string;
  unit?: string;
  tag?: "DESTACADO" | "NUEVO" | "COMBO";
  image: string;
  images?: string[];
  fits: Fit[];
  includes?: string[];
  notes?: string[];
};

export type Category = { id: string; title: string; subtitle: string; icon: IconKey; image: string; products: Product[] };
const years = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
type ProductInput = Omit<Product, "desc"> & { desc?: string };
const p = (item: ProductInput): Product => ({
  ...item,
  desc: item.desc ?? `${item.name}. Consulta disponibilidad, versión y acabado con un asesor.`,
  // Every storefront image is cropped directly from the final December catalogs.
  // This intentionally overrides older workbook, ambient and supplier imagery.
  image: `/img/catalog-exact/${item.slug}.jpg`,
  images: undefined,
});

const toyotaKits: Product[] = [
  p({ slug: "combo-hilux-gr-basic", name: "Kit GR Combo Basic", brand: "Toyota", compatibility: "Toyota Hilux Revo / GR Sport", years: years(2016, 2024), tag: "COMBO", image: "/img/hilux-revo-gr-sport-iii.jpg", fits: ["Hilux", "Revo"], includes: ["Body kit base GR Sport", "Guardafangos GR", "Correlluvias GR", "Neblineros Bi-LED"] }),
  p({ slug: "combo-hilux-gr-premium", name: "Kit GR Combo Premium", brand: "Toyota", compatibility: "Toyota Hilux Revo / GR Sport", years: years(2016, 2024), tag: "COMBO", image: "/img/raptor-bridge.jpg", fits: ["Hilux", "Revo"], includes: ["Body kit base GR Sport", "Guardafangos GR", "Pisaderas LED GR Sport"], notes: ["Promocionales del catálogo: perilla GR automática o manual y luz de freno LED GR. Confirmar vigencia."] }),
  p({ slug: "combo-hilux-gr-diamond", name: "Kit GR Combo Diamond", brand: "Toyota", compatibility: "Toyota Hilux Revo / GR Sport", years: years(2016, 2024), tag: "COMBO", image: "/img/hilux-revo-gr-sport-iii.jpg", fits: ["Hilux", "Revo"], includes: ["Body kit base GR Sport", "Protector de cárter GR Sport", "DRL para rejilla"], notes: ["Promocionales del catálogo: guardafangos GR y pisaderas LED. Confirmar vigencia."] }),
  p({ slug: "combo-hilux-gr-platinum", name: "Kit GR Combo Platinum", brand: "Toyota", compatibility: "Toyota Hilux Revo / GR Sport", years: years(2016, 2024), tag: "DESTACADO", image: "/img/hilux-revo-gr-sport-iii.jpg", fits: ["Hilux", "Revo"], includes: ["Body kit base (sin faros delanteros)", "Protector de cárter GR Sport", "DRL para rejilla", "Faros premium 3 lentes"], notes: ["Promocionales del catálogo: guardafangos GR y pisaderas LED. Confirmar vigencia."] }),
  p({ slug: "kit-fortuner-legender-gr-upgrade", sku: "TKFGR01 / FT004", name: "Kit Fortuner Legender GR Upgrade", brand: "Toyota", compatibility: "Toyota Fortuner 2016–2021", years: years(2016, 2021), transforms: "Fortuner → Legender GR", tag: "DESTACADO", image: "/img/catalog/toyota/tkfgr01.png", images: ["/img/fortuner-legender-gr-2021.jpg"], fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "kit-revo-upgrade-2026", sku: "TKRV01", name: "Kit Revo Upgrade 2026", brand: "Toyota", compatibility: "Toyota Hilux Revo 2016–2018", years: years(2016, 2018), transforms: "Revo 2016–2018 → Upgrade 2026", image: "/img/catalog/toyota/tkrv01.jpg", images: ["/img/catalog/toyota/tkrv01-2.jpg", "/img/catalog/toyota/tkrv01-3.png"], fits: ["Hilux", "Revo"] }),
];

const fordKits: Product[] = [
  p({ slug: "kit-ranger-basico-2022", name: "Kit Ranger Básico", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), tag: "DESTACADO", image: "/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport.png", images: ["/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport-2.jpg"], fits: ["Ranger", "Ranger Raptor"], includes: ["Fenders con luz LED", "Rejilla", "Parachoques delantero", "Bumper plateado", "Pisaderas / estribos"] }),
  p({ slug: "kit-ranger-xl-gold", name: "Kit Ranger XL Gold", brand: "Ford", compatibility: "Ford Ranger XL 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport.png", fits: ["Ranger"], includes: ["Kit Ranger Básico", "Stickers Raptor", "Letras Ranger", "Cubierta de panel de compuerta trasera"] }),
  p({ slug: "kit-ranger-xl-diamond", name: "Kit Ranger XL Diamond", brand: "Ford", compatibility: "Ford Ranger XL 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport.png", fits: ["Ranger"], includes: ["Kit Ranger XL Gold", "Adorno de capó", "Pisos bandeja 5D", "Protector de cárter", "Letra Raptor"] }),
  p({ slug: "kit-ranger-xl-platinum", name: "Kit Ranger XL Platinum", brand: "Ford", compatibility: "Ford Ranger XL 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport.png", fits: ["Ranger"], includes: ["Kit Ranger XL Diamond", "Luces LED de techo"] }),
  p({ slug: "combo-ranger-faros-dos-lentes", name: "Combo Ranger con faros de dos lentes", brand: "Ford", compatibility: "Ford Ranger XL / XLS / XLT 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/incoming/faro-delantero-con-2-lentes-compatible-para-una-camioneta-pickup-2022.jpg", fits: ["Ranger"], includes: ["Kit Ranger Básico", "2 juegos de stickers Raptor", "Letras Ranger", "Protector de cárter", "Faros delanteros de dos lentes", "Faros traseros"] }),
  p({ slug: "combo-ranger-faros-tres-lentes", name: "Combo Ranger Faro 2", brand: "Ford", compatibility: "Ford Ranger XL / XLS / XLT 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/incoming/faro-delantero-alta-densidad-compatible-para-una-camioneta-pickup-2022.jpg", fits: ["Ranger"], includes: ["Kit Ranger Básico", "2 juegos de stickers Raptor", "Letras Ranger", "Protector de cárter", "Faros delanteros 3 lentes alta densidad", "Faros traseros"] }),
  p({ slug: "combo-ranger-xlt-interiores", name: "Combo Ranger XLT", brand: "Ford", compatibility: "Ford Ranger XLT 2022+", years: years(2022, 2026), tag: "COMBO", image: "/img/catalog/ford/kit-de-t9-ranger-2022-a-ranger-raptor-compatible-con-xlt-wildtrake-sport.png", images: ["/img/catalog/ford/fmoldcar.png"], fits: ["Ranger"], includes: ["Kit Ranger Básico", "2 juegos de stickers Raptor", "Letras Ranger", "Protector de cárter", "Molduras interiores"] }),
  p({ slug: "kit-ranger-raptor-2026", name: "Kit de carrocería delantera Ranger Raptor 2026", brand: "Ford", compatibility: "Ford Ranger 2011–2021", years: years(2011, 2021), transforms: "Ranger → Raptor 2026", image: "/img/catalog/ford/kit-carrocera-delantera-para-ford-raptor-2022.png", fits: ["Ranger", "Ranger Raptor"] }),
  p({ slug: "kit-ranger-f150-raptor-r-2026", sku: "FKRF150T678", name: "Kit conversión Ranger a F-150 Raptor R 2026", brand: "Ford", compatibility: "Ford Ranger 2011–2021", years: years(2011, 2021), transforms: "Ranger T6/T7/T8 → F-150 R 2026", image: "/img/catalog/ford/fkrf150t678.jpg", images: ["/img/catalog/ford/fkrf150t678-2.png", "/img/ranger-f150-r-2026.jpg"], fits: ["Ranger"] }),
];

const frontLights: Product[] = [
  p({ slug: "tldhl02", sku: "TLDHL02", name: "Faros LED Hilux Modify Style", brand: "Toyota", compatibility: "Toyota Hilux 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tldhl02.png", fits: ["Hilux"] }),
  p({ slug: "tldhl03", sku: "TLDHL03", name: "Faros 3 Lens GR Style", brand: "Toyota", compatibility: "Toyota Hilux 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tldhl03.png", fits: ["Hilux"] }),
  p({ slug: "tldhl04", sku: "TLDHL04", name: "Faros LED de tres lentes", brand: "Toyota", compatibility: "Toyota Hilux 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tldhl04.png", fits: ["Hilux"] }),
  p({ slug: "tldhl05-02", sku: "TLDHL05-02", name: "Faros Dynamic con DRL", brand: "Toyota", compatibility: "Toyota Hilux Revo 2016–2024", years: years(2016, 2024), unit: "par", image: "/img/catalog/toyota/tldhl05-02.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "trd01", sku: "TRD01", name: "Faro delantero Hilux Travo", brand: "Toyota", compatibility: "Toyota Hilux Revo / Travo", unit: "par", image: "/img/catalog/incoming/faro-delantero-para-camioneta-revo-modelo-travo.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "faros-ranger-originales-2022", sku: "FFDORAN2022", name: "Faros delanteros originales Ranger", brand: "Ford", compatibility: "Ford Ranger T9 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/ffdoran2022.jpg", images: ["/img/catalog/ford/ffdoran2022-2.png"], fits: ["Ranger"] }),
  p({ slug: "faros-ranger-modificados-2022", sku: "FFDMRAN2022", name: "Faros delanteros modificados Ranger", brand: "Ford", compatibility: "Ford Ranger T9 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/ffdmran2022.png", images: ["/img/catalog/ford/ffdmran2022-2.jpg", "/img/catalog/ford/ffdmran2022-3.jpg"], fits: ["Ranger"] }),
  p({ slug: "faros-ranger-dos-lentes", name: "Faros Ranger de dos lentes", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/incoming/faro-delantero-con-2-lentes-compatible-para-una-camioneta-pickup-2022.jpg", images: ["/img/catalog/incoming/faro-delantero-con-2-lentes-compatible-para-una-camioneta-pickup-2022-2.png"], fits: ["Ranger"] }),
  p({ slug: "faros-ranger-tres-lentes", name: "Faros Ranger 3 lentes alta densidad", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/incoming/faro-delantero-alta-densidad-compatible-para-una-camioneta-pickup-2022.jpg", images: ["/img/catalog/incoming/faro-delantero-alta-densidad-compatible-para-una-camioneta-pickup-2022-2.jpg"], fits: ["Ranger"] }),
];

const rearLights: Product[] = [
  p({ slug: "tlthlgr01", sku: "TLTHLGR01", name: "Faro posterior GR Style / Smoke", brand: "Toyota", compatibility: "Toyota Hilux Revo 2016–2024", years: years(2016, 2024), unit: "par", image: "/img/catalog/toyota/tlthlgr01.png", images: ["/img/catalog/toyota/tlthlgr01-2.png"], fits: ["Hilux", "Revo"] }),
  p({ slug: "tlthlrn01", sku: "TLTHLRN01", name: "Tailamp Red + Black", brand: "Toyota", compatibility: "Toyota Hilux 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tlthlrn01.jpg", fits: ["Hilux"] }),
  p({ slug: "tlthl01-02", sku: "TLTHL01-02", name: "LED Tailamp Red / Smoke", brand: "Toyota", compatibility: "Toyota Hilux Revo 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tlthl01-02.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "tlthlr01-02", sku: "TLTHLR01-02", name: "Tailamp rojo OE dinámico", brand: "Toyota", compatibility: "Toyota Hilux 2021", years: [2021], unit: "par", image: "/img/catalog/toyota/tlthlr01-02.png", fits: ["Hilux"] }),
  p({ slug: "trt02", sku: "TRT02", name: "Faro posterior Hilux Travo", brand: "Toyota", compatibility: "Toyota Hilux Revo / Travo", unit: "par", image: "/img/catalog/incoming/faro-trasero-para-camioneta-revo-modelo-travo.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "regleta-led-fortuner", name: "Kit posterior LED Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner 2016–actual", years: years(2016, 2026), tag: "DESTACADO", image: "/img/catalog/toyota/tltfort01.png", images: ["/img/catalog/toyota/tltf01.png"], fits: ["Fortuner", "Fortuner Legender"], includes: ["Regleta LED FORTUNER", "Par de faros posteriores smoke"], notes: ["El catálogo del producto indica conexión Plug & Play."] }),
  p({ slug: "faros-ranger-originales", sku: "FLTRAO2022T9", name: "Faros posteriores originales Ranger", brand: "Ford", compatibility: "Ford Ranger T9 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/fltrao2022t9.jpg", fits: ["Ranger"] }),
  p({ slug: "faros-ranger-modificados-1", sku: "FLTRAM202201", name: "Faros posteriores modificados Ranger — diseño 1", desc: "Diseño compatible con sensor de punto ciego.", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/fltram202201.jpg", fits: ["Ranger"] }),
  p({ slug: "faros-ranger-modificados-2", sku: "FLTRAM202202", name: "Faros posteriores modificados Ranger — diseño 2", desc: "Segundo diseño compatible con sensor de punto ciego.", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/fltram202202.jpg", images: ["/img/catalog/ford/fltram202202-2.jpg"], fits: ["Ranger"] }),
];

const auxiliary: Product[] = [
  ...[
    ["tlnbrv01", "TLNBRV01", "Dynamic DRL Revo — diseño 01", "2021", "/img/catalog/toyota/tlnbrv01.png"],
    ["tlnbrv02", "TLNBRV02", "Dynamic DRL Revo — diseño 02", "2021", "/img/catalog/toyota/tlnbrv02.png"],
    ["tlnbrv03-02", "TLNBRV03-02", "DRL blanco / ámbar", "2024", "/img/catalog/toyota/tlnbrv03-02.png"],
    ["tlnbrv04-02", "TLNBRV04-02", "DRL blanco / ámbar Revo", "2021", "/img/catalog/toyota/tlnbrv04-02.png"],
    ["tlnbrv05-02", "TLNBRV05-02", "Dynamic DRL Revo — diseño 05", "2021", "/img/catalog/toyota/tlnbrv05-02.png"],
    ["tlnbrv06-02", "TLNBRV06-02", "Dynamic DRL Revo — diseño 06", "2021", "/img/catalog/toyota/tlnbrv06-02.png"],
  ].map(([slug, sku, name, year, image]) => p({ slug, sku, name, brand: "Toyota", compatibility: `Toyota Hilux Revo ${year}`, years: [Number(year)], unit: "par", image, fits: ["Hilux", "Revo"], images: slug === "tlnbrv03-02" ? ["/img/catalog/toyota/tlnbrv03-02-2.png"] : undefined })),
  p({ slug: "drl-rejilla-gr-sport", name: "DRL para rejilla Hilux GR Sport", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", unit: "par", tag: "DESTACADO", image: "/img/catalog/incoming/luz-led-drl-para-rejilla-hilux-gr-sport.png", images: ["/img/catalog/incoming/luz-led-drl-para-rejilla-hilux-gr-sport-2.png"], fits: ["Hilux"] }),
  p({ slug: "neblineros-bi-led-hilux", name: "Neblineros Bi-LED Hilux", brand: "Toyota", compatibility: "Toyota Hilux / Revo", unit: "par", image: "/img/catalog/incoming/luces-neblineros-para-parrillas-camionetas-hilux.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "tllat01-02", sku: "TLLAT01-02", name: "Direccionales de espejo", brand: "Toyota", compatibility: "Toyota Hilux Revo", unit: "par", image: "/img/catalog/toyota/tllat01-02.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "tlfhl01", sku: "TLFHL01", name: "Luz de freno Hilux", brand: "Toyota", compatibility: "Toyota Hilux", image: "/img/catalog/toyota/tlfhl01.png", fits: ["Hilux"] }),
  p({ slug: "tlfgr01", sku: "TLFGR01", name: "Luz de freno GR", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", image: "/img/catalog/toyota/tlfgr01.png", fits: ["Hilux"] }),
  p({ slug: "tllrej01", sku: "TLLREJ01", name: "Logo Toyota LED para rejilla", brand: "Toyota", compatibility: "Toyota Hilux / Revo", image: "/img/catalog/toyota/tllrej01.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "barra-drl-techo-ranger", sku: "FBLR2022T9", name: "Barra LED DRL de techo Ranger", brand: "Ford", compatibility: "Ford Ranger T9 2022+", years: years(2022, 2026), image: "/img/catalog/ford/fblr2022t9.png", fits: ["Ranger"] }),
  p({ slug: "chip-drl-alta-densidad", name: "Chip DRL para luz alta — 4 puntos", brand: "Ford", compatibility: "Ford Ranger — confirmar faro", unit: "par", image: "/img/catalog/incoming/drl-chip-para-luces-alta-densidad.png", fits: ["Ranger"] }),
  p({ slug: "chip-drl-baja-densidad", name: "Chip DRL para luz baja — 3 puntos", brand: "Ford", compatibility: "Ford Ranger — confirmar faro", unit: "par", image: "/img/catalog/incoming/drl-chip-para-luces-baja-densidad.png", fits: ["Ranger"] }),
];

const exterior: Product[] = [
  p({ slug: "trjhgr01-02", sku: "TRJHGR01-02", name: "Rejilla Hilux GR", brand: "Toyota", compatibility: "Toyota Hilux 2023–2024", years: [2023, 2024], image: "/img/catalog/toyota/trjhgr01-02.png", fits: ["Hilux"] }),
  p({ slug: "tfrv02-02", sku: "TFRV02-02", name: "Fenders OE Slim rojo / gris", brand: "Toyota", compatibility: "Toyota Revo 2021", years: [2021], image: "/img/catalog/toyota/tfrv02-02.png", images: ["/img/catalog/toyota/tfrv02-02-2.png"], fits: ["Hilux", "Revo"] }),
  p({ slug: "tfrv03-02", sku: "TFRV03-02", name: "Fenders con LED", brand: "Toyota", compatibility: "Toyota Revo 2021", years: [2021], image: "/img/catalog/toyota/tfrv03-02.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "fender-borde-plomo-revo", name: "Fender borde plomo sin luces", brand: "Toyota", compatibility: "Toyota Revo 2021", years: [2021], image: "/img/catalog/incoming/guardabarros-fender-delanteros-oe-slim-gris.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "tmolgr01", sku: "TMOLGR01", name: "Molduras laterales GR Sport", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", image: "/img/catalog/toyota/tmolgr01.png", fits: ["Hilux"] }),
  p({ slug: "f150-rejilla-xlt-2025", name: "Rejilla conversión F-150 Raptor 2026", brand: "Ford", compatibility: "Ford F-150 XLT 2025", years: [2025], image: "/img/catalog/ford/frejrapf150.png", fits: ["F150"] }),
  p({ slug: "f150-parachoques-delantero-xlt-2025", name: "Parachoques delantero F-150 Raptor 2026", desc: "Parachoques frontal para conversión XLT; el catálogo indica que incluye LED.", brand: "Ford", compatibility: "Ford F-150 XLT 2025", years: [2025], image: "/img/catalog/ford/fpdf150r2026.png", fits: ["F150"] }),
  p({ slug: "f150-parachoques-trasero", name: "Parachoques trasero F-150", brand: "Ford", compatibility: "Ford F-150 2015–2021", years: years(2015, 2021), image: "/img/catalog/ford/fptf150r2026.png", fits: ["F150"] }),
  p({ slug: "f150-placa-puerta-trasera", name: "Placa de puerta trasera F-150", brand: "Ford", compatibility: "Ford F-150 XLT 2025", years: [2025], image: "/img/catalog/ford/fptrf150.png", fits: ["F150"] }),
  p({ slug: "f150-pisaderas-xlt-2025", name: "Pisaderas conversión F-150 Raptor 2026", brand: "Ford", compatibility: "Ford F-150 XLT 2025", years: [2025], unit: "par", image: "/img/catalog/ford/pisaderas-para-conversion-f-150xlt-2025-al-model-raptor-2026.png", fits: ["F150"] }),
  p({ slug: "f150-rejilla-lariat-2025", name: "Rejilla conversión F-150 Lariat", brand: "Ford", compatibility: "Ford F-150 Lariat 2025", years: [2025], image: "/img/catalog/ford/rejilla-para-conversion-f-15o-lariat-2025-al-model-raptor-2026.png", fits: ["F150"] }),
  p({ slug: "f150-adorno-capo-lariat-2025", name: "Adorno de capó F-150 Lariat", brand: "Ford", compatibility: "Ford F-150 Lariat 2025", years: [2025], image: "/img/catalog/ford/adorno-para-cap-conversion-f-15o-lariat-2025-al-model-raptor-2026.png", fits: ["F150"] }),
  p({ slug: "rejilla-ranger-raptor-original", sku: "FREJORIRR", name: "Rejilla frontal Ranger Raptor", brand: "Ford", compatibility: "Ford Ranger Raptor original", image: "/img/catalog/ford/frejorirr.png", images: ["/img/catalog/ford/frejorirr-2.png"], fits: ["Ranger Raptor"] }),
  p({ slug: "parachoques-trasero-ranger", sku: "FPTOEM2022", name: "Parachoques trasero Ranger", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), image: "/img/catalog/ford/fptoem2022.png", fits: ["Ranger"] }),
  p({ slug: "placa-trasera-ford", name: "Placa trasera FORD", brand: "Ford", compatibility: "Ford Ranger T6 / T7 / T8", image: "/img/catalog/ford/fptrt678.png", images: ["/img/catalog/ford/fptrt678-2.png"], fits: ["Ranger"] }),
  p({ slug: "rieles-techo-ranger", sku: "FRIELRANT9", name: "Rieles de techo negros Ranger", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), unit: "par", image: "/img/catalog/ford/frielrant9.png", fits: ["Ranger"] }),
  p({ slug: "guardabarros-ranger", sku: "FGUARD01", name: "Guardabarros Ranger", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), image: "/img/catalog/ford/fguard01.png", fits: ["Ranger"] }),
  p({ slug: "cubierta-capo-ford", sku: "FPCUBF150", name: "Cubierta frontal de capó", brand: "Ford", compatibility: "Ford F-150 Raptor / Ranger Raptor", image: "/img/catalog/ford/fpcubf150.png", fits: ["F150", "Ranger Raptor"] }),
  p({ slug: "molduras-laterales-ranger", sku: "FMOLDRAN", name: "Molduras laterales Ranger", brand: "Ford", compatibility: "Ford Ranger", image: "/img/catalog/ford/fmoldran.png", images: ["/img/catalog/ford/fmoldran-2.png"], fits: ["Ranger"] }),
  p({ slug: "fenders-led-f150", name: "Fenders con LED F-150", brand: "Ford", compatibility: "Ford F-150 2021–2024", years: years(2021, 2024), image: "/img/catalog/ford/fender-flares-with-led-lights-for-f150-black-2021-24.png", fits: ["F150"] }),
  p({ slug: "rejilla-ford-led-roja-negra", sku: "FREJRAN2025", name: "Rejilla FORD LED roja / negra", brand: "Ford", compatibility: "Ford Ranger 2024–2025", years: [2024, 2025], image: "/img/catalog/ford/frejran2025.png", fits: ["Ranger"] }),
  p({ slug: "rejilla-ford-led-t9", sku: "FREJRANT9", name: "Rejilla FORD LED T9", brand: "Ford", compatibility: "Ford Ranger T9 XLT / Wildtrak", image: "/img/catalog/ford/frejrant9.png", fits: ["Ranger"] }),
  p({ slug: "letras-ranger", sku: "FLETRANGER", name: "Letras decorativas RANGER", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), image: "/img/catalog/ford/fletranger.png", fits: ["Ranger"] }),
  p({ slug: "emblema-raptor", sku: "FLETRAPTOR", name: "Emblema RAPTOR", brand: "Ford", compatibility: "Ford Ranger / Raptor", image: "/img/catalog/ford/fletraptor.png", fits: ["Ranger", "Ranger Raptor"] }),
  p({ slug: "emblemas-f150", sku: "FLETF150", name: "Emblemas F-150", brand: "Ford", compatibility: "Ford F-150", image: "/img/catalog/ford/fletf150.png", images: ["/img/catalog/ford/fletf150-2.png", "/img/catalog/ford/fletf150-3.png", "/img/catalog/ford/fletf150-4.png", "/img/catalog/ford/fletf150-5.png"], fits: ["F150"] }),
  p({ slug: "emblema-r-rojo", name: "Emblema R rojo", brand: "Ford", compatibility: "Ford Ranger Raptor / F-150 Raptor", image: "/img/catalog/incoming/letras-r-para-las-rejillas-de-camionetas-ford-raptor.png", fits: ["Ranger Raptor", "F150"] }),
];

const protection: Product[] = [
  p({ slug: "correlluvias-gr-sport", sku: "TCRPGR01", name: "Correlluvias GR Sport", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", image: "/img/catalog/toyota/tcrrgr01.png", fits: ["Hilux"] }),
  p({ slug: "guardafangos-gr013", sku: "GR013", name: "Guardafangos flexibles GR", brand: "Toyota", compatibility: "Toyota Hilux / GR Sport", image: "/img/catalog/incoming/guardafangos-genricos-gr-sport.png", fits: ["Hilux"] }),
  p({ slug: "protector-carter-gr-sport", name: "Protector de cárter GR Sport", brand: "Toyota", compatibility: "Toyota Hilux / Revo", image: "/img/catalog/incoming/protector-de-carter-gr-sport-para-camioneta-pickup.png", fits: ["Hilux", "Revo"] }),
  p({ slug: "tpisgr01", sku: "TPISGR01", name: "Pisaderas internas LED GR Sport", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", image: "/img/catalog/toyota/tpisgr01.png", fits: ["Hilux"] }),
  p({ slug: "estribos-exteriores-gr-sport", name: "Estribos exteriores GR Sport", brand: "Toyota", compatibility: "Toyota Hilux / Revo", unit: "par", image: "/img/catalog/toyota/estribos-gr-sport.jpg", fits: ["Hilux", "Revo"] }),
  p({ slug: "correlluvias-fortuner", name: "Correlluvias Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-correlluvias.jpg", fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "protector-carter-fortuner", name: "Protector de cárter Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-carter.jpg", fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "deflectores-ranger-classic", sku: "FCORLLFRT9", name: "Deflectores de lluvia Classic Ranger", brand: "Ford", compatibility: "Ford Ranger T9", image: "/img/catalog/ford/fcorllfrt9.png", fits: ["Ranger"] }),
  p({ slug: "deflectores-f150-classic", sku: "FCORLLF150", name: "Deflectores de lluvia Classic F-150", brand: "Ford", compatibility: "Ford F-150", image: "/img/catalog/ford/fcorllf150.png", fits: ["F150"] }),
  p({ slug: "protectores-manijas-f150", sku: "FPROTMF150", name: "Protectores de manijas F-150", brand: "Ford", compatibility: "Ford F-150 2021–2024", years: years(2021, 2024), image: "/img/catalog/ford/fprotmf150.png", images: ["/img/catalog/ford/fprotmf150-2.png", "/img/catalog/ford/fprotmf150-3.png"], fits: ["F150"] }),
  p({ slug: "tolva-ranger", name: "Tolva protectora de caja Ranger", brand: "Ford", compatibility: "Ford Ranger", image: "/img/catalog/incoming/tolva-para-camioneta-ford-ranger.png", fits: ["Ranger"] }),
  p({ slug: "parachoques-ranger-cromado", name: "Parachoques trasero cromado Ranger", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), image: "/img/catalog/incoming/parachoques-traseros-para-camioneta-ranger-2022-color-plateado.png", images: ["/img/catalog/incoming/parachoques-traseros-para-camioneta-ranger-2022-color-plateado-2.png"], fits: ["Ranger"] }),
  p({ slug: "protector-carter-ranger", name: "Protector de cárter Ranger", brand: "Ford", compatibility: "Ford Ranger 2022+", years: years(2022, 2026), image: "/img/catalog/incoming/protector-de-carter-para-camioneta-pickup.png", fits: ["Ranger"] }),
  p({ slug: "stickers-raptor", name: "Stickers Raptor", brand: "Ford", compatibility: "Ford Ranger XL / XLS / XLT", image: "/img/catalog/incoming/pegatinas-para-raptor-xl-xls-xlt.png", fits: ["Ranger", "Ranger Raptor"] }),
  p({ slug: "deflectores-ranger-extreme", name: "Deflectores de lluvia Extreme Ranger", brand: "Ford", compatibility: "Ford Ranger", image: "/img/catalog/incoming/correlluvias-para-camionetas-ford-ranger.png", images: ["/img/catalog/incoming/correlluvias-para-camionetas-ford-ranger-2.png"], fits: ["Ranger"] }),
];

const interiors: Product[] = [
  p({ slug: "ttsp02", sku: "TTSP02", name: "Timón LC300 forjado", brand: "Toyota", compatibility: "Toyota Land Cruiser LC300", image: "/img/catalog/toyota/ttsp02.png", fits: ["Universal"] }),
  p({ slug: "timon-deportivo-gr", name: "Timón deportivo GR", brand: "Toyota", compatibility: "Toyota — confirmar versión", image: "/img/catalog/toyota/ttsp01.png", fits: ["Universal"] }),
  p({ slug: "timon-carbono-gr", name: "Timón carbono GR", brand: "Toyota", compatibility: "Toyota — confirmar versión", image: "/img/catalog/incoming/timn-con-fibra-de-carbn.png", images: ["/img/catalog/incoming/timn-con-fibra-de-carbn-2.png"], fits: ["Universal"] }),
  p({ slug: "moldura-timon-forjada", name: "Moldura de timón forjada", brand: "Toyota", compatibility: "Toyota — confirmar versión", image: "/img/catalog/incoming/moldura-de-timn-forjado.png", fits: ["Universal"] }),
  p({ slug: "tpcaut01", sku: "TPCAUT01", name: "Perilla GR Sport automática", brand: "Toyota", compatibility: "Toyota Hilux GR Sport — automática", image: "/img/catalog/toyota/tpcaut01.png", fits: ["Hilux"] }),
  p({ slug: "tpcmn01", sku: "TPCMN01", name: "Perilla GR Sport manual", brand: "Toyota", compatibility: "Toyota Hilux GR Sport — manual", image: "/img/catalog/toyota/tpcmn01.png", fits: ["Hilux"] }),
  p({ slug: "tbdp01-02", sku: "TBDP01-02", name: "Pisos TPE estilo ARB", brand: "Toyota", compatibility: "Toyota Hilux — confirmar cabina", image: "/img/catalog/toyota/tbdp01-02.png", fits: ["Hilux"] }),
  p({ slug: "bandeja-piso-gr-sport", name: "Bandeja de piso GR Sport", brand: "Toyota", compatibility: "Toyota Hilux GR Sport", image: "/img/catalog/incoming/bandeja-de-piso-modelo-gr-sport.png", fits: ["Hilux"] }),
  p({ slug: "pisaderas-internas-hilux", name: "Pisaderas internas Hilux sin logo GR", brand: "Toyota", compatibility: "Toyota Hilux", image: "/img/catalog/incoming/pisaderas-internas-de-puertas-toyota-hilux.png", fits: ["Hilux"] }),
  p({ slug: "pisaderas-internas-fortuner", name: "Pisaderas internas Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-pisaderas.jpg", fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "tltpilft01", sku: "TLTPILFT01", name: "Luces de pilar Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-luz-pilar.jpg", images: ["/img/catalog/toyota/tltpilft01.png"], fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "luz-trasera-led-fortuner", name: "Luz trasera LED Fortuner", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-luz-trasera.jpg", fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "letras-fortuner", name: "Letras FORTUNER", brand: "Toyota", compatibility: "Toyota Fortuner", image: "/img/catalog/toyota/fortuner-letras.jpg", fits: ["Fortuner", "Fortuner Legender"] }),
  p({ slug: "pisos-bandeja-ranger", sku: "FPISAD01", name: "Bandejas de piso Ranger / Raptor", brand: "Ford", compatibility: "Ford Ranger / Ranger Raptor — confirmar cabina", image: "/img/catalog/ford/fpisad01.png", fits: ["Ranger", "Ranger Raptor"] }),
  p({ slug: "molduras-ford-carbono", sku: "FMOLDCAR", name: "Molduras interiores Ford — carbono", brand: "Ford", compatibility: "Ford Ranger XLT automática", image: "/img/catalog/ford/fmoldcar.png", fits: ["Ranger"] }),
  p({ slug: "molduras-ford-naranja", sku: "FMOLDNAR", name: "Molduras interiores Ford — naranja", brand: "Ford", compatibility: "Ford Ranger XLT automática", image: "/img/catalog/ford/fmoldnar.png", fits: ["Ranger"] }),
  p({ slug: "molduras-ford-madera", sku: "FMOLDMAD", name: "Molduras interiores Ford — madera", brand: "Ford", compatibility: "Ford Ranger XLT automática", image: "/img/catalog/ford/fmoldmad.png", fits: ["Ranger"] }),
];

export const categories: Category[] = [
  { id: "combos-kits", title: "Combos y kits de conversión", subtitle: "Soluciones completas para transformar la línea del vehículo", icon: "convert", image: "/img/catalog-exact/kit-ranger-f150-raptor-r-2026.jpg", products: [...toyotaKits, ...fordKits] },
  { id: "faros-delanteros", title: "Faros delanteros", subtitle: "Diseños originales y modificados, por modelo y año", icon: "headlight", image: "/img/catalog-exact/tldhl04.jpg", products: frontLights },
  { id: "faros-posteriores", title: "Faros posteriores y regletas", subtitle: "Iluminación posterior Toyota y Ford", icon: "taillight", image: "/img/catalog-exact/faros-ranger-modificados-2.jpg", products: rearLights },
  { id: "iluminacion-auxiliar", title: "DRL e iluminación auxiliar", subtitle: "Luces diurnas, de identidad, freno y neblineros", icon: "led", image: "/img/catalog-exact/drl-rejilla-gr-sport.jpg", products: auxiliary },
  { id: "exteriores", title: "Rejillas, carrocería y exteriores", subtitle: "Fenders, parachoques, molduras y emblemas", icon: "fender", image: "/img/catalog-exact/rejilla-ranger-raptor-original.jpg", products: exterior },
  { id: "proteccion", title: "Protección y accesorios funcionales", subtitle: "Correlluvias, estribos, protectores y tolvas", icon: "step", image: "/img/catalog-exact/estribos-exteriores-gr-sport.jpg", products: protection },
  { id: "interiores", title: "Interiores y conducción", subtitle: "Timones, perillas, pisos y molduras", icon: "wheel", image: "/img/catalog-exact/ttsp02.jpg", products: interiors },
];

export type FlatProduct = Product & { id: string; categoryId: string; categoryTitle: string; gallery: string[] };
export const allProducts: FlatProduct[] = categories.flatMap((category) => category.products.map((product) => ({ ...product, id: product.slug, categoryId: category.id, categoryTitle: category.title, gallery: [product.image, ...(product.images ?? [])] })));
export const getProduct = (id: string) => allProducts.find((product) => product.id === id);
export const relatedProducts = (product: FlatProduct, count = 4) => allProducts.filter((item) => item.id !== product.id).sort((a, b) => (Number(b.categoryId === product.categoryId) + Number(b.brand === product.brand)) - (Number(a.categoryId === product.categoryId) + Number(a.brand === product.brand))).slice(0, count);

export const categorySpecs: Record<string, { label: string; value: string }[]> = {
  "combos-kits": [{ label: "Cotización", value: "Según versión, volumen y canal" }, { label: "Validación", value: "Modelo, año y versión antes de separar" }],
  "faros-delanteros": [{ label: "Presentación", value: "Par, salvo indicación distinta" }],
  "faros-posteriores": [{ label: "Presentación", value: "Par o kit posterior, según producto" }],
  "iluminacion-auxiliar": [{ label: "Instalación", value: "Confirmar arnés y versión con un asesor" }],
  exteriores: [{ label: "Acabado", value: "Confirmar color y versión antes de separar" }],
  proteccion: [{ label: "Compatibilidad", value: "Validar modelo, año y tipo de cabina" }],
  interiores: [{ label: "Compatibilidad", value: "Validar versión y transmisión" }],
};

export const selectorModels: { label: string; fit: Fit | null; brand: Brand | null }[] = [
  { label: "Hilux", fit: "Hilux", brand: "Toyota" }, { label: "Revo", fit: "Revo", brand: "Toyota" },
  { label: "Fortuner", fit: "Fortuner", brand: "Toyota" }, { label: "Fortuner Legender", fit: "Fortuner Legender", brand: "Toyota" },
  { label: "Ranger", fit: "Ranger", brand: "Ford" }, { label: "Ranger Raptor", fit: "Ranger Raptor", brand: "Ford" },
  { label: "F150", fit: "F150", brand: "Ford" }, { label: "Otro / No estoy seguro", fit: null, brand: null },
];
export const needToCategory: Record<string, string> = { "Combo o kit de conversión": "combos-kits", "Faros delanteros": "faros-delanteros", "Faros posteriores": "faros-posteriores", "DRL e iluminación auxiliar": "iluminacion-auxiliar", "Rejillas y exteriores": "exteriores", "Protección y accesorios": "proteccion", Interiores: "interiores" };
export const gallery = [
  { src: "/img/catalog-exact/combo-hilux-gr-platinum.jpg", alt: "Combo Hilux GR Sport Platinum", span: true },
  { src: "/img/catalog-exact/kit-fortuner-legender-gr-upgrade.jpg", alt: "Kit Fortuner Legender" },
  { src: "/img/catalog-exact/kit-ranger-f150-raptor-r-2026.jpg", alt: "Conversión Ranger F-150 R" },
  { src: "/img/catalog-exact/f150-rejilla-xlt-2025.jpg", alt: "Componentes de conversión F-150 Raptor" },
];
