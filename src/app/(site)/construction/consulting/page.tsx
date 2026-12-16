import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { localImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Consulting Architects & Engineers",
  description:
    "Engineering and architectural consultancy in Ethiopia: technical design review, feasibility studies, regulatory compliance and sustainable design, from inception to completion.",
  alternates: { canonical: "/construction/consulting" },
};

export default function ConsultingPage() {
  return (
    <ServicePage
      eyebrow="Construction · Consulting"
      title="Consulting architects & engineers"
      intro="Expert support for engineers, architects and developers, from a project's first sketch to its handover."
      heroImage={localImage({ key: "banners/construction-lake", alt: "" })}
      crumbs={[
        { name: "Construction", href: "/construction" },
        { name: "Consulting", href: "/construction/consulting" },
      ]}
      body={[
        "Our experienced professionals help clients through complex challenges, optimise their projects and reach innovative, efficient and successful outcomes.",
        "We support projects from inception to completion. Because we also build, our advice is grounded in what actually works on site.",
      ]}
      points={["Technical design review", "Project feasibility studies", "Regulatory compliance", "Sustainable design solutions", "Soil testing", "Support from inception to completion"]}
      image={localImage({ key: "projects/kalkidan-lakew-residence", alt: "Residence with a sculpted white facade" })}
      interest="Consulting"
    />
  );
}
