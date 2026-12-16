import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ProductCard } from "@/components/cards";
import { ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { importCategories } from "@/content/services";
import { getProducts, localImage } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { HeroPageSkeleton } from "@/components/skeletons";

export function generateStaticParams() {
  return importCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/import/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = importCategories.find((x) => x.slug === category);
  if (!c) return {};
  return {
    title: `${c.title} Import`,
    description: `${c.short} ${c.description}`.slice(0, 160),
    alternates: { canonical: `/import/${c.slug}` },
  };
}

// The URL params are read inside <Suspense> so client navigations can show the skeleton instantly (App Shell).
// Pre-built paths from generateStaticParams still ship their full HTML.
export default function ImportCategoryPage({ params }: PageProps<"/import/[category]">) {
  return (
    <Suspense fallback={<HeroPageSkeleton />}>
      <ImportCategoryPageContent params={params} />
    </Suspense>
  );
}

async function ImportCategoryPageContent({ params }: Pick<PageProps<"/import/[category]">, "params">) {
  const { category } = await params;
  const c = importCategories.find((x) => x.slug === category);
  if (!c) notFound();
  const products = await getProducts(c.slug);

  return (
    <>
      <PageHero
        eyebrow="Import"
        title={c.title}
        intro={c.short}
        media={localImage(c.image)}
        crumbs={[
          { name: "Import", href: "/import" },
          { name: c.title, href: `/import/${c.slug}` },
        ]}
      />

      <section className="container-x grid gap-12 py-24 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="reveal">
          <p className="text-2xl leading-relaxed text-ink sm:text-3xl">{c.description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={`/contact?interest=Import&subject=${encodeURIComponent(c.title)}`}>Request a quote</ButtonLink>
            <ButtonLink href={whatsappLink(`Hello, I'd like to ask about ${c.title.toLowerCase()} import.`)} variant="dark" target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
        <div className="reveal rounded-3xl border border-line bg-white p-8">
          <h2 className="font-sans text-sm font-semibold tracking-widest text-muted uppercase">What we supply</h2>
          <ul className="mt-6 space-y-4">
            {c.offerings.map((o) => (
              <li key={o} className="flex items-center gap-3 text-lg">
                <Check className="size-6 shrink-0 rounded-full bg-brand-50 p-1 text-brand" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {products.length > 0 && (
        <section className="container-x pb-8">
          <h2 className="reveal text-3xl font-semibold sm:text-4xl">Available to order</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
