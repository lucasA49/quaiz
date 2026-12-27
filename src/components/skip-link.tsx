"use client";

const target = "contenu";

/**
 * Premier lien au clavier : il saute le menu. Le clic est géré ici parce que Next.js ne
 * connaît pas les étapes d'historique créées par un « #lien » ordinaire : le bouton
 * Retour changerait l'adresse sans changer la page. Ailleurs, <Link> s'en occupe.
 */
export function SkipLink() {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        event.preventDefault();
        const content = document.getElementById(target);
        content?.focus();
        content?.scrollIntoView();
      }}
      className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-lin px-5 py-3 font-bold text-noir focus:translate-y-0"
    >
      Aller au contenu
    </a>
  );
}
