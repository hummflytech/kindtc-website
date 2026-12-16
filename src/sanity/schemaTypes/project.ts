import { defineField, defineType } from "sanity";
import { imageWithAlt, slugFrom } from "./shared";

export const project = defineType({
  name: "project",
  title: "Construction project",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Project name", type: "string", validation: (r) => r.required() }),
    slugFrom("name"),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: { list: ["Residential", "Commercial", "Public space"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "scope", title: "Scope (e.g. G+3 residence, 500 m²)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "Location", type: "string", validation: (r) => r.required() }),
    defineField({ name: "client", title: "Client", type: "string" }),
    defineField({ name: "contractor", title: "Contractor", type: "string", initialValue: "Besufikad Solomon General Contractor" }),
    defineField({ name: "consultant", title: "Consultant", type: "string" }),
    defineField({ name: "completed", title: "Completion date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (r) => r.required() }),
    imageWithAlt(),
  ],
  orderings: [{ title: "Newest first", name: "completedDesc", by: [{ field: "completed", direction: "desc" }] }],
  preview: { select: { title: "name", subtitle: "scope", media: "image" } },
});
