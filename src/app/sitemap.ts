import type { MetadataRoute } from "next";
import { hobbiesDetailData, projects, siteConfig } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, priority: 0.8 },
    { url: `${baseUrl}/projects`, lastModified: now, priority: 0.9 },
    { url: `${baseUrl}/resume`, lastModified: now, priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: now,
    priority: 0.7,
  }));

  const hobbyRoutes: MetadataRoute.Sitemap = hobbiesDetailData.map((hobby) => ({
    url: `${baseUrl}/hobbies/${hobby.id}`,
    lastModified: now,
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes, ...hobbyRoutes];
}
