import { OrderLink } from "@/components/order-link";
import { Scene } from "@/components/scene";
import type { Visual } from "@/config/visuals";

/** Fin de page : un plat en grand et le bouton de commande. */
export function Closing({ visual }: { visual: Visual }) {
  return (
    <section className="relative isolate flex flex-col overflow-hidden large:min-h-[min(48rem,80svh)] large:justify-center">
      <Scene
        visual={visual}
        className="relative aspect-[5/4] large:absolute large:inset-0 large:aspect-auto"
      />
      <div className="page pb-24 large:py-16">
        <h2 className="titre text-[min(15.4vw,6rem)] large:text-[min(7.4vw,17svh,8.5rem)]">
          Faim&nbsp;?
          <br />
          On te livre
        </h2>
        <p className="mt-4 max-w-sm text-lg text-balance large:max-w-[min(38vw,26rem)] lg:mt-6 lg:text-xl">
          À Cholet et autour : entre ton adresse sur Uber Eats pour voir si on vient chez toi
        </p>
        <OrderLink className="mt-8 w-full px-5 py-4 text-lg sm:w-auto sm:px-8 sm:text-xl" />
      </div>
    </section>
  );
}
