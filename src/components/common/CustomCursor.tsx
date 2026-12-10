"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "image";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setEnabled(isFinePointer && !prefersReducedMotion);
  }, []);

  useGSAP(
    () => {
      if (!enabled) return;

      const cursor = cursorRef.current;
      const ring = ringRef.current;
      if (!cursor || !ring) return;

      const moveRingX = gsap.quickTo(ring, "x", {
        duration: 0.18,
        ease: "power3.out",
      });
      const moveRingY = gsap.quickTo(ring, "y", {
        duration: 0.18,
        ease: "power3.out",
      });

      const onMouseMove = (e: MouseEvent) => {
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        moveRingX(e.clientX);
        moveRingY(e.clientY);
      };

      const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        if (target.closest('img, [data-cursor="image"]')) {
          setMode("image");
          return;
        }

        if (
          target.closest(
            '[data-cursor="interactive"], a, button, [role="button"], input, textarea'
          )
        ) {
          setMode("interactive");
          return;
        }

        setMode("default");
      };

      const onMouseLeaveWindow = () => {
        gsap.to([cursor, ring], { opacity: 0, duration: 0.2 });
      };

      const onMouseEnterWindow = () => {
        gsap.to([cursor, ring], { opacity: 1, duration: 0.2 });
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseover", onMouseOver, { passive: true });
      document.addEventListener("mouseleave", onMouseLeaveWindow);
      document.addEventListener("mouseenter", onMouseEnterWindow);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseover", onMouseOver);
        document.removeEventListener("mouseleave", onMouseLeaveWindow);
        document.removeEventListener("mouseenter", onMouseEnterWindow);
      };
    },
    { dependencies: [enabled] }
  );

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color] duration-150"
        style={{
          width:
            mode === "image" ? "10px" : mode === "interactive" ? "6px" : "8px",
          height:
            mode === "image" ? "10px" : mode === "interactive" ? "6px" : "8px",
          backgroundColor:
            mode === "image"
              ? "rgb(var(--cursor-image-fg))"
              : mode === "interactive"
                ? "rgb(var(--cursor-active))"
                : "rgb(var(--cursor-dot))",
        }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200"
        style={{
          width:
            mode === "image"
              ? "56px"
              : mode === "interactive"
                ? "48px"
                : "36px",
          height:
            mode === "image"
              ? "56px"
              : mode === "interactive"
                ? "48px"
                : "36px",
          borderColor:
            mode === "image"
              ? "rgb(var(--cursor-image-bg))"
              : mode === "interactive"
                ? "rgb(var(--cursor-active))"
                : "rgb(var(--cursor-ring) / 0.45)",
          backgroundColor:
            mode === "image"
              ? "rgb(var(--cursor-image-bg) / 0.2)"
              : mode === "interactive"
                ? "rgb(var(--cursor-active) / 0.08)"
                : "transparent",
        }}
        aria-hidden="true"
      />
    </>
  );
}
