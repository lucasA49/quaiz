import { getImageProps, type StaticImageData } from "next/image";
import { SceneVideo } from "@/components/scene-video";
import type { Visual } from "@/config/visuals";
import { PHONE } from "@/lib/media";

type Props = {
  visual: Visual;
  /** Bannière : photo chargée en priorité, puis animée */
  hero?: boolean;
  /** Place de la scène dans la page ; doit la rendre « relative » ou « absolute » */
  className: string;
};

const optimized = (src: StaticImageData) => getImageProps({ src, alt: "" }).props.src;

/** Grande photo de plat sur fond noir, cadrée pour téléphone ou écran large. */
export function Scene({ visual, hero, className }: Props) {
  const { alt, wide, phone, video, fit } = visual;

  return (
    <div className={`-z-10 ${className}`}>
      <div className="absolute inset-0 overflow-hidden [container-type:size]">
        <picture>
          <source media={PHONE} srcSet={optimized(phone)} />
          <img
            src={optimized(wide)}
            alt={hero ? alt : ""}
            width={wide.width}
            height={wide.height}
            loading={hero ? "eager" : "lazy"}
            fetchPriority={hero ? "high" : "auto"}
            className={`absolute inset-0 ${fit}`}
          />
        </picture>
        {hero && <SceneVideo name={video} className={fit} />}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-noir to-transparent large:h-40" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-noir to-transparent" />
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-noir via-noir/40 via-45% to-transparent to-70% large:block" />
      </div>
    </div>
  );
}
