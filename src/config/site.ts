/**
 * Toutes les infos du restaurant sont ici.
 * Un champ à `null` (ou une liste vide) n'est affiché nulle part :
 * ni sur la page, ni dans les données envoyées à Google.
 */

type Address = { street: string; postalCode: string; city: string };

type OpeningHours = {
  /** Texte affiché, ex. "Lundi au vendredi" */
  label: string;
  /** Jours au format schema.org, ex. ["Monday", "Tuesday"] */
  days: string[];
  /** Format 24 h, ex. "11:00" */
  opens: string;
  closes: string;
};

type SiteConfig = {
  url: string | null;
  name: string;
  title: string;
  description: string;
  /** Page du restaurant sur Uber Eats */
  orderUrl: string;
  /** Format international, ex. "+33123456789" */
  phone: string | null;
  address: Address | null;
  /** Comment venir : titre et texte de la section « Nous trouver » */
  access: { title: string; text: string } | null;
  openingHours: OpeningHours[];
  /** Ce que le client a confirmé, ex. ["sur place", "à emporter", "viande halal"] */
  services: string[];
  /** Instagram, TikTok, fiche Google… : en pied de page, et signalés à Google */
  profiles: { label: string; url: string }[];
};

export const site: SiteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || null,
  name: "Quai’Z Street Food",
  // Titre et description de l'accueil dans Google : 60 et 155 caractères au plus.
  // Ceux des pages kebab, tacos… sont dans src/config/specialties.ts.
  title: "Quai’Z, fast-food à Cholet : kebab, tacos, burgers, pizzas",
  description:
    "Kebab, Berliner, tacos, smash burgers, pizzas et riz crousty à Cholet, à deux minutes à pied de la gare ou livrés chez toi par Uber Eats",
  // À REMPLACER par le lien direct du restaurant : ceci est l'accueil d'Uber Eats.
  orderUrl: "https://www.ubereats.com/fr",
  phone: null,
  // Adresse du registre officiel des entreprises (SIRET 132 275 124 00015).
  // À CONFIRMER avec le client, et ajouter le numéro : elle doit être écrite
  // exactement pareil ici, sur la fiche Google et dans les annuaires.
  address: {
    street: "Place du 77e Régiment d’Infanterie",
    postalCode: "49300",
    city: "Cholet",
  },
  access: {
    title: "À côté de la gare de Cholet",
    text: "Deux minutes à pied en sortant du train, et un parking sur la place si tu viens en voiture de La Séguinière, du May-sur-Èvre ou de Maulévrier",
  },
  openingHours: [],
  services: [],
  profiles: [],
};
