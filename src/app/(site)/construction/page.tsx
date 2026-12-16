import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, HardHat, Ruler, TrainFront } from "lucide-react";
import { ProjectCard } from "@/components/cards";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { constructionServices } from "@/content/services";
import { getProjects, localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Construction Services in Ethiopia",
  description:
    "Besufikad Solomon General Contractor delivers building construction, real estate development, infrastructure (roads, railways, airfields), consulting engineering and building maintenance in Ethiopia.",
  alternates: { canonical: "/construction" },
};

const capabilities = [
  { icon: Building2, title: "Buildings", text: "Residential, commercial and industrial buildings." },
  { icon: TrainFront, title: "Infrastructure", text: "Roads, railways and airfield works." },
  { icon: Ruler, title: "Testing & consultancy", text: "Soil testing, design review and feasibility." },
  { icon: HardHat, title: "Materials supply", text: "Every material a project needs, sourced by our import arm." },
];

export default async function ConstructionPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        tone="coral"
        eyebrow="Construction · Besufikad Solomon G.C."
        title="Building Ethiopia's future."
        intro="From buildings and real estate to roads, railways and airfields, we deliver projects with technical precision, and we supply the materials as well."
        image={localImage({ key: "banners/construction-lake", alt: "" })}
        crumbs={[{ name: "Construction", href: "/construction" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact?interest=Construction">Discuss your project</ButtonLink>
          <ButtonLink href="/construction/projects" variant="ghost">View projects</ButtonLink>
        </div>
      </PageHero>

      <section className="border-b border-line bg-white">
        <ul className="container-x grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c.title} className="reveal py-10 sm:px-6">
              <c.icon className="size-8 text-coral" aria-hidden />
              <h2 className="mt-4 font-sans text-lg font-semibold">{c.title}</h2>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading tone="coral" eyebrow="Services" title="End-to-end construction services" />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {constructionServices.map((s) => {
            const img = localImage(s.image);
            return (
              <li key={s.slug} className="reveal">
                <Link href={`/construction/${s.slug}`} className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="-z-10 object-cover opacity-70 transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <ArrowUpRight className="absolute top-6 right-6 size-10 rounded-full bg-white/15 p-2.5 backdrop-blur transition group-hover:bg-coral" aria-hidden />
                  <h3 className="text-3xl font-semibold">{s.title}</h3>
                  <p className="mt-2 max-w-md text-white/75">{s.text}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            tone="coral"
            eyebrow="Portfolio"
            title="Recently completed"
            action={<ButtonLink href="/construction/projects" variant="dark">All projects</ButtonLink>}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Planning a build?" text="Share your drawings or brief. We'll walk you through scope, timeline and budget, including the materials." />
    </>
  );
}
