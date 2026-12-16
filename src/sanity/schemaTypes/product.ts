import { defineArrayMember, defineField, defineType } from "sanity";
import { imageWithAlt, slugFrom } from "./shared";

export const product = defineType({
  name: "product",
  title: "Import product",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    slugFrom("name"),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Vehicles", value: "vehicles" },
          { title: "Raw materials", value: "raw-materials" },
          { title: "Construction materials", value: "construction-materials" },
          { title: "Home & office", value: "home-office" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "featured", title: "Feature on the homepage", type: "boolean", initialValue: false }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (r) => r.required().max(240) }),
    imageWithAlt(),
    defineField({ name: "highlights", title: "Highlights", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({
      name: "specs",
      title: "Specifications",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "spec",
          fields: [
            defineField({ name: "label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "value", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "name", subtitle: "category", media: "image" } },
});
