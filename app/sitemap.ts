import { MetadataRoute } from "next";
import { POSTS, SITE_URL } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date("2026-12-08"), changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/color-matcher`, lastModified: new Date("2026-12-08"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/blog`, lastModified: new Date("2026-12-08"), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: new Date("2026-03-15"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/author/aneel-haider`, lastModified: new Date("2026-11-16"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: new Date("2026-03-15"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/faq`, lastModified: new Date("2026-12-08"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/shirt-care`, lastModified: new Date("2026-12-11"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/shirt-size-calculator`, lastModified: new Date("2026-12-10"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides/shirt-fit-and-sizing`, lastModified: new Date("2026-12-10"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/guides/shirt-fabric-and-care`, lastModified: new Date("2026-12-10"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/disclaimer`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookie-policy`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/dmca`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/accessibility`, lastModified: new Date("2026-03-15"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate || post.date || "2026-03-15"),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...postRoutes];
}
