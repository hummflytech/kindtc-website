import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { NewsPost, Product, Project } from "@/lib/content";
import { formatDate } from "./ui";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/import/${product.category}/${product.slug}`}
      className="group reveal flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
    >
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-line p-5">
        <h3 className="font-display text-lg font-semibold text-ink">{product.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{product.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
          View details <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/construction/projects/${project.slug}`}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white"
    >
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
        placeholder={project.image.blurDataURL ? "blur" : "empty"}
        blurDataURL={project.image.blurDataURL}
        className="-z-10 object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <span className="absolute top-5 left-5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md">
        {project.type}
      </span>
      <ArrowUpRight
        className="absolute top-5 right-5 size-9 rounded-full bg-white p-2 text-ink opacity-0 transition group-hover:opacity-100"
        aria-hidden
      />
      <h3 className="font-display text-2xl font-semibold">{project.name}</h3>
      <p className="mt-1 text-sm text-white/75">{project.scope}</p>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
        <MapPin className="size-3.5" aria-hidden /> {project.location} · {formatDate(project.completed, { year: "numeric" })}
      </p>
    </Link>
  );
}

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link href={`/news/${post.slug}`} className="group reveal grid gap-6 sm:grid-cols-[2fr_3fr] sm:items-center">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 640px) 40vw, 100vw"
          placeholder={post.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={post.image.blurDataURL}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <time dateTime={post.date} className="text-sm text-muted">{formatDate(post.date)}</time>
        <h3 className="mt-2 font-display text-2xl font-semibold text-ink group-hover:text-brand">{post.title}</h3>
        <p className="mt-2 text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}
