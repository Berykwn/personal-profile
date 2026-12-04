"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";

/**
 * A small certificate preview that opens full size in a native <dialog>
 * (Esc, focus trap and backdrop come for free). Click anywhere to close.
 */
export default function CertThumb({ src, label }: { src: StaticImageData; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`View certificate: ${label}`}
        title="View certificate"
        className="group/cert relative shrink-0 w-[88px] md:w-[104px] aspect-[1.414] overflow-hidden rounded-md border border-line bg-white shadow-sm transition-all duration-300 hover:border-line-strong hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Image src={src} alt="" fill sizes="104px" className="object-cover" />
        <span className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover/cert:opacity-100 transition-opacity">
          <span className="mb-1.5 text-[10px] font-mono text-white">View ↗</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        aria-label={`Certificate: ${label}`}
        className="m-auto max-w-[min(92vw,1100px)] max-h-[90svh] bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[rise_0.3s_cubic-bezier(0.2,0.7,0.2,1)_both] cursor-zoom-out"
      >
        <Image
          src={src}
          alt={`Certificate: ${label}`}
          sizes="(max-width: 1200px) 92vw, 1100px"
          quality={90}
          className="w-auto h-auto max-w-full max-h-[85svh] rounded-lg shadow-2xl"
        />
        <p className="mt-2 text-center text-[11px] font-mono text-white/70">
          {label} · click or Esc to close
        </p>
      </dialog>
    </>
  );
}
