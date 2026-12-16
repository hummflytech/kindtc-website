import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  const links = [
    { label: "Import", href: "/import" },
    { label: "Export", href: "/export" },
    { label: "Construction", href: "/construction" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <>
    <SiteHeader />
    <main id="main">
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-ink pt-24 text-white">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div className="container-x">
        <p className="font-display text-[8rem] leading-none font-semibold text-gold sm:text-[12rem]">404</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">This page has moved or no longer exists.</h1>
        <p className="mt-4 max-w-xl text-lg text-white/70">
          We rebuilt our website. Try one of these sections:
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block rounded-full border border-white/25 px-5 py-2.5 hover:border-white hover:bg-white hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
    </main>
    <SiteFooter />
    </>
  );
}
