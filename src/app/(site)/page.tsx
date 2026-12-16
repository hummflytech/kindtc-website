import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Coffee, FileCheck2, HardHat, Truck } from "lucide-react";
import { NewsCard, ProductCard, ProjectCard } from "@/components/cards";
import { ButtonLink, CtaBand, Eyebrow, SectionHeading } from "@/components/ui";
import { clients, gemstones } from "@/content/services";
import { TestimonialCard } from "@/components/testimonials";
import { getLegalDocuments, getNews, getProducts, getProjects, getTestimonials, localImage } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/" },
};

const pillars = [
  {
    eyebrow: "01 · Import",
    title: "Import",
    text: "Vehicles, industrial raw materials, construction supplies and home & office goods. We source them, ship them, clear customs and deliver.",
    href: "/import",
    image: localImage({ key: "banners/import", alt: "Container ship, cranes and trucks at a port" }),
    links: [
      { label: "Vehicles", href: "/import/vehicles" },
      { label: "Raw materials", href: "/import/raw-materials" },
      { label: "Construction materials", href: "/import/construction-materials" },
    ],
    accent: "bg-brand-sky",
  },
  {
    eyebrow: "02 · Export",
    title: "Export",
    text: "Specialty Ethiopian green coffee and ethically sourced gemstones, delivered to roasters and buyers worldwide.",
    href: "/export",
    image: localImage({ key: "banners/coffee-1", alt: "Green coffee drying on traditional raised beds" }),
    links: [
      { label: "Specialty coffee", href: "/export/coffee" },
      { label: "Gemstones", href: "/export/gemstones" },
    ],
    accent: "bg-gold",
  },
  {
    eyebrow: "03 · Construction",
    title: "Construction",
    text: "Buildings, real estate and infrastructure, plus consulting engineers and maintenance teams.",
    href: "/construction",
    image: localImage({ key: "projects/gazebo-square", alt: "Landscaped city roundabout built by our team" }),
    links: [
      { label: "Projects", href: "/construction/projects" },
      { label: "Consulting", href: "/construction/consulting" },
      { label: "Real estate", href: "/construction/real-estate" },
    ],
    accent: "bg-coral",
  },
];

const credentials = [
  { icon: HardHat, title: "Building contractor licence", text: "Licensed general contractor for buildings, real estate and public works." },
  { icon: Coffee, title: "Coffee export licence & ICO registration", text: "Registered with the International Coffee Organization, with a coffee certificate of competence." },
  { icon: Truck, title: "Vehicle & chemicals import licences", text: "Licensed to import vehicles, chemicals and industrial goods into Ethiopia." },
  { icon: FileCheck2, title: "TIN & VAT registered", text: "A fully registered taxpayer, with commercial registration and trade licences on file." },
];

export default async function HomePage() {
  const [projects, products, news, legalDocs, testimonials] = await Promise.all([
    getProjects(),
    getProducts(),
    getNews(),
    getLegalDocuments(),
    getTestimonials(),
  ]);
  const featuredTestimonials = testimonials.filter((t) => t.featured).slice(0, 3);
  const stats = [
    { value: String(site.foundingYear), label: "Founded in Addis Ababa" },
    { value: "3", label: "Countries: Ethiopia, UAE & Canada" },
    { value: String(legalDocs.length), label: "Licences & certificates on record" },
    { value: "4,000 m²", label: "Largest single warehouse delivered" },
  ];
  const hero = localImage({ key: "banners/import-2", alt: "" });
  const featuredProducts = [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured)].slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
        <Image
          src={hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={hero.blurDataURL}
          className="ken-burns -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" />

        <div className="container-x flex flex-1 flex-col justify-center pt-36 pb-16">
          <Eyebrow tone="gold" dark className="fade-up">Ethiopia · UAE · Canada</Eyebrow>
          <h1 className="fade-up-2 mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] font-semibold">
            We build at home.
            <br />
            <span className="text-gold">We trade worldwide.</span>
          </h1>
          <p className="fade-up-3 mt-7 max-w-2xl text-lg text-white/80 sm:text-xl">
            {site.name} is one group of three companies. We build in Ethiopia, import the vehicles and materials
            local industry runs on, and export Ethiopian coffee and gemstones to the world.
          </p>
          <div className="fade-up-3 mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Request a quote</ButtonLink>
            <ButtonLink href="#services" variant="ghost" arrow={false}>
              Explore our services
            </ButtonLink>
          </div>
        </div>

        {/* Pillar quick links */}
        <div className="container-x pb-8">
          <ul className="fade-up-3 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group flex items-center justify-between gap-4 bg-ink/30 px-6 py-5 transition hover:bg-white/10">
                  <span>
                    <span className="flex items-center gap-2 text-xs tracking-widest text-white/60 uppercase">
                      <span className={`size-1.5 rounded-full ${p.accent}`} aria-hidden />
                      {p.eyebrow}
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold">{p.title}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-white/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="Key facts" className="border-b border-line bg-white">
        <dl className="container-x grid grid-cols-2 gap-y-2 py-6 lg:grid-cols-4 lg:py-10">
          {stats.map((s, i) => (
            <div key={s.label} className={`reveal flex flex-col-reverse gap-1.5 px-2 py-6 lg:px-8 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* PILLARS */}
      <section id="services" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title={<>Three businesses, one partner.</>}
            intro="Because construction, local supply and global trade sit in one group, there are fewer hand-offs, fewer delays and one team accountable from start to finish."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <article
                key={p.href}
                className={`group reveal relative isolate flex min-h-[32rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white ${i === 0 ? "lg:row-span-1" : ""}`}
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  placeholder="blur"
                  blurDataURL={p.image.blurDataURL}
                  className="-z-10 object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
                <p className="flex items-center gap-2 text-xs tracking-widest text-white/70 uppercase">
                  <span className={`size-2 rounded-full ${p.accent}`} aria-hidden /> {p.eyebrow}
                </p>
                <h3 className="mt-3 text-4xl font-semibold">
                  <Link href={p.href} className="after:absolute after:inset-0">{p.title}</Link>
                </h3>
                <p className="mt-3 text-white/75">{p.text}</p>
                <ul className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-block rounded-full border border-white/25 px-3.5 py-1.5 text-sm backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GROUP COMPANIES */}
      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            dark
            tone="gold"
            eyebrow="The group"
            title="One group, three specialist companies."
            intro="Each company is licensed for its own trade, and all three share the same leadership, standards and network."
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {site.companies.map((c, i) => {
              const logo = localImage({ key: c.logo, alt: `${c.name} logo` });
              return (
                <li key={c.name} className="reveal">
                  <Link
                    href={c.href}
                    className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-gold/60 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-20 place-items-center rounded-2xl bg-white p-2">
                        <Image src={logo.src} alt={logo.alt} className="size-full object-contain" sizes="80px" />
                      </span>
                      <span className="font-display text-5xl font-semibold text-white/10">0{i + 1}</span>
                    </div>
                    <p className="mt-8 text-sm text-gold">{c.role}</p>
                    <h3 className="mt-1 text-2xl font-semibold">{c.name}</h3>
                    <p className="mt-auto flex items-center justify-between pt-6 text-sm text-white/60">
                      {c.country}
                      <ArrowRight className="size-4 transition group-hover:translate-x-1 group-hover:text-gold" aria-hidden />
                    </p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            tone="coral"
            eyebrow="Construction"
            title="Completed projects"
            intro="Commercial, residential and public-space projects delivered by Besufikad Solomon General Contractor."
            action={<ButtonLink href="/construction/projects" variant="dark">All projects</ButtonLink>}
          />
        </div>
        <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none]">
          <ul className="container-x flex snap-x snap-mandatory gap-5">
            {projects.map((p) => (
              <li key={p.slug} className="w-[80vw] shrink-0 snap-start sm:w-[45vw] lg:w-[calc((80rem-6rem)/3)]">
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EXPORT SPOTLIGHT */}
      <section className="container-x">
        <div className="grid gap-5 lg:grid-cols-2">
          <ExportTile
            href="/export/coffee"
            eyebrow="Export · Coffee"
            title="Specialty Ethiopian green coffee"
            text="Single-origin and single-farm lots, hand-picked, sun-dried on raised beds and traced from the highlands to your roastery."
            image={localImage({ key: "banners/coffee-3", alt: "Hands picking ripe red coffee cherries" })}
          />
          <ExportTile
            href="/export/gemstones"
            eyebrow="Export · Gemstones"
            title="Opals, emeralds & sapphires"
            text={`Ethically sourced rough and cut stones, delivered securely to buyers in the UAE and Canada. Our range: ${gemstones.map((g) => g.name.toLowerCase()).join(", ")}.`}
            image={localImage({ key: "banners/gemstones-2", alt: "Ethiopian opals and gemstones on dark rock" })}
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Import catalogue"
            title="Available to order"
            intro="A sample of the vehicles and goods we import. Ask for anything not listed and we'll source it."
            action={<ButtonLink href="/import" variant="dark">Browse import</ButtonLink>}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST: CREDENTIALS + CLIENTS */}
      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="reveal">
            <Eyebrow>Licensed &amp; accountable</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">Fully licensed for every trade we work in.</h2>
            <p className="mt-5 text-lg text-muted">
              Construction, import and export are each regulated in Ethiopia. We hold the licence for each one,
              and every document is available to review.
            </p>
            <ButtonLink href="/about/legal" variant="dark" className="mt-8">
              View {legalDocs.length} licences &amp; certificates
            </ButtonLink>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c.title} className="reveal flex flex-col bg-white p-7">
                <c.icon className="size-6 text-brand" strokeWidth={1.75} aria-hidden />
                <h3 className="mt-5 text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-x mt-20 border-t border-line pt-12">
          <p className="flex items-center justify-center gap-2 text-center text-sm font-medium text-muted">
            <BadgeCheck className="size-4 text-brand" aria-hidden /> Trusted by clients and partners including
          </p>
          <ul className="mt-8 grid grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-4">
            {clients.map((c) => {
              const img = localImage(c);
              return (
                <li key={c.key} className="flex justify-center">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="h-12 w-auto max-w-[9rem] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                    sizes="144px"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {featuredTestimonials.length > 0 && (
        <section className="pt-24 sm:pt-32">
          <div className="container-x">
            <SectionHeading
              eyebrow="Testimonials"
              title="What our clients say"
              action={<ButtonLink href="/about/testimonials" variant="dark">All testimonials</ButtonLink>}
            />
            <ul className="mt-14 grid gap-5 lg:grid-cols-3">
              {featuredTestimonials.map((t) => (
                <li key={t.id} className="reveal">
                  <TestimonialCard t={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* NEWS */}
      {news.length > 0 && (
        <section className="pt-24 sm:pt-32">
          <div className="container-x">
            <SectionHeading eyebrow="News" title="Latest from the group" action={<ButtonLink href="/news" variant="dark">All news</ButtonLink>} />
            <div className="mt-12 grid gap-10">
              {news.slice(0, 2).map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

function ExportTile({
  href,
  eyebrow,
  title,
  text,
  image,
}: {
  href: string;
  eyebrow: string;
  title: string;
  text: string;
  image: ReturnType<typeof localImage>;
}) {
  return (
    <Link href={href} className="group reveal relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        className="-z-10 object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      <Eyebrow tone="gold" dark>{eyebrow}</Eyebrow>
      <h3 className="mt-3 max-w-md text-3xl font-semibold sm:text-4xl">{title}</h3>
      <p className="mt-3 max-w-lg text-white/75">{text}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
        Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
