import Link from "next/link";
import type { ReactNode } from "react";
import { OrderLink } from "@/components/order-link";
import { Scene } from "@/components/scene";
import type { Visual } from "@/config/visuals";

export type HeroContent = {
  /** Une entrée par ligne, pour que le titre ne bouge jamais */
  title: ReactNode[];
  text: string;
  visual: Visual;
};

/**
 * Bannière à la hauteur exacte de l'écran.
 * Écran vertical : le plat prend la place laissée libre par le texte, si bien que
 * le bouton de commande est toujours visible. Écran large : texte à côté du plat.
 */
export function Hero({ title, text, visual }: HeroContent) {
  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-svh flex-col overflow-hidden large:min-h-[max(92svh,20rem)] large:justify-center"
    >
      <Scene
        hero
        visual={visual}
        className="relative mt-14 min-h-52 flex-1 large:absolute large:inset-0 large:mt-0"
      />
      <div className="page pb-6 sm:pb-12 large:pt-16 large:pb-2 lg:large:pt-20 lg:large:pb-10">
        <h1 className="titre relative -mt-5 text-[min(14.1vw,7rem)] large:mt-0 large:text-[min(7.7vw,15svh,8.5rem)]">
          {title.map((line, i) => (
            <span key={i} className="block whitespace-nowrap">
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-sm text-lg leading-snug text-balance large:mt-[min(1.5rem,3svh)] large:max-w-[min(38vw,28rem)] lg:text-xl lg:leading-relaxed">
          {text}
        </p>
        <div className="mt-6 flex flex-col gap-3 text-center text-lg font-bold sm:flex-row large:mt-[min(2rem,4svh)]">
          <OrderLink className="px-5 py-3.5 sm:px-7 large:py-[min(0.875rem,2.6svh)]" />
          <Link
            href="#plats"
            className="hidden rounded-md border-2 border-lin/50 px-7 py-3.5 transition-colors duration-300 hover:border-or hover:text-or sm:block large:max-xl:hidden"
          >
            Voir nos plats
          </Link>
        </div>
      </div>
    </section>
  );
}
