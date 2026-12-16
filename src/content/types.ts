// Content model shared by the local seed content and the Sanity CMS.
// Keep this file free of runtime imports: scripts/seed-sanity.ts imports it under plain Node.

/** Local image reference: `key` is a path in src/assets/images without extension. */
export type ImageRef = { key: string; alt: string };

export type Spec = { label: string; value: string };

export type ImportCategorySlug = "vehicles" | "raw-materials" | "construction-materials" | "home-office";

export type ProductSeed = {
  slug: string;
  name: string;
  category: ImportCategorySlug;
  summary: string;
  image: ImageRef;
  specs: Spec[];
  highlights?: string[];
  featured?: boolean;
};

export type ProjectType = "Residential" | "Commercial" | "Public space";

export type ProjectSeed = {
  slug: string;
  name: string;
  type: ProjectType;
  scope: string;
  location: string;
  client: string;
  contractor: string;
  consultant: string;
  /** ISO date (yyyy-mm-dd or yyyy-mm) */
  completed: string;
  image: ImageRef;
  summary: string;
};

export type NewsSeed = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  image: ImageRef;
};

export type TeamGroup = "Leadership" | "Construction" | "Trading";

export type TeamMemberSeed = {
  name: string;
  role: string;
  group: TeamGroup;
  image: ImageRef;
  bio?: string;
};

export type DocumentCategory = "Trade licences" | "Tax registration" | "Certificates of competence";

export type LegalDocumentSeed = {
  title: string;
  category: DocumentCategory;
  description?: string;
  image: ImageRef;
};

/** A scanned reference letter (shown as an image with a lightbox). */
export type ReferenceLetterSeed = {
  title: string;
  from?: string;
  image: ImageRef;
};

export type TestimonialService = "Import" | "Export" | "Construction";
export const testimonialServices: TestimonialService[] = ["Import", "Export", "Construction"];

/** A written client testimonial. */
export type TestimonialSeed = {
  /** Stable identifier: the Sanity document id, or a local slug. */
  id: string;
  quote: string;
  name: string;
  role?: string;
  company: string;
  location?: string;
  service: TestimonialService;
  /** Optional portrait; without one an initials avatar is shown. */
  photo?: ImageRef;
  /** Shown on the home page. */
  featured?: boolean;
  /**
   * Placeholder content for development and previews. Sample testimonials are never shown on the
   * production site (see `showSampleContent` in src/lib/content.ts).
   */
  sample?: boolean;
};
