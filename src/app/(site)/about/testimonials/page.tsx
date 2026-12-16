import type { Metadata } from "next";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { TestimonialBrowser } from "@/components/testimonial-browser";
import { TestimonialFeature } from "@/components/testimonials";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { getReferenceLetters, getTestimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials & Reference Letters",
  description:
    "What clients and partners say about Kind Trading & Construction's construction, import and export work, plus signed reference letters.",
  alternates: { canonical: "/about/testimonials" },
};

export default async function TestimonialsPage() {
  const [testimonials, letters] = await Promise.all([getTestimonials(), getReferenceLetters()]);
  const [lead, ...rest] = testimonials;

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="In our clients' words"
        intro={
          testimonials.length
            ? "What clients and partners say about working with us on construction, import and export."
            : "Reference letters from the clients and partners we've worked with."
        }
        crumbs={[
          { name: "About", href: "/about" },
          { name: "Testimonials", href: "/about/testimonials" },
        ]}
      />

      {lead && (
        <section aria-label="Client testimonials" className="container-x space-y-16 pt-20 sm:pt-24">
          <TestimonialFeature t={lead} />
          {rest.length > 0 && <TestimonialBrowser items={rest} />}
        </section>
      )}

      {letters.length > 0 && (
        <section className="container-x py-20 sm:py-24">
          {lead && (
            <div className="mb-12">
              <SectionHeading
                eyebrow="On letterhead"
                title="Reference letters"
                intro="Signed letters from clients and partners. Select a letter to read it in full."
              />
            </div>
          )}
          <LightboxGallery items={letters.map((l) => ({ title: l.title, caption: l.from, image: l.image }))} aspect="aspect-[5/6]" />
        </section>
      )}
      <CtaBand />
    </>
  );
}
