import type { CSSProperties } from "react";
import Image from "next/image";
import type { DishSize } from "@/config/specialties";

/**
 * Les tailles d'un même plat, de la plus petite à la plus grande.
 * Les photos sont à la même échelle : la largeur du fichier donne celle du plat à l'écran.
 * Côte à côte sur grand écran ; sur téléphone, l'une sous l'autre et calées à gauche.
 * Chaque lettre se pose sur l'épaule de son plat : elle redescend de la moitié de ce qu'il a en plus
 * que le plus petit, ce qui les range en escalier sans qu'aucune soit cachée.
 */
export function SizeLineup({ sizes }: { sizes: DishSize[] }) {
  const widths = sizes.map(({ image }) => image.width);
  const widest = Math.max(...widths);
  const total = widths.reduce((sum, width) => sum + width, 0);
  const lowest = Math.min(...sizes.map(({ image }) => image.height));

  return (
    <ul className="mt-8 flex flex-col gap-y-8 [--lettre:min(23vw,9rem)] sm:flex-row sm:items-end sm:gap-x-6 sm:[--lettre:min(9.6vw,9.5rem)] lg:mt-12 lg:gap-x-10">
      {sizes.map(({ name, text, image, alt }) => {
        const alone = image.width / widest;
        const share = image.width / total;
        const shoulder = (50 * (image.height - lowest)) / image.width;

        return (
          <li
            key={name}
            style={
              {
                "--seul": `${100 * alone}%`,
                "--part": image.width,
                "--epaule": `${shoulder}%`,
              } as CSSProperties
            }
            className="isolate w-(--seul) sm:w-auto sm:min-w-0 sm:flex-(--part)"
          >
            <h3 className="titre text-[length:var(--lettre)] leading-[0.86] text-or">{name}</h3>
            <div className="halo mt-[calc(var(--lettre)*-0.2-var(--epaule))]">
              <Image
                src={image}
                alt={alt}
                sizes={`(min-width: 1536px) ${Math.round(1360 * share)}px, (min-width: 640px) ${Math.round(89 * share)}vw, ${Math.round(90 * alone)}vw`}
                className="monte h-auto w-full"
              />
            </div>
            <p className="titre relative mt-[calc(var(--lettre)*-0.16)] text-center text-2xl lg:text-4xl">
              {text}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
