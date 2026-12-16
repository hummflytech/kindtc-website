import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Img } from "@/lib/content";
import { breadcrumbJsonLd, JsonLd } from "./json-ld";

type Tone = "brand" | "gold" | "coral";

// Text colour per tone: the exact brand colour where it is readable, else its accessible variant.
const toneTextLight: Record<Tone, string> = {
  brand: "text-brand",
  gold: "text-gold-700",
  coral: "text-coral-700",
};
const toneTextDark: Record<Tone, string> = {
  brand: "text-brand-300",
  gold: "text-gold",
  coral: "text-coral-300",
};
const toneDot: Record<Tone, string> = {
  brand: "bg-brand",
  gold: "bg-gold",
  coral: "bg-coral",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  arrow = true,
  ...props
}: ComponentProps<typeof Link> & { variant?: "primary" | "dark" | "light" | "ghost"; arrow?: boolean }) {
  const styles = {
    primary: "bg-gold text-ink shadow-sm shadow-ink/10 hover:bg-gold-600",
    dark: "bg-ink text-white hover:bg-brand",
    light: "bg-white text-ink hover:bg-brand-50",
    ghost: "border border-current/25 hover:border-current/60 hover:bg-current/5",
  }[variant];
  return (
    <Link
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${styles} ${className}`}
      {...props}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
    </Link>
  );
}

export function Eyebrow({
  children,
  tone = "brand",
  dark = false,
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  /** Set when the eyebrow sits on a dark background. */
  dark?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${dark ? toneTextDark[tone] : toneTextLight[tone]} ${className}`}>
      <span className={`size-1.5 rounded-full ${dark && tone === "brand" ? "bg-brand-300" : toneDot[tone]}`} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "brand",
  align = "left",
  dark = false,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <div
      className={`reveal flex flex-col gap-6 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={align === "center" ? "max-w-3xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow tone={tone} dark={dark}>{eyebrow}</Eyebrow>}
        <h2 className={`mt-4 text-4xl font-semibold sm:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
        {intro && <p className={`mt-5 text-lg ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export type Crumb = { name: string; href: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  media,
  tone = "brand",
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: Img;
  /** Shown as a framed photo beside the text (split hero) instead of a full-bleed background. */
  media?: Img;
  tone?: Tone;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/60" />
        </div>
      )}
      {!image && (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="bg-grid absolute inset-0 opacity-60" />
          <div className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-brand/40 blur-3xl" />
          <div className="absolute -bottom-48 left-[-10%] size-[28rem] rounded-full bg-brand-sky/15 blur-3xl" />
        </div>
      )}
      <div className={`container-x ${media ? "grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""}`}>
        <div>
        <nav aria-label="Breadcrumb" className="fade-up mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-white">{c.name}</span>
                ) : (
                  <Link href={c.href} className="hover:text-white">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Eyebrow tone={tone} dark className="fade-up">{eyebrow}</Eyebrow>
        <h1 className="fade-up-2 mt-5 max-w-4xl text-4xl font-semibold sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="fade-up-3 mt-6 max-w-2xl text-lg text-white/75 sm:text-xl">{intro}</p>}
        {children && <div className="fade-up-3 mt-10">{children}</div>}
        </div>
        {media && (
          <div className="fade-up-3 relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-2 ring-1 ring-white/10">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              placeholder={media.blurDataURL ? "blur" : "empty"}
              blurDataURL={media.blurDataURL}
              className="object-cover"
            />
          </div>
        )}
      </div>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  );
}

export function CtaBand({
  title = "Have a project, a shipment or an order in mind?",
  text = "Tell us what you need. Our team will get back to you by phone, email or WhatsApp.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="reveal-scale relative isolate overflow-hidden rounded-3xl bg-brand px-6 py-14 text-white sm:px-14 sm:py-20">
        <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden />
        <div className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-brand-sky/60 blur-3xl" aria-hidden />
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="max-w-2xl text-4xl font-semibold sm:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="primary">Request a quote</ButtonLink>
            <ButtonLink href="/about" variant="ghost">About the group</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpecTable({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {specs.map((s) => (
        <div key={s.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-5 py-3.5 text-sm">
          <dt className="text-muted">{s.label}</dt>
          <dd className="font-medium text-ink">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" }) {
  const parts = iso.split("-");
  const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1] ?? 1) - 1, Number(parts[2] ?? 1)));
  const options = parts.length === 2 ? { year: "numeric", month: "long" } as const : opts;
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(date);
}
