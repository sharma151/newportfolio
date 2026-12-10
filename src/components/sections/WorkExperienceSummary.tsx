import { ArrowUpRight, Briefcase } from "lucide-react";
import Link from "next/link";
import { educationExperience } from "@/data/portfolioData";

export function WorkExperienceSummary() {
  const workItems = educationExperience.filter(
    (item) =>
      !item.degree.toLowerCase().includes("school") &&
      !item.degree.toLowerCase().includes("b.tech")
  );

  return (
    <section
      className="border-t border-border px-6 py-20 lg:px-8"
      aria-labelledby="work-experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Experience
            </p>
            <h2
              id="work-experience-heading"
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Where I&apos;ve Worked
            </h2>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Full Experience &amp; Education
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-6">
          {workItems.map((item) => (
            <article
              key={`${item.title}-${item.year}`}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-accent">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.degree}
                    </h3>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    >
                      {item.title}
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
                <time className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {item.year}
                </time>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
