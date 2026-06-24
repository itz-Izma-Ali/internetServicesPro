import type { MetadataRoute } from "next";

const base = "https://internetservicespro.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const sections = ["", "#services", "#packages", "#coverage", "#why-us", "#faq", "#contact"];
  return sections.map((s) => ({
    url: `${base}/${s}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: s === "" ? 1 : 0.7,
  }));
}
