"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/cards";
import type { Project } from "@/lib/content";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const types = ["All", ...Array.from(new Set(projects.map((p) => p.type)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
        {types.map((t) => {
          const count = t === "All" ? projects.length : projects.filter((p) => p.type === t).length;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active === t}
              onClick={() => setActive(t)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                active === t ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {t} <span className={active === t ? "text-white/60" : "text-muted"}>{count}</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} priority={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
