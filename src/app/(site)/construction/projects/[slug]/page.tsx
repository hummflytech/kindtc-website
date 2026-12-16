import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink, CtaBand, Eyebrow, formatDate, SpecTable } from "@/components/ui";
import { breadcrumbJsonLd, JsonLd } from "@/components/json-ld";
import { getProject, getProjects } from "@/lib/content";
import { ProjectSkeleton } from "@/components/skeletons";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/construction/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.scope}`,
    description: `${p.summary} ${p.location}. Completed ${formatDate(p.completed)}.`,
    alternates: { canonical: `/construction/projects/${p.slug}` },
  };
}

// The URL params are read inside <Suspense> so client navigations can show the skeleton instantly (App Shell).
// Pre-built paths from generateStaticParams still ship their full HTML.
export default function ProjectPage({ params }: PageProps<"/construction/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

async function ProjectPageContent({ params }: Pick<PageProps<"/construction/projects/[slug]">, "params">) {
  const { slug } = await params;
  const all = await getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = all[index];
  const next = all[(index + 1) % all.length];

  return (
    <>
      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-ink pt-32 pb-16 text-white">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority
          sizes="100vw"
          placeholder={project.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={project.image.blurDataURL}
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        <div className="container-x">
          <Link href="/construction/projects" className="fade-up inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden /> All projects
          </Link>
          <Eyebrow tone="coral" dark className="fade-up mt-8">{project.type}</Eyebrow>
          <h1 className="fade-up-2 mt-4 text-5xl font-semibold sm:text-7xl">{project.name}</h1>
          <p className="fade-up-3 mt-4 text-xl text-white/80">{project.scope} · {project.location}</p>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="reveal">
          <h2 className="text-3xl font-semibold">About the project</h2>
          <p className="mt-5 text-xl leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-10">
            <ButtonLink href={`/contact?interest=Construction&subject=${encodeURIComponent(`A project like ${project.name}`)}`}>
              Start a similar project
            </ButtonLink>
          </div>
        </div>
        <div className="reveal">
          <SpecTable
            specs={[
              { label: "Scope", value: project.scope },
              { label: "Location", value: project.location },
              { label: "Client", value: project.client },
              { label: "Contractor", value: project.contractor },
              { label: "Consultant", value: project.consultant },
              { label: "Status", value: "Completed" },
              { label: "Completed", value: formatDate(project.completed) },
            ]}
          />
        </div>
      </section>

      {next && next.slug !== project.slug && (
        <section className="container-x">
          <Link href={`/construction/projects/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-10">
            <span>
              <span className="text-sm text-muted">Next project</span>
              <span className="mt-1 block font-display text-3xl font-semibold group-hover:text-coral sm:text-4xl">{next.name}</span>
            </span>
            <ArrowRight className="size-8 shrink-0 transition group-hover:translate-x-2 group-hover:text-coral" aria-hidden />
          </Link>
        </section>
      )}

      <CtaBand />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Construction", href: "/construction" },
          { name: "Projects", href: "/construction/projects" },
          { name: project.name, href: `/construction/projects/${project.slug}` },
        ])}
      />
    </>
  );
}
