import type { Metadata } from "next";
import Image from "next/image";
import { Gem, ShieldCheck, Truck } from "lucide-react";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { gemstones } from "@/content/services";
import { localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ethiopian Gemstone Exporter: Opal, Emerald & Sapphire",
  description:
    "Ethically sourced Ethiopian gemstones, including world-class Welo opals, emeralds and sapphires, exported rough or cut to buyers in the UAE, Canada and worldwide.",
  alternates: { canonical: "/export/gemstones" },
};

const promises = [
  { icon: Gem, title: "Meticulously selected", text: "Each stone is graded and hand-picked before it is offered." },
  { icon: ShieldCheck, title: "Ethically sourced", text: "Traceable supply from Ethiopian mining regions." },
  { icon: Truck, title: "Secure delivery", text: "Insured, documented shipments to the UAE, Canada and beyond." },
];

export default function GemstonesPage() {
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Export · Gemstones"
        title="Ethiopia's hidden treasures."
        intro="From Ethiopia's rugged, mineral-rich highlands to luxury markets worldwide, we export some of the world's finest rough and cut gemstones."
        image={localImage({ key: "banners/gemstones", alt: "" })}
        crumbs={[
          { name: "Export", href: "/export" },
          { name: "Gemstones", href: "/export/gemstones" },
        ]}
      >
        <ButtonLink href="/contact?interest=Export&subject=Gemstones">Enquire about stones</ButtonLink>
      </PageHero>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          tone="gold"
          eyebrow="Our collections"
          title="Opal, emerald and sapphire"
          intro="We specialise in world-class Ethiopian opals with a legendary play of colour, alongside deep green emeralds and vivid sapphires."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {gemstones.map((g) => {
            const img = localImage(g.image);
            return (
              <li key={g.name} className="group reveal overflow-hidden rounded-3xl bg-ink text-white">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 33vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-semibold">{g.name}</h3>
                  <p className="mt-2 text-white/65">{g.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-line bg-white py-20">
        <ul className="container-x grid gap-10 md:grid-cols-3">
          {promises.map((p) => (
            <li key={p.title} className="reveal flex gap-5">
              <p.icon className="size-12 shrink-0 rounded-2xl bg-gold-50 p-3 text-gold-700" aria-hidden />
              <div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Bring the beauty of East African gems to your collection." text="Tell us the stones, sizes and quantities you're after, and we'll share what's available." />
    </>
  );
}
