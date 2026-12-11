import type { ReactNode } from "react";
import { pageHeroAssets, type PageHeroKey } from "@/lib/assets";

type PageHeroProps = {
  page: PageHeroKey;
  children: ReactNode;
  className?: string;
};

export function PageHero({ page, children, className = "" }: PageHeroProps) {
  const hero = pageHeroAssets[page].hero.image;

  return (
    <section className={`relative isolate bg-ink pb-20 pt-40 text-ink-foreground ${className}`}>
      <img
        src={hero.src}
        srcSet={`${hero.mobileSrc} 960w, ${hero.src} 1920w`}
        sizes="100vw"
        width={1920}
        height={800}
        alt={hero.alt}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
