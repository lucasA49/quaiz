type Props = { playing: boolean; onClick: () => void; className?: string };

/** Bouton pause ou lecture, le même sur toutes les animations du site. */
export function AnimationButton({ playing, onClick, className = "" }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? "Mettre l’animation en pause" : "Lancer l’animation"}
      className={`grid size-11 place-items-center rounded-full bg-noir/60 text-lin/80 transition-colors hover:bg-or hover:text-noir ${className}`}
    >
      <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden="true">
        {playing ? (
          <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />
        ) : (
          <path d="M6 3.5v13l11-6.5z" />
        )}
      </svg>
    </button>
  );
}
