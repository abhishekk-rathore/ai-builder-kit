import type { MetadataRoute } from "next";

const routes = [
  "",
  "/toolkit",
  "/agents",
  "/prompts",
  "/checklists",
  "/tools",
  "/bonus",
  "/bonus/checklist",
  "/growth",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: route || "/",
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
