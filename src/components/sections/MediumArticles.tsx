import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { mediumArticles as fallbackArticles } from "@/data/portfolioData";

interface RssArticle {
  guid?: string;
  link: string;
  title: string;
  description: string;
  pubDate: string;
  categories?: string[];
}

async function getMediumArticles(): Promise<RssArticle[]> {
  try {
    const res = await fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@connect2saurav",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) {
      throw new Error(`Medium feed returned ${res.status}`);
    }
    const data = await res.json();
    if (Array.isArray(data?.items) && data.items.length > 0) {
      return data.items.slice(0, 4);
    }
  } catch {
    // Fall back to curated static articles if rss2json is unavailable
  }

  return fallbackArticles.map((article) => ({
    guid: article.id,
    link: article.url,
    title: article.title,
    description: article.excerpt,
    pubDate: article.date,
    categories: [article.category],
  }));
}

export async function MediumArticles() {
  const articles = await getMediumArticles();

  return (
    <section
      className="border-t border-border px-6 py-24 lg:px-8"
      aria-labelledby="articles-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Writing
          </p>
          <h2
            id="articles-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Latest Articles
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {articles.map((article) => {
            const parsedDate = Date.parse(article.pubDate);
            const displayDate = Number.isNaN(parsedDate)
              ? article.pubDate
              : new Date(parsedDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });

            return (
              <a
                key={article.guid ?? article.link}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
                aria-label={`Read article: ${article.title}`}
              >
                <div
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 transition-transform duration-500 group-hover:scale-150"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    {article.categories?.slice(0, 3).map((category) => (
                      <Badge variant="outline" key={category}>
                        {category}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {article.description.replace(/<[^>]+>/g, "")}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {displayDate}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
