import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, CtaBand, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { coffeePillars } from "@/content/services";
import { localImage } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Specialty Ethiopian Green Coffee Exporter",
  description:
    "Producer and exporter of specialty-grade Ethiopian green coffee: single-origin and single-farm lots, hand-picked, sun-dried on raised beds, hand-sorted and fully traceable.",
  alternates: { canonical: "/export/coffee" },
};

export default function CoffeePage() {
  const gallery = [
    localImage({ key: "export/coffee-cherries", alt: "Ripe red coffee cherries on the branch" }),
    localImage({ key: "export/coffee-drying", alt: "Coffee drying on raised beds" }),
    localImage({ key: "export/coffee-green", alt: "Green coffee beans" }),
    localImage({ key: "export/coffee-beans", alt: "Roasted coffee beans" }),
  ];
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Export · Coffee"
        title="Specialty Ethiopian green coffee."
        intro="We grow and export specialty-grade green coffee from Ethiopia's best-known regions. We manage every step from harvest to shipment, so each lot keeps its floral, fruity character."
        image={localImage({ key: "banners/coffee-3", alt: "" })}
        crumbs={[
          { name: "Export", href: "/export" },
          { name: "Coffee", href: "/export/coffee" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact?interest=Export&subject=Coffee%20samples">Request samples</ButtonLink>
          <ButtonLink href={whatsappLink("Hello, I'm a coffee buyer and would like your current lot list.")} variant="ghost" target="_blank" rel="noopener noreferrer">
            Ask for the lot list
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow tone="gold">Our coffees</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Single origin. Single farm. Exceptional service.</h2>
            <p className="mt-6 text-lg text-muted">
              We give roasters consistent access to some of Africa&apos;s finest sustainably grown coffee, with the
              transparency and service a specialty supply chain needs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {gallery.map((img, i) => (
              <div key={i} className={`reveal relative overflow-hidden rounded-2xl ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading tone="gold" eyebrow="How we work" title="Four pillars of our operation" />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {coffeePillars.map((p, i) => (
              <li key={p.title} className="reveal rounded-3xl bg-gold-50 p-8">
                <span className="font-display text-4xl font-semibold text-gold-700">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Taste before you commit." text="Tell us your volume, profile and destination port. We'll send samples and export terms." />
    </>
  );
}
