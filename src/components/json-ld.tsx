import { site } from "@/lib/site";

/** Renders schema.org structured data. `<` is escaped so content can't break out of the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  foundingDate: String(site.foundingYear),
  email: site.emails[0],
  telephone: site.phones[0].number,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressCountry: site.address.countryCode,
  },
  contactPoint: site.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.number,
    contactType: "sales",
    areaServed: p.label === "UAE" ? "AE" : "ET",
    availableLanguage: ["English", "Amharic"],
  })),
  sameAs: site.socials.filter((s) => s.name !== "WhatsApp").map((s) => s.href),
  subOrganization: site.companies.map((c) => ({ "@type": "Organization", name: c.name })),
};

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.href}`,
    })),
  };
}
