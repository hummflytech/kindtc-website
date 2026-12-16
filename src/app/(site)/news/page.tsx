import type { Metadata } from "next";
import { NewsCard } from "@/components/cards";
import { CtaBand, PageHero } from "@/components/ui";
import { getNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "News",
  description: "Company news and announcements from Kind Trading & Construction.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const posts = await getNews();
  return (
    <>
      <PageHero
        eyebrow="News"
        title="News from the group"
        intro="Announcements, new ventures and milestones."
        crumbs={[{ name: "News", href: "/news" }]}
      />
      <section className="container-x grid gap-12 py-20 sm:py-24">
        {posts.length === 0 ? <p className="text-muted">No news yet. Check back soon.</p> : posts.map((p) => <NewsCard key={p.slug} post={p} />)}
      </section>
      <CtaBand />
    </>
  );
}
