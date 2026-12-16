import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, Eyebrow, PageHero } from "@/components/ui";
import { localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Export: Specialty Ethiopian Coffee & Gemstones",
  description:
    "Kind Trading FZ-LLC exports specialty-grade Ethiopian green coffee and ethically sourced Ethiopian gemstones (opal, emerald, sapphire) to roasters and buyers worldwide.",
  alternates: { canonical: "/export" },
};

const lines = [
  {
    href: "/export/coffee",
    eyebrow: "Coffee",
    title: "Specialty Ethiopian green coffee",
    text: "We produce and export specialty-grade green coffee from Ethiopia's best-known growing regions. Single-origin and single-farm lots are processed with care and fully traceable.",
    image: localImage({ key: "banners/coffee-1", alt: "Green coffee drying on traditional raised beds" }),
  },
  {
    href: "/export/gemstones",
    eyebrow: "Gemstones",
    title: "Ethiopian opals, emeralds & sapphires",
    text: "A curated selection of ethically sourced rough and polished stones, delivered securely to buyers in the UAE and Canada.",
    image: localImage({ key: "banners/gemstones", alt: "Ethiopian opals and gemstones in a mountain landscape" }),
  },
];

export default function ExportPage() {
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Export · Kind Trading FZ-LLC"
        title="Ethiopia's finest, delivered to the world."
        intro="From the highlands to roasters and gem buyers abroad, we manage production, quality control, documentation and international logistics through our UAE-based export company."
        image={localImage({ key: "banners/coffee-3", alt: "" })}
        crumbs={[{ name: "Export", href: "/export" }]}
      />
      <section className="container-x space-y-6 py-24 sm:py-32">
        {lines.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            className="group reveal grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-2"
          >
            <div className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[28rem] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image
                src={l.image.src}
                alt={l.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
                blurDataURL={l.image.blurDataURL}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-14">
              <Eyebrow tone="gold">{l.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-4xl font-semibold">{l.title}</h2>
              <p className="mt-4 text-lg text-muted">{l.text}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-ink">
                Explore {l.eyebrow.toLowerCase()} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </section>
      <CtaBand title="Looking for a reliable origin partner?" text="Ask for samples, lot availability or export terms." />
    </>
  );
}
