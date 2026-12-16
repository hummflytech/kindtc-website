import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { StaticImageData } from "next/image";
import { images, type ImageKey } from "@/assets/registry";
import { products as localProducts } from "@/content/products";
import { projects as localProjects } from "@/content/projects";
import {
  legalDocuments as localDocs,
  news as localNews,
  referenceLetters as localLetters,
  team as localTeam,
  testimonials as localTestimonials,
} from "@/content/company";
import type {
  ImageRef,
  ImportCategorySlug,
  LegalDocumentSeed,
  NewsSeed,
  ProductSeed,
  ProjectSeed,
  ReferenceLetterSeed,
  TeamMemberSeed,
  TestimonialSeed,
} from "@/content/types";
import { sanityClient } from "./sanity/client";
import { sanityEnabled } from "./sanity/env";

/** An image ready for next/image: a static import (local) or a Sanity CDN URL. */
export type Img = {
  src: StaticImageData | string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

type WithImg<T> = Omit<T, "image"> & { image: Img };
export type Product = WithImg<ProductSeed>;
export type Project = WithImg<ProjectSeed>;
export type NewsPost = WithImg<NewsSeed>;
export type TeamMember = WithImg<TeamMemberSeed>;
export type LegalDocument = WithImg<LegalDocumentSeed>;
export type ReferenceLetter = WithImg<ReferenceLetterSeed>;
export type Testimonial = Omit<TestimonialSeed, "photo"> & { photo?: Img };

export const CONTENT_TAG = "content";

/**
 * Whether placeholder content (`sample: true`) may be shown. Hidden on the production deployment so sample
 * quotes can never go live by accident; visible locally and on Vercel preview deployments.
 * Override with SHOW_SAMPLE_CONTENT=true|false.
 */
export const showSampleContent = process.env.SHOW_SAMPLE_CONTENT
  ? process.env.SHOW_SAMPLE_CONTENT === "true"
  : process.env.VERCEL_ENV !== "production";

export function localImage(ref: ImageRef): Img {
  const data = images[ref.key as ImageKey];
  if (!data) throw new Error(`Unknown image key "${ref.key}". Run scripts/gen-image-registry.mjs?`);
  return { src: data, alt: ref.alt, width: data.width, height: data.height, blurDataURL: data.blurDataURL };
}

function withLocalImage<T extends { image: ImageRef }>(item: T): WithImg<T> {
  return { ...item, image: localImage(item.image) };
}

// ---------- Sanity ----------

const imageProjection = (field: string) =>
  `${field}{ alt, "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height, "lqip": asset->metadata.lqip }`;
const IMAGE = imageProjection("image");

type SanityImage = { alt?: string; url: string; w: number; h: number; lqip?: string } | null;

function sanityImage(img: SanityImage, fallbackAlt: string): Img {
  if (!img?.url) return localImage({ key: "brand/kind-group-logo", alt: fallbackAlt });
  return { src: img.url, alt: img.alt || fallbackAlt, width: img.w, height: img.h, blurDataURL: img.lqip };
}

async function fromSanity<T extends { image: SanityImage }>(
  query: string,
  altField: (item: T) => string,
): Promise<(Omit<T, "image"> & { image: Img })[]> {
  const rows = await sanityClient.fetch<T[]>(query);
  return rows.map((r) => ({ ...r, image: sanityImage(r.image, altField(r)) }));
}

// ---------- Public API (cached; revalidated by /api/revalidate) ----------

export async function getProducts(category?: ImportCategorySlug): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  const all = sanityEnabled
    ? await fromSanity<Omit<ProductSeed, "image"> & { image: SanityImage }>(
        `*[_type == "product" && defined(slug.current)] | order(featured desc, name asc){
          "slug": slug.current, name, category, summary, featured, highlights, specs[]{label, value}, ${IMAGE} }`,
        (p) => p.name,
      )
    : localProducts.map(withLocalImage);
  return category ? all.filter((p) => p.category === category) : all;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  const all = sanityEnabled
    ? await fromSanity<Omit<ProjectSeed, "image"> & { image: SanityImage }>(
        `*[_type == "project" && defined(slug.current)] | order(completed desc){
          "slug": slug.current, name, type, scope, location, client, contractor, consultant, completed, summary, ${IMAGE} }`,
        (p) => p.name,
      )
    : localProjects.map(withLocalImage);
  return all;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getNews(): Promise<NewsPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  const all = sanityEnabled
    ? await fromSanity<Omit<NewsSeed, "image"> & { image: SanityImage }>(
        `*[_type == "newsPost" && defined(slug.current)] | order(date desc){
          "slug": slug.current, title, date, excerpt, "body": body[_type == "block"]{ "t": pt::text(@) }.t, ${IMAGE} }`,
        (p) => p.title,
      )
    : localNews.map(withLocalImage);
  return [...all].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNewsPost(slug: string): Promise<NewsPost | undefined> {
  return (await getNews()).find((p) => p.slug === slug);
}

export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  return sanityEnabled
    ? fromSanity<Omit<TeamMemberSeed, "image"> & { image: SanityImage }>(
        `*[_type == "teamMember"] | order(order asc){ name, role, group, bio, ${IMAGE} }`,
        (m) => `Portrait of ${m.name}`,
      )
    : localTeam.map(withLocalImage);
}

export async function getLegalDocuments(): Promise<LegalDocument[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  return sanityEnabled
    ? fromSanity<Omit<LegalDocumentSeed, "image"> & { image: SanityImage }>(
        `*[_type == "legalDocument"] | order(order asc){ title, category, description, ${IMAGE} }`,
        (d) => d.title,
      )
    : localDocs.map(withLocalImage);
}

export async function getReferenceLetters(): Promise<ReferenceLetter[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  return sanityEnabled
    ? fromSanity<Omit<ReferenceLetterSeed, "image"> & { image: SanityImage }>(
        `*[_type == "referenceLetter"] | order(order asc){ title, from, ${IMAGE} }`,
        (t) => t.title,
      )
    : localLetters.map(withLocalImage);
}

/** Written client testimonials, featured first. Sample entries are dropped unless `showSampleContent`. */
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);
  let all: Testimonial[];
  if (sanityEnabled) {
    type Row = Omit<TestimonialSeed, "photo"> & { photo: SanityImage };
    const rows = await sanityClient.fetch<Row[]>(
      `*[_type == "testimonial" && defined(quote) && defined(name) && defined(company)]
        | order(featured desc, order asc, _createdAt desc){
        "id": _id, quote, name, role, company, location, service, featured, sample, ${imageProjection("photo")} }`,
    );
    all = rows.map(({ photo, ...t }) => ({
      ...t,
      photo: photo?.url ? sanityImage(photo, `Portrait of ${t.name}`) : undefined,
    }));
  } else {
    all = localTestimonials.map(({ photo, ...t }) => ({ ...t, photo: photo ? localImage(photo) : undefined }));
    all.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }
  return showSampleContent ? all : all.filter((t) => !t.sample);
}
