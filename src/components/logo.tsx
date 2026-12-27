/**
 * Logo redessiné d'après le panneau du restaurant, « Z » compris.
 * À remplacer par le fichier d'origine dès qu'il est disponible.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <span className="titre mr-[0.32em] text-[2em]">
        QUAI’
        {/* Le « Z » reste du texte pour les lecteurs d'écran ; le dessin se pose dessus. */}
        <span className="relative text-transparent">
          Z
          <svg
            viewBox="0 0 110 100"
            aria-hidden="true"
            className="absolute bottom-[0.03em] -left-[0.12em] h-[1.18em] fill-braise"
          >
            <path d="M29.2 8.500C31.5 11 35 12.8 39 12.8 60 11 80 7 99.5 3.800L104 20.5 97.5 27 93 26.500C77 43 60 57.5 43.5 71.2 60 70.5 77 66 92.5 65.800L95 64 98.5 69C91.5 75 89 81 88 89.300L86.8 89.300C84 86 78 86 70 86 50 87 28 89 7.5 94L5 82C25 64 47 44 68 27.800L67.5 26.200C52 28 38 30 24 32.200L21.5 32C25 24 28 17 29.2 8.500Z" />
          </svg>
        </span>
      </span>
      <span className="mt-[0.4em] text-[0.58em] leading-none font-semibold tracking-[0.3em] text-or">
        STREET FOOD
      </span>
    </span>
  );
}
