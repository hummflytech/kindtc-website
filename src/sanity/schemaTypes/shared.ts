import { defineField } from "sanity";

/** Image with a required alt text: accessibility is enforced at the CMS level. */
export const imageWithAlt = (name = "image", title = "Image") =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    validation: (r) => r.required(),
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Describe the image for people using screen readers and for search engines.",
        validation: (r) => r.required().min(5),
      }),
    ],
  });

export const slugFrom = (source: string) =>
  defineField({
    name: "slug",
    title: "URL slug",
    type: "slug",
    options: { source, maxLength: 80 },
    validation: (r) => r.required(),
  });

export const orderField = defineField({
  name: "order",
  title: "Sort order",
  type: "number",
  description: "Lower numbers appear first.",
  initialValue: 100,
});
