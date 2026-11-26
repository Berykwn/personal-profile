"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";
import portrait from "../../public/profile-picture.png";

const MAX_TILT = 8; // degrees

/**
 * Hero portrait: grayscale at rest; on hover it turns to color, zooms slightly,
 * and tilts in 3D toward the cursor. Tilt is skipped for reduced motion / touch.
 */
export default function Portrait() {
  const reduce = useReducedMotion();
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
    <figure className="hidden lg:block group [perspective:900px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY }}
        className="relative overflow-hidden rounded-2xl border border-line aspect-[4/5] shadow-sm group-hover:shadow-xl transition-shadow duration-500 will-change-transform"
      >
        <Image
          src={portrait}
          alt="AI-generated illustration of Berry Kurniawan working on a laptop"
          fill
          sizes="260px"
          priority
          placeholder="blur"
          className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-700 ease-out"
        />
      </motion.div>
      <figcaption className="mt-3 text-[11.5px] font-mono text-subtle text-right">
        <span className="group-hover:hidden">hover me</span>
        <span className="hidden group-hover:inline">hi 👋 — Lahat, South Sumatera</span>
      </figcaption>
    </figure>
  );
}
