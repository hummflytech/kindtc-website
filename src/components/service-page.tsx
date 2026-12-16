import Image from "next/image";
import { Check } from "lucide-react";
import type { Img } from "@/lib/content";
import { ButtonLink, type Crumb, CtaBand, PageHero } from "./ui";

/** Shared layout for single-service pages (consulting, real estate, maintenance). */
export function ServicePage({
  eyebrow,
  title,
  intro,
  heroImage,
  crumbs,
  body,
  image,
  points,
  interest,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: Img;
  crumbs: Crumb[];
  body: string[];
  image: Img;
  points: string[];
  interest: string;
}) {
  return (
    <>
      <PageHero tone="coral" eyebrow={eyebrow} title={title} intro={intro} image={heroImage} crumbs={crumbs} />
      <section className="container-x grid items-center gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          {body.map((p, i) => (
            <p key={i} className={i === 0 ? "text-2xl leading-relaxed text-ink" : "mt-6 text-lg text-muted"}>
              {p}
            </p>
          ))}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {points.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <Check className="mt-0.5 size-6 shrink-0 rounded-full bg-coral-50 p-1 text-coral" aria-hidden />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href={`/contact?interest=${encodeURIComponent(interest)}`}>Talk to our team</ButtonLink>
          </div>
        </div>
        <div className="reveal-scale relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" placeholder={image.blurDataURL ? "blur" : "empty"} blurDataURL={image.blurDataURL} className="object-cover" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
