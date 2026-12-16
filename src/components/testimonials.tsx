import Image from "next/image";
import { Quote } from "lucide-react";
import type { TestimonialService } from "@/content/types";
import type { Testimonial } from "@/lib/content";

const serviceTone: Record<TestimonialService, { dot: string; avatar: string }> = {
  Import: { dot: "bg-brand", avatar: "bg-brand-50 text-brand" },
  Export: { dot: "bg-gold", avatar: "bg-gold-50 text-gold-700" },
  Construction: { dot: "bg-coral", avatar: "bg-coral-50 text-coral-700" },
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function SampleBadge() {
  return (
    <span
      className="inline-flex items-center rounded-full border border-dashed border-gold-700/50 bg-gold-50 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-gold-700 uppercase"
      title="Placeholder content. Not shown on the live site."
    >
      Sample
    </span>
  );
}

function Attribution({ t, size = "md" }: { t: Testimonial; size?: "md" | "lg" }) {
  const tone = serviceTone[t.service];
  const box = size === "lg" ? "size-14" : "size-11";
  return (
    <figcaption className="flex items-center gap-4">
      {t.photo ? (
        <Image
          src={t.photo.src}
          alt={t.photo.alt}
          width={56}
          height={56}
          className={`${box} shrink-0 rounded-full object-cover`}
          sizes="56px"
        />
      ) : (
        <span aria-hidden className={`${box} grid shrink-0 place-items-center rounded-full font-display text-sm font-semibold ${tone.avatar}`}>
          {initials(t.name)}
        </span>
      )}
      <span className="min-w-0">
        <cite className="block font-semibold text-ink not-italic">{t.name}</cite>
        <span className="block text-sm text-muted">
          {[t.role, t.company].filter(Boolean).join(", ")}
          {t.location && <span className="text-muted/80"> · {t.location}</span>}
        </span>
      </span>
    </figcaption>
  );
}

function ServiceTag({ service }: { service: TestimonialService }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted uppercase">
      <span className={`size-1.5 rounded-full ${serviceTone[service].dot}`} aria-hidden />
      {service}
    </span>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <ServiceTag service={t.service} />
        {t.sample && <SampleBadge />}
      </div>
      <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <div className="mt-7 border-t border-line pt-6">
        <Attribution t={t} />
      </div>
    </figure>
  );
}

/** A single large quote, used to lead the testimonials page. */
export function TestimonialFeature({ t }: { t: Testimonial }) {
  return (
    <figure className="reveal relative overflow-hidden rounded-3xl border border-line bg-white p-8 sm:p-12 lg:p-16">
      <Quote className="absolute top-8 right-8 size-20 text-brand-50 sm:size-28" strokeWidth={1.25} aria-hidden />
      <div className="relative flex items-center gap-3">
        <ServiceTag service={t.service} />
        {t.sample && <SampleBadge />}
      </div>
      <blockquote className="relative mt-6 max-w-4xl font-display text-2xl leading-snug font-medium text-ink sm:text-3xl lg:text-[2.125rem]">
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <div className="relative mt-10">
        <Attribution t={t} size="lg" />
      </div>
    </figure>
  );
}
