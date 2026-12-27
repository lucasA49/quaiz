import { site } from "@/config/site";

type Props = {
  /** Page de spécialité ; sans elle, il s'agit de l'accueil */
  page?: { slug: string; label: string };
};

/**
 * Données schema.org, lues par Google et invisibles pour le visiteur. Elles ne
 * contiennent que ce qui est renseigné dans src/config/site.ts : le restaurant dès
 * qu'il a son adresse postale, le reste dès que le site a son adresse web.
 */
export function StructuredData({ page }: Props) {
  const { url, name, description, address, phone, openingHours, services, profiles } = site;
  const alternateName = ["Quai’Z", "Le Quai’Z"];
  const graph: object[] = [];

  if (url && !page)
    graph.push({ "@type": "WebSite", name, alternateName, url: `${url}/`, inLanguage: "fr" });

  if (address)
    graph.push({
      "@type": ["Restaurant", "FastFoodRestaurant"],
      name,
      alternateName,
      description,
      servesCuisine: [
        "Kebab",
        "Tacos",
        "Burger",
        "Pizza",
        ...(services.some((service) => /halal/i.test(service)) ? ["Halal"] : []),
      ],
      priceRange: "€",
      ...(url && {
        "@id": `${url}/#restaurant`,
        url: `${url}/`,
        image: `${url}/opengraph-image.jpg`,
        menu: `${url}/#carte`,
      }),
      ...(phone && { telephone: phone }),
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        postalCode: address.postalCode,
        addressLocality: address.city,
        addressCountry: "FR",
      },
      ...(openingHours.length > 0 && {
        openingHoursSpecification: openingHours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
      }),
      ...(profiles.length > 0 && { sameAs: profiles.map((profile) => profile.url) }),
    });

  // Chemin « Accueil › Kebab », affiché par Google à la place de l'adresse de la page
  if (url && page)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${url}/` },
        { "@type": "ListItem", position: 2, name: page.label, item: `${url}/${page.slug}` },
      ],
    });

  if (graph.length === 0) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
