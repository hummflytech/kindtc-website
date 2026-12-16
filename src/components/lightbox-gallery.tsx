"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { Img } from "@/lib/content";

export type GalleryItem = { title: string; caption?: string; image: Img };

/** Grid of document thumbnails that open in an accessible <dialog> lightbox. */
export function LightboxGallery({ items, aspect = "aspect-[3/4]" }: { items: GalleryItem[]; aspect?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      dlg.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((it, i) => (
          <li key={i} className="reveal">
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full text-left"
              aria-label={`Enlarge: ${it.title}`}
            >
              <span className={`relative block overflow-hidden rounded-2xl border border-line bg-white ${aspect}`}>
                <Image
                  src={it.image.src}
                  alt={it.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 transition group-hover:bg-ink/40">
                  <ZoomIn className="size-10 rounded-full bg-white p-2.5 text-ink opacity-0 transition group-hover:opacity-100" aria-hidden />
                </span>
              </span>
              <span className="mt-3 block text-sm font-semibold text-ink">{it.title}</span>
              {it.caption && <span className="block text-xs text-muted">{it.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox m-auto h-[92dvh] max-h-none w-[min(64rem,94vw)] max-w-none overflow-visible bg-transparent p-0"
        aria-label={current?.title ?? "Document viewer"}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 pb-3 text-white">
              <p className="font-medium">
                {current.title}
                <span className="ml-2 text-sm text-white/60">
                  {index! + 1} / {items.length}
                </span>
              </p>
              <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-white">
              <Image src={current.image.src} alt={current.image.alt} fill sizes="94vw" quality={85} className="object-contain p-2" />
            </div>
            <div className="flex justify-center gap-3 pt-3">
              <button type="button" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous">
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next">
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
