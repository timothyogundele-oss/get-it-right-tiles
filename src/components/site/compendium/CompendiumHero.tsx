import { Link } from "@tanstack/react-router";

export type CompendiumImage = { src: string; alt: string; isPlaceholder?: boolean; href?: string };
export type HeroVariant = "overlay" | "split" | "centered" | "caption" | "swatches";

export function CompendiumHero({
  variant,
  eyebrow,
  title,
  intro,
  image,
  images = [],
  breadcrumb,
  caption,
  editorial = false,
}: {
  variant: HeroVariant;
  eyebrow: string;
  title: string;
  intro: string;
  image?: CompendiumImage;
  images?: CompendiumImage[];
  breadcrumb: string;
  caption?: string;
  editorial?: boolean;
}) {
  if (variant === "split") {
    return <section className="relative min-h-[50vh] overflow-hidden bg-bone md:min-h-[62vh]">
      <div className="max-frame container-edge grid min-h-[50vh] items-center gap-10 py-28 md:min-h-[62vh] md:grid-cols-2">
        <div className="relative z-10"><Breadcrumb page={breadcrumb} /><p className="eyebrow mt-8">{eyebrow}</p><h1 className="mt-5 max-w-2xl font-display text-[clamp(2.8rem,6vw,5.8rem)]">{title}</h1><p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">{intro}</p></div>
        {image && <img src={image.src} alt={image.alt} width={1600} height={1000} fetchPriority="high" className="h-[34vh] min-h-64 w-full object-cover md:h-[52vh]" />}
      </div>
    </section>;
  }

  if (variant === "swatches") {
    return <section className="bg-ink text-ink-foreground"><div className="max-frame container-edge py-32 md:py-40"><Breadcrumb page={breadcrumb} /><p className="eyebrow mt-8 !text-ink-foreground/60">{eyebrow}</p><h1 className="mt-5 font-display text-[clamp(2.8rem,6vw,5.8rem)]">{title}</h1><p className="mt-5 max-w-2xl text-base text-ink-foreground/75">{intro}</p><div className="mt-12 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">{images.map((item) => <a key={item.src} href={item.href ?? "#swatches"} className="group block overflow-hidden"><img src={item.src} alt={item.alt} width={240} height={320} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" /></a>)}</div></div></section>;
  }

  if (variant === "caption") {
    return <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-ink text-ink-foreground md:min-h-[64vh]">
      {image && <img src={image.src} alt={image.alt} width={1920} height={1280} fetchPriority="high" className="compendium-hero-image absolute inset-0 h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      <div className="relative z-10 max-frame container-edge w-full pb-20 pt-32"><Breadcrumb page={breadcrumb} /><p className="eyebrow mt-8 !text-white/65">{eyebrow}</p><h1 className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.98]">{title}</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80">{intro}</p></div>
      <p className="absolute bottom-5 left-0 z-10 max-frame container-edge w-full text-xs text-white/70">{caption}</p>
    </section>;
  }

  const centered = variant === "centered";
  return <section className={`relative flex min-h-[50vh] items-end overflow-hidden bg-ink text-ink-foreground md:min-h-[64vh] ${centered ? "justify-center text-center" : ""}`}>
    {image && <img src={image.src} alt={image.alt} width={1920} height={1080} fetchPriority="high" className="compendium-hero-image absolute inset-0 h-full w-full object-cover" />}
    {image && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />}
    <div className={`relative z-10 max-frame container-edge w-full pb-16 pt-32 md:pb-20 ${centered ? "mx-auto" : ""}`}><Breadcrumb page={breadcrumb} /><p className={`eyebrow mt-8 ${image ? "!text-white/65" : "!text-ink-foreground/60"}`}>{eyebrow}</p>{editorial && <div className="mx-auto mt-5 max-w-5xl border-y border-white/35 py-5"><h1 className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.98]">{title}</h1></div>}{!editorial && <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.98]">{title}</h1>}<p className={`mt-6 max-w-2xl text-base leading-relaxed ${image ? "text-white/80" : "text-ink-foreground/75"} ${centered ? "mx-auto" : ""}`}>{intro}</p></div>
  </section>;
}

function Breadcrumb({ page }: { page: string }) {
  return <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.16em] text-current/60"><Link to="/compendium/">Compendium</Link><span aria-hidden> / </span><span>{page}</span></nav>;
}
