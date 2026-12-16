import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { breadcrumbJsonLd, JsonLd } from "@/components/json-ld";
import { CtaBand, formatDate } from "@/components/ui";
import { getNews, getNewsPost } from "@/lib/content";
import { site } from "@/lib/site";
import { ArticleSkeleton } from "@/components/skeletons";

export async function generateStaticParams() {
  return (await getNews()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getNewsPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/news/${p.slug}` },
    openGraph: { type: "article", publishedTime: p.date },
  };
}

// The URL params are read inside <Suspense> so client navigations can show the skeleton instantly (App Shell).
// Pre-built paths from generateStaticParams still ship their full HTML.
export default function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <NewsPostPageContent params={params} />
    </Suspense>
  );
}

async function NewsPostPageContent({ params }: Pick<PageProps<"/news/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getNewsPost(slug);
  if (!post) notFound();

  return (
    <>
      <div className="h-18 bg-ink" />
      <article className="container-x max-w-3xl py-16 sm:py-20">
        <Link href="/news" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All news
        </Link>
        <time dateTime={post.date} className="fade-up mt-10 block text-sm text-muted">{formatDate(post.date)}</time>
        <h1 className="fade-up-2 mt-3 text-4xl font-semibold sm:text-6xl">{post.title}</h1>
        <p className="fade-up-3 mt-6 text-xl text-muted">{post.excerpt}</p>
        <div className="fade-up-3 relative mt-10 aspect-[3/2] overflow-hidden rounded-3xl">
          <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 768px) 48rem, 100vw" placeholder={post.image.blurDataURL ? "blur" : "empty"} blurDataURL={post.image.blurDataURL} className="object-cover" />
        </div>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink/85">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>
      <CtaBand />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "News", href: "/news" },
            { name: post.title, href: `/news/${post.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: post.title,
            datePublished: post.date,
            description: post.excerpt,
            publisher: { "@id": `${site.url}/#organization` },
          },
        ]}
      />
    </>
  );
}
