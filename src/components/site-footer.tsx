import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/images/brand/kind-group-logo.webp";
import { nav, site } from "@/lib/site";
import { SocialIcon } from "./social-icon";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-14 place-items-center overflow-hidden rounded-full bg-white">
                <Image src={logo} alt="" className="size-13 object-contain" sizes="56px" />
              </span>
              <span className="font-display text-xl font-semibold">{site.name}</span>
            </Link>
            <p className="mt-5 max-w-sm text-white/65">
              Construction in Ethiopia, import for local industry and export of Ethiopia&apos;s best to the world, all
              run as one connected group since {site.foundingYear}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <SocialIcon name={s.name} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {nav.map((group) => (
              <div key={group.href}>
                <h2 className="font-sans text-sm font-semibold text-gold">{group.label}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-white/65 transition hover:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 border-t border-white/10 py-10 text-sm text-white/70 md:grid-cols-3">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <address className="not-italic">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.country}
            </address>
          </div>
          <div className="flex gap-3">
            <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <ul className="space-y-1">
              {site.phones.map((p) => (
                <li key={p.number}>
                  <a href={`tel:${p.number}`} className="hover:text-white">
                    <span className="text-white/45">{p.label}</span> {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <ul className="space-y-1">
              {site.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="hover:text-white">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.foundingYear}–present {site.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link href="/about/legal" className="hover:text-white">Licences</Link></li>
            <li><Link href="/news" className="hover:text-white">News</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
