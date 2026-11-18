import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, priority: 1, changeFrequency: "monthly" },
    { url: `${SITE_URL}/products`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${SITE_URL}/calculator`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${SITE_URL}/about`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${SITE_URL}/contact`, priority: 0.6, changeFrequency: "yearly" },
  ].map((p) => ({ ...p, lastModified: now }) as MetadataRoute.Sitemap[number]);

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...productPages];
}
