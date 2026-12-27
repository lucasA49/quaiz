import Image from "next/image";
import Link from "next/link";
import zbox from "@/assets/zbox.webp";
import { Closing } from "@/components/closing";
import { Dishes } from "@/components/dishes";
import { Hero, type HeroContent } from "@/components/hero";
import { OrderLink } from "@/components/order-link";
import { PracticalInfo } from "@/components/practical-info";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { Text } from "@/components/text";
import { composer, families } from "@/config/menu";
import { navigation } from "@/config/navigation";
import type { Visual } from "@/config/visuals";
import { formatChoices } from "@/lib/format";

const sectionTitle = "titre text-[min(13.5vw,3.75rem)] sm:text-6xl lg:text-7xl xl:text-8xl";

type Props = {
  hero: HeroContent;
  /** Photo de la dernière section, derrière le bouton de commande */
  closing: Visual;
};

/** Page complète ; les deux routes changent la bannière et la photo de fin. */
export function Landing({ hero, closing }: Props) {
  return (
    <>
      <StructuredData />
      <SiteHeader landing links={navigation} />

      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero {...hero} />
        <Dishes />

        <section id="a-ta-sauce" className="mt-20 bg-or text-noir lg:mt-0">
          <div className="page isolate grid gap-x-16 lg:grid-cols-[1.2fr_1fr] lg:pt-20 lg:pb-24">
            <h2 className="titre text-[15.4vw] sm:text-8xl lg:col-span-2 lg:text-[min(12vw,11.75rem)] lg:leading-[0.86] lg:whitespace-nowrap">
              Ta box, <span className="whitespace-nowrap">à ta sauce</span>
            </h2>
            {/* Au téléphone, la box passe au-dessus du titre et déborde sur le noir. */}
            <Image
              src={zbox}
              alt="Box de pâtes au poulet et à la sauce curry"
              sizes="(min-width: 1536px) 760px, (min-width: 1024px) 52vw, (min-width: 640px) 70vw, 75vw"
              className="relative order-first -mt-24 mb-2 h-auto w-full max-w-2xl justify-self-center drop-shadow-[0_2rem_1.75rem_rgb(11_10_8/0.4)] lg:order-none lg:mt-4 lg:mb-0 lg:max-w-none"
            />
            <div className="pb-16 lg:pt-14 lg:pb-0">
              <p className="mt-5 max-w-md text-lg font-medium text-balance lg:mt-0 lg:text-xl">
                <Text>Des pâtes pour la Z-Box, du riz pour la Crousty’Z, et tu choisis le reste</Text>
              </p>
              <dl className="mt-8 space-y-6 lg:mt-10">
                {composer.map((step) => (
                  <div key={step.title}>
                    <dt className="font-semibold">{step.title}</dt>
                    <dd className="titre mt-1 text-3xl leading-[1.05] lg:text-4xl">
                      {formatChoices(step.options)}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg">
                <OrderLink tone="noir" className="w-full px-5 py-3.5 sm:w-auto sm:px-7" />
                <Link
                  href="/crousty-cholet"
                  className="py-2 font-bold underline decoration-2 underline-offset-4 hover:no-underline"
                >
                  Voir les box et les Crousty’Z
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="carte" className="page py-24 lg:py-36">
          <h2 className={sectionTitle}>Toute la carte</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 sm:gap-y-8 lg:mt-16 lg:grid-cols-3 lg:gap-y-12 min-[85rem]:grid-cols-4">
            {families.map((family) => (
              <li key={family.name}>
                <h3 className="titre text-4xl text-or lg:text-5xl">
                  {family.href ? (
                    <Link
                      href={family.href}
                      className="-my-1.5 inline-block py-1.5 transition-colors hover:text-lin"
                    >
                      {family.name}
                    </Link>
                  ) : (
                    family.name
                  )}
                </h3>
                <p className="mt-1 text-balance text-cendre sm:text-lg">{family.text}</p>
              </li>
            ))}
            <li className="mt-4 sm:mt-0 sm:self-center">
              <OrderLink className="w-full px-5 py-3.5 text-lg sm:w-auto" />
            </li>
          </ul>
        </section>

        <PracticalInfo />
        <Closing visual={closing} />
      </main>

      <SiteFooter />
    </>
  );
}
