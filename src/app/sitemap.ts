import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { specialties } from "@/config/specialties";

const paths = ["/", ...specialties.map(({ slug }) => `/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = site;
  if (!url) return [];
  return paths.map((path) => ({ url: `${url}${path}` }));
}
