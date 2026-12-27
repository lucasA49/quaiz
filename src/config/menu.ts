/** Ce que le site met en avant. La carte complète est dans docs/carte.md. */

/** Familles de la carte, avec un mot sur ce qu'on y trouve. */
export const families: { name: string; text: string; href?: string }[] = [
  { name: "Kebabs", text: "Quai’Z du chef, Baguett’Z, Berliner", href: "/kebab-cholet" },
  { name: "Taco’Z", text: "Une, deux ou trois viandes", href: "/tacos-cholet" },
  { name: "Burger’Z", text: "Smash, chèvre miel, savoyard", href: "/smash-burger-cholet" },
  { name: "Pizza’Z", text: "Base tomate, barbecue ou crème", href: "/pizza-cholet" },
  { name: "Z-Box", text: "Pâtes curry, tandoori ou Quai’Z", href: "/crousty-cholet" },
  { name: "Crousty’Z", text: "Riz curry, tandoori ou Quai’Z", href: "/crousty-cholet" },
  { name: "Bowls", text: "Kebab ou Berliner", href: "/kebab-cholet" },
  { name: "Assiettes", text: "Poulet tandoori, cheese ou curry" },
  { name: "Tex-Mex", text: "Wraps, nuggets, mozzarella sticks" },
  { name: "Frites", text: "Simples, cheddar ou crispy" },
  { name: "Menu enfant", text: "Nuggets ou cheese" },
];

/** Composition des Z-Box et Crousty’Z « à ta sauce ». */
export const composer = [
  { title: "Ta base", options: ["penne", "coquillettes", "fusilli", "riz"] },
  { title: "Ta viande", options: ["kebab", "poulet crispy"] },
  {
    title: "Ta sauce",
    options: ["algérienne", "blanche", "barbecue", "curry", "cheddar", "spicy"],
  },
];
