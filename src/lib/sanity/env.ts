export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const sanityApiVersion = "2026-01-01";

/** When no Sanity project is configured, the site serves the bundled content in src/content. */
export const sanityEnabled = sanityProjectId.length > 0;
