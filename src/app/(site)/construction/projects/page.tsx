import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import { getProjects, localImage } from "@/lib/content";
import { ProjectGrid } from "./project-grid";

export const metadata: Metadata = {
  title: "Construction Projects",
  description:
    "Completed commercial, residential and public-space construction projects in Addis Ababa and Oromia by Besufikad Solomon General Contractor.",
  alternates: { canonical: "/construction/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        tone="coral"
        eyebrow="Portfolio"
        title="Completed projects"
        intro="Warehouses, homes and public spaces, each delivered with experienced consultants and our own site teams."
        image={localImage({ key: "projects/dukem-store", alt: "" })}
        crumbs={[
          { name: "Construction", href: "/construction" },
          { name: "Projects", href: "/construction/projects" },
        ]}
      />
      <section className="container-x py-20 sm:py-24">
        <ProjectGrid projects={projects} />
      </section>
      <CtaBand />
    </>
  );
}
