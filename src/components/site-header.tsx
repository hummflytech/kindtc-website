"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/images/brand/kind-group-logo.webp";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const baseId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state adjusted during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen ? "border-b border-white/10 bg-ink/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 py-3">
        <Link href="/" className="group flex items-center gap-3 text-white" aria-label={`${site.name}, home`}>
          <span className="grid size-11 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-white/20">
            <Image src={logo} alt="" className="size-10 object-contain" priority sizes="44px" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold tracking-tight">Kind</span>
            <span className="block text-[11px] tracking-[0.14em] text-white/70 uppercase">Trading &amp; Construction</span>
          </span>
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((group, i) => {
              const panelId = `${baseId}-panel-${i}`;
              const expanded = open === i;
              return (
                <li
                  key={group.href}
                  className="relative"
                  onMouseEnter={() => setOpen(i)}
                  onMouseLeave={() => setOpen((o) => (o === i ? null : o))}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : i)}
                    className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(group.href) ? "text-white" : "text-white/75 hover:text-white"
                    } ${expanded ? "bg-white/10" : ""}`}
                  >
                    {group.label}
                    {isActive(group.href) && (
                      <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold" aria-hidden />
                    )}
                    <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  <div
                    id={panelId}
                    hidden={!expanded}
                    className="absolute top-full left-1/2 w-[25rem] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2 shadow-2xl shadow-ink/30">
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className={`group/item flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-brand-50 ${
                                pathname === item.href ? "bg-brand-50" : ""
                              }`}
                            >
                              <span>
                                <span className="block text-sm font-semibold text-ink">{item.label}</span>
                                {item.description && <span className="block text-sm text-muted">{item.description}</span>}
                              </span>
                              <ArrowRight className="mt-0.5 size-4 shrink-0 text-brand opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100" aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={group.href}
                        className="mt-1 flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-ink-2"
                      >
                        {group.label === "Company" ? "About the group" : `All ${group.label.toLowerCase()} services`}
                        <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-600 sm:inline-flex"
          >
            Get a quote
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={`${baseId}-mobile`}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id={`${baseId}-mobile`}
        hidden={!mobileOpen}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          {nav.map((group) => (
            <details key={group.href} className="group border-b border-white/10 py-2" open={isActive(group.href)}>
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-display text-2xl font-semibold text-white">
                {group.label}
                <ChevronDown className="size-5 text-white/60 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <ul className="pb-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block rounded-lg px-3 py-2.5 text-white/80 hover:bg-white/5 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <Link
            href="/contact"
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 font-semibold text-ink"
          >
            Get a quote <ArrowRight className="size-4" aria-hidden />
          </Link>
          <div className="mt-6 grid gap-1 text-sm text-white/60">
            {site.phones.slice(0, 3).map((p) => (
              <a key={p.number} href={`tel:${p.number}`} className="hover:text-white">
                {p.label}: {p.display}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
