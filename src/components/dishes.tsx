import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import berliner from "@/assets/berliner.webp";
import burger from "@/assets/burger.webp";
import kebab from "@/assets/kebab.webp";
import pizza from "@/assets/pizza.webp";
import tacos from "@/assets/tacos.webp";

type Dish = {
  /** Une entrée par ligne */
  name: string[];
  text: string;
  /** Photo détourée, sur fond transparent */
  image: StaticImageData;
  alt: string;
  gold?: boolean;
  /** Page de la spécialité */
  link: { href: string; label: string };
  /** Largeur du plat, et de combien il recouvre son nom (en hauteur de lettre) */
  className: string;
};

const left: Dish[] = [
  {
    name: ["Kebab Quai’Z", "du chef"],
    text: "Le kebab signature de Quai’Z",
    image: kebab,
    alt: "Kebab garni de viande tranchée, tomate, oignons rouges et sauce blanche",
    link: { href: "/kebab-cholet", label: "Voir nos kebabs" },
    className: "w-full sm:w-[94%] mt-[calc(var(--lettre)*-0.2)] ml-auto",
  },
  {
    name: ["Taco’Z"],
    text: "Une, deux ou trois viandes, frites, sauce fromagère et cheddar",
    image: tacos,
    alt: "Tacos grillé coupé en deux, frites, viande et sauce fromagère",
    link: { href: "/tacos-cholet", label: "Voir nos tacos" },
    gold: true,
    className: "w-[88%] sm:w-[84%] mt-[calc(var(--lettre)*-0.32)] ml-auto",
  },
];

const right: Dish[] = [
  {
    name: ["Smash", "Burger"],
    text: "Simple, double ou triple",
    image: burger,
    alt: "Smash burger à trois steaks et cheddar fondu",
    link: { href: "/smash-burger-cholet", label: "Voir nos burgers" },
    gold: true,
    className: "w-[82%] sm:w-[78%] mt-[calc(var(--lettre)*-0.3)] ml-auto",
  },
  {
    name: ["Berliner"],
    text: "Le kebab façon Berlin, dans son pain rond",
    image: berliner,
    alt: "Berliner en pain rond au sésame, garni de kebab, chou rouge, tomate et sauce blanche",
    link: { href: "/kebab-cholet#berliner", label: "Découvrir le Berliner" },
    className: "w-full sm:w-[94%] mt-[calc(var(--lettre)*-0.2)] ml-auto",
  },
];

const wide: Dish = {
  name: ["Pizza’Z"],
  text: "Six recettes, de L’Orientale à la Kebab Deluxe",
  image: pizza,
  alt: "Pizza à la merguez, poivrons, oignons et olives noires, une part soulevée avec la mozzarella qui file",
  link: { href: "/pizza-cholet", label: "Voir nos pizzas" },
  gold: true,
  className: "w-[112%] -mx-[6%] sm:mx-auto sm:w-[66%] mt-[calc(var(--lettre)*-0.36)]",
};

type PosterProps = { dish: Dish; className: string; sizes: string };

/** Affiche d'un plat : son nom en grand, et le plat posé devant. */
function Poster({ dish, className, sizes }: PosterProps) {
  return (
    <div className={`isolate ${className}`}>
      <h3
        className={`titre text-[length:var(--lettre)] leading-[0.86] ${dish.gold ? "text-or" : ""}`}
      >
        {dish.name.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}{" "}
          </span>
        ))}
      </h3>
      <div className={`halo ${dish.className}`}>
        <Image src={dish.image} alt={dish.alt} sizes={sizes} className="monte h-auto w-full" />
      </div>
      <p className="-mt-3 text-lg text-balance text-cendre lg:-mt-8 lg:text-xl">{dish.text}</p>
      <Link
        href={dish.link.href}
        className="mt-1 inline-block py-2 text-lg font-bold underline decoration-or decoration-2 underline-offset-4 transition-colors hover:text-or lg:text-xl"
      >
        {dish.link.label}
      </Link>
    </div>
  );
}

const column = "[--lettre:min(15.4vw,7rem)] sm:[--lettre:min(7.6vw,7.25rem)]";

export function Dishes() {
  // Sur téléphone, la photo est servie en densité 2 : la différence avec 3 ne se
  // voit pas, et la page est deux fois plus légère.
  const sizes = "(min-width: 1536px) 660px, (min-width: 640px) 45vw, 70vw";

  return (
    <section id="plats" className="overflow-x-clip pt-20 pb-24 lg:pt-32 lg:pb-36">
      <div className="page">
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:gap-y-24">
          <div className="flex flex-col gap-y-16 lg:gap-y-24">
            <h2 className="titre max-w-[14ch] text-4xl text-cendre sm:text-[min(4.6vw,4rem)]">
              Du kebab, et tout ce qui va avec
            </h2>
            {left.map((dish) => (
              <Poster key={dish.name[0]} dish={dish} className={column} sizes={sizes} />
            ))}
          </div>
          <div className="flex flex-col justify-between gap-y-16 lg:gap-y-24">
            {right.map((dish) => (
              <Poster key={dish.name[0]} dish={dish} className={column} sizes={sizes} />
            ))}
          </div>
        </div>
        <Poster
          dish={wide}
          className="mt-20 [--lettre:min(27vw,24rem)] sm:text-center lg:mt-32"
          sizes="(min-width: 1536px) 955px, (min-width: 640px) 62vw, 75vw"
        />
      </div>
    </section>
  );
}
