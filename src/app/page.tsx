import type { Metadata } from "next";
import { Landing } from "@/components/landing";
import { baguette, broche } from "@/config/visuals";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <Landing
      closing={baguette}
      hero={{
        title: [
          "Kebab, tacos,",
          "smash burgers",
          <span key="cholet" className="text-or">
            à Cholet
          </span>,
        ],
        text: "Pizzas, box de pâtes et riz crousty aussi, à deux pas de la gare",
        visual: broche,
      }}
    />
  );
}
