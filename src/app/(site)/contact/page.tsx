import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon } from "@/components/social-icon";
import { PageHero } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote",
  description:
    "Contact Kind Trading & Construction in Addis Ababa or the UAE for construction projects, import quotations and coffee or gemstone export enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        intro="Request a quote, ask about an import or plan a build."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <section className="container-x grid gap-10 py-20 sm:py-24 lg:grid-cols-[3fr_2fr] lg:gap-14">
        <Suspense fallback={<div className="min-h-[40rem] animate-pulse rounded-3xl border border-line bg-white" />}>
          <ContactForm />
        </Suspense>

        <aside className="space-y-5">
          <a
            href={whatsappLink("Hello Kind Trading & Construction, ")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-white transition hover:brightness-95"
          >
            <SocialIcon name="WhatsApp" className="size-10" />
            <span>
              <span className="block text-lg font-semibold">Chat on WhatsApp</span>
              <span className="block text-sm text-white/85">Usually the fastest way to reach us</span>
            </span>
          </a>

          <div className="space-y-6 rounded-3xl bg-ink p-8 text-white">
            <Info icon={MapPin} title="Head office">
              <address className="not-italic">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.country}
              </address>
            </Info>
            <Info icon={Phone} title="Phone">
              <ul className="space-y-1">
                {site.phones.map((p) => (
                  <li key={p.number}>
                    <a href={`tel:${p.number}`} className="hover:text-gold">
                      <span className="text-white/50">{p.label}</span> {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </Info>
            <Info icon={Mail} title="Email">
              <ul className="space-y-1">
                {site.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`} className="break-all hover:text-gold">{e}</a>
                  </li>
                ))}
              </ul>
            </Info>
          </div>
        </aside>
      </section>

      <section className="container-x pb-24" aria-label="Map">
        <div className="overflow-hidden rounded-3xl border border-line bg-white">
          <iframe
            title="Map showing our office in Bole Matemiya, Addis Ababa"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`}
            className="block h-[26rem] w-full grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, children }: { icon: typeof MapPin; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
      <div>
        <h2 className="font-sans text-sm font-semibold tracking-wide text-white/60 uppercase">{title}</h2>
        <div className="mt-1.5 text-white/90">{children}</div>
      </div>
    </div>
  );
}
