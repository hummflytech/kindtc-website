import type { LegalDocumentSeed, NewsSeed, ReferenceLetterSeed, TeamMemberSeed, TestimonialSeed } from "./types.ts";

export const team: TeamMemberSeed[] = [
  {
    name: "Besufikad Solomon",
    role: "General Manager (CEO)",
    group: "Leadership",
    image: { key: "team/besufikad-solomon", alt: "Portrait of Besufikad Solomon" },
    bio: "Besufikad leads the strategy and operations of the group. His experience spans large-scale construction engineering and international trade logistics, and he oversees projects and partnerships across Ethiopia, the UAE and Canada.",
  },
  { name: "Haileyesus Getaneh", role: "Construction Head", group: "Construction", image: { key: "team/haileyesus-getaneh", alt: "Portrait of Haileyesus Getaneh" } },
  { name: "Kirubel Fasil", role: "Project Manager", group: "Construction", image: { key: "team/kirubel-fasil", alt: "Portrait of Kirubel Fasil" } },
  { name: "David Tamene", role: "Site Engineer", group: "Construction", image: { key: "team/david-tamene", alt: "Portrait of David Tamene" } },
  { name: "Moges Demsie", role: "Trading Head", group: "Trading", image: { key: "team/moges-demsie", alt: "Portrait of Moges Demsie" } },
  { name: "Abrham Anley", role: "Procurement Manager", group: "Trading", image: { key: "team/abrham-anley", alt: "Portrait of Abrham Anley" } },
  { name: "Kirubel Menda", role: "Sales Manager", group: "Trading", image: { key: "team/kirubel-menda", alt: "Portrait of Kirubel Menda" } },
];

export const news: NewsSeed[] = [
  {
    slug: "dika-general-trading",
    title: "We launched Dika General Trading",
    date: "2026-01-12",
    excerpt:
      "Our new sister company provides professional cleaning: janitorial maintenance, floor restoration and post-construction deep cleaning.",
    image: { key: "news/dika-general-trading", alt: "Cleaning team at work in a bright office" },
    body: [
      "We have started a new company, Dika General Trading. It provides professional cleaning services, including routine janitorial maintenance, restorative floor care and post-construction deep cleaning, all with eco-friendly products.",
      "Dika also maintains high-rise facades under certified safety procedures and supplies premium cleaning materials, so every facility stays clean, healthy and well kept for the people who use it.",
    ],
  },
];

// TODO(owner): decide whether TIN / VAT / personal licence scans should stay public.
export const legalDocuments: LegalDocumentSeed[] = [
  { title: "Commercial registration & trade licence", category: "Trade licences", image: { key: "legal/trade-license-1", alt: "Commercial registration certificate, page 1" } },
  { title: "Trade licence (page 2)", category: "Trade licences", image: { key: "legal/trade-license-2", alt: "Trade licence, page 2" } },
  { title: "Building contractor licence", category: "Trade licences", image: { key: "legal/contractor-license", alt: "Building contractor licence" } },
  { title: "Coffee & tea export licence", category: "Trade licences", image: { key: "legal/coffee-tea-export-license", alt: "Coffee and tea export licence" } },
  { title: "Chemicals & industrial goods import licence", category: "Trade licences", image: { key: "legal/chemicals-import-license", alt: "Chemicals and other goods import licence" } },
  { title: "Vehicle import licence", category: "Trade licences", image: { key: "legal/vehicle-import-license", alt: "Vehicle import licence" } },
  { title: "Taxpayer identification (TIN) certificate", category: "Tax registration", image: { key: "legal/tin-certificate", alt: "TIN registration certificate" } },
  { title: "VAT registration certificate", category: "Tax registration", image: { key: "legal/vat-certificate", alt: "VAT registration certificate" } },
  { title: "Coffee certificate of competence", category: "Certificates of competence", image: { key: "legal/coffee-certificate-of-competence", alt: "Coffee export certificate of competence" } },
  { title: "ICO registration", category: "Certificates of competence", image: { key: "legal/ico-registration", alt: "International Coffee Organization registration" } },
  { title: "Professional licence", category: "Certificates of competence", image: { key: "legal/professional-license", alt: "Professional engineering licence" } },
  { title: "Certificate of competence", category: "Certificates of competence", image: { key: "legal/certificate-of-competence-1", alt: "Certificate of competence" } },
  { title: "Certificate of competence (renewal)", category: "Certificates of competence", image: { key: "legal/certificate-of-competence-2", alt: "Certificate of competence renewal" } },
];

export const referenceLetters: ReferenceLetterSeed[] = [
  { title: "Reference letter", image: { key: "testimonials/letter-1", alt: "Client reference letter" } },
  { title: "Reference letter", image: { key: "testimonials/letter-2", alt: "Client reference letter" } },
  { title: "Reference letter", image: { key: "testimonials/letter-3", alt: "Client reference letter" } },
  { title: "Reference letter", image: { key: "testimonials/letter-4", alt: "Client reference letter" } },
  { title: "Importer recommendation", image: { key: "testimonials/importer-recommendation", alt: "Letter of recommendation for Besufikad Solomon as an importer" } },
];

// SAMPLE CONTENT, for development and preview deployments only.
// These quotes are placeholders that show the layout. They are marked `sample: true` and are filtered out of the
// production site. TODO(owner): replace them with real, approved client quotes (in the CMS: Testimonials).
export const testimonials: TestimonialSeed[] = [
  {
    id: "sample-construction-1",
    quote:
      "The team handed over our warehouse on schedule and kept us informed every week, from foundations to finishing. Site safety was taken seriously throughout.",
    name: "Sample client",
    role: "Operations manager",
    company: "Logistics company",
    location: "Addis Ababa",
    service: "Construction",
    featured: true,
    sample: true,
  },
  {
    id: "sample-import-1",
    quote:
      "They sourced the exact vehicle specification we asked for and handled shipping and customs clearance, so we only had to sign for delivery.",
    name: "Sample client",
    role: "Fleet manager",
    company: "Private company",
    location: "Addis Ababa",
    service: "Import",
    featured: true,
    sample: true,
  },
  {
    id: "sample-export-1",
    quote:
      "Lot samples matched the shipment, and the traceability documents came with every container. A dependable supplier of Ethiopian green coffee.",
    name: "Sample client",
    role: "Green coffee buyer",
    company: "Specialty roastery",
    location: "Dubai, UAE",
    service: "Export",
    featured: true,
    sample: true,
  },
  {
    id: "sample-construction-2",
    quote: "Clear quotations, no surprises on cost, and the consulting engineers caught design issues before they reached site.",
    name: "Sample client",
    role: "Project owner",
    company: "Residential development",
    service: "Construction",
    sample: true,
  },
  {
    id: "sample-import-2",
    quote: "Reliable supply of construction materials for our sites, with paperwork in order every time.",
    name: "Sample client",
    role: "Procurement lead",
    company: "General contractor",
    service: "Import",
    sample: true,
  },
  {
    id: "sample-export-2",
    quote: "Stones arrived exactly as described and securely packed, with all export documents complete.",
    name: "Sample client",
    role: "Gemstone buyer",
    company: "Jewellery trader",
    location: "Toronto, Canada",
    service: "Export",
    sample: true,
  },
];
