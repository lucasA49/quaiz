import { site } from "@/config/site";
import { specialties } from "@/config/specialties";

/** Liens du menu, en haut de chaque page. */
export const navigation = [
  ...specialties.map(({ slug, label }) => ({ href: `/${slug}`, label })),
  ...(site.address ? [{ href: "#infos", label: "Nous trouver" }] : []),
];
