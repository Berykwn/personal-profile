"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image, { type StaticImageData } from "next/image";

type Slide = { src: StaticImageData; alt: string };

/**
 * A row of slide thumbnails; clicking one opens a carousel in a native
 * <dialog> (Esc, focus trap and backdrop for free). Arrows / ← → keys /
 * swipe move between slides; clicking the backdrop closes it.
 */
export default function ProjectGallery({ slides, name }: { slides: Slide[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const swipeX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  const onKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swipeX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-white cursor-pointer";

  return (
    <>
      <ul className="flex gap-2 overflow-x-auto snap-x pb-1 -mx-1 px-1 [scrollbar-width:none]">
        {slides.map((s, i) => (
          <li key={s.alt} className="snap-start shrink-0">
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`View slide ${i + 1} of ${slides.length}: ${s.alt}`}
              className="group/slide relative block w-[64px] md:w-[72px] aspect-[4/5] overflow-hidden rounded-md border border-line bg-white shadow-sm transition-all duration-300 hover:border-line-strong hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent cursor-zoom-in"
            >
              <Image src={s.src} alt="" fill sizes="72px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onKeyDown={onKey}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label={`${name} slides`}
        className="m-auto bg-transparent p-0 overflow-visible backdrop:bg-black/75 backdrop:backdrop-blur-sm open:animate-[rise_0.3s_cubic-bezier(0.2,0.7,0.2,1)_both]"
      >
        <div
          className="relative touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <Image
            key={index}
            src={slides[index].src}
            alt={slides[index].alt}
            sizes="(max-width: 700px) 92vw, 640px"
            quality={90}
            draggable={false}
            className="block w-auto h-auto max-w-[92vw] max-h-[82svh] rounded-lg shadow-2xl motion-safe:animate-[fade-in_0.25s_ease-out]"
          />
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={`${navBtn} left-2`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className={`${navBtn} right-2`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.alt}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono text-white/70" aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="text-[11px] font-mono text-white/70 hover:text-white cursor-pointer"
          >
            Esc ×
          </button>
        </div>
      </dialog>
    </>
  );
}
