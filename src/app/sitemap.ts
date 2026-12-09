import type { MetadataRoute } from "next";
import { projects } from "./data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.dillonmarinez.com", priority: 1 },
    ...projects.map((p) => ({
      url: `https://www.dillonmarinez.com/work/${p.id}`,
      priority: 0.8,
    })),
  ];
}
