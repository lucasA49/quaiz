import type { Metadata } from "next";
import { Landing } from "@/components/landing";
import { baguette, broche } from "@/config/visuals";

// Variante de l'accueil à présenter au client : même page, autre bannière.
// Elle reste hors de Google pour ne pas faire doublon avec l'accueil. Si le client la
// choisit, garder « à Cholet » dans le grand titre : Google s'appuie dessus.
export const metadata: Metadata = {
  title: "Baguett’Z Kebab",
  robots: { index: false, follow: true },
};

export default function BurgerPage() {
  return (
    <Landing
      closing={broche}
      hero={{
        title: [
          "Baguett’Z",
          <span key="kebab" className="text-or">
            kebab
          </span>,
        ],
        text: "Le kebab tranché à la broche, servi dans une vraie baguette, à deux pas de la gare de Cholet",
        visual: baguette,
      }}
    />
  );
}
