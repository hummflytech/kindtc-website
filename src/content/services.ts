import type { ImageRef, ImportCategorySlug } from "./types.ts";

export type ImportCategory = {
  slug: ImportCategorySlug;
  title: string;
  short: string;
  description: string;
  image: ImageRef;
  offerings: string[];
};

export const importCategories: ImportCategory[] = [
  {
    slug: "vehicles",
    title: "Vehicles",
    short: "Electric and conventional cars, imported end to end.",
    description:
      "We run a complete car-import service. We source the right vehicle, handle shipping and insurance, and complete customs clearance, so you get the car without the paperwork.",
    image: { key: "import/cars-byd", alt: "Grey electric sedan in a showroom" },
    offerings: ["Electric vehicles", "Passenger cars & SUVs", "Sourcing to your specification", "Shipping, customs & clearance"],
  },
  {
    slug: "raw-materials",
    title: "Raw materials",
    short: "PVC, XLPE, PP filler and galvanized steel for industry.",
    description:
      "We supply high-quality industrial raw materials to manufacturers in Ethiopia, including the compounds and metals used in cable and pipe production. Supply is consistent, documented and delivered on schedule.",
    image: { key: "import/raw-materials-2", alt: "Bags and coils of industrial raw materials" },
    offerings: ["PVC compound", "XLPE", "PP filler", "Galvanized steel", "Machinery & equipment"],
  },
  {
    slug: "construction-materials",
    title: "Construction materials",
    short: "Materials for every stage of a build.",
    description:
      "As builders ourselves, we know what a site needs and when. We import and supply a wide range of high-quality construction materials for residential, commercial and infrastructure projects.",
    image: { key: "import/construction-materials", alt: "Stacked construction materials" },
    offerings: ["Supply to your bill of quantities", "Structural & finishing materials", "Site delivery", "Project-based procurement"],
  },
  {
    slug: "home-office",
    title: "Home & office",
    short: "Furniture, appliances and supplies, distributed.",
    description:
      "We distribute household and office goods, from furniture and appliances to cleaning products and breakroom supplies. One supplier, reliable delivery and a single point of contact keep your spaces stocked and running.",
    image: { key: "import/living-room", alt: "Furnished living room with sofa and coffee table" },
    offerings: ["Furniture", "Household & office appliances", "Cleaning & breakroom supplies", "Bulk procurement"],
  },
];

export const importProcess = [
  { title: "Specify", text: "Tell us what you need: model, grade, quantity and timeline." },
  { title: "Source", text: "We find and vet suppliers and send you a clear quotation." },
  { title: "Ship", text: "We arrange freight, insurance and the export documents." },
  { title: "Clear & deliver", text: "We handle customs and local standards, then deliver to your door." },
];

export const coffeePillars = [
  {
    title: "Direct production",
    text: "We oversee cultivation and hand-picking of ripe cherries, so quality is controlled at the source.",
  },
  {
    title: "Expert processing",
    text: "Beans are washed, sun-dried on traditional raised beds and hand-sorted to international standards.",
  },
  {
    title: "Export logistics",
    text: "We manage the full export cycle, from jute-sack packaging to international shipping.",
  },
  {
    title: "Traceability",
    text: "Each lot keeps its origin identity, and you see every step from the Ethiopian highlands to your warehouse.",
  },
];

export const gemstones = [
  {
    name: "Ethiopian opal",
    text: "World-class Ethiopian opals with a vivid play of colour, supplied rough or cut.",
    image: { key: "export/opal-multicolor", alt: "Polished multicolour Ethiopian opal" },
  },
  {
    name: "Emerald",
    text: "Deep green emeralds, selected for clarity and colour.",
    image: { key: "export/emerald", alt: "Green emerald gemstones" },
  },
  {
    name: "Sapphire",
    text: "Vibrant sapphires from East Africa's mineral-rich highlands.",
    image: { key: "export/opal-rough", alt: "Rough gemstones in hand" },
  },
];

export const constructionServices = [
  {
    slug: "projects",
    title: "Building & infrastructure",
    text: "Buildings, real-estate developments and large infrastructure: roads, railways and airfields.",
    image: { key: "projects/dukem-store", alt: "Warehouse under handover" },
  },
  {
    slug: "consulting",
    title: "Consulting architects & engineers",
    text: "Design review, feasibility studies, regulatory compliance and sustainable design.",
    image: { key: "banners/construction-lake", alt: "Rendering of a mid-rise hotel building" },
  },
  {
    slug: "real-estate",
    title: "Real estate",
    text: "Property development, plus agency services for buying, selling and renting.",
    image: { key: "projects/real-estate", alt: "Modern residential property" },
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    text: "Inspections, preventive care, timely repairs and emergency support.",
    image: { key: "projects/maintenance", alt: "Technician maintaining a building" },
  },
] as const;

export const clients: ImageRef[] = [
  { key: "clients/elsewedy", alt: "Elsewedy Electric" },
  { key: "clients/bmet", alt: "BMET" },
  { key: "clients/belayab", alt: "Belayab" },
  { key: "clients/eec", alt: "EEC" },
];
