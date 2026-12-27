import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import burger from "@/assets/page-404/burger.webp";
import { BittenBurger } from "@/components/bitten-burger";
import { Logo } from "@/components/logo";
import { OrderLink } from "@/components/order-link";

export const metadata: Metadata = { title: "Page introuvable" };

// La 404 peut s'afficher partout, donc Next.js l'envoie avec toutes les pages du site.
// Pour ne pas les alourdir : pas de composant <Image>, dont le code partirait en double,
// et une balise <picture>, sans laquelle React téléchargerait la photo sur chaque page.
const { props: photo } = getImageProps({
  src: burger,
  alt: "",
  loading: "eager",
  fetchPriority: "high",
  sizes: "min(57vw, 66vh)",
});

// Un 4 géant et son reflet sur la table
const four = (
  <span
    data-digit
    aria-hidden="true"
    className="titre relative block h-[0.7em] text-[length:var(--chiffre)] leading-[0.7] text-or after:absolute after:top-[95.4%] after:left-0 after:h-[0.7em] after:-scale-y-100 after:text-braise after:opacity-20 after:content-['4'] after:[mask-image:linear-gradient(transparent_80%,black)]"
  >
    4
  </span>
);

export default function NotFound() {
  return (
    <main
      id="contenu"
      tabIndex={-1}
      className="relative isolate flex min-h-svh flex-col overflow-clip outline-none"
    >
      <div className="page absolute inset-x-0 top-0 py-3 lg:py-5">
        <Link href="/" className="inline-block py-0.5">
          <Logo className="text-base" />
          <span className="sr-only">, accueil</span>
        </Link>
      </div>
      <div className="my-auto pt-18 pb-8 text-center">
        <BittenBurger>
          <div className="halo flex items-end justify-center pb-[calc(var(--chiffre)*0.17)] [--chiffre:min(54vw,62svh,(100svh-15rem)/1.04)]">
            {four}
            <picture className="relative -mx-[calc(var(--chiffre)*0.17)] -mb-[calc(var(--chiffre)*0.031)] w-[calc(var(--chiffre)*1.06)] shrink-0">
              <img {...photo} alt="" className="h-auto w-full" />
            </picture>
            {four}
          </div>
        </BittenBurger>
        <div className="page">
          <h1 className="titre text-[clamp(2rem,min(8.4vw,6.4svh),4rem)]">
            <span className="sr-only">Erreur 404, page introuvable : </span>
            On avait une page ici, mais on avait faim
          </h1>
          <div className="mt-6 flex flex-col justify-center gap-3 text-lg font-bold sm:flex-row lg:mt-8">
            <Link
              href="/"
              className="rounded-md border-2 border-or bg-or px-5 py-3.5 text-noir transition-colors duration-300 hover:border-lin hover:bg-lin sm:px-7"
            >
              Retour à l’accueil
            </Link>
            <OrderLink tone="contour" className="px-5 py-3.5 sm:px-7" />
          </div>
        </div>
      </div>
    </main>
  );
}
