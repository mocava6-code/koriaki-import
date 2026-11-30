import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

// Reproducible crops from the final December 2026 PDF catalog pages.
// Render both PDFs to JPG first, then pass their directories to this script.
const args = Object.fromEntries(process.argv.slice(2).map((value, index, list) => value.startsWith("--") ? [value.slice(2), list[index + 1]] : null).filter(Boolean));
const fordDir = args.ford;
const toyotaDir = args.toyota;
const outputDir = args.output;

if (!fordDir || !toyotaDir || !outputDir) {
  throw new Error("Usage: node scripts/extract-catalog-crops.mjs --ford <dir> --toyota <dir> --output <dir>");
}

const crop = (brand, page, x, y, width, height) => ({ brand, page, x, y, width, height });
const T = (page, x, y, width, height) => crop("toyota", page, x, y, width, height);
const F = (page, x, y, width, height) => crop("ford", page, x, y, width, height);

const crops = {
  // Toyota - combos and conversion kits.
  "combo-hilux-gr-basic": T(4, 15, 555, 222, 685),
  "combo-hilux-gr-premium": T(4, 240, 555, 222, 685),
  "combo-hilux-gr-diamond": T(4, 465, 555, 222, 685),
  "combo-hilux-gr-platinum": T(4, 690, 555, 215, 685),
  "kit-fortuner-legender-gr-upgrade": T(3, 10, 75, 890, 565),
  "kit-revo-upgrade-2026": T(3, 10, 675, 890, 545),

  // Ford - kits and combos.
  "kit-ranger-basico-2022": F(2, 5, 365, 900, 325),
  "kit-ranger-xl-gold": F(2, 5, 700, 300, 530),
  "kit-ranger-xl-diamond": F(2, 315, 700, 290, 530),
  "kit-ranger-xl-platinum": F(2, 615, 700, 290, 530),
  "combo-ranger-faros-dos-lentes": F(3, 10, 320, 890, 330),
  "combo-ranger-faros-tres-lentes": F(3, 10, 655, 890, 300),
  "combo-ranger-xlt-interiores": F(3, 10, 960, 890, 280),
  "kit-ranger-raptor-2026": F(4, 10, 120, 890, 1090),
  "kit-ranger-f150-raptor-r-2026": F(5, 10, 120, 890, 1090),

  // Toyota - front and rear lighting.
  tldhl02: T(5, 15, 360, 285, 225),
  tldhl03: T(5, 310, 360, 285, 225),
  "tldhl05-02": T(5, 607, 360, 288, 225),
  tldhl04: T(5, 15, 595, 440, 275),
  trd01: T(5, 460, 595, 435, 275),
  tlthlgr01: T(5, 10, 945, 170, 300),
  tlthlrn01: T(5, 181, 945, 175, 300),
  "tlthl01-02": T(5, 358, 945, 175, 300),
  "tlthlr01-02": T(5, 536, 945, 175, 300),
  trt02: T(5, 713, 945, 185, 300),
  "regleta-led-fortuner": T(9, 15, 70, 880, 1120),

  // Ford - front and rear lighting.
  "faros-ranger-originales-2022": F(14, 20, 235, 425, 475),
  "faros-ranger-modificados-2022": F(14, 460, 235, 430, 475),
  "faros-ranger-dos-lentes": F(3, 600, 330, 295, 230),
  "faros-ranger-tres-lentes": F(3, 600, 670, 295, 220),
  "faros-ranger-originales": F(13, 20, 640, 285, 560),
  "faros-ranger-modificados-1": F(13, 312, 640, 285, 560),
  "faros-ranger-modificados-2": F(13, 605, 640, 285, 560),

  // Toyota - DRL and auxiliary lighting.
  tlnbrv01: T(6, 20, 180, 290, 280),
  tlnbrv02: T(6, 320, 180, 280, 280),
  "tlnbrv03-02": T(6, 610, 180, 280, 280),
  "tlnbrv04-02": T(6, 20, 465, 290, 260),
  "tlnbrv05-02": T(6, 320, 465, 280, 260),
  "tlnbrv06-02": T(6, 610, 465, 280, 260),
  "drl-rejilla-gr-sport": T(6, 20, 810, 290, 215),
  "neblineros-bi-led-hilux": T(6, 320, 810, 280, 215),
  "tllat01-02": T(6, 610, 810, 280, 215),
  tlfhl01: T(6, 20, 1030, 290, 215),
  tlfgr01: T(6, 320, 1030, 280, 215),
  tllrej01: T(6, 610, 1030, 280, 215),
  "barra-drl-techo-ranger": F(13, 20, 235, 870, 390),
  "chip-drl-alta-densidad": F(14, 20, 725, 425, 475),
  "chip-drl-baja-densidad": F(14, 460, 725, 430, 475),

  // Toyota - body and protection.
  "trjhgr01-02": T(7, 15, 135, 880, 230),
  "tfrv02-02": T(7, 15, 365, 215, 280),
  "tfrv03-02": T(7, 240, 365, 215, 280),
  "fender-borde-plomo-revo": T(7, 465, 365, 205, 280),
  tmolgr01: T(7, 680, 365, 215, 280),
  "correlluvias-gr-sport": T(7, 15, 735, 330, 205),
  "guardafangos-gr013": T(7, 350, 735, 245, 205),
  "protector-carter-gr-sport": T(7, 600, 735, 295, 205),
  tpisgr01: T(7, 15, 945, 420, 175),
  "estribos-exteriores-gr-sport": T(7, 445, 945, 450, 175),

  // Ford - body, grilles, badges and protection.
  "f150-rejilla-xlt-2025": F(6, 20, 235, 425, 485),
  "f150-parachoques-delantero-xlt-2025": F(6, 460, 235, 430, 485),
  "f150-parachoques-trasero": F(6, 20, 725, 425, 480),
  "f150-placa-puerta-trasera": F(6, 460, 725, 430, 480),
  "f150-pisaderas-xlt-2025": F(7, 20, 235, 425, 475),
  "f150-rejilla-lariat-2025": F(7, 460, 235, 430, 475),
  "f150-adorno-capo-lariat-2025": F(7, 20, 725, 870, 480),
  "rejilla-ranger-raptor-original": F(8, 20, 240, 430, 950),
  "parachoques-trasero-ranger": F(8, 460, 240, 430, 415),
  "placa-trasera-ford": F(8, 460, 665, 430, 530),
  "rieles-techo-ranger": F(9, 460, 740, 430, 460),
  "guardabarros-ranger": F(10, 20, 240, 430, 470),
  "cubierta-capo-ford": F(10, 460, 240, 430, 470),
  "molduras-laterales-ranger": F(10, 20, 720, 430, 480),
  "fenders-led-f150": F(10, 460, 720, 430, 480),
  "rejilla-ford-led-roja-negra": F(11, 460, 225, 430, 325),
  "rejilla-ford-led-t9": F(11, 20, 560, 430, 330),
  "letras-ranger": F(11, 20, 225, 430, 325),
  "emblema-raptor": F(11, 460, 560, 430, 330),
  "emblemas-f150": F(11, 20, 900, 430, 300),
  "emblema-r-rojo": F(11, 460, 900, 430, 300),
  "deflectores-ranger-classic": F(9, 20, 240, 430, 490),
  "deflectores-f150-classic": F(9, 460, 240, 430, 490),
  "protectores-manijas-f150": F(9, 20, 740, 430, 460),
  "tolva-ranger": F(12, 20, 235, 430, 500),
  "parachoques-ranger-cromado": F(12, 460, 235, 430, 500),
  "protector-carter-ranger": F(12, 20, 745, 280, 455),
  "stickers-raptor": F(12, 310, 745, 280, 455),
  "deflectores-ranger-extreme": F(12, 605, 745, 285, 455),

  // Toyota - interior and Fortuner accessories.
  ttsp02: T(8, 25, 160, 280, 250),
  "timon-deportivo-gr": T(8, 315, 160, 280, 250),
  "timon-carbono-gr": T(8, 605, 160, 280, 250),
  "moldura-timon-forjada": T(8, 25, 420, 320, 220),
  tpcaut01: T(8, 360, 420, 275, 220),
  tpcmn01: T(8, 640, 420, 245, 220),
  "tbdp01-02": T(8, 25, 690, 280, 205),
  "bandeja-piso-gr-sport": T(8, 310, 690, 280, 205),
  "pisaderas-internas-hilux": T(8, 600, 690, 285, 205),
  "pisaderas-internas-fortuner": T(8, 25, 950, 280, 135),
  "correlluvias-fortuner": T(8, 315, 950, 280, 135),
  "protector-carter-fortuner": T(8, 605, 950, 280, 135),
  tltpilft01: T(8, 25, 1100, 280, 125),
  "luz-trasera-led-fortuner": T(8, 315, 1100, 280, 125),
  "letras-fortuner": T(8, 605, 1100, 280, 125),

  // Ford - interior.
  "pisos-bandeja-ranger": F(15, 10, 440, 440, 390),
  "molduras-ford-carbono": F(15, 460, 440, 440, 390),
  "molduras-ford-naranja": F(15, 10, 840, 440, 380),
  "molduras-ford-madera": F(15, 460, 840, 440, 380),
};

const pageFile = (brand, page) => {
  const directory = brand === "ford" ? fordDir : toyotaDir;
  const candidates = [
    path.join(directory, `page-${String(page).padStart(2, "0")}.jpg`),
    path.join(directory, `page-${page}.jpg`),
  ];
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) throw new Error(`Missing rendered page for ${brand} page ${page}`);
  return found;
};

fs.mkdirSync(outputDir, { recursive: true });

for (const [slug, spec] of Object.entries(crops)) {
  const source = pageFile(spec.brand, spec.page);
  const metadata = await sharp(source).metadata();
  const scaleX = metadata.width / 910;
  const scaleY = metadata.height / 1287;
  const region = {
    left: Math.max(0, Math.round(spec.x * scaleX)),
    top: Math.max(0, Math.round(spec.y * scaleY)),
    width: Math.min(metadata.width, Math.round(spec.width * scaleX)),
    height: Math.min(metadata.height, Math.round(spec.height * scaleY)),
  };
  region.width = Math.min(region.width, metadata.width - region.left);
  region.height = Math.min(region.height, metadata.height - region.top);

  await sharp(source)
    .extract(region)
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(outputDir, `${slug}.jpg`));
}

console.log(`Created ${Object.keys(crops).length} exact catalog crops in ${outputDir}`);
