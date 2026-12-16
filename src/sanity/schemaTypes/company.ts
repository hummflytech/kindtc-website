import { defineField, defineType } from "sanity";
import { imageWithAlt, orderField } from "./shared";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "group",
      title: "Team",
      type: "string",
      options: { list: ["Leadership", "Construction", "Trading"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "bio", title: "Short bio", type: "text", rows: 4 }),
    imageWithAlt("image", "Portrait"),
    orderField,
  ],
  preview: { select: { title: "name", subtitle: "role", media: "image" } },
});

export const legalDocument = defineType({
  name: "legalDocument",
  title: "Licence / certificate",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Trade licences", "Certificates of competence", "Tax registration"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Caption", type: "string" }),
    imageWithAlt("image", "Scan"),
    orderField,
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});

export const referenceLetter = defineType({
  name: "referenceLetter",
  title: "Reference letter",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", initialValue: "Reference letter", validation: (r) => r.required() }),
    defineField({ name: "from", title: "From (name, company)", type: "string" }),
    imageWithAlt("image", "Letter scan"),
    orderField,
  ],
  preview: { select: { title: "from", subtitle: "title", media: "image" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      description: "The client's own words. Only publish quotes the client has approved. 1 to 3 sentences work best.",
      validation: (r) => r.required().min(40).max(420),
    }),
    defineField({ name: "name", title: "Client name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Job title", type: "string" }),
    defineField({ name: "company", title: "Company or organisation", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "City / country", type: "string" }),
    defineField({
      name: "service",
      title: "Service",
      type: "string",
      options: { list: ["Import", "Export", "Construction"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "photo",
      title: "Portrait (optional)",
      type: "image",
      options: { hotspot: true },
      description: "Without a photo, the client's initials are shown.",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string", initialValue: "Portrait of the client" })],
    }),
    defineField({
      name: "featured",
      title: "Show on the home page",
      type: "boolean",
      initialValue: false,
      description: "Up to three featured testimonials appear on the home page.",
    }),
    defineField({
      name: "sample",
      title: "Sample / placeholder",
      type: "boolean",
      initialValue: false,
      description: "Sample testimonials appear on previews only, never on the live site.",
    }),
    orderField,
  ],
  orderings: [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { name: "name", company: "company", service: "service", sample: "sample", media: "photo" },
    prepare: ({ name, company, service, sample, media }) => ({
      title: `${sample ? "[Sample] " : ""}${name ?? "Unnamed"}`,
      subtitle: [company, service].filter(Boolean).join(" · "),
      media,
    }),
  },
});
