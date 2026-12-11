"use client";

import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ImageIcon,
  KeyRound,
  Layers,
  Target,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { ImagePreviewModal } from "@/components/ui/ImagePreviewModal";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { type ProjectItem } from "@/data/portfolioData";
import { gsap, registerScrollTrigger } from "@/hooks/useScrollTrigger";

interface ProjectDetailProps {
  project: ProjectItem;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);

  const viewableScreenshots = useMemo(
    () =>
      (project.screenshots ?? []).filter(
        (shot) => !shot.src.includes("placeholder-")
      ),
    [project.screenshots]
  );

  useGSAP(
    () => {
      registerScrollTrigger();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.fromTo(
        heroRef.current,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }
      );

      gsap.fromTo(
        contentRef.current?.children ?? [],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.2,
          ease: "power3.out",
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <article ref={sectionRef}>
      <div
        ref={heroRef}
        className="relative h-[50vh] min-h-[380px] w-full overflow-hidden"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div ref={contentRef} className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="accent">{project.category}</Badge>
          <span className="text-sm text-muted-foreground">{project.year}</span>
          <span className="text-sm text-muted-foreground">·</span>
          <span className="text-sm text-muted-foreground">{project.role}</span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">{project.info}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              View Live Project
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
          )}
        </div>

        {project.demoCredentials && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm">
            <KeyRound
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-foreground">Demo Access</p>
              <p className="mt-1 text-muted-foreground">
                {project.demoCredentials.note}
              </p>
              {(project.demoCredentials.username ||
                project.demoCredentials.password) && (
                <p className="mt-2 font-mono text-xs text-foreground">
                  {project.demoCredentials.username &&
                    `User: ${project.demoCredentials.username} `}
                  {project.demoCredentials.password &&
                    `· Pass: ${project.demoCredentials.password}`}
                </p>
              )}
            </div>
          </div>
        )}

        <ul
          className="mt-10 flex flex-wrap gap-2"
          aria-label="Technologies used"
        >
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-12 space-y-12 border-t border-border pt-12">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="text-2xl font-semibold text-foreground"
            >
              Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </section>

          {project.problem && (
            <section aria-labelledby="problem-heading">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2
                  id="problem-heading"
                  className="text-2xl font-semibold text-foreground"
                >
                  Problem &amp; Constraints
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.problem}
              </p>
            </section>
          )}

          {project.architecture && project.architecture.length > 0 && (
            <section aria-labelledby="architecture-heading">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2
                  id="architecture-heading"
                  className="text-2xl font-semibold text-foreground"
                >
                  Architecture &amp; Key Decisions
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                {project.architecture.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.outcomes && project.outcomes.length > 0 && (
            <section aria-labelledby="outcomes-heading">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                <h2
                  id="outcomes-heading"
                  className="text-2xl font-semibold text-foreground"
                >
                  Outcomes &amp; Impact
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                {project.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <section aria-labelledby="screenshots-heading">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2
                  id="screenshots-heading"
                  className="text-2xl font-semibold text-foreground"
                >
                  Screenshots &amp; Walkthrough
                </h2>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {project.screenshots.map((shot, index) => {
                  const isMissingAsset = shot.src.includes("placeholder-");
                  const viewableIdx = viewableScreenshots.findIndex(
                    (s) => s.src === shot.src && s.alt === shot.alt
                  );

                  return (
                    <figure
                      key={`${shot.alt}-${index}`}
                      className="overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
                    >
                      {isMissingAsset ? (
                        <div className="flex aspect-video flex-col items-center justify-center border-b border-dashed border-border bg-muted/40 p-6 text-center">
                          <ImageIcon
                            className="h-8 w-8 text-muted-foreground"
                            aria-hidden="true"
                          />
                          <p className="mt-2 text-xs font-medium text-foreground">
                            Screenshot Placeholder
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                            public{shot.src}
                          </p>
                        </div>
                      ) : (
                        <button
                          type="button"
                          data-cursor="image"
                          onClick={() => {
                            setPreviewIndex(Math.max(0, viewableIdx));
                            setPreviewOpen(true);
                          }}
                          aria-label={`View full size: ${shot.alt}`}
                          className="group relative block aspect-video w-full overflow-hidden bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, 50vw"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                              <ZoomIn
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              View Full Size
                            </span>
                          </div>
                        </button>
                      )}
                      {shot.caption && (
                        <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>

              <ImagePreviewModal
                images={viewableScreenshots}
                initialIndex={previewIndex}
                open={previewOpen}
                onClose={() => setPreviewOpen(false)}
              />
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
