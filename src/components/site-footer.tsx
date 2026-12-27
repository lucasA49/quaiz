import Link from "next/link";
import { Logo } from "@/components/logo";
import { site } from "@/config/site";
import { specialties } from "@/config/specialties";

const link = "inline-block py-2.5 transition-colors hover:text-or";

/** Pied de page : adresse du restaurant et lien vers chaque spécialité. */
export function SiteFooter() {
  const { address, profiles } = site;

  return (
    <footer className="border-t border-lin/15">
      <div className="page grid gap-x-16 gap-y-8 py-12 lg:grid-cols-[auto_1fr]">
        <div>
          <Link href="/" className="inline-block py-0.5">
            <Logo className="text-base" />
            <span className="sr-only">, accueil</span>
          </Link>
          {address && (
            <address className="mt-4 text-cendre not-italic">
              {address.street}
              <br />
              {address.postalCode} {address.city}
            </address>
          )}
        </div>
        <div className="lg:text-right">
          <nav aria-label="Pied de page" className="font-semibold">
            <ul className="grid grid-cols-1 gap-x-8 min-[26rem]:grid-cols-2 sm:flex sm:flex-wrap lg:justify-end">
              {specialties.map(({ slug, heading }) => (
                <li key={slug}>
                  <Link href={`/${slug}`} className={link}>
                    {heading.join(" ")}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {profiles.length > 0 && (
            <ul className="flex flex-wrap gap-x-8 font-semibold lg:justify-end">
              {profiles.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener" className={link}>
                    {label}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-cendre">Photos non contractuelles</p>
        </div>
      </div>
    </footer>
  );
}
