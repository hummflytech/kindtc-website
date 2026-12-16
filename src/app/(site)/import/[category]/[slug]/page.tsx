import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ProductCard } from "@/components/cards";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";
import { SocialIcon } from "@/components/social-icon";
import { ButtonLink, Eyebrow, SpecTable } from "@/components/ui";
import { importCategories } from "@/content/services";
import { getProduct, getProducts } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { ProductSkeleton } from "@/components/skeletons";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/import/[category]/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/import/${p.category}/${p.slug}` },
    openGraph: { images: typeof p.image.src === "string" ? [p.image.src] : [p.image.src.src] },
  };
}

// The URL params are read inside <Suspense> so client navigations can show the skeleton instantly (App Shell).
// Pre-built paths from generateStaticParams still ship their full HTML.
export default function ProductPage({ params }: PageProps<"/import/[category]/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: Pick<PageProps<"/import/[category]/[slug]">, "params">) {
  const { category, slug } = await params;
  const product = await getProduct(slug);
  if (!product || product.category !== category) notFound();
  const cat = importCategories.find((c) => c.slug === product.category)!;
  const related = (await getProducts(product.category)).filter((p) => p.slug !== product.slug).slice(0, 4);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Import", href: "/import" },
    { name: cat.title, href: `/import/${cat.slug}` },
    { name: product.name, href: `/import/${cat.slug}/${product.slug}` },
  ];

  return (
    <>
      <div className="h-18 bg-ink" />
      <section className="container-x py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-1.5">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-ink">{c.name}</span>
                ) : (
                  <Link href={c.href} className="hover:text-brand">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="fade-up relative aspect-square overflow-hidden rounded-3xl border border-line bg-white lg:sticky lg:top-24 lg:self-start">
            <Image src={product.image.src} alt={product.image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-10" />
          </div>

          <div className="fade-up-2">
            <Eyebrow>{cat.title}</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-lg text-muted">{product.summary}</p>

            {product.highlights && product.highlights.length > 0 && (
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check className="size-5 shrink-0 rounded-full bg-brand-50 p-0.5 text-brand" aria-hidden /> {h}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?interest=Import&subject=${encodeURIComponent(product.name)}`}>Request a quote</ButtonLink>
              <a
                href={whatsappLink(`Hello, I'm interested in the ${product.name}. Could you send me a price and delivery time?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                <SocialIcon name="WhatsApp" className="size-4" /> Ask on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">
              Or call <a className="font-medium text-ink hover:text-brand" href={`tel:${site.phones[0].number}`}>{site.phones[0].display}</a>
            </p>

            {product.specs.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-semibold">Specifications</h2>
                <div className="mt-5">
                  <SpecTable specs={product.specs} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x pt-8 pb-24">
          <h2 className="text-3xl font-semibold">More in {cat.title.toLowerCase()}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.summary,
            image: typeof product.image.src === "string" ? product.image.src : `${site.url}${product.image.src.src}`,
            additionalProperty: product.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
            brand: { "@type": "Organization", name: site.name },
          },
        ]}
      />
    </>
  );
}
