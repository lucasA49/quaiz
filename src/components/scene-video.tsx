"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE } from "@/lib/media";

type Props = {
  /** Nom du fichier dans /public/video ; "-mobile" pour le cadrage téléphone */
  name: string;
  className?: string;
};

const play = (video: HTMLVideoElement, onBlocked: () => void) =>
  video.play().catch((error: DOMException) => {
    if (error.name === "NotAllowedError") onBlocked();
  });

/**
 * Plat animé, posé par-dessus sa photo.
 * La photo s'affiche d'abord ; la vidéo ne se charge qu'ensuite, et jamais si
 * le visiteur a réduit les animations ou activé l'économie de données.
 * Si le navigateur refuse la lecture automatique (iPhone en économie d'énergie),
 * la photo reste et un bouton permet de lancer l'animation.
 */
export function SceneVideo({ name, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Lecture seulement quand la bannière est à l'écran.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByUser.current) play(video, () => setBlocked(true));
    });
    const start = () => observer.observe(video);

    const photo = video.parentElement?.querySelector("img");
    if (!photo || photo.complete) start();
    else photo.addEventListener("load", start, { once: true });

    // Téléphone tourné : on recharge la vidéo dans l'autre cadrage.
    const phone = window.matchMedia(PHONE);
    const reframe = () => {
      observer.unobserve(video);
      video.load();
      start();
    };
    phone.addEventListener("change", reframe);

    return () => {
      photo?.removeEventListener("load", start);
      phone.removeEventListener("change", reframe);
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) play(video, () => setBlocked(true));
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setVisible(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        // Un pixel de moins que la photo : c'est elle que Google retient comme image
        // principale de la page, et non la vidéo qui arrive plus tard.
        className={`absolute inset-0 [clip-path:inset(1px)] transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        } ${className}`}
      >
        <source src={`/video/${name}-mobile.mp4`} type="video/mp4" media={PHONE} />
        <source src={`/video/${name}.mp4`} type="video/mp4" />
      </video>
      {(visible || blocked) && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Mettre l’animation en pause" : "Lancer l’animation"}
          className="absolute right-3 bottom-6 z-10 grid size-11 place-items-center rounded-full bg-noir/60 text-lin/80 transition-colors hover:bg-or hover:text-noir sm:right-6 sm:bottom-6"
        >
          <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden="true">
            {playing ? (
              <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />
            ) : (
              <path d="M6 3.5v13l11-6.5z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
