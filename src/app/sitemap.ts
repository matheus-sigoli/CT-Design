import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidade", "/termos"].map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" }));
}
