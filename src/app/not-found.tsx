import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import burger from "@/assets/burger.webp";
import { Logo } from "@/components/logo";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <main
      id="contenu"
      tabIndex={-1}
      className="page isolate flex min-h-svh flex-col overflow-clip py-5 outline-none"
    >
      <Link href="/" className="self-start py-0.5">
        <Logo className="text-base" />
        <span className="sr-only">, accueil</span>
      </Link>
      <div className="flex flex-1 flex-col justify-center gap-10 py-10 large:flex-row-reverse large:items-center large:justify-between">
        <div className="halo w-3/5 max-w-lg self-center large:w-2/5">
          <Image src={burger} alt="" sizes="(min-width: 640px) 40vw, 45vw" className="h-auto w-full" />
        </div>
        <div>
          <h1 className="titre max-w-[11ch] text-[min(13.5vw,7rem)] large:text-[min(6.5vw,7rem)]">
            Cette page n’est pas à la carte
          </h1>
          <Link
            href="/"
            className="mt-8 inline-block rounded-md bg-or px-7 py-4 text-lg font-bold text-noir transition-colors hover:bg-lin"
          >
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
