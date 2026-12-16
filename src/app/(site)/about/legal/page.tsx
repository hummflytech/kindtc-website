import type { Metadata } from "next";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { CtaBand, PageHero } from "@/components/ui";
import type { DocumentCategory } from "@/content/types";
import { getLegalDocuments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Licences & Compliance",
  description:
    "Our construction, import and export licences, tax registrations and certificates of competence, including coffee export and ICO registration.",
  alternates: { canonical: "/about/legal" },
};

const order: DocumentCategory[] = ["Trade licences", "Certificates of competence", "Tax registration"];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function LegalPage() {
  const docs = await getLegalDocuments();
  return (
    <>
      <PageHero
        eyebrow="Compliance"
        title="Licences & certificates"
        intro="Fully licensed for construction, import and export. View any document in full size below."
        crumbs={[
          { name: "About", href: "/about" },
          { name: "Licences & compliance", href: "/about/legal" },
        ]}
      >
        <ul className="flex flex-wrap gap-2">
          {order.map((cat) => {
            const count = docs.filter((d) => d.category === cat).length;
            if (!count) return null;
            return (
              <li key={cat}>
                <a
                  href={`#${slug(cat)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 transition hover:border-white/40 hover:text-white"
                >
                  {cat}
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs tabular-nums">{count}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </PageHero>
      <div className="container-x space-y-20 py-20 sm:py-24">
        {order.map((cat) => {
          const items = docs.filter((d) => d.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} id={slug(cat)} aria-labelledby={`h-${slug(cat)}`} className="scroll-mt-28">
              <div className="reveal flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h2 id={`h-${slug(cat)}`} className="text-2xl font-semibold sm:text-3xl">{cat}</h2>
                <span className="text-sm text-muted tabular-nums">{items.length} documents</span>
              </div>
              <div className="mt-8">
                <LightboxGallery items={items.map((d) => ({ title: d.title, caption: d.description, image: d.image }))} />
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand />
    </>
  );
}
