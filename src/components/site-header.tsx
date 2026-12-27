"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { OrderLink } from "@/components/order-link";

type Props = {
  links: { href: string; label: string }[];
  /** Page d'accueil : le logo remonte en haut au lieu de changer de page */
  landing?: boolean;
};

/**
 * En-tête transparent sur la bannière, puis fond noir dès qu'on défile.
 * Sur le téléphone, le bouton de l'accueil n'apparaît qu'à ce moment-là : en haut
 * de page, celui de la bannière est déjà sous les yeux.
 */
export function SiteHeader({ links, landing }: Props) {
  const pathname = usePathname();
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="absolute top-0 h-24 w-px" />
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
          scrolled ? "bg-noir" : ""
        }`}
      >
        <div
          className={`page flex items-center justify-between transition-[padding] duration-300 ${
            scrolled ? "py-2.5" : "py-3 lg:py-5"
          }`}
        >
          {landing ? (
            <Link href="#accueil" className="py-0.5">
              <Logo className="text-base" />
              <span className="sr-only">, haut de page</span>
            </Link>
          ) : (
            <Link href="/" className="py-0.5">
              <Logo className="text-base" />
              <span className="sr-only">, accueil</span>
            </Link>
          )}
          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-6 font-semibold xl:gap-8"
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === pathname ? "page" : undefined}
                className="hidden py-2.5 transition-colors hover:text-or aria-[current]:text-or lg:block"
              >
                {label}
              </Link>
            ))}
            <OrderLink
              short
              tone={scrolled ? "or" : "contour"}
              className={`px-5 py-2 ${landing && !scrolled ? "max-sm:invisible max-sm:opacity-0" : ""}`}
            />
          </nav>
        </div>
      </header>
    </>
  );
}
