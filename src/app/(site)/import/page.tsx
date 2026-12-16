import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/cards";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { importCategories, importProcess } from "@/content/services";
import { getProducts, localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Import Services: Vehicles, Raw Materials & Construction Supplies",
  description:
    "We import vehicles, industrial raw materials (PVC, XLPE, PP filler, galvanized steel), construction materials and home & office goods into Ethiopia. Sourcing, shipping and customs are handled end to end.",
  alternates: { canonical: "/import" },
};

export default async function ImportPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        eyebrow="Import"
        title="Global sourcing, delivered to your door in Ethiopia."
        intro="Our team handles sourcing, logistics and every legal and customs step, so your goods arrive safely, on time and compliant with local standards."
        image={localImage({ key: "banners/import", alt: "" })}
        crumbs={[{ name: "Import", href: "/import" }]}
      />

      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow="What we import" title="Four import lines" />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {importCategories.map((c) => {
            const img = localImage(c.image);
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <li key={c.slug} className="reveal">
                <Link
                  href={`/import/${c.slug}`}
                  className="group grid h-full overflow-hidden rounded-3xl border border-line bg-white transition hover:shadow-xl hover:shadow-ink/5 sm:grid-cols-[2fr_3fr]"
                >
                  <div className="relative aspect-[4/3] bg-brand-50 sm:aspect-auto">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 20vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-semibold">{c.title}</h3>
                      <ArrowUpRight className="size-6 shrink-0 text-brand transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </div>
                    <p className="mt-2 text-muted">{c.short}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.offerings.slice(0, 3).map((o) => (
                        <li key={o} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">{o}</li>
                      ))}
                    </ul>
                    {count > 0 && <p className="mt-auto pt-5 text-sm text-muted">{count} product{count > 1 ? "s" : ""} in catalogue</p>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="container-x relative">
          <SectionHeading dark tone="gold" eyebrow="How it works" title="From request to delivery" intro="One accountable team for every step." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-4">
            {importProcess.map((s, i) => (
              <li key={s.title} className="reveal bg-ink p-8">
                <span className="font-display text-5xl font-semibold text-gold">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading eyebrow="Catalogue" title="Products available to order" intro="Prices depend on quantity and delivery terms. Ask for a quotation on any item." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <CtaBand title="Need something we haven't listed?" text="Send us the specification and quantity, and we'll come back with sourcing options and a landed-cost quotation." />
    </>
  );
}
