import Image from "next/image";
import type { MenuItem } from "@/config/specialties";

/**
 * Carte en photos : une affiche par recette, son nom en grand et le plat posé devant.
 * Une recette à plusieurs tailles prend toute la largeur, ses tailles côte à côte.
 * La plus grande passe en premier : elle recouvre le début du nom, et la fin de
 * « Burger » ou de « Crispy » garde ses lettres qui descendent.
 */
export function PhotoMenu({ items }: { items: MenuItem[] }) {
  return (
    <ul className="mt-10 grid gap-y-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-16 lg:mt-14 lg:gap-x-10 lg:gap-y-28">
      {items.map(({ name, photos = [] }) => {
        const several = photos.length > 1;

        return (
          <li
            key={name}
            className={`isolate flex flex-col sm:text-center ${
              several
                ? "[--lettre:min(13.6vw,13rem)] sm:col-span-full"
                : "[--lettre:min(16.4vw,7rem)] sm:[--lettre:min(5.2vw,5.1rem)]"
            }`}
          >
            <h3 className="titre text-[length:var(--lettre)] leading-[0.86] whitespace-nowrap text-or">
              {name}
            </h3>
            <div
              className={`halo flex grow items-end justify-center ${
                several ? "mt-[calc(var(--lettre)*-0.3)] max-sm:-mx-2.5" : ""
              }`}
            >
              {photos.map(({ image, alt, label }) => (
                <figure
                  key={alt}
                  className={
                    several
                      ? photos.length > 2
                        ? "w-1/3"
                        : "w-1/2 sm:w-[36%]"
                      : "w-[92%] max-w-md sm:w-full"
                  }
                >
                  <Image
                    src={image}
                    alt={alt}
                    sizes={
                      photos.length > 2
                        ? "(min-width: 1536px) 480px, (min-width: 640px) 31vw, 34vw"
                        : several
                          ? "(min-width: 1536px) 520px, (min-width: 640px) 34vw, 48vw"
                          : "(min-width: 1536px) 450px, (min-width: 640px) 29vw, 84vw"
                    }
                    className="monte h-auto w-full"
                  />
                  {label && (
                    <figcaption className="titre relative -mt-[9%] text-center text-xl sm:text-4xl lg:text-5xl">
                      {label}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
