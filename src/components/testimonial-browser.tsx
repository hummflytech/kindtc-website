"use client";

import { useState } from "react";
import { testimonialServices, type TestimonialService } from "@/content/types";
import type { Testimonial } from "@/lib/content";
import { TestimonialCard } from "./testimonials";

type Filter = "All" | TestimonialService;

/** Testimonial grid with service filters. Filters only appear when there is enough to filter. */
export function TestimonialBrowser({ items }: { items: Testimonial[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const counts = Object.fromEntries(testimonialServices.map((s) => [s, items.filter((t) => t.service === s).length]));
  const options: Filter[] = ["All", ...testimonialServices.filter((s) => counts[s]! > 0)];
  const showFilters = items.length >= 4 && options.length > 2;
  const visible = filter === "All" ? items : items.filter((t) => t.service === filter);

  return (
    <div>
      {showFilters && (
        <div role="group" aria-label="Filter testimonials by service" className="flex flex-wrap gap-2">
          {options.map((o) => {
            const active = filter === o;
            return (
              <button
                key={o}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(o)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/40"
                }`}
              >
                {o}
                <span className={`text-xs tabular-nums ${active ? "text-white/70" : "text-muted"}`}>
                  {o === "All" ? items.length : counts[o]}
                </span>
              </button>
            );
          })}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "testimonial" : "testimonials"}
        {filter !== "All" && ` about ${filter.toLowerCase()}`}.
      </p>
      <ul className={`grid gap-5 md:grid-cols-2 lg:grid-cols-3 ${showFilters ? "mt-8" : ""}`}>
        {visible.map((t) => (
          <li key={t.id}>
            <TestimonialCard t={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}
