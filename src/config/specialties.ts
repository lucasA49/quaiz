import type { StaticImageData } from "next/image";
import burger from "@/assets/burger.webp";
import chevreMiel from "@/assets/burgers/chevre-miel.webp";
import chickenDouble from "@/assets/burgers/chicken-crispy-double.webp";
import chickenSimple from "@/assets/burgers/chicken-crispy-simple.webp";
import leMix from "@/assets/burgers/le-mix.webp";
import savoyard from "@/assets/burgers/savoyard.webp";
import smashDouble from "@/assets/burgers/smash-double.webp";
import smashSimple from "@/assets/burgers/smash-simple.webp";
import kebab from "@/assets/kebab.webp";
import berliner from "@/assets/berliner.webp";
import pizza from "@/assets/pizza.webp";
import tacos from "@/assets/tacos/gratine.webp";
import tacosL from "@/assets/tacos/l.webp";
import tacosM from "@/assets/tacos/m.webp";
import tacosXl from "@/assets/tacos/xl.webp";
import zbox from "@/assets/zbox.webp";
import { composer } from "@/config/menu";
import { formatChoices } from "@/lib/format";

export type MenuItem = {
  name: string;
  text?: string;
  /** Photos détourées ; plusieurs si la recette existe en plusieurs tailles, à nommer dans `label` */
  photos?: { image: StaticImageData; alt: string; label?: string }[];
};

/** Une taille d'un plat. Photos à la même échelle : plus le fichier est large, plus le plat est grand */
export type DishSize = { name: string; text: string; image: StaticImageData; alt: string };

/** Un titre, puis des recettes, ou les tailles d'un même plat de la plus petite à la plus grande */
type Group = { title: string } & (
  | { items: MenuItem[]; sizes?: never }
  | { sizes: DishSize[]; items?: never }
);

/**
 * Une page par spécialité : chacune répond à une recherche précise dans Google
 * (« kebab cholet », « tacos cholet gare »…). Les recettes viennent du panneau
 * du restaurant (docs/carte.md) : ne rien ajouter que le client n'ait confirmé.
 * Aucun point dans les textes affichés : une seule phrase par texte.
 */
export type Specialty = {
  /** Adresse de la page, à ne plus changer une fois le site en ligne */
  slug: string;
  /** Nom court, dans les menus */
  label: string;
  /** Titre dans Google : 60 caractères au plus */
  title: string;
  /** Texte sous le titre dans Google : 155 caractères au plus */
  description: string;
  /** Titre de la page, une entrée par ligne ; la dernière est « à Cholet » */
  heading: string[];
  intro: string;
  image: StaticImageData;
  alt: string;
  groups: Group[];
  /** Plat à mettre en avant, avec sa photo */
  feature?: { id: string; title: string; text: string; image: StaticImageData; alt: string };
  questions: { question: string; answer: string }[];
};

const delivery =
  "Oui, avec Uber Eats : entre ton adresse dans l’application et tu vois tout de suite si on livre chez toi";

export const specialties: Specialty[] = [
  {
    slug: "kebab-cholet",
    label: "Kebab",
    title: "Kebab et Berliner à Cholet, près de la gare | Quai’Z",
    description:
      "Kebab Quai’Z du chef, Baguett’Z ou Berliner en pain rond : ton kebab à Cholet, à deux minutes à pied de la gare ou livré par Uber Eats",
    heading: ["Kebab", "à Cholet"],
    intro: "Celui du chef, en baguette ou façon Berlin : trois kebabs, à deux minutes à pied de la gare",
    image: kebab,
    alt: "Kebab garni de viande tranchée, tomate, oignons rouges et sauce blanche",
    groups: [
      {
        title: "Nos kebabs",
        items: [
          { name: "Quai’Z du chef", text: "Le kebab signature de la maison" },
          {
            name: "Baguett’Z Kebab",
            text: "Le kebab tranché à la broche, servi dans une vraie baguette",
          },
          { name: "Berliner", text: "Le kebab façon Berlin, dans son pain rond" },
        ],
      },
      {
        title: "Le kebab autrement",
        items: [
          {
            name: "Bowl Kebab",
            text: "Kebab, tomate, salade, oignons, sauce blanche maison et frites",
          },
          {
            name: "Bowl Berliner",
            text: "Kebab, salade, tomate, roquette, sauce fromagère et oignons caramélisés",
          },
          {
            name: "Kebab Deluxe",
            text: "En pizza : sauce tomate, mozzarella, kebab, oignons rouges et sauce blanche maison",
          },
        ],
      },
    ],
    feature: {
      id: "berliner",
      title: "C’est quoi, un Berliner ?",
      text: "Le kebab comme on le mange à Berlin, mais à Cholet : de la viande tranchée à la broche, des crudités et de la sauce dans un pain rond",
      image: berliner,
      alt: "Berliner en pain rond au sésame, garni de kebab, chou rouge, tomate et sauce blanche",
    },
    questions: [
      {
        question: "Où manger un kebab près de la gare de Cholet ?",
        answer:
          "Chez Quai’Z, place du 77e Régiment d’Infanterie, à deux minutes à pied en sortant du train",
      },
      { question: "Je peux me faire livrer un kebab à Cholet ?", answer: delivery },
      {
        question: "Et si je veux du kebab dans un tacos ?",
        answer:
          "C’est l’une des six viandes au choix du Taco’Z, et elle va aussi dans les Z-Box et les Crousty’Z à composer",
      },
    ],
  },
  {
    slug: "tacos-cholet",
    label: "Tacos",
    title: "Tacos à Cholet, près de la gare : 1, 2 ou 3 viandes | Quai’Z",
    description:
      "Taco’Z à une, deux ou trois viandes, frites, sauce fromagère et cheddar : tes tacos à Cholet, à deux minutes à pied de la gare ou livrés par Uber Eats",
    heading: ["Tacos", "à Cholet"],
    intro:
      "Une tortilla, des frites, de la sauce fromagère, notre sauce signature, du cheddar et la viande de ton choix",
    image: tacos,
    alt: "Tacos gratiné au cheddar et marqué au grill, garni de frites, de viande et de sauce fromagère",
    groups: [
      {
        title: "Trois tailles",
        sizes: [
          {
            name: "M",
            text: "Une viande",
            image: tacosM,
            alt: "Petit tacos gratiné à une viande, frites et sauce fromagère",
          },
          {
            name: "L",
            text: "Deux viandes",
            image: tacosL,
            alt: "Tacos moyen gratiné à deux viandes, frites et sauce fromagère",
          },
          {
            name: "XL",
            text: "Trois viandes",
            image: tacosXl,
            alt: "Grand tacos gratiné à trois viandes, frites et sauce fromagère",
          },
        ],
      },
      {
        title: "Six viandes au choix",
        items: [
          { name: "Viande hachée" },
          { name: "Cordon bleu" },
          { name: "Nuggets" },
          { name: "Kebab" },
          { name: "Poulet curry" },
          { name: "Poulet tandoori" },
        ],
      },
    ],
    questions: [
      {
        question: "Il y a des frites dedans ?",
        answer: "Oui, dans tous les Taco’Z, et en menu tu en as encore à côté avec une canette",
      },
      {
        question: "On peut mélanger les viandes ?",
        answer: "Oui : deux viandes dans le Taco’Z taille L, trois dans le XL, à choisir parmi les six",
      },
      { question: "Vous livrez les tacos à Cholet ?", answer: delivery },
    ],
  },
  {
    slug: "smash-burger-cholet",
    label: "Burgers",
    title: "Smash burger à Cholet : simple, double ou triple | Quai’Z",
    description:
      "Smash burger simple, double ou triple, Chèvre Miel, Savoyard, Le Mix ou Chicken Crispy : tes burgers à Cholet, près de la gare ou livrés par Uber Eats",
    heading: ["Smash burger", "à Cholet"],
    intro:
      "Un, deux ou trois steaks écrasés sur la plaque, ou le Chicken Crispy si tu préfères le poulet",
    image: burger,
    alt: "Smash burger à trois steaks et cheddar fondu",
    groups: [
      {
        title: "Nos burgers",
        items: [
          {
            name: "Smash Burger",
            photos: [
              {
                label: "Triple",
                image: burger,
                alt: "Smash burger triple, trois steaks et cheddar fondu",
              },
              {
                label: "Double",
                image: smashDouble,
                alt: "Smash burger double, deux steaks et cheddar fondu",
              },
              {
                label: "Simple",
                image: smashSimple,
                alt: "Smash burger simple, un steak et cheddar fondu",
              },
            ],
          },
          {
            name: "Chèvre Miel",
            photos: [
              {
                image: chevreMiel,
                alt: "Burger Chèvre Miel, steak, rondelles de chèvre, miel, tomate et salade",
              },
            ],
          },
          {
            name: "Savoyard",
            photos: [
              {
                image: savoyard,
                alt: "Burger Savoyard, steak, fromage fondu, charcuterie et salade",
              },
            ],
          },
          {
            name: "Le Mix",
            photos: [
              {
                image: leMix,
                alt: "Burger Le Mix, poulet croustillant, steak, cheddar et cornichons",
              },
            ],
          },
          {
            name: "Chicken Crispy",
            photos: [
              {
                label: "Double",
                image: chickenDouble,
                alt: "Chicken Crispy double, deux poulets croustillants, cheddar et salade",
              },
              {
                label: "Simple",
                image: chickenSimple,
                alt: "Chicken Crispy simple, un poulet croustillant, cheddar et salade",
              },
            ],
          },
        ],
      },
    ],
    questions: [
      {
        question: "C’est quoi, un smash burger ?",
        answer:
          "Un burger dont le steak est écrasé sur une plaque très chaude, ce qui lui donne une croûte bien grillée",
      },
      {
        question: "Il y a des menus ?",
        answer:
          "Oui, avec des frites et une canette, et pour les enfants c’est nuggets ou cheese avec des frites et un Capri-Sun",
      },
      { question: "Vous livrez les burgers à Cholet ?", answer: delivery },
    ],
  },
  {
    slug: "pizza-cholet",
    label: "Pizzas",
    title: "Pizza à Cholet, en livraison ou près de la gare | Quai’Z",
    description:
      "Six pizzas à Cholet, base tomate, barbecue ou crème, de L’Orientale à la Kebab Deluxe, à deux minutes à pied de la gare ou livrées par Uber Eats",
    heading: ["Pizza", "à Cholet"],
    intro: "Base tomate, barbecue ou crème : six Pizza’Z, de la merguez au poulet curry",
    image: pizza,
    alt:
      "Pizza à la merguez, poivrons, oignons et olives noires, une part soulevée avec la mozzarella qui file",
    groups: [
      {
        title: "Nos six pizzas",
        items: [
          {
            name: "L’Orientale",
            text: "Sauce tomate, mozzarella, merguez, poivrons, oignons et olives",
          },
          {
            name: "Kebab Deluxe",
            text: "Sauce tomate, mozzarella, kebab, oignons rouges et sauce blanche maison",
          },
          {
            name: "La Buffalo",
            text: "Sauce barbecue, mozzarella, viande hachée, merguez et oignons rouges",
          },
          {
            name: "Quai’Z du chef",
            text: "Crème fraîche, mozzarella, fromage à raclette, pommes de terre et oignons caramélisés",
          },
          {
            name: "Chicken Curry",
            text: "Crème fraîche, mozzarella, poulet curry, oignons rouges et poivrons",
          },
          {
            name: "Chicken Crispy",
            text: "Crème fraîche, mozzarella, poulet croustillant, cheddar et oignons crispy",
          },
        ],
      },
    ],
    questions: [
      { question: "Vous livrez les pizzas à Cholet ?", answer: delivery },
      {
        question: "Quelles pizzas sont à base crème ?",
        answer: "Trois sur six : la Quai’Z du chef, la Chicken Curry et la Chicken Crispy",
      },
      {
        question: "Une pizza au kebab, ça existe ?",
        answer:
          "Oui, la Kebab Deluxe : sauce tomate, mozzarella, kebab, oignons rouges et sauce blanche maison",
      },
    ],
  },
  {
    slug: "crousty-cholet",
    label: "Crousty",
    title: "Riz crousty et box de pâtes à Cholet | Quai’Z",
    description:
      "Crousty’Z au riz ou Z-Box de pâtes à Cholet, en version curry, tandoori ou Quai’Z, ou à composer toi-même, près de la gare ou livrés par Uber Eats",
    heading: ["Riz crousty,", "box de pâtes", "à Cholet"],
    intro:
      "Du riz pour la Crousty’Z, des pâtes pour la Z-Box, avec l’une de nos recettes ou la tienne",
    image: zbox,
    alt: "Box de pâtes au poulet et à la sauce curry",
    groups: [
      {
        title: "Les Crousty’Z, au riz",
        items: [
          { name: "Crousty’Z Curry" },
          { name: "Crousty’Z Tandoori" },
          { name: "Crousty’Z Quai’Z" },
        ],
      },
      {
        title: "Les Z-Box, aux pâtes",
        items: [{ name: "Z-Box Curry" }, { name: "Z-Box Tandoori" }, { name: "Z-Box Quai’Z" }],
      },
      {
        title: "Ou compose la tienne",
        items: composer.map((step) => ({ name: step.title, text: formatChoices(step.options) })),
      },
    ],
    questions: [
      {
        question: "C’est quoi, un riz crousty ?",
        answer:
          "Une barquette de riz garnie de poulet croustillant et nappée de sauce, qu’on appelle Crousty’Z chez Quai’Z",
      },
      {
        question: "Quelle différence entre la Crousty’Z et la Z-Box ?",
        answer: "La base : du riz pour la Crousty’Z, des pâtes pour la Z-Box",
      },
      { question: "Vous livrez les Crousty’Z à Cholet ?", answer: delivery },
    ],
  },
];
