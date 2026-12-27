import type { StaticImageData } from "next/image";
import baguetteTel from "@/assets/baguette-tel.jpg";
import baguetteLarge from "@/assets/baguette.jpg";
import brocheTel from "@/assets/broche-tel.jpg";
import brocheLarge from "@/assets/broche.jpg";

export type Visual = {
  alt: string;
  /** Même scène en deux cadrages : écran large et téléphone */
  wide: StaticImageData;
  phone: StaticImageData;
  /** Nom des vidéos dans /public/video, ex. "broche" */
  video: string;
  /** Taille et cadrage de la scène ; « cqw » et « cqh » se rapportent à son cadre */
  fit: string;
};

export const broche: Visual = {
  alt: "Broche de kebab dorée devant le grill",
  wide: brocheLarge,
  phone: brocheTel,
  video: "broche",
  fit: "size-full object-cover object-[75%_50%] sm:object-[100%_50%] large:object-[72%_50%]",
};

// Les bords de cette scène se fondent dans le noir de la page : elle est montrée
// entière, à la plus grande taille possible, sans que son cadre se voie.
export const baguette: Visual = {
  alt: "Baguette garnie de kebab, salade, tomate, oignons rouges et sauce blanche",
  wide: baguetteLarge,
  phone: baguetteTel,
  video: "baguette",
  fit: "m-auto aspect-[36/29] w-[min(100cqw,124cqh)] sm:aspect-auto sm:size-full sm:object-cover sm:object-right large:mr-0 large:aspect-[7/4] large:h-auto large:w-[min(100cqw,175cqh)] large:translate-x-[3%]",
};
