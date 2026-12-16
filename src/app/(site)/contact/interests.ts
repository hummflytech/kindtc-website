export const INTERESTS = ["Import", "Export", "Construction", "Consulting", "Real Estate", "Other"] as const;
export type Interest = (typeof INTERESTS)[number];
