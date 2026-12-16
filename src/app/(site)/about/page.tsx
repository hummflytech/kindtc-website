import type { Metadata } from "next";
import Image from "next/image";
import { Gem, ShieldCheck, Trophy } from "lucide-react";
import { CtaBand, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { getTeam, localImage, type TeamMember } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Our Story, Mission & Team",
  description:
    "Founded in 2015, Kind Trading & Construction is an Ethiopian group working in infrastructure, construction and international trade. Meet our leadership and teams.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Trophy, title: "Quality", text: "Uncompromising standards on every infrastructure and construction project." },
  { icon: ShieldCheck, title: "Integrity", text: "Transparency, trust and ethical standards in all our trade." },
  { icon: Gem, title: "Excellence", text: "A constant commitment to reliable results for partners worldwide." },
];

export default async function AboutPage() {
  const team = await getTeam();
  const leader = team.find((m) => m.group === "Leadership");
  const groups = (["Construction", "Trading"] as const).map((g) => ({ name: g, members: team.filter((m) => m.group === g) }));

  return (
    <>
      <PageHero
        eyebrow={`Our story · since ${site.foundingYear}`}
        title="Building Ethiopia's future with quality and integrity."
        intro="We are an Ethiopian group working in large-scale infrastructure and international trade. We build roads, railways and buildings, import what local industry needs, and export Ethiopia's best."
        image={localImage({ key: "banners/import-2", alt: "" })}
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="container-x grid gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A multifaceted firm, founded in {site.foundingYear}.</h2>
        </div>
        <div className="reveal space-y-5 text-lg text-muted">
          <p>
            {site.name} works across road and railway construction, technical consultancy, soil testing and real
            estate. We are also a trade link: we import heavy machinery and essential raw materials for local
            industry, and we export premium Ethiopian coffee and gemstones to global markets.
          </p>
          <p>Technical precision and a lasting commitment to quality and integrity define how we work.</p>
        </div>
      </section>

      <section className="container-x grid gap-5 pb-24 md:grid-cols-2">
        <div className="reveal rounded-3xl bg-ink p-10 text-white">
          <Eyebrow tone="gold" dark>Vision</Eyebrow>
          <p className="mt-5 font-display text-3xl leading-tight font-semibold">
            Building strength at home, delivering excellence abroad. Your trusted partner in construction, logistics and premium coffee export.
          </p>
        </div>
        <div className="reveal rounded-3xl bg-brand p-10 text-white">
          <p className="eyebrow text-white">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            Mission
          </p>
          <p className="mt-5 font-display text-3xl leading-tight font-semibold">
            To drive progress through high-quality construction, reliable import of essential technology and materials, and global export of premium Ethiopian coffee.
          </p>
        </div>
        <ul className="grid gap-5 md:col-span-2 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="reveal rounded-3xl border border-line bg-white p-8">
              <v.icon className="size-10 rounded-xl bg-brand-50 p-2 text-brand" aria-hidden />
              <h3 className="mt-6 text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Leadership & teams" title="Meet our team" />
          {leader && (
            <div className="reveal mt-14 grid items-center gap-10 overflow-hidden rounded-3xl bg-sand md:grid-cols-[2fr_3fr]">
              <div className="relative aspect-square">
                <Image src={leader.image.src} alt={leader.image.alt} fill sizes="(min-width: 768px) 40vw, 100vw" placeholder={leader.image.blurDataURL ? "blur" : "empty"} blurDataURL={leader.image.blurDataURL} className="object-cover" />
              </div>
              <div className="p-8 md:pr-14">
                <p className="text-sm font-semibold text-brand">{leader.role}</p>
                <h3 className="mt-2 text-4xl font-semibold">{leader.name}</h3>
                {leader.bio && <p className="mt-5 text-lg text-muted">{leader.bio}</p>}
              </div>
            </div>
          )}
          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            {groups.map((g) => (
              <div key={g.name}>
                <h3 className="text-2xl font-semibold">{g.name} team</h3>
                <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
                  {g.members.map((m) => (
                    <TeamCard key={m.name} member={m} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <li className="reveal">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50">
        <Image src={member.image.src} alt={member.image.alt} fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 50vw" className="object-cover" />
      </div>
      <p className="mt-3 font-semibold">{member.name}</p>
      <p className="text-sm text-muted">{member.role}</p>
    </li>
  );
}
