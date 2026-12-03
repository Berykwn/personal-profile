"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useState, type MouseEvent, type PointerEvent } from "react";
import portrait from "../_assets/portrait.jpg";
import avatar from "../_assets/avatar.jpg";

const MAX_TILT = 8; // degrees
const ALT = "Berry Kurniawan in site safety gear — hard hat and reflective coveralls";

/** True when the click came from a touch/pen tap rather than a mouse. */
const isTap = (e: MouseEvent) => (e.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse";

/**
 * Hero portrait (lg+): grayscale at rest; on hover it turns to color, zooms
 * slightly, and tilts in 3D toward the cursor. On touch screens (e.g. tablets)
 * a tap toggles the same color state.
 */
export default function Portrait() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 150, damping: 15, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), spring);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <figure
      data-on={on}
      onClick={(e) => isTap(e) && setOn((v) => !v)}
      className="hidden lg:block group [perspective:900px]"
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY }}
        className="relative overflow-hidden rounded-2xl border border-line aspect-[4/5] shadow-sm group-hover:shadow-xl group-data-[on=true]:shadow-xl transition-shadow duration-500 will-change-transform"
      >
        <Image
          src={portrait}
          alt={ALT}
          fill
          sizes="260px"
          quality={90}
          priority
          placeholder="blur"
          className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.04] group-data-[on=true]:grayscale-0 group-data-[on=true]:scale-[1.04] transition-[filter,transform] duration-700 ease-out"
        />
      </motion.div>
      <figcaption className="mt-3 text-[11.5px] font-mono text-subtle text-right">
        <span className="group-hover:hidden group-data-[on=true]:hidden">
          <span className="touch:hidden">hover me</span>
          <span className="can-hover:hidden">tap me</span>
        </span>
        <span className="hidden group-hover:inline group-data-[on=true]:inline">hi 👋 — Lahat, South Sumatera</span>
      </figcaption>
    </figure>
  );
}

/**
 * Below lg the big portrait is hidden, so the small avatar next to the name
 * becomes the playful bit: tap it and it grows, turns to color, and waves.
 */
export function AvatarIntro() {
  const [on, setOn] = useState(false);

  return (
    <div className="flex items-center gap-3 mb-4 md:mb-5">
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        aria-label={on ? "Shrink portrait" : "Show portrait"}
        className={`lg:hidden relative shrink-0 cursor-pointer transition-all duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-line-strong focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
          on ? "w-32 h-40 rounded-2xl" : "w-11 h-11 rounded-full active:scale-90"
        }`}
      >
        <span className="absolute inset-0 overflow-hidden rounded-[inherit] border border-line">
          {/* Face crop while small, upper-body crop once expanded — crossfaded */}
          <Image
            src={avatar}
            alt=""
            fill
            sizes="44px"
            quality={90}
            priority
            className={`object-cover grayscale transition-opacity duration-500 ${on ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src={portrait}
            alt={on ? ALT : ""}
            fill
            sizes="128px"
            quality={90}
            placeholder="blur"
            className={`object-cover object-top transition-[filter,opacity] duration-700 ${
              on ? "opacity-100 grayscale-0" : "opacity-0 grayscale"
            }`}
          />
        </span>
        {/* Little wave badge hints that the avatar does something */}
        <span
          aria-hidden="true"
          className={`absolute -right-1 -bottom-1 w-5 h-5 flex items-center justify-center rounded-full bg-bg border border-line text-[11px] transition-opacity duration-300 ${
            on ? "opacity-0" : "opacity-100 motion-safe:animate-[wave_2.4s_ease-in-out_1s_2]"
          }`}
        >
          👋
        </span>
      </button>

      <p className="text-[14px] text-subtle tracking-[0.01em]">
        {on ? (
          <>
            hi 👋
            <br />
            <span className="text-fg-2">Berry Kurniawan</span> — Software Engineer from Lahat, South Sumatera
          </>
        ) : (
          "Berry Kurniawan — Software Engineer"
        )}
      </p>
    </div>
  );
}
