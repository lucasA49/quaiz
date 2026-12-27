import { site } from "@/config/site";

const tones = {
  or: "border-or bg-or text-noir hover:border-lin hover:bg-lin",
  noir: "border-noir bg-noir text-lin hover:border-lin hover:bg-lin hover:text-noir",
  contour: "border-lin/50 bg-noir/40 text-lin hover:border-or hover:bg-or hover:text-noir",
};

type Props = { className?: string; short?: boolean; tone?: keyof typeof tones };

/** Bouton de commande, le même partout sur le site. */
export function OrderLink({ className = "", short, tone = "or" }: Props) {
  return (
    <a
      href={site.orderUrl}
      target="_blank"
      rel="noopener"
      className={`inline-block rounded-md border-2 text-center font-bold transition-colors duration-300 ${tones[tone]} ${className}`}
    >
      Commander
      <span className={short ? "sr-only" : ""}> sur Uber Eats</span>
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
