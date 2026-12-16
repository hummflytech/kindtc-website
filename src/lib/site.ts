// Single source of truth for company details, contacts and navigation.
// TODO(owner): confirm which phones/emails are official (see docs/SITE-AUDIT.md §6).

export const site = {
  name: "Kind Trading & Construction",
  shortName: "Kind T&C",
  tagline: "The synergy of commerce and construction",
  description:
    "Kind Trading & Construction connects civil construction in Ethiopia with global trade: importing vehicles, raw materials and construction supplies, and exporting specialty Ethiopian coffee and gemstones.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kindtc.com",
  foundingYear: 2015,
  address: {
    street: "Bole Matemiya, Kalakebay Building, ground floor (Federal Betoch, opposite the Embassy of Portugal)",
    city: "Addis Ababa",
    country: "Ethiopia",
    countryCode: "ET",
    mapQuery: "Bole Matemiya, Addis Ababa, Ethiopia",
  },
  phones: [
    { label: "Ethiopia", number: "+251927322222", display: "+251 92 732 2222" },
    { label: "Ethiopia", number: "+251945488488", display: "+251 94 548 8488" },
    { label: "UAE", number: "+971569609348", display: "+971 56 960 9348" },
    { label: "UAE", number: "+971501642748", display: "+971 50 164 2748" },
  ],
  emails: ["besufikadsolomon@kindtc.com", "kindtrading2727@gmail.com"],
  whatsapp: "251927322222",
  socials: [
    { name: "WhatsApp", href: "https://wa.me/251927322222" },
    { name: "Telegram", href: "https://t.me/kindtrading2024" },
    { name: "Instagram", href: "https://www.instagram.com/kind.trading" },
    { name: "Facebook", href: "https://www.facebook.com/share/19ttNeG3fh/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/kind-trading-752168332" },
    { name: "TikTok", href: "https://www.tiktok.com/@kind_trading" },
  ],
  companies: [
    {
      name: "Besufikad Solomon General Contractor",
      role: "Engineering & construction",
      country: "Ethiopia",
      logo: "brand/besufikad-solomon-gc",
      href: "/construction",
    },
    {
      name: "Abujuwan Trading One Member PLC",
      role: "Import & local supply",
      country: "Ethiopia",
      logo: "brand/abujuwan-trading",
      href: "/import",
    },
    {
      name: "Kind Trading FZ-LLC",
      role: "International export",
      country: "United Arab Emirates",
      logo: "brand/kind-trading-fzllc",
      href: "/export",
    },
  ],
} as const;

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: "Import",
    href: "/import",
    items: [
      { label: "Vehicles", href: "/import/vehicles", description: "Electric and conventional cars, end-to-end" },
      { label: "Raw materials", href: "/import/raw-materials", description: "PVC, XLPE, PP filler, galvanized steel" },
      { label: "Construction materials", href: "/import/construction-materials", description: "Supplies for every build" },
      { label: "Home & office", href: "/import/home-office", description: "Furniture, appliances, distribution" },
    ],
  },
  {
    label: "Export",
    href: "/export",
    items: [
      { label: "Specialty coffee", href: "/export/coffee", description: "Single-origin Ethiopian green coffee" },
      { label: "Gemstones", href: "/export/gemstones", description: "Opals, emeralds and sapphires" },
    ],
  },
  {
    label: "Construction",
    href: "/construction",
    items: [
      { label: "Projects", href: "/construction/projects", description: "Completed buildings and infrastructure" },
      { label: "Consulting engineers", href: "/construction/consulting", description: "Design review and feasibility" },
      { label: "Real estate", href: "/construction/real-estate", description: "Development and agency services" },
      { label: "Maintenance", href: "/construction/maintenance", description: "Preventive care and repairs" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    items: [
      { label: "Our story", href: "/about", description: "Since 2015, across three countries" },
      { label: "Licences & compliance", href: "/about/legal", description: "Registrations and certificates" },
      { label: "Testimonials", href: "/about/testimonials", description: "What our clients say" },
      { label: "News", href: "/news", description: "Company updates" },
    ],
  },
];

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
