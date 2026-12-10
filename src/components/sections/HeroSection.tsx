"use client";

import { useGSAP } from "@gsap/react";
import { ArrowDown, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { buttonVariants } from "@/components/ui/Button";
import { siteConfig } from "@/data/portfolioData";
import { gsap, registerScrollTrigger } from "@/hooks/useScrollTrigger";
import { useSplitTextAnimation } from "@/hooks/useSplitTextAnimation";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const { containerRef: titleRef, chars } = useSplitTextAnimation(
    siteConfig.name,
    { stagger: 0.025, delay: 0.05, duration: 0.55 }
  );

  useGSAP(
    () => {
      registerScrollTrigger();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.2, ease: "power3.out" }
      );

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.3, ease: "power3.out" }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-12 pt-32 sm:px-6 md:pb-16 md:pt-24"
      aria-labelledby="hero-heading"
    >
      <div
        className="grid-accent absolute inset-0 opacity-75 dark:opacity-55"
        aria-hidden="true"
      />
      <div
        className="hero-aura pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent sm:text-sm sm:tracking-[0.2em]">
          {siteConfig.title}
        </p>

        <h1
          id="hero-heading"
          aria-label={siteConfig.name}
          className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span
            ref={titleRef}
            aria-hidden="true"
            className="inline-flex flex-wrap justify-center gap-x-[0.05em]"
          >
            {chars.map((char, i) => (
              <span
                key={`${char}-${i}`}
                data-char
                className="inline-block"
                style={{ perspective: "600px" }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-xl"
        >
          {siteConfig.tagline}
        </p>

        <div
          ref={ctaRef}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-4"
        >
          <Link
            href="/projects"
            className={buttonVariants({
              size: "md",
              className: "sm:h-14 sm:px-8 sm:text-base",
            })}
          >
            View Projects
          </Link>
          <Link
            href="/resume"
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className: "sm:h-14 sm:px-8 sm:text-base",
            })}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </Link>
          <Link
            href="/#contact"
            className={buttonVariants({
              variant: "outline",
              size: "md",
              className: "sm:h-14 sm:px-8 sm:text-base",
            })}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-10 md:mt-14" aria-hidden="true">
        <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </div>
    </section>
  );
}
