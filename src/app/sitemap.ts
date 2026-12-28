import type { MetadataRoute } from "next";
import { projects, projectPath } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => projectPath(p.slug))].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
