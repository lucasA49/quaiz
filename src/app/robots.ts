import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Le noindex des préproductions est géré dans layout.tsx : les robots doivent
// pouvoir lire la page pour voir cette balise, donc rien n'est bloqué ici.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.url && { sitemap: `${site.url}/sitemap.xml` }),
  };
}
