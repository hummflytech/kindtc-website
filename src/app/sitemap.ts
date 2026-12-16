import type { MetadataRoute } from "next";
import { importCategories } from "@/content/services";
import { getNews, getProducts, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

const staticRoutes = [
  "",
  "/import",
  "/export",
  "/export/coffee",
  "/export/gemstones",
  "/construction",
  "/construction/projects",
  "/construction/consulting",
  "/construction/real-estate",
  "/construction/maintenance",
  "/about",
  "/about/legal",
  "/about/testimonials",
  "/news",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, projects, news] = await Promise.all([getProducts(), getProjects(), getNews()]);
  const url = (p: string) => `${site.url}${p}`;
  return [
    ...staticRoutes.map((p) => ({ url: url(p), priority: p === "" ? 1 : 0.8 })),
    ...importCategories.map((c) => ({ url: url(`/import/${c.slug}`), priority: 0.7 })),
    ...products.map((p) => ({ url: url(`/import/${p.category}/${p.slug}`), priority: 0.6 })),
    ...projects.map((p) => ({ url: url(`/construction/projects/${p.slug}`), priority: 0.6 })),
    ...news.map((n) => ({ url: url(`/news/${n.slug}`), lastModified: n.date, priority: 0.5 })),
  ];
}
