// One-off migration script: downloads images from the old WordPress site and
// writes optimised WebP copies into src/assets/images/<group>/<name>.webp.
// Usage: node scripts/import-images.mjs
import sharp from "sharp";
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://kindtc.com/wp-content/uploads/";
const OUT = path.resolve("src/assets/images");
const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

// [group, outputName, sourcePath, maxWidth?, keepAlpha?]
const IMAGES = [
  // brand
  ["brand", "kind-group-logo", "2026/08/aaaa-removebg-preview.png", 600, true],
  ["brand", "kind-trading-fzllc", "2026/08/kindlogo-1.png", 400, true],
  ["brand", "abujuwan-trading", "2026/08/abujuwan-logo.png", 400, true],
  ["brand", "besufikad-solomon-gc", "2026/08/abb1.png", 400, true],
  // clients
  ["clients", "elsewedy", "2025/08/elswedy.jpg", 400],
  ["clients", "bmet", "2025/08/bmet.jpg", 400],
  ["clients", "belayab", "2026/08/belayab-removebg-preview.png", 400, true],
  ["clients", "eec", "2026/08/EEC-removebg-preview.png", 400, true],
  // banners / heroes
  ["banners", "ship", "2026/03/ship11.jpg"],
  ["banners", "import", "2026/05/import-banner.png"],
  ["banners", "import-2", "2026/08/imm2.jpg"],
  ["banners", "gemstones", "2026/05/gemstone-banner-2-1.png"],
  ["banners", "gemstones-2", "2026/05/gemstone-banner2.png"],
  ["banners", "coffee-1", "2026/05/coffee1.png"],
  ["banners", "coffee-3", "2026/05/coffee3.png"],
  ["banners", "construction-lake", "2025/08/lake.jpeg"],
  // import categories
  ["import", "cars", "2026/11/carrr-1.webp", 1200],
  ["import", "cars-byd", "2026/05/byd.png", 1600],
  ["import", "household-office", "2026/11/sofa.png", 1200, true],
  ["import", "raw-materials", "2026/01/raw2-removebg-preview-1.png", 1200, true],
  ["import", "raw-materials-2", "2026/01/raw1-removebg-preview.png", 1200, true],
  ["import", "construction-materials", "2026/01/con1-removebg-preview-1.png", 1200, true],
  ["import", "living-room", "2025/08/lr.png", 1600],
  // export
  ["export", "coffee-cherries", "2026/05/co2.jpg", 1600],
  ["export", "coffee-drying", "2026/05/co3.jpg", 1600],
  ["export", "coffee-beans", "2026/03/coffe.jpeg", 1600],
  ["export", "coffee-green", "2026/05/coe1-1.webp", 1600],
  ["export", "opal-rough", "2026/05/gem1.webp", 1200],
  ["export", "emerald", "2026/05/Emerald.webp", 1200],
  ["export", "opal-multicolor", "2026/05/Multicolor-Opal.webp", 1200],
  // construction projects
  ["projects", "dukem-store", "2026/05/dukem-store.png", 1600],
  ["projects", "muhaba-shemsu-residence", "2026/05/x-building.png", 1600],
  ["projects", "gazebo-square", "2026/05/gazebo-adebabay.png", 1600],
  ["projects", "kalkidan-lakew-residence", "2026/05/image-three-1.png", 1600],
  ["projects", "besufikad-residence", "2026/05/building-two-1.png", 1600],
  ["projects", "samuel-bekele-residence", "2026/05/building-one-1.png", 1600],
  ["projects", "maintenance", "2025/09/bm.png", 1600],
  ["projects", "real-estate", "2025/08/real-estate-1.jpg", 1600],
  // team
  ["team", "besufikad-solomon", "2026/05/besufikad.png", 900],
  ["team", "haileyesus-getaneh", "2026/05/haile.png", 700],
  ["team", "kirubel-fasil", "2025/08/kiru.jpg", 700],
  ["team", "david-tamene", "2026/05/david.png", 700],
  ["team", "moges-demsie", "2025/08/mg-2.jpg", 700],
  ["team", "abrham-anley", "2025/08/abr-1.jpg", 700],
  ["team", "kirubel-menda", "2026/05/kirubel.png", 700],
  // legal documents
  ["legal", "trade-license-1", "2026/02/Neged-Mezigeba_page-0001.jpg", 1400],
  ["legal", "trade-license-2", "2026/02/Neged-Mezigeba_page-0002.jpg", 1400],
  ["legal", "contractor-license", "2026/02/የህንጻ-ስራ-ተቋራጭነት_page-0001.jpg", 1400],
  ["legal", "coffee-tea-export-license", "2026/02/Coffec-and-Tea_page-0001.jpg", 1400],
  ["legal", "chemicals-import-license", "2026/02/chemical-and-others_page-0001.jpg", 1400],
  ["legal", "vehicle-import-license", "2026/02/Car-License-2017_page-0001.jpg", 1400],
  ["legal", "tin-certificate", "2026/02/tin-2.jpg", 1400],
  ["legal", "vat-certificate", "2026/02/vat-1-rotated.jpg", 1400],
  ["legal", "coffee-certificate-of-competence", "2026/02/Coffee-Coc_page-0001.jpg", 1400],
  ["legal", "ico-registration", "2026/02/ICO_page-0001.jpg", 1400],
  ["legal", "professional-license", "2026/02/personal-license.jpg", 1400],
  ["legal", "certificate-of-competence-1", "2026/02/certificate-of-computence-1.png", 1400],
  ["legal", "certificate-of-competence-2", "2026/02/certificate-of-computence1-2.jpg", 1400],
  // testimonials / reference letters
  ["testimonials", "letter-1", "2026/02/Picture1.jpg", 1400],
  ["testimonials", "letter-2", "2026/02/Picture2-1.jpg", 1400],
  ["testimonials", "letter-3", "2026/02/Picture3-1.jpg", 1400],
  ["testimonials", "letter-4", "2026/02/Picture4.png", 1400],
  ["testimonials", "importer-recommendation", "2026/02/Letter-of-recommendation-for-BS-importer_page-0001-1.jpg", 1400],
  // products
  ["products", "audi-q5-e-tron", "2025/09/1-1.png", 1200],
  ["products", "fountain-water-pump", "2025/09/4.png", 1200],
  ["products", "coffee-table-metal-frame", "2025/09/9.png", 1200],
  ["products", "multi-task-chair", "2025/09/7.png", 1200],
  ["products", "ikea-low-chair", "2025/09/11.png", 1200],
  ["products", "l-shaped-sofa", "2025/09/13.png", 1200],
  ["products", "coolbaby-offset-umbrella", "2025/09/6.png", 1200],
  ["products", "maple-queen-size-bed", "2025/09/2-1.png", 1200],
  ["products", "ford-electric-washer", "2025/09/10.png", 1200],
  ["products", "dura-beam-air-mattress", "2025/09/8.png", 1200],
  // news
  ["news", "dika-general-trading", "2026/01/clean.jpg", 1600],
];

async function fetchImage(src) {
  const res = await fetch(BASE + encodeURI(src), { headers: { "User-Agent": UA } });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type}`);
  return Buffer.from(await res.arrayBuffer());
}

const report = [];
for (const [group, name, src, maxWidth = 2000, keepAlpha = false] of IMAGES) {
  const dir = path.join(OUT, group);
  const file = path.join(dir, `${name}.webp`);
  try {
    await access(file);
    report.push(`skip  ${group}/${name}`);
    continue;
  } catch {}
  try {
    let input;
    try {
      input = await fetchImage(src);
    } catch {
      // Fall back to WordPress' 791x1024 thumbnail when the original is missing.
      const alt = src.replace(/(\.\w+)$/, "-791x1024$1");
      input = await fetchImage(alt);
    }
    await mkdir(dir, { recursive: true });
    let img = sharp(input).rotate().resize({ width: maxWidth, withoutEnlargement: true });
    if (!keepAlpha) img = img.flatten({ background: "#ffffff" });
    const out = await img.webp({ quality: 80, alphaQuality: 90, effort: 5 }).toBuffer();
    await writeFile(file, out);
    const meta = await sharp(out).metadata();
    report.push(
      `ok    ${group}/${name}  ${(input.length / 1024).toFixed(0)}KB -> ${(out.length / 1024).toFixed(0)}KB  ${meta.width}x${meta.height}`,
    );
  } catch (e) {
    report.push(`FAIL  ${group}/${name}  ${src}  ${e.message}`);
  }
}
console.log(report.join("\n"));
