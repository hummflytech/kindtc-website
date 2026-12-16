/**
 * Loading placeholders for routes that read URL params. They form the route's App Shell, which shows instantly on a
 * client navigation while the page content streams in. Pre-built pages ship their full HTML, so these are only
 * seen briefly during navigation or on the first visit to a page that wasn't pre-built.
 */
import type { ReactNode } from "react";

function Bar({ className = "" }: { className?: string }) {
  return <div className={`rounded-full bg-current/10 ${className}`} />;
}

function Loading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div role="status" aria-busy="true" className={`animate-pulse motion-reduce:animate-none ${className}`}>
      <span className="sr-only">Loading…</span>
      {children}
    </div>
  );
}

/** Matches PageHero plus a two-column body. */
export function HeroPageSkeleton() {
  return (
    <Loading>
      <section className="bg-ink pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
        <div className="container-x">
          <Bar className="h-3.5 w-48" />
          <Bar className="mt-10 h-3 w-24" />
          <Bar className="mt-6 h-12 w-3/4 max-w-xl sm:h-14" />
          <Bar className="mt-6 h-5 w-full max-w-lg" />
        </div>
      </section>
      <div className="container-x grid gap-12 py-24 text-ink lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="space-y-4">
          <Bar className="h-7 w-full" />
          <Bar className="h-7 w-11/12" />
          <Bar className="h-7 w-4/5" />
        </div>
        <div className="h-56 rounded-3xl border border-line bg-white" />
      </div>
    </Loading>
  );
}

/** Matches the full-bleed project hero. */
export function ProjectSkeleton() {
  return (
    <Loading>
      <section className="flex min-h-[85svh] items-end bg-ink pt-32 pb-16 text-white">
        <div className="container-x w-full">
          <Bar className="h-3.5 w-28" />
          <Bar className="mt-8 h-3 w-32" />
          <Bar className="mt-6 h-14 w-3/4 max-w-2xl" />
          <Bar className="mt-6 h-5 w-full max-w-xl" />
        </div>
      </section>
    </Loading>
  );
}

/** Matches the product page: image beside details. */
export function ProductSkeleton() {
  return (
    <Loading>
      <div className="h-18 bg-ink" />
      <section className="container-x py-12 text-ink sm:py-16">
        <Bar className="h-3.5 w-64" />
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-square rounded-3xl border border-line bg-white" />
          <div>
            <Bar className="h-3 w-24" />
            <Bar className="mt-5 h-11 w-4/5" />
            <Bar className="mt-6 h-5 w-full" />
            <Bar className="mt-3 h-5 w-5/6" />
            <div className="mt-10 h-48 rounded-2xl border border-line bg-white" />
          </div>
        </div>
      </section>
    </Loading>
  );
}

/** Matches a news article. */
export function ArticleSkeleton() {
  return (
    <Loading>
      <div className="h-18 bg-ink" />
      <div className="container-x max-w-3xl py-16 text-ink sm:py-20">
        <Bar className="h-3.5 w-24" />
        <Bar className="mt-10 h-3 w-32" />
        <Bar className="mt-4 h-12 w-full" />
        <Bar className="mt-6 h-6 w-4/5" />
        <div className="mt-10 aspect-[3/2] rounded-3xl bg-current/5" />
      </div>
    </Loading>
  );
}
