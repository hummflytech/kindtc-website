"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "./src/lib/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "kindtc",
  title: "Kind Trading & Construction",
  basePath: "/studio",
  projectId: sanityProjectId || "unconfigured",
  dataset: sanityDataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("product").title("Import products"),
            S.documentTypeListItem("project").title("Construction projects"),
            S.documentTypeListItem("newsPost").title("News"),
            S.divider(),
            S.documentTypeListItem("teamMember").title("Team"),
            S.documentTypeListItem("legalDocument").title("Licences & certificates"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
            S.documentTypeListItem("referenceLetter").title("Reference letters"),
          ]),
    }),
    visionTool({ defaultApiVersion: sanityApiVersion }),
  ],
});
