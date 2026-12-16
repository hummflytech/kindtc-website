// Copies the bundled content (src/content) and images into a Sanity dataset.
// Safe to re-run: documents use deterministic IDs and are replaced, images are de-duplicated by Sanity.
//
// Usage (Node 22.18+ runs TypeScript directly):
//   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx SANITY_WRITE_TOKEN=sk... node scripts/seed-sanity.ts
import { createReadStream } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { legalDocuments, news, referenceLetters, team, testimonials } from "../src/content/company.ts";
import { products } from "../src/content/products.ts";
import { projects } from "../src/content/projects.ts";
import type { ImageRef } from "../src/content/types.ts";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN (an Editor token from sanity.io/manage).");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2026-01-01",
  token,
  useCdn: false,
});

const uploaded = new Map<string, string>();
async function image(ref: ImageRef) {
  let assetId = uploaded.get(ref.key);
  if (!assetId) {
    const file = path.resolve("src/assets/images", `${ref.key}.webp`);
    const asset = await client.assets.upload("image", createReadStream(file), { filename: `${path.basename(ref.key)}.webp` });
    assetId = asset._id;
    uploaded.set(ref.key, assetId);
  }
  return { _type: "image", alt: ref.alt, asset: { _type: "reference", _ref: assetId } };
}

const slug = (current: string) => ({ _type: "slug", current });
const key = (i: number) => `k${i}`;

const docs: Record<string, unknown>[] = [];

for (const p of products) {
  docs.push({
    _id: `product.${p.slug}`,
    _type: "product",
    name: p.name,
    slug: slug(p.slug),
    category: p.category,
    featured: p.featured ?? false,
    summary: p.summary,
    highlights: p.highlights ?? [],
    specs: p.specs.map((s, i) => ({ _key: key(i), _type: "spec", ...s })),
    image: await image(p.image),
  });
}
for (const p of projects) {
  const { image: img, slug: s, completed, ...rest } = p;
  docs.push({
    _id: `project.${s}`,
    _type: "project",
    ...rest,
    slug: slug(s),
    completed: completed.length === 7 ? `${completed}-01` : completed,
    image: await image(img),
  });
}
for (const n of news) {
  docs.push({
    _id: `newsPost.${n.slug}`,
    _type: "newsPost",
    title: n.title,
    slug: slug(n.slug),
    date: n.date,
    excerpt: n.excerpt,
    image: await image(n.image),
    body: n.body.map((text, i) => ({
      _key: key(i),
      _type: "block",
      style: "normal",
      markDefs: [],
      children: [{ _key: `${key(i)}s`, _type: "span", text, marks: [] }],
    })),
  });
}
for (const [i, m] of team.entries()) {
  docs.push({ _id: `teamMember.${i}`, _type: "teamMember", name: m.name, role: m.role, group: m.group, bio: m.bio, order: i, image: await image(m.image) });
}
for (const [i, d] of legalDocuments.entries()) {
  docs.push({ _id: `legalDocument.${i}`, _type: "legalDocument", title: d.title, category: d.category, description: d.description, order: i, image: await image(d.image) });
}
for (const [i, l] of referenceLetters.entries()) {
  docs.push({ _id: `referenceLetter.${i}`, _type: "referenceLetter", title: l.title, from: l.from, order: i, image: await image(l.image) });
}
for (const [i, t] of testimonials.entries()) {
  const { id, photo, ...fields } = t;
  docs.push({ _id: `testimonial.${id}`, _type: "testimonial", ...fields, order: i, ...(photo ? { photo: await image(photo) } : {}) });
}

const tx = client.transaction();
for (const d of docs) tx.createOrReplace(d as { _id: string; _type: string });
await tx.commit();
console.log(`Seeded ${docs.length} documents and ${uploaded.size} images into ${projectId}.`);
