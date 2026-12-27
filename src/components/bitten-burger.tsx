"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimationButton } from "@/components/animation-button";
import type { BurgerAnimation } from "@/lib/bitten-burger";

/**
 * Anime la photo de burger placée à l'intérieur : quelqu'un la croque.
 * Next.js charge ce composant sur toutes les pages du site, car la 404 peut s'afficher
 * partout : il reste donc minuscule, et l'animation est dans un fichier à part,
 * téléchargé seulement ici.
 */
export function BittenBurger({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<BurgerAnimation>(null);
  const [drawn, setDrawn] = useState(false);
  const [playing, setPlaying] = useState<boolean>();

  useEffect(() => {
    let left = false;
    let burger: BurgerAnimation | undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      const { createBurger } = await import("@/lib/bitten-burger");
      const photo = scene.current?.querySelector("img");
      if (left || !scene.current || !canvas.current || !photo) return;
      const digits = scene.current.querySelectorAll("[data-digit]");
      burger = await createBurger({ canvas: canvas.current, photo, digits, still });
      if (left) return burger.stop();
      animation.current = burger;
      setDrawn(true);
      if (still) return;
      burger.play();
      setPlaying(true);
    })().catch(() => {
      // Image ou animation non chargée : la photo du burger reste affichée
    });

    return () => {
      left = true;
      burger?.stop();
    };
  }, []);

  const toggle = () => {
    if (playing) animation.current?.pause();
    else animation.current?.play();
    setPlaying(!playing);
  };

  return (
    <>
      <div ref={scene} className={drawn ? "[&_img]:opacity-0" : ""}>
        {children}
      </div>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full"
      />
      {playing !== undefined && (
        <div className="page pointer-events-none absolute inset-x-0 top-0 flex justify-end py-3 lg:py-5">
          <AnimationButton
            playing={playing}
            onClick={toggle}
            className="pointer-events-auto"
          />
        </div>
      )}
    </>
  );
}
